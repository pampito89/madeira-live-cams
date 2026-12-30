import type { NextApiRequest, NextApiResponse } from 'next';
import { getViewpointVisibilityConfig } from '../../../lib/visibilityForecast';
import { getViewpointVisibilityForecast } from '../../../lib/visibilityForecast.server';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('CDN-Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const slug = typeof req.query.slug === 'string' ? req.query.slug : '';
  const config = getViewpointVisibilityConfig(slug);
  if (!config) return res.status(404).json({ error: 'viewpoint_not_configured' });

  try {
    const forecast = await getViewpointVisibilityForecast(config);
    // Keep the derived time windows short-lived; the raw model payload is cached separately.
    // In particular, never serve the previous next-sunrise verdict after sunrise.
    const now = Date.parse(forecast.evaluatedAt);
    const sunrise = Date.parse(forecast.nextSunrise.sunriseTime ?? '');
    const secondsToSunrise = Number.isFinite(sunrise) ? Math.floor((sunrise - now) / 1000) : 0;
    const secondsToNextHour = Math.floor((3_600_000 - (now % 3_600_000)) / 1000);
    const ttl = Math.max(0, Math.min(300, secondsToSunrise, secondsToNextHour));
    if (ttl > 0) {
      res.setHeader('Cache-Control', `public, max-age=${ttl}, s-maxage=${ttl}`);
      res.setHeader('CDN-Cache-Control', `public, s-maxage=${ttl}`);
    }
    return res.status(200).json(forecast);
  } catch {
    return res.status(503).json({ error: 'forecast_unavailable' });
  }
}
