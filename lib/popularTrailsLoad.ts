import { getDaysBatch, getTrails } from './simplifica';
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
  slots: { start: string; end: string; loadPct: number | null; passed: boolean }[];
  error: boolean;
  cached?: boolean;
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

const CACHE_TTL_MS = 2 * 60_000;
const RETRY_TTL_MS = 20_000;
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

function emptyDay(date: string, error: boolean): PopularTrailDayLoad {
  return { date, avgPct: null, peakPct: null, peakStart: null, slotsCount: 0, slots: [], error };
}

export function summarizeDay(day: TrailDay, today: string, nowTime: string): PopularTrailDayLoad {
  if (day.error) return emptyDay(day.date, true);

  const slots = day.slots.map(slot => {
    const avail = slot.percentages.visitor;
    return {
      start: slot.start,
      end: slot.end,
      loadPct: typeof avail === 'number' && Number.isFinite(avail) ? Math.max(0, Math.min(100, 100 - avail)) : null,
      passed: day.date < today || (day.date === today && slot.start <= nowTime),
    };
  });

  // Preserve the full schedule for the selected date, but do not count elapsed
  // slots (or unknown availability) towards the remaining day's average.
  const visitorSlots = slots.filter(
    (slot): slot is typeof slot & { loadPct: number } => !slot.passed && slot.loadPct !== null,
  );
  if (visitorSlots.length === 0) return { ...emptyDay(day.date, false), slots };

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
    slots,
    error: false,
  };
}

export async function getPopularTrailsLoad(): Promise<PopularTrailsLoadPayload> {
  const now = new Date();
  const startDate = madeiraDate(now);
  if (cached && cached.startDate === startDate && Date.now() < cached.expiresAt) {
    return cached.data;
  }
  if (pending) return pending;

  pending = (async () => {
    const dates = Array.from({ length: 7 }, (_, i) => addDays(startDate, i));
    const catalog = await getTrails().catch(() => []);
    const byId = new Map(catalog.map(t => [t.id, t]));

    const activeTrails = POPULAR_SIMPLIFICA_TRAILS.filter(meta => {
      if (catalog.length === 0) return true;
      const entry = byId.get(meta.id);
      return Boolean(entry && entry.available !== false);
    });

    const pairs = activeTrails.flatMap(meta => dates.map(date => ({ resourceId: meta.id, date })));
    const dayMap = await getDaysBatch(pairs, 12).catch(() => new Map<string, TrailDay>());

    const nowTime = madeiraNowTime();
    const trails: PopularTrailLoadRow[] = POPULAR_SIMPLIFICA_TRAILS.map(meta => {
      const isAvailable = activeTrails.some(t => t.id === meta.id);
      if (!isAvailable) {
        return {
          ...meta,
          available: false,
          days: dates.map(date => emptyDay(date, false)),
        };
      }
      return {
        ...meta,
        available: true,
        days: dates.map(date => {
          const day = dayMap.get(`${meta.id}/${date}`);
          if (!day) {
            return emptyDay(date, true);
          }
          return summarizeDay(day, startDate, nowTime);
        }),
      };
    });

    const payload: PopularTrailsLoadPayload = {
      updatedAt: new Date().toISOString(),
      startDate,
      dates,
      source: BOOKING_URL,
      trails,
    };

    const incomplete = trails.some(t => t.days.some(d => d.error));
    cached = {
      startDate,
      expiresAt: Date.now() + (incomplete ? RETRY_TTL_MS : CACHE_TTL_MS),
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
