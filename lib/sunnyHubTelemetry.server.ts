export type SunnySpotCondition = 'sunny' | 'partly_cloudy' | 'cloudy' | 'rainy' | 'unknown';

export type SunnyHubSpotTelemetry = {
  slug: string;
  cameraId: string;
  regionKey: 'southwest' | 'south' | 'east' | 'northwest' | 'north' | 'mountains';
  elevationMeters: number;
  tempC: number | null;
  cloudCoverPct: number | null;
  windKmh: number | null;
  precipMm: number | null;
  sunshineHoursToday: number | null;
  condition: SunnySpotCondition;
};

export type SunnyHubTelemetry = {
  source: 'Open-Meteo';
  fetchedAt: string;
  spots: SunnyHubSpotTelemetry[];
};

const SUNNY_SPOTS_CONFIG: Array<{
  slug: string;
  cameraId: string;
  regionKey: SunnyHubSpotTelemetry['regionKey'];
  latitude: number;
  longitude: number;
  elevationMeters: number;
}> = [
  { slug: 'calheta-beach', cameraId: 'calheta-beach', regionKey: 'southwest', latitude: 32.7211, longitude: -17.176, elevationMeters: 10 },
  { slug: 'anjos-waterfall', cameraId: 'ponta-do-sol', regionKey: 'southwest', latitude: 32.6876, longitude: -17.1156, elevationMeters: 30 },
  { slug: 'funchal', cameraId: 'funchal-pontinha', regionKey: 'south', latitude: 32.6496, longitude: -16.9087, elevationMeters: 25 },
  { slug: 'machico-beach', cameraId: 'machico-beach', regionKey: 'east', latitude: 32.7212, longitude: -16.7652, elevationMeters: 15 },
  { slug: 'ponta-de-sao-lourenco', cameraId: 'canical', regionKey: 'east', latitude: 32.7434, longitude: -16.7012, elevationMeters: 110 },
  { slug: 'porto-moniz-natural-pools', cameraId: 'porto-moniz', regionKey: 'northwest', latitude: 32.8662, longitude: -17.1664, elevationMeters: 5 },
  { slug: 'praia-do-porto-do-seixal', cameraId: 'seixal-beach', regionKey: 'north', latitude: 32.8219, longitude: -17.1098, elevationMeters: 5 },
  { slug: 'pico-do-arieiro', cameraId: 'pico-do-arieiro', regionKey: 'mountains', latitude: 32.7353, longitude: -16.9281, elevationMeters: 1818 },
];

type CachedEntry = {
  data: SunnyHubTelemetry;
  expiresAt: number;
};

const CACHE_TTL_MS = 15 * 60_000;
const FAILURE_COOLDOWN_MS = 60_000;
const UPSTREAM_TIMEOUT_MS = 4_500;

let cache: CachedEntry | null = null;
let pending: Promise<SunnyHubTelemetry> | null = null;
let retryAt = 0;

function finiteNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function classifyCondition(cloudCoverPct: number | null, precipMm: number | null, weatherCode: number | null): SunnySpotCondition {
  if ((precipMm !== null && precipMm >= 0.2) || (weatherCode !== null && weatherCode >= 51)) {
    return 'rainy';
  }
  if (cloudCoverPct === null) return 'unknown';
  if (cloudCoverPct <= 25) return 'sunny';
  if (cloudCoverPct <= 60) return 'partly_cloudy';
  return 'cloudy';
}

async function fetchSunnyHubBatch(): Promise<SunnyHubTelemetry> {
  const params = new URLSearchParams({
    latitude: SUNNY_SPOTS_CONFIG.map(s => s.latitude).join(','),
    longitude: SUNNY_SPOTS_CONFIG.map(s => s.longitude).join(','),
    elevation: SUNNY_SPOTS_CONFIG.map(s => s.elevationMeters).join(','),
    current: 'temperature_2m,cloud_cover,wind_speed_10m,precipitation,weather_code',
    daily: 'sunshine_duration',
    forecast_days: '1',
    wind_speed_unit: 'kmh',
    timezone: 'UTC',
  });
  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Open-Meteo sunny hub returned HTTP ${response.status}`);
  }
  const raw = await response.json();
  const rows = Array.isArray(raw) ? raw : [raw];
  if (rows.length !== SUNNY_SPOTS_CONFIG.length) {
    throw new Error('Incomplete Open-Meteo sunny hub batch');
  }

  const fetchedAt = new Date().toISOString();
  const spots: SunnyHubSpotTelemetry[] = SUNNY_SPOTS_CONFIG.map((cfg, index) => {
    const row = rows[index] as {
      current?: Record<string, unknown>;
      daily?: { sunshine_duration?: unknown[] };
    };
    const cur = row?.current ?? {};
    const temp = finiteNumber(cur.temperature_2m);
    const clouds = finiteNumber(cur.cloud_cover);
    const wind = finiteNumber(cur.wind_speed_10m);
    const precip = finiteNumber(cur.precipitation);
    const code = finiteNumber(cur.weather_code);
    const sunshineSec = finiteNumber(row?.daily?.sunshine_duration?.[0]);

    return {
      slug: cfg.slug,
      cameraId: cfg.cameraId,
      regionKey: cfg.regionKey,
      elevationMeters: cfg.elevationMeters,
      tempC: temp !== null ? Math.round(temp * 10) / 10 : null,
      cloudCoverPct: clouds !== null ? Math.round(clouds) : null,
      windKmh: wind !== null ? Math.round(wind) : null,
      precipMm: precip !== null ? Math.round(precip * 10) / 10 : null,
      sunshineHoursToday: sunshineSec !== null ? Math.round((sunshineSec / 3600) * 10) / 10 : null,
      condition: classifyCondition(clouds, precip, code),
    };
  });

  const data: SunnyHubTelemetry = {
    source: 'Open-Meteo',
    fetchedAt,
    spots,
  };
  cache = { data, expiresAt: Date.now() + CACHE_TTL_MS };
  return data;
}

export async function getSunnyHubTelemetry(budgetMs = 3500): Promise<SunnyHubTelemetry | null> {
  if (cache && Date.now() < cache.expiresAt) {
    return cache.data;
  }
  if (Date.now() < retryAt) {
    return null;
  }

  if (!pending) {
    pending = fetchSunnyHubBatch()
      .catch(error => {
        if (Date.now() >= retryAt) retryAt = Date.now() + FAILURE_COOLDOWN_MS;
        throw error;
      })
      .finally(() => {
        pending = null;
      });
  }

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      pending.catch(() => null),
      new Promise<null>(resolve => {
        timer = setTimeout(() => resolve(null), budgetMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
