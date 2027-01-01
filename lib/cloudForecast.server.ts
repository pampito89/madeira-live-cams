import { gunzipSync, gzipSync } from 'node:zlib';
import { Redis } from '@upstash/redis';
import { readCache, writeCache } from './events/cache';
import pointsJson from './mapPoints.json';
import {
  buildWeatherMapHourly,
  hasMissingWeatherMapValues,
  liquidRain,
  weatherMapQueryFields,
  type CloudPoint,
  type RawWeather,
} from './cloudForecast';

const points = pointsJson as CloudPoint[];
const picoIndex = points.findIndex(p => p[0] === 'Pico do Arieiro');
const gridDays = 8; // Midnight UTC through 168 hours after the day's last hourly slot.

async function query(
  locations: CloudPoint[],
  fields: readonly string[],
  days: number,
  model?: string,
  sunrise = false,
  timeoutMs = model ? 9000 : 10000,
): Promise<RawWeather[]> {
  const params = new URLSearchParams({
    latitude: locations.map(p => p[1]).join(','),
    longitude: locations.map(p => p[2]).join(','),
    elevation: locations.map(p => p[3]).join(','),
    hourly: fields.join(','), forecast_days: String(days), timezone: 'GMT', wind_speed_unit: 'kmh',
  });
  if (model) params.set('models', model);
  if (sunrise) params.set('daily', 'sunrise');
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`, { signal: AbortSignal.timeout(timeoutMs) });
  if (!response.ok) throw new Error(`Open-Meteo ${model || 'surface'} (${locations.length} points): HTTP ${response.status}`);
  const json = await response.json();
  const records = Array.isArray(json) ? json : [json];
  if (records.length !== locations.length || records.some(r => !Array.isArray(r.hourly?.time))) throw new Error('Incomplete forecast');
  return records;
}

// Match Windy's default ECMWF IFS 9 km model across all weather-map layers (low/mid/high clouds, wind, rain),
// falling back to Open-Meteo best_match only if ECMWF IFS fails or has missing values.
async function loadWeatherMap(locations: CloudPoint[], days: number): Promise<RawWeather[]> {
  const ecmwf = await query(locations, weatherMapQueryFields, days, 'ecmwf_ifs', false, 10000).catch(error => {
    console.warn('ECMWF IFS weather map unavailable', error.message);
    return null;
  });
  const needsFallback = !ecmwf || hasMissingWeatherMapValues(ecmwf);
  const fallback = needsFallback
    ? await query(locations, weatherMapQueryFields, days, undefined, false, 10000).catch(error => {
        if (!ecmwf) throw error;
        console.warn('Fallback surface weather map unavailable', error.message);
        return null;
      })
    : null;
  return locations.map((_, point) => ({
    hourly: buildWeatherMapHourly(ecmwf?.[point]?.hourly, fallback?.[point]?.hourly),
  }));
}

async function loadPico(locations: CloudPoint[], days: number): Promise<RawWeather[]> {
  // Use native IFS layers throughout. Their boundaries follow model surface
  // pressure, so the altitude labels are approximate, especially in the mountains.
  const rows = await query(locations, [
    ...weatherMapQueryFields, 'pressure_msl', 'precipitation_probability', 'visibility',
  ], days, 'ecmwf_ifs', true);
  return rows.map(({ hourly, daily }) => {
    if (!daily?.sunrise?.length || !hourly.time.length) throw new Error('Incomplete IFS sunrise forecast');
    const output: typeof hourly = { ...hourly, rain: hourly.time.map((_, i) => liquidRain(hourly, i)) };
    for (const field of ['showers', 'precipitation', 'snowfall']) delete output[field];
    return { hourly: output, daily };
  });
}

// A common three-hour UTC boundary keeps both routes on the same refresh cadence.
const REFRESH_MS = 3 * 3_600_000;
const FALLBACK_CYCLES = 8; // Reuse a cached 8-day forecast for up to 24h while refreshing or if upstream blips.
export function forecastCacheControl() {
  const remaining = Math.max(1, Math.floor((REFRESH_MS - Date.now() % REFRESH_MS) / 1000));
  return `public, s-maxage=${remaining}, stale-while-revalidate=3600, stale-if-error=1800`;
}

const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN ? Redis.fromEnv() : null;
type Snapshot = { cycle: number; day: string; rows: RawWeather[] };
type StoredSnapshot = Snapshot | { gzip: string };

function packSnapshot(snapshot: Snapshot): StoredSnapshot {
  return { gzip: gzipSync(JSON.stringify(snapshot)).toString('base64') };
}

function unpackSnapshot(value: StoredSnapshot | null): Snapshot | null {
  if (!value || typeof value !== 'object') return null;
  if ('gzip' in value && typeof value.gzip === 'string') {
    try {
      const parsed = JSON.parse(gunzipSync(Buffer.from(value.gzip, 'base64')).toString('utf8')) as Snapshot;
      return Array.isArray(parsed?.rows) ? parsed : null;
    } catch {
      return null;
    }
  }
  return Array.isArray((value as Snapshot).rows) ? (value as Snapshot) : null;
}

function isUsableFallback(snapshot: Snapshot | null, currentCycle: number): snapshot is Snapshot {
  return Boolean(snapshot && snapshot.rows.length > 0 && currentCycle - snapshot.cycle <= FALLBACK_CYCLES);
}

function cached(key: string, loader: () => Promise<RawWeather[]>) {
  let pending: Promise<RawWeather[]> | undefined;
  let memory: Snapshot | null = null;
  let retryAfter = 0;
  async function refresh() {
    const now = Date.now();
    const day = new Date(now).toISOString().slice(0, 10);
    const cycle = Math.floor(now / REFRESH_MS);
    if (memory?.cycle === cycle) return memory.rows;
    const cacheKey = 'weather-profile:v6:' + key;
    const stored = unpackSnapshot(await readCache<StoredSnapshot>(cacheKey));
    if (stored && (!memory || stored.cycle >= memory.cycle)) memory = stored;
    if (memory?.cycle === cycle) return memory.rows;
    const fallback = isUsableFallback(memory, cycle) ? memory.rows : null;
    if (now < retryAfter) {
      if (fallback) return fallback;
      throw new Error('Waiting for next weather refresh');
    }
    // A shared short lease prevents concurrent serverless instances from duplicating large model requests.
    const lease = cacheKey + ':refresh';
    const acquired = !redis || await redis.set(lease, '1', { nx: true, ex: 25 }).catch(() => true);
    if (!acquired) {
      if (fallback) return fallback;
      for (let attempt = 0; attempt < 10; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 600));
        const latest = unpackSnapshot(await readCache<StoredSnapshot>(cacheKey));
        if (latest?.cycle === cycle) { memory = latest; return latest.rows; }
        if (isUsableFallback(latest, cycle)) { memory = latest; return latest.rows; }
      }
      throw new Error('Forecast refresh in progress');
    }
    try {
      const rows = await loader();
      memory = { rows, day, cycle };
      await writeCache(cacheKey, packSnapshot(memory));
      return rows;
    } catch (error) {
      retryAfter = Date.now() + 15_000;
      if (fallback) return fallback;
      throw error;
    } finally {
      if (redis && acquired) await redis.del(lease).catch(() => {});
    }
  }
  return () => {
    if (!pending) pending = refresh().finally(() => { pending = undefined; });
    return pending;
  };
}

const getPicoRows = cached('pico-ifs-native-v1', () => loadPico([points[picoIndex]], 11));
export async function getPicoForecast() { return (await getPicoRows())[0]; }
const getMapRows = cached('map-8d', () => loadWeatherMap(points, gridDays));
export async function getWeatherMap(): Promise<RawWeather[]> { return getMapRows(); }

