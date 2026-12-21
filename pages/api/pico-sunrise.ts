import type { NextApiRequest, NextApiResponse } from 'next';
import { forecastCacheControl, getPicoForecast } from '../../lib/cloudForecast.server';

export const config = { maxDuration: 30 };

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.setHeader('Allow', 'GET').status(405).end();
  try {
    const data = await getPicoForecast();
    const cacheControl = forecastCacheControl();
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('CDN-Cache-Control', cacheControl);
    res.status(200).json(data);
  } catch (error) {
    console.warn('Forecast request failed', error);
    res.setHeader('Cache-Control', 'no-store');
    res.status(503).json({ error: 'Weather forecast temporarily unavailable' });
  }
}
