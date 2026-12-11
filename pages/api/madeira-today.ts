import type { NextApiRequest, NextApiResponse } from 'next';
import { getMadeiraTodayData } from '../../lib/madeiraToday';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const data = await getMadeiraTodayData();
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=1800');
  return res.status(200).json(data);
}
