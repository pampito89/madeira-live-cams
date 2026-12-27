import { normalizeAirportWeather, type AirportWeather } from './airportWeather';

let cache: AirportWeather | undefined;
let pending: Promise<AirportWeather> | undefined;
let retryAt = 0;

const CACHE_TTL_MS = 600_000; // 10 minutes
const FAILURE_COOLDOWN_MS = 60_000; // 60 seconds
const UPSTREAM_TIMEOUT_MS = 8_000;

async function fetchObservation(): Promise<AirportWeather> {
  const response = await fetch('https://aviationweather.gov/api/data/metar?ids=LPMA&format=json', {
    headers: {
      'User-Agent': 'MadeiraLiveCams/1.0 (https://madeiralivecams.com)',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!response.ok || response.status === 204) {
    throw new Error(`METAR unavailable (HTTP ${response.status})`);
  }
  cache = normalizeAirportWeather(await response.json());
  return cache;
}

export async function getAirportWeatherServer(): Promise<AirportWeather> {
  if (Date.now() < retryAt) {
    throw new Error('METAR retry cooldown active');
  }
  if (!cache || Date.now() - Date.parse(cache.fetchedAt) >= CACHE_TTL_MS) {
    if (!pending) {
      pending = fetchObservation()
        .catch(error => {
          if (Date.now() >= retryAt) retryAt = Date.now() + FAILURE_COOLDOWN_MS;
          throw error;
        })
        .finally(() => {
          pending = undefined;
        });
    }
    return pending;
  }
  return cache;
}

export async function getAirportWeatherPreview(budgetMs = 3500): Promise<AirportWeather | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getAirportWeatherServer().catch(() => null),
      new Promise<null>(resolve => {
        timer = setTimeout(() => resolve(null), budgetMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
