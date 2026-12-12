import type { NextApiRequest, NextApiResponse } from 'next';
import { getViewpointVisibilityConfig } from '../../lib/visibilityForecast';

// Compatibility route: vary by path on the new endpoint, never cache a query-based response.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('CDN-Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const slug = typeof req.query.slug === 'string' ? req.query.slug.trim() : '';
  if (!slug) return res.status(400).json({ error: 'missing_slug' });
  const config = getViewpointVisibilityConfig(slug);
  if (!config) return res.status(404).json({ error: 'viewpoint_not_configured' });
  return res.redirect(307, `/api/viewpoint-visibility/${encodeURIComponent(config.slug)}`);
}
