import { getTrails, getWeek } from './simplifica';
import { addDays, BOOKING_URL, madeiraDate, type TrailDay } from './trailAvailability';

export type PopularTrailMeta = {
  id: number;
  code: string;
  nameUk: string;
  nameEn: string;
};

export const POPULAR_SIMPLIFICA_TRAILS: PopularTrailMeta[] = [
  { id: 225, code: 'PR1', nameUk: '1.2 км · Педра-Ріжа', nameEn: '1.2 km · Pedra Rija' },
  { id: 301, code: 'PR1', nameUk: '6.1 км · до Піку-Руйву', nameEn: '6.1 km · to Pico Ruivo' },
  { id: 264, code: 'PR6', nameUk: 'Левада 25 Фонтеш', nameEn: 'Levada das 25 Fontes' },
  { id: 188, code: 'PR8', nameUk: 'Понта-де-Сан-Лоренсу', nameEn: 'Ponta de São Lourenço' },
  { id: 226, code: 'PR1.2', nameUk: 'Вереда-ду-Піку-Руйву', nameEn: 'Vereda do Pico Ruivo' },
];

export type PopularTrailDayLoad = {
  date: string;
  avgPct: number | null;
  peakPct: number | null;
  peakStart: string | null;
  slotsCount: number;
  error: boolean;
};

export type PopularTrailLoadRow = PopularTrailMeta & {
  available: boolean;
  days: PopularTrailDayLoad[];
};

export type PopularTrailsLoadPayload = {
  updatedAt: string;
  startDate: string;
  dates: string[];
  source: string;
  trails: PopularTrailLoadRow[];
};

const CACHE_TTL_MS = 15 * 60_000;
let cached: { startDate: string; expiresAt: number; data: PopularTrailsLoadPayload } | null = null;
let pending: Promise<PopularTrailsLoadPayload> | null = null;

function madeiraNowTime(now = new Date()): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Atlantic/Madeira',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(now);
}

function summarizeDay(day: TrailDay, today: string, nowTime: string): PopularTrailDayLoad {
  if (day.error) {
    return { date: day.date, avgPct: null, peakPct: null, peakStart: null, slotsCount: 0, error: true };
  }
  // SIMplifica reports remaining availability % (100% = completely free, 0% = sold out).
  // Convert to booked load % = 100 - available%. For today, ignore slots that already passed.
  const visitorSlots = day.slots
    .filter(slot => day.date > today || slot.start > nowTime)
    .map(slot => {
      const avail = slot.percentages.visitor;
      if (typeof avail !== 'number' || !Number.isFinite(avail)) return null;
      return { start: slot.start, loadPct: Math.max(0, Math.min(100, 100 - avail)) };
    })
    .filter((entry): entry is { start: string; loadPct: number } => entry !== null);

  if (visitorSlots.length === 0) {
    return { date: day.date, avgPct: null, peakPct: null, peakStart: null, slotsCount: 0, error: false };
  }

  let sum = 0;
  let peak = visitorSlots[0];
  for (const s of visitorSlots) {
    sum += s.loadPct;
    if (s.loadPct > peak.loadPct) peak = s;
  }
  return {
    date: day.date,
    avgPct: Math.round(sum / visitorSlots.length),
    peakPct: Math.round(peak.loadPct),
    peakStart: peak.start,
    slotsCount: visitorSlots.length,
    error: false,
  };
}

export async function getPopularTrailsLoad(): Promise<PopularTrailsLoadPayload> {
  const now = new Date();
  const startDate = madeiraDate(now);
  const nowTime = madeiraNowTime(now);
  if (cached && cached.startDate === startDate && Date.now() < cached.expiresAt) {
    return cached.data;
  }
  if (pending) return pending;

  pending = (async () => {
    const dates = Array.from({ length: 7 }, (_, i) => addDays(startDate, i));
    const catalog = await getTrails().catch(() => []);
    const byId = new Map(catalog.map(t => [t.id, t]));

    const trails: PopularTrailLoadRow[] = [];
    // Fetch sequentially in small pairs to avoid overwhelming SIMplifica or hitting pending limit.
    for (let i = 0; i < POPULAR_SIMPLIFICA_TRAILS.length; i += 2) {
      const batch = POPULAR_SIMPLIFICA_TRAILS.slice(i, i + 2);
      const results = await Promise.all(
        batch.map(async (meta): Promise<PopularTrailLoadRow> => {
          const catalogEntry = byId.get(meta.id);
          if (catalog.length > 0 && (!catalogEntry || catalogEntry.available === false)) {
            return {
              ...meta,
              available: false,
              days: dates.map(date => ({ date, avgPct: null, peakPct: null, peakStart: null, slotsCount: 0, error: false })),
            };
          }
          try {
            const week = await getWeek(meta.id, startDate);
            return {
              ...meta,
              available: true,
              days: week.map(d => summarizeDay(d, startDate, nowTime)),
            };
          } catch {
            return {
              ...meta,
              available: true,
              days: dates.map(date => ({ date, avgPct: null, peakPct: null, peakStart: null, slotsCount: 0, error: true })),
            };
          }
        }),
      );
      trails.push(...results);
    }

    const payload: PopularTrailsLoadPayload = {
      updatedAt: new Date().toISOString(),
      startDate,
      dates,
      source: BOOKING_URL,
      trails,
    };

    const hasAnyData = trails.some(t => t.days.some(d => d.avgPct !== null));
    cached = {
      startDate,
      expiresAt: Date.now() + (hasAnyData ? CACHE_TTL_MS : 60_000),
      data: payload,
    };
    return payload;
  })();

  try {
    return await pending;
  } finally {
    pending = null;
  }
}
