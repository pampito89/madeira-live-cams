import { promises as fs } from 'node:fs';
import path from 'node:path';
import { Redis } from '@upstash/redis';
import type { AirportRiskLevel, AirportWindSector } from './lpmaWindLimits';

export type LandingOutcome = 'landed' | 'delayed' | 'diverted' | 'canceled' | 'pending';

export type LandingFlightItem = {
  key: string;
  number: string;
  airline: string;
  origin: string;
  originCode: string;
  scheduled: string | null;
  actual: string | null;
  delayMin: number | null;
  outcome: LandingOutcome;
};

export type LandingDaySummary = {
  total: number;
  landed: number;
  delayed: number;
  diverted: number;
  canceled: number;
  pending: number;
};

export type LandingDayForecastSnapshot = {
  level: AirportRiskLevel;
  peakLimitRatio: number;
  peakGustKmh: number;
  peakWindDirMagDeg: number | null;
  peakHour: string;
  peakSector: AirportWindSector;
};

export type LandingDayMetarSnapshot = {
  observedAt: string;
  windKmh: number | null;
  gustKmh: number | null;
  direction: number | 'VRB' | null;
};

export type LandingDayRecord = {
  date: string; // YYYY-MM-DD in Atlantic/Madeira
  updatedAt: string;
  source: 'aviationstack';
  summary: LandingDaySummary;
  forecast: LandingDayForecastSnapshot | null;
  metarPeak: LandingDayMetarSnapshot | null;
  /** Compact list of disrupted flights (diverted / canceled / delayed >= 20m) for verification. */
  disrupted: LandingFlightItem[];
  /** Internal map of deduplicated physical flights keyed by stable flight key (for merging multiple daily runs). */
  flights?: Record<string, LandingFlightItem>;
};

export type LandingHistoryStore = {
  updatedAt: string;
  days: LandingDayRecord[];
};

const REDIS_KEY = 'fnc:landing-history:v1';
const MAX_DAYS = 60;
const DELAY_THRESHOLD_MIN = 20;

const madeiraDateFmt = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Atlantic/Madeira',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

export function madeiraDateKey(input: number | string | Date): string {
  return madeiraDateFmt.format(new Date(input));
}

type RawRow = Record<string, any>;

const text = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 120) : '');

function parseInstant(v: unknown): string | null {
  if (typeof v !== 'string' || !/(Z|[+-]\d{2}:?\d{2})$/i.test(v)) return null;
  const ts = Date.parse(v);
  return Number.isFinite(ts) ? new Date(ts).toISOString() : null;
}

const OUTCOME_PRIORITY: Record<LandingOutcome, number> = {
  pending: 0,
  delayed: 1,
  landed: 2,
  canceled: 3,
  diverted: 4,
};

/**
 * Normalizes raw Aviationstack arrival rows for FNC, deduplicating marketing codeshares
 * so each physical aircraft is counted once.
 */
export function extractPhysicalArrivals(
  rows: unknown[],
  targetDate: string,
  now = Date.now(),
): LandingFlightItem[] {
  const byKey = new Map<string, { item: LandingFlightItem; isCodeshare: boolean }>();

  for (const raw of rows) {
    const row = raw as RawRow;
    const arr = row?.arrival;
    const dep = row?.departure;
    if (!arr || arr.iata !== 'FNC') continue;

    const scheduled = parseInstant(arr.scheduled);
    const actual = parseInstant(arr.actual) || parseInstant(arr.actual_runway);
    const estimated = parseInstant(arr.estimated) || parseInstant(arr.estimated_runway);
    const effective = actual || estimated || scheduled;
    if (!effective) continue;

    const dayKey = madeiraDateKey(scheduled || effective);
    if (dayKey !== targetDate) continue;

    const isCodeshare = Boolean(row?.flight?.codeshared);
    const operatingNumber =
      text(row?.flight?.codeshared?.flight_iata) ||
      text(row?.flight?.iata) ||
      text(row?.flight?.icao) ||
      text(row?.flight?.number) ||
      '—';
    const originCode = text(dep?.iata) || text(dep?.icao) || 'UNK';
    const origin = text(dep?.airport) || originCode;
    const airline = text(row?.flight?.codeshared?.airline_name) || text(row?.airline?.name);

    // Compute delay in minutes from explicit delay field or actual/estimated vs scheduled
    let delayMin: number | null =
      typeof arr.delay === 'number' && Number.isFinite(arr.delay) ? Math.round(arr.delay) : null;
    if (delayMin === null && scheduled && (actual || estimated)) {
      const diff = Math.round((Date.parse(actual || estimated!) - Date.parse(scheduled)) / 60_000);
      if (Number.isFinite(diff)) delayMin = diff;
    }

    const rawStatus = String(row.flight_status ?? '').toLowerCase();
    const hasPastActual = Boolean(actual && Date.parse(actual) <= now);

    let outcome: LandingOutcome = 'pending';
    if (rawStatus === 'diverted') {
      outcome = 'diverted';
    } else if (rawStatus === 'cancelled') {
      outcome = 'canceled';
    } else if (rawStatus === 'landed' || hasPastActual) {
      outcome = delayMin !== null && delayMin >= DELAY_THRESHOLD_MIN ? 'delayed' : 'landed';
    } else if (delayMin !== null && delayMin >= DELAY_THRESHOLD_MIN) {
      outcome = 'delayed';
    } else {
      outcome = 'pending';
    }

    // Physical aircraft key: origin + scheduled minute (plus operating flight number if scheduled missing)
    const schedMinute = scheduled ? scheduled.slice(0, 16) : operatingNumber;
    const key = `${originCode}:${schedMinute}`;

    const item: LandingFlightItem = {
      key,
      number: operatingNumber.toUpperCase(),
      airline,
      origin,
      originCode,
      scheduled,
      actual,
      delayMin,
      outcome,
    };

    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, { item, isCodeshare });
    } else {
      // Prefer operating carrier row over marketing codeshare; merge stronger terminal status
      const preferNew =
        (existing.isCodeshare && !isCodeshare) ||
        OUTCOME_PRIORITY[item.outcome] > OUTCOME_PRIORITY[existing.item.outcome];
      if (preferNew) {
        byKey.set(key, {
          item: {
            ...existing.item,
            ...item,
            number: !isCodeshare ? item.number : existing.item.number,
            airline: !isCodeshare && item.airline ? item.airline : existing.item.airline,
            outcome:
              OUTCOME_PRIORITY[item.outcome] >= OUTCOME_PRIORITY[existing.item.outcome]
                ? item.outcome
                : existing.item.outcome,
          },
          isCodeshare: existing.isCodeshare && isCodeshare,
        });
      }
    }
  }

  return Array.from(byKey.values())
    .map(v => v.item)
    .sort((a, b) => (a.scheduled ?? '9999').localeCompare(b.scheduled ?? '9999'));
}

export function summarizeFlights(flights: LandingFlightItem[]): LandingDaySummary {
  const summary: LandingDaySummary = {
    total: flights.length,
    landed: 0,
    delayed: 0,
    diverted: 0,
    canceled: 0,
    pending: 0,
  };
  for (const f of flights) {
    if (f.outcome === 'diverted') summary.diverted++;
    else if (f.outcome === 'canceled') summary.canceled++;
    else if (f.outcome === 'delayed') {
      summary.delayed++;
      if (f.actual) summary.landed++;
    } else if (f.outcome === 'landed') {
      summary.landed++;
    } else {
      summary.pending++;
    }
  }
  return summary;
}

const RISK_ORDER: Record<AirportRiskLevel, number> = { ok: 0, mod: 1, hard: 2, danger: 3 };

export function mergeLandingDayRecord(
  existing: LandingDayRecord | undefined,
  incoming: {
    date: string;
    updatedAt: string;
    flights: LandingFlightItem[];
    forecast: LandingDayForecastSnapshot | null;
    metar: LandingDayMetarSnapshot | null;
  },
): LandingDayRecord {
  const mergedMap: Record<string, LandingFlightItem> = { ...(existing?.flights ?? {}) };
  for (const item of incoming.flights) {
    const prev = mergedMap[item.key];
    if (!prev || OUTCOME_PRIORITY[item.outcome] >= OUTCOME_PRIORITY[prev.outcome]) {
      mergedMap[item.key] = item;
    }
  }
  const allFlights = Object.values(mergedMap).sort((a, b) =>
    (a.scheduled ?? '9999').localeCompare(b.scheduled ?? '9999'),
  );
  const summary = summarizeFlights(allFlights);
  const disrupted = allFlights
    .filter(f => f.outcome === 'diverted' || f.outcome === 'canceled' || f.outcome === 'delayed')
    .slice(0, 25);

  // Preserve the highest forecast risk recorded for the day so afternoon/evening updates don't erase morning warnings
  let forecast = incoming.forecast ?? existing?.forecast ?? null;
  if (existing?.forecast && incoming.forecast) {
    const prevRank = RISK_ORDER[existing.forecast.level];
    const nextRank = RISK_ORDER[incoming.forecast.level];
    if (
      prevRank > nextRank ||
      (prevRank === nextRank && existing.forecast.peakLimitRatio > incoming.forecast.peakLimitRatio)
    ) {
      forecast = existing.forecast;
    }
  }

  // Keep the strongest observed METAR wind/gust of the day
  let metarPeak = incoming.metar ?? existing?.metarPeak ?? null;
  if (existing?.metarPeak && incoming.metar) {
    const prevPeak = existing.metarPeak.gustKmh ?? existing.metarPeak.windKmh ?? 0;
    const nextPeak = incoming.metar.gustKmh ?? incoming.metar.windKmh ?? 0;
    if (prevPeak > nextPeak) metarPeak = existing.metarPeak;
  }

  return {
    date: incoming.date,
    updatedAt: incoming.updatedAt,
    source: 'aviationstack',
    summary,
    forecast,
    metarPeak,
    disrupted,
    flights: mergedMap,
  };
}

/** Strip internal flight map before sending to public browser clients. */
export function toPublicLandingHistory(store: LandingHistoryStore): LandingHistoryStore {
  return {
    updatedAt: store.updatedAt,
    days: store.days.map(({ flights: _internal, ...rest }) => rest),
  };
}

function getRedis(): Redis | null {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return Redis.fromEnv();
  }
  return null;
}

const localFile = () => path.join(process.cwd(), 'backups', 'airport-landing-history.json');

export async function readLandingHistory(): Promise<LandingHistoryStore | null> {
  const redis = getRedis();
  if (redis) {
    try {
      const data = await redis.get<LandingHistoryStore>(REDIS_KEY);
      if (data && Array.isArray(data.days)) return data;
      return null;
    } catch {
      return null;
    }
  }
  if (process.env.VERCEL || process.env.NETLIFY) return null;
  try {
    const raw = await fs.readFile(localFile(), 'utf8');
    const parsed = JSON.parse(raw) as LandingHistoryStore;
    return parsed && Array.isArray(parsed.days) ? parsed : null;
  } catch {
    return null;
  }
}

export async function writeLandingHistory(store: LandingHistoryStore): Promise<boolean> {
  const trimmed: LandingHistoryStore = {
    updatedAt: store.updatedAt,
    days: store.days
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, MAX_DAYS),
  };
  const redis = getRedis();
  if (redis) {
    await redis.set(REDIS_KEY, trimmed);
    return true;
  }
  if (process.env.VERCEL || process.env.NETLIFY) return false;
  const file = localFile();
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(trimmed, null, 2), 'utf8');
  await fs.rename(tmp, file);
  return true;
}
