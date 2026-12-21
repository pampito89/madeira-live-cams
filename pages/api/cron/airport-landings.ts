import type { NextApiRequest, NextApiResponse } from 'next';
import {
  extractPhysicalArrivals,
  madeiraDateKey,
  mergeLandingDayRecord,
  readLandingHistory,
  writeLandingHistory,
  type LandingDayForecastSnapshot,
  type LandingDayMetarSnapshot,
} from '../../../lib/airportLandingHistory';
import { normalizeAirportWeather } from '../../../lib/airportWeather';
import { readStackPage } from '../../../lib/aviationstack';
import { getMadeiraTodayData } from '../../../lib/madeiraToday';

export const config = { maxDuration: 30 };

async function fetchLatestMetar(): Promise<LandingDayMetarSnapshot | null> {
  try {
    const res = await fetch('https://aviationweather.gov/api/data/metar?ids=LPMA&format=json', {
      cache: 'no-store',
      headers: { 'User-Agent': 'madeira-live-cams/1.0' },
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) return null;
    const obs = normalizeAirportWeather(await res.json());
    return {
      observedAt: obs.observedAt,
      windKmh: obs.windKnots !== null ? Math.round(obs.windKnots * 1.852) : null,
      gustKmh: obs.gustKnots !== null ? Math.round(obs.gustKnots * 1.852) : null,
      direction: obs.direction,
    };
  } catch {
    return null;
  }
}

async function fetchTodayForecast(dateKey: string): Promise<LandingDayForecastSnapshot | null> {
  try {
    const todayData = await getMadeiraTodayData();
    const day = todayData.airport.days.find(d => d.date === dateKey);
    if (!day) return null;
    return {
      level: day.level,
      peakLimitRatio: day.peakLimitRatio,
      peakGustKmh: day.windKmh,
      peakWindDirMagDeg: day.peakWindDirMagDeg,
      peakHour: day.peakHour,
      peakSector: day.peakSector,
    };
  } catch {
    return null;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  // Require CRON_SECRET when configured (Vercel Cron automatically sends Authorization: Bearer <CRON_SECRET>)
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (cronSecret) {
    const auth = req.headers.authorization ?? '';
    if (auth !== `Bearer ${cronSecret}`) {
      return res.status(401).json({ error: 'unauthorized' });
    }
  } else if (process.env.VERCEL_ENV === 'production') {
    // Fail closed in production if CRON_SECRET is missing so public callers cannot burn Aviationstack quota
    return res.status(503).json({ error: 'cron_secret_not_configured' });
  }

  const apiKey = process.env.AVIATIONSTACK_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'aviationstack_key_missing' });
  }

  const now = Date.now();
  const today = madeiraDateKey(now);
  const updatedAt = new Date(now).toISOString();

  try {
    // Single-request arrivals fetch (arr_iata=FNC, limit=100) to stay within the 100 req/month free tier
    const url = new URL('https://api.aviationstack.com/v1/flights');
    url.search = new URLSearchParams({
      access_key: apiKey,
      arr_iata: 'FNC',
      limit: '100',
      offset: '0',
    }).toString();

    const [flightsRes, forecast, metar, existingStore] = await Promise.all([
      fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(12_000) }),
      fetchTodayForecast(today),
      fetchLatestMetar(),
      readLandingHistory(),
    ]);

    if (!flightsRes.ok) {
      return res.status(502).json({ error: 'aviationstack_unavailable', status: flightsRes.status });
    }

    const page = readStackPage(await flightsRes.json(), 0);
    const flights = extractPhysicalArrivals(page.rows, today, now);

    const existingDays = existingStore?.days ?? [];
    const existingDay = existingDays.find(d => d.date === today);
    const mergedDay = mergeLandingDayRecord(existingDay, {
      date: today,
      updatedAt,
      flights,
      forecast,
      metar,
    });

    const nextDays = [mergedDay, ...existingDays.filter(d => d.date !== today)];
    const saved = await writeLandingHistory({ updatedAt, days: nextDays });

    if (!saved) {
      return res.status(503).json({ error: 'storage_unavailable' });
    }

    return res.status(200).json({
      ok: true,
      date: today,
      updatedAt,
      summary: mergedDay.summary,
      forecast: mergedDay.forecast,
      metarPeak: mergedDay.metarPeak,
      totalDaysStored: nextDays.length,
    });
  } catch (err) {
    return res.status(500).json({
      error: 'collection_failed',
      message: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
