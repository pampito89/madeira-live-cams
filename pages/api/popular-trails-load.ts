import type { NextApiRequest, NextApiResponse } from 'next';
import { getPopularTrailsLoad } from '../../lib/popularTrailsLoad';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  try {
    const data = await getPopularTrailsLoad();
    const incomplete = data.trails.some(trail => trail.days.some(day => day.error));
    // Retry intermittent upstream failures rather than freezing gaps at the CDN.
    res.setHeader('Cache-Control', incomplete ? 'no-store' : 'public, max-age=0, s-maxage=120');
    return res.status(200).json(data);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ error: 'source_unavailable' });
  }
}
