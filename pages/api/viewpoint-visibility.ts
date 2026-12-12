import type { NextApiRequest, NextApiResponse } from 'next';
import {
  buildOpenMeteoVisibilityUrl,
  buildViewpointVisibilityForecast,
  getViewpointVisibilityConfig,
  type OpenMeteoVisibilityResponse,
  type ViewpointVisibilityConfig,
} from '../../lib/visibilityForecast';

type CachedRawForecast = {
  payload: OpenMeteoVisibilityResponse;
  fetchedAt: string;
  expiresAt: number;
};

const CACHE_TTL_MS = 15 * 60 * 1000;
const UPSTREAM_TIMEOUT_MS = 6_000;
const MAX_CACHE_ENTRIES = 20;

const rawCache = new Map<string, CachedRawForecast>();
const pendingRequests = new Map<string, Promise<CachedRawForecast>>();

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
  return entry;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('X-Robots-Tag', 'noindex');

  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const slug = typeof req.query.slug === 'string' ? req.query.slug.trim() : '';
  const config = getViewpointVisibilityConfig(slug);
  if (!config) {
    return res.status(404).json({ error: 'viewpoint_not_configured' });
  }

  try {
    let cached = rawCache.get(config.slug);
    if (!cached || Date.now() >= cached.expiresAt) {
      let inFlight = pendingRequests.get(config.slug);
      if (!inFlight) {
        inFlight = fetchRawForecast(config).finally(() => pendingRequests.delete(config.slug));
        pendingRequests.set(config.slug, inFlight);
      }
      cached = await inFlight;
    }

    const forecast = buildViewpointVisibilityForecast(config, cached.payload, {
      now: new Date(),
      fetchedAt: cached.fetchedAt,
    });

    res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=900, stale-while-revalidate=1800');
    res.setHeader('CDN-Cache-Control', 'public, s-maxage=900, stale-while-revalidate=1800');
    return res.status(200).json(forecast);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'forecast_unavailable' });
  }
}
