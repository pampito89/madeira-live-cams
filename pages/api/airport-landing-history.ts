import type { NextApiRequest, NextApiResponse } from 'next';
import { readLandingHistory, toPublicLandingHistory } from '../../lib/airportLandingHistory';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  const store = await readLandingHistory();
  if (!store) {
    return res.status(200).json({ updatedAt: null, days: [] });
  }
  return res.status(200).json(toPublicLandingHistory(store));
}
