import type { WeatherAnimMode } from '../components/WeatherAtmosphereCanvas';

export type AirportRiskLevel = 'ok' | 'mod' | 'hard' | 'danger';

export type AirportDayForecast = {
  date: string;
  windKnots: number;
  windKmh: number;
  rainMm: number;
  weatherCode: number;
  level: AirportRiskLevel;
};

export type IpmaWarning = {
  area: string;
  type: string;
  level: string;
  text: string;
  endTime: string;
};

export type MadeiraTodayData = {
  updatedAt: string;
  source: 'live' | 'fallback';
  sourcesUsed: string[];
  coast: {
    tempC: number;
    feelsLikeC: number;
    humidity: number;
    windKmh: number;
    rainPast7dMm: number;
    rainNext7dMm: number;
  };
  mountains: {
    tempC: number;
    feelsLikeC: number;
    humidity: number;
    windKmh: number;
    rainPast7dMm: number;
    rainNext7dMm: number;
  };
  ocean: {
    tempC: number;
    waveHeightM: number;
  };
  airport: {
    days: AirportDayForecast[];
    warnings: IpmaWarning[];
  };
  wardrobe: {
    summerPct: number;
    winterPct: number;
  };
  animMode: WeatherAnimMode;
};

type CachedEntry = { expiresAt: number; data: MadeiraTodayData };
let cache: CachedEntry | null = null;
const CACHE_TTL_MS = 10 * 60_000;

async function fetchJsonWithTimeout(url: string, timeoutMs = 4500): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function sumSlice(arr: unknown, start: number, end: number): number {
  if (!Array.isArray(arr)) return 0;
  let total = 0;
  for (let i = Math.max(0, start); i < Math.min(arr.length, end); i++) {
    const v = Number(arr[i]);
    if (Number.isFinite(v) && v > 0) total += v;
  }
  return Math.round(total);
}

function round1(value: unknown, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function classifyAirportDay(windKmh: number, weatherCode: number, hasSevereWarning: boolean): AirportRiskLevel {
  const knots = windKmh * 0.539957;
  const isStormCode = weatherCode >= 95;
  if (hasSevereWarning || isStormCode || knots >= 32) return 'danger';
  if (knots >= 24) return 'hard';
  if (knots >= 16) return 'mod';
  return 'ok';
}

function isMadeiraNightFallback(date: Date): boolean {
  const hourStr = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    hour12: false,
    timeZone: 'Atlantic/Madeira',
  }).format(date);
  const hour = Number.parseInt(hourStr, 10);
  return Number.isFinite(hour) ? hour < 7 || hour >= 19 : false;
}

export function getFallbackMadeiraToday(): MadeiraTodayData {
  const today = new Date();
  const days: AirportDayForecast[] = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today.getTime() + i * 86_400_000);
    return {
      date: d.toISOString().slice(0, 10),
      windKnots: 13 + (i % 3) * 2,
      windKmh: 24 + (i % 3) * 4,
      rainMm: 0,
      weatherCode: 1,
      level: 'ok',
    };
  });
  return {
    updatedAt: today.toISOString(),
    source: 'fallback',
    sourcesUsed: ['Open-Meteo', 'IPMA'],
    coast: { tempC: 20, feelsLikeC: 19, humidity: 68, windKmh: 14, rainPast7dMm: 12, rainNext7dMm: 8 },
    mountains: { tempC: 8, feelsLikeC: 4, humidity: 78, windKmh: 18, rainPast7dMm: 22, rainNext7dMm: 14 },
    ocean: { tempC: 19, waveHeightM: 1.1 },
    airport: { days, warnings: [] },
    wardrobe: { summerPct: 50, winterPct: 50 },
    animMode: isMadeiraNightFallback(today) ? 'night' : 'sun',
  };
}

export async function getMadeiraTodayData(): Promise<MadeiraTodayData> {
  if (cache && Date.now() < cache.expiresAt) {
    return cache.data;
  }

  const sourcesUsed: string[] = [];

  const funchalUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.6506&longitude=-16.9087' +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day,cloud_cover' +
    '&daily=precipitation_sum&past_days=7&forecast_days=7&timezone=Atlantic%2FMadeira';

  const mountainUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.7353&longitude=-16.9281' +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code' +
    '&daily=precipitation_sum&past_days=7&forecast_days=7&timezone=Atlantic%2FMadeira';

  const airportUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.6933&longitude=-16.7745' +
    '&daily=wind_gusts_10m_max,precipitation_sum,weather_code&forecast_days=7&timezone=Atlantic%2FMadeira';

  const marineUrl =
    'https://marine-api.open-meteo.com/v1/marine?latitude=32.64&longitude=-16.91' +
    '&current=sea_surface_temperature,wave_height&timezone=Atlantic%2FMadeira';

  const ipmaWarningsUrl = 'https://api.ipma.pt/open-data/forecast/warnings/warnings_www.json';
  const ipmaObsUrl = 'https://api.ipma.pt/open-data/observation/meteorology/stations/observations.json';

  const [funchalRes, mountainRes, airportRes, marineRes, warningsRes, ipmaObsRes] = await Promise.allSettled([
    fetchJsonWithTimeout(funchalUrl),
    fetchJsonWithTimeout(mountainUrl),
    fetchJsonWithTimeout(airportUrl),
    fetchJsonWithTimeout(marineUrl),
    fetchJsonWithTimeout(ipmaWarningsUrl),
    fetchJsonWithTimeout(ipmaObsUrl),
  ]);

  if (funchalRes.status !== 'fulfilled' && mountainRes.status !== 'fulfilled') {
    const fb = getFallbackMadeiraToday();
    cache = { expiresAt: Date.now() + 60_000, data: fb };
    return fb;
  }

  sourcesUsed.push('Open-Meteo Point & Marine');

  // Parse IPMA Madeira Warnings (MCS = South Coast, MCN = North Coast, MRM = Mountains)
  const warnings: IpmaWarning[] = [];
  if (warningsRes.status === 'fulfilled' && Array.isArray(warningsRes.value)) {
    sourcesUsed.push('IPMA Warnings');
    const madeiraAreas = new Set(['MCS', 'MCN', 'MRM', 'MPS']);
    for (const w of warningsRes.value as Array<Record<string, unknown>>) {
      const area = String(w.idAreaAviso ?? '');
      const level = String(w.awarenessLevelID ?? 'green');
      if (madeiraAreas.has(area) && level !== 'green') {
        warnings.push({
          area,
          type: String(w.awarenessTypeName ?? 'Weather'),
          level,
          text: String(w.text ?? ''),
          endTime: String(w.endTime ?? ''),
        });
      }
    }
  }

  // Optional IPMA ground station override for Funchal (1210971) & Pico do Arieiro (1210975 / 1210978)
  let ipmaFunchalTemp: number | null = null;
  let ipmaArieiroTemp: number | null = null;
  if (ipmaObsRes.status === 'fulfilled' && ipmaObsRes.value && typeof ipmaObsRes.value === 'object') {
    const obsMap = ipmaObsRes.value as Record<string, Record<string, Record<string, unknown>>>;
    const timestamps = Object.keys(obsMap).sort();
    const latestKey = timestamps[timestamps.length - 1];
    if (latestKey && obsMap[latestKey]) {
      const latest = obsMap[latestKey];
      const fStation = latest['1210971'];
      const mStation = latest['1210975'] || latest['1210978'];
      if (fStation && typeof fStation.temperatura === 'number' && fStation.temperatura > -40) {
        ipmaFunchalTemp = Math.round(fStation.temperatura);
        sourcesUsed.push('IPMA Stations');
      }
      if (mStation && typeof mStation.temperatura === 'number' && mStation.temperatura > -40) {
        ipmaArieiroTemp = Math.round(mStation.temperatura);
      }
    }
  }

  const fData = funchalRes.status === 'fulfilled' ? (funchalRes.value as Record<string, Record<string, unknown>>) : {};
  const mData = mountainRes.status === 'fulfilled' ? (mountainRes.value as Record<string, Record<string, unknown>>) : {};
  const aData = airportRes.status === 'fulfilled' ? (airportRes.value as Record<string, Record<string, unknown>>) : {};
  const marData = marineRes.status === 'fulfilled' ? (marineRes.value as Record<string, Record<string, unknown>>) : {};

  const fCur = (fData.current ?? {}) as Record<string, unknown>;
  const fDaily = (fData.daily ?? {}) as Record<string, unknown>;
  const mCur = (mData.current ?? {}) as Record<string, unknown>;
  const mDaily = (mData.daily ?? {}) as Record<string, unknown>;
  const aDaily = (aData.daily ?? {}) as Record<string, unknown>;
  const marCur = (marData.current ?? {}) as Record<string, unknown>;

  const coastTemp = ipmaFunchalTemp ?? round1(fCur.temperature_2m, 20);
  const coastFeels = round1(fCur.apparent_temperature, coastTemp - 1);
  const coastHum = round1(fCur.relative_humidity_2m, 68);
  const coastWind = round1(fCur.wind_speed_10m, 14);
  const coastRainPast = sumSlice(fDaily.precipitation_sum, 0, 7);
  const coastRainNext = sumSlice(fDaily.precipitation_sum, 7, 14);

  const mTemp = ipmaArieiroTemp ?? round1(mCur.temperature_2m, 8);
  const mFeels = round1(mCur.apparent_temperature, mTemp - 3);
  const mHum = round1(mCur.relative_humidity_2m, 78);
  const mWind = round1(mCur.wind_speed_10m, 18);
  const mRainPast = sumSlice(mDaily.precipitation_sum, 0, 7);
  const mRainNext = sumSlice(mDaily.precipitation_sum, 7, 14);

  const oceanTemp = round1(marCur.sea_surface_temperature, 19);
  const waveHeight = Number.isFinite(Number(marCur.wave_height)) ? Math.round(Number(marCur.wave_height) * 10) / 10 : 1.1;

  const hasRedWarning = warnings.some(w => w.level === 'red');
  const airportDates = Array.isArray(aDaily.time) ? (aDaily.time as string[]) : [];
  const airportGusts = Array.isArray(aDaily.wind_gusts_10m_max) ? (aDaily.wind_gusts_10m_max as number[]) : [];
  const airportRain = Array.isArray(aDaily.precipitation_sum) ? (aDaily.precipitation_sum as number[]) : [];
  const airportCodes = Array.isArray(aDaily.weather_code) ? (aDaily.weather_code as number[]) : [];

  const airportDays: AirportDayForecast[] = (airportDates.length ? airportDates : getFallbackMadeiraToday().airport.days.map(d => d.date)).slice(0, 7).map((date, idx) => {
    const kmh = round1(airportGusts[idx], 24);
    const code = round1(airportCodes[idx], 1);
    const rain = round1(airportRain[idx], 0);
    return {
      date,
      windKmh: kmh,
      windKnots: Math.round(kmh * 0.539957),
      rainMm: rain,
      weatherCode: code,
      level: classifyAirportDay(kmh, code, idx === 0 && hasRedWarning),
    };
  });

  // Dynamic Wardrobe Ratio
  let summerPct = 50;
  if (coastTemp >= 24 && mRainPast < 15 && mRainNext < 15) summerPct = 80;
  else if (coastTemp >= 21 && mRainPast < 25) summerPct = 65;
  else if (mRainPast >= 40 || mRainNext >= 30 || coastTemp <= 17) summerPct = 25;
  const winterPct = 100 - summerPct;

  // Dynamic Weather Animation Mode (respects actual Madeira day/night & cloud cover)
  const fCode = round1(fCur.weather_code, 1);
  const mCode = round1(mCur.weather_code, 1);
  const isDay = fCur.is_day === 1;
  const cloudCover = round1(fCur.cloud_cover, 30);
  let animMode: WeatherAnimMode = isDay ? 'sun' : 'night';
  if (hasRedWarning || fCode >= 95 || mCode >= 95 || airportDays[0]?.level === 'danger') {
    animMode = 'storm';
  } else if (fCode >= 51 || mCode >= 51) {
    animMode = 'waterfalls';
  } else if (mHum >= 88 || fCode === 45 || fCode === 48 || mCode === 45 || mCode === 48) {
    animMode = 'fog';
  } else if (mWind >= 30 || coastWind >= 28) {
    animMode = 'wind';
  } else if (!isDay) {
    animMode = 'night';
  } else if (cloudCover >= 65 || fCode === 3) {
    animMode = 'cloudy';
  }

  const data: MadeiraTodayData = {
    updatedAt: new Date().toISOString(),
    source: 'live',
    sourcesUsed: Array.from(new Set(sourcesUsed)),
    coast: {
      tempC: coastTemp,
      feelsLikeC: coastFeels,
      humidity: coastHum,
      windKmh: coastWind,
      rainPast7dMm: coastRainPast,
      rainNext7dMm: coastRainNext,
    },
    mountains: {
      tempC: mTemp,
      feelsLikeC: mFeels,
      humidity: mHum,
      windKmh: mWind,
      rainPast7dMm: mRainPast,
      rainNext7dMm: mRainNext,
    },
    ocean: { tempC: oceanTemp, waveHeightM: waveHeight },
    airport: { days: airportDays, warnings },
    wardrobe: { summerPct, winterPct },
    animMode,
  };

  cache = { expiresAt: Date.now() + CACHE_TTL_MS, data };
  return data;
}
