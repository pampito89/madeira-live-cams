import { readCache, writeCache } from './events/cache';
import { madeiraDate } from './sunriseTime';
import points from './mapPoints.json';
export type Sunshine = { date: string; hours: number[] };

// A small, separate daylight query keeps map grids out of the ISR page payload.
async function fetchSunshine(): Promise<Sunshine | null> {
  const locations = points.slice(0, 7);
  const column = (i: number) => locations.map((p) => p[i]).join(',');
  const query = new URLSearchParams({
    latitude: column(1),
    longitude: column(2),
    elevation: column(3),
    daily: 'sunshine_duration',
    forecast_days: '1',
    timezone: 'Atlantic/Madeira',
  });
  const res = await fetch('https://api.open-meteo.com/v1/forecast?' + query, {
    signal: AbortSignal.timeout(4500),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  if (!Array.isArray(rows) || rows.length !== locations.length) return null;
  const date = rows[0]?.daily?.time?.[0];
  if (
    !date ||
    rows.some((r) => r?.daily?.time?.[0] !== date || !Number.isFinite(r.daily.sunshine_duration?.[0]))
  )
    return null;
  return { date, hours: rows.map((r) => r.daily.sunshine_duration[0] / 3600) };
}

export async function getSunshine(): Promise<Sunshine | null> {
  const today = madeiraDate(new Date());
  const key = 'home-sunshine:v1:' + today;
  const cached = await readCache<{ at: number; forecast: Sunshine }>(key);
  if (cached?.forecast.date === today && Date.now() - cached.at < 3600000) return cached.forecast;
  const forecast = await fetchSunshine().catch(() => null);
  if (forecast?.date !== today) return cached?.forecast.date === today ? cached.forecast : null;
  await writeCache(key, { at: Date.now(), forecast });
  return forecast;
}
