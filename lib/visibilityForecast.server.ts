import {
  buildOpenMeteoVisibilityUrl,
  buildViewpointVisibilityForecast,
  type OpenMeteoVisibilityResponse,
  type ViewpointVisibilityConfig,
  type ViewpointVisibilityForecast,
} from './visibilityForecast';

type CachedRawForecast = {
  payload: OpenMeteoVisibilityResponse;
  fetchedAt: string;
  expiresAt: number;
};

const CACHE_TTL_MS = 15 * 60 * 1000;
const FAILURE_COOLDOWN_MS = 60 * 1000;
const UPSTREAM_TIMEOUT_MS = 4_000;
const MAX_CACHE_ENTRIES = 20;

const rawCache = new Map<string, CachedRawForecast>();
const pendingRequests = new Map<string, Promise<CachedRawForecast>>();
const retryAtBySlug = new Map<string, number>();

function writeCache(slug: string, entry: CachedRawForecast) {
  if (rawCache.size >= MAX_CACHE_ENTRIES && !rawCache.has(slug)) {
    const oldestKey = rawCache.keys().next().value;
    if (oldestKey) rawCache.delete(oldestKey);
  }
  rawCache.set(slug, entry);
}

async function fetchRawForecast(config: ViewpointVisibilityConfig): Promise<CachedRawForecast> {
  const response = await fetch(buildOpenMeteoVisibilityUrl(config), {
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`Open-Meteo returned HTTP ${response.status}`);
  }
  const payload = (await response.json()) as OpenMeteoVisibilityResponse;
  const nowMs = Date.now();
  const entry: CachedRawForecast = {
    payload,
    fetchedAt: new Date(nowMs).toISOString(),
    expiresAt: nowMs + CACHE_TTL_MS,
  };
  writeCache(config.slug, entry);
  retryAtBySlug.delete(config.slug);
  return entry;
}

export async function getViewpointVisibilityForecast(config: ViewpointVisibilityConfig): Promise<ViewpointVisibilityForecast> {
  let cached = rawCache.get(config.slug);
  if (!cached || Date.now() >= cached.expiresAt) {
    const retryAt = retryAtBySlug.get(config.slug) ?? 0;
    if (Date.now() < retryAt) {
      throw new Error(`Open-Meteo retry cooldown active for ${config.slug}`);
    }
    let inFlight = pendingRequests.get(config.slug);
    if (!inFlight) {
      inFlight = fetchRawForecast(config)
        .catch(error => {
          retryAtBySlug.set(config.slug, Date.now() + FAILURE_COOLDOWN_MS);
          throw error;
        })
        .finally(() => pendingRequests.delete(config.slug));
      pendingRequests.set(config.slug, inFlight);
    }
    cached = await inFlight;
  }

  return buildViewpointVisibilityForecast(config, cached.payload, {
    now: new Date(),
    fetchedAt: cached.fetchedAt,
  });

}

export async function getViewpointVisibilityPreview(config: ViewpointVisibilityConfig, budgetMs = 2200): Promise<ViewpointVisibilityForecast | null> {
  let timeout: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      getViewpointVisibilityForecast(config).catch(() => null),
      new Promise<null>(resolve => { timeout = setTimeout(() => resolve(null), budgetMs); }),
    ]);
  } finally {
    if (timeout !== undefined) clearTimeout(timeout);
  }
}
