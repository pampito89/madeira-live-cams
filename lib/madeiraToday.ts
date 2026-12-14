import points from './mapPoints.json';
import { liquidRain, type Hourly } from './cloudForecast';
import type { WeatherAnimMode } from '../components/WeatherAtmosphereCanvas';

export type AirportRiskLevel = 'ok' | 'mod' | 'hard' | 'danger';

export type AirportHourForecast = {
  time: string;
  date: string;
  hour: number;
  windKmh: number;
  gustKmh: number;
  weatherCode: number;
  level: AirportRiskLevel;
};

export type AirportDayForecast = {
  date: string;
  windKnots: number;
  windKmh: number;
  sustainedMaxKmh: number;
  peakHour: string;
  windyHours: number;
  windyWindow: string | null;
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
  islandRain: IslandRain;
  coast: {
    tempC: number;
    feelsLikeC: number;
    humidity: number;
    windKmh: number;
    rainPast7dMm: number | null;
    rainNext7dMm: number | null;
  };
  mountains: {
    tempC: number;
    feelsLikeC: number;
    humidity: number;
    windKmh: number;
    rainPast7dMm: number | null;
    rainNext7dMm: number | null;
  };
  ocean: {
    tempC: number;
    waveHeightM: number;
  };
  airport: {
    days: AirportDayForecast[];
    hourly: AirportHourForecast[];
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

// Each Open-Meteo amount belongs to the hour ending at its timestamp.
function rainWeek(data: Record<string, unknown> | undefined, start: number): number | null {
  const hourly = data as Hourly | undefined;
  if (!hourly || hourly.time?.length !== 336) return null;
  let total = 0;
  for (let i = start; i < start + 168; i++) {
    const mm = liquidRain(hourly, i);
    if (mm === null || mm < 0) return null;
    total += mm;
  }
  return Math.round(total * 100) / 100;
}

type Region = 'north' | 'east' | 'south' | 'mountains' | 'southwest' | 'northwest' | 'island';
type RainRow = { region: Region; place?: string; past: number | null; next: number | null };
type IslandRain = RainRow[];
const noRainData: IslandRain = [];
const land = points.filter(p => Number(p[3]) > 0);

// Match map locations by name, including the stations that share a town.
const districts: Record<string, Region> = {
  'Porto Moniz': 'northwest', 'Lombo da Terça': 'northwest',
  'São Vicente': 'north', Santana: 'north', 'S. Jorge, Santana': 'north',
  Machico: 'east', 'S. Lourenço': 'east', 'Santa Catarina (Aeródromo)': 'east', 'Santo da Serra': 'east',
  'Pico do Arieiro': 'mountains', 'Pico do Areeiro': 'mountains', Areeiro: 'mountains',
  'Bica da Cana': 'mountains', 'Pico Alto': 'mountains',
  Funchal: 'south', 'Funchal, Lido': 'south', Monte: 'south', Cancela: 'south',
  'Quinta Grande': 'south', 'Ponta do Sol/Lugar de Baixo': 'southwest',
  'Prazeres (Calheta)': 'southwest', Calheta: 'southwest',
};

export function regionalRain(past: (number | null)[], next: (number | null)[]): IslandRain {
  if (past.length !== land.length || next.length !== land.length) return [];
  if (past.every(v => v === null) && next.every(v => v === null)) return [];
  const all = land.map((_, i) => i);
  const wet = all.filter(i => (past[i] ?? 0) > 0 || (next[i] ?? 0) > 0);
  const everywhere = (week: (number | null)[]) => week.every(v => v !== null && v > 0);
  const uniform = (week: (number | null)[]) => everywhere(week) || week.every(v => v === 0);
  const peak = (values: (number | null)[], ids: number[]) =>
    ids.some(i => values[i] === null) ? null : Math.max(...ids.map(i => values[i] as number));
  if (uniform(past) && uniform(next)) {
    return [{ region: 'island', past: peak(past, all), next: peak(next, all) }];
  }
  const groups = new Map<string, { region: Region; ids: number[] }>();
  for (const i of all) {
    const name = String(land[i][0]);
    let region = name === 'Calheta' && Number(land[i][1]) > 32.8 ? 'northwest' : districts[name];
    if (!region) return [];
    if (wet.length > 4) {
      if (region === 'northwest') region = 'north';
      if (region === 'southwest') region = 'south';
    }
    const key = wet.length <= 2 && !past.includes(null) && !next.includes(null) ? name : region;
    const group = groups.get(key) ?? { region, ids: [] as number[] };
    group.ids.push(i);
    groups.set(key, group);
  }
  const result: RainRow[] = [];
  for (const { region, ids } of Array.from(groups.values())) {
    const names = new Set(ids.filter(i => wet.includes(i)).map(i => String(land[i][0]).split('/')[0]));
    const before = peak(past, ids), after = peak(next, ids);
    if (before === 0 && after === 0) continue;
    const place = names.size === 1 && before !== null && after !== null ? Array.from(names)[0] : null;
    result.push({ region, ...(place ? { place } : {}), past: before, next: after });
  }
  return result.sort((a, b) => (b.next ?? -1) - (a.next ?? -1) || (b.past ?? -1) - (a.past ?? -1));
}

let islandCache: { hour: number; pending: Promise<IslandRain> } | undefined;

function islandForecast(query: string): Promise<IslandRain> {
  const hour = Math.floor(Date.now() / 3600000);
  if (islandCache?.hour === hour) return islandCache.pending;
  const params = new URLSearchParams({
    latitude: land.map(p => p[1]).join(','),
    longitude: land.map(p => p[2]).join(','),
    elevation: land.map(p => p[3]).join(','),
  });
  const pending = fetchJsonWithTimeout('https://api.open-meteo.com/v1/forecast?' + params + query)
    .then(rows => {
      if (!Array.isArray(rows) || rows.length !== land.length) {
        throw new Error('Incomplete island forecast');
      }
      return regionalRain(rows.map(r => rainWeek(r?.hourly, 0)), rows.map(r => rainWeek(r?.hourly, 168)));
    }).catch(() => {
      if (islandCache?.hour === hour) islandCache = undefined;
      return noRainData;
    });
  islandCache = { hour, pending };
  return pending;
}

function round1(value: unknown, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function classifyAirportWind(gustKmh: number, weatherCode: number, hasSevereWarning = false): AirportRiskLevel {
  const isStormCode = weatherCode >= 95;
  if (hasSevereWarning || isStormCode || gustKmh >= 60) return 'danger';
  if (gustKmh >= 45) return 'hard';
  if (gustKmh >= 30) return 'mod';
  return 'ok';
}

function formatWindyWindow(hours: AirportHourForecast[]): string | null {
  const elevated = hours.filter(h => h.level !== 'ok').map(h => h.hour);
  if (elevated.length === 0) return null;

  const segments: Array<[number, number]> = [];
  let start = elevated[0];
  let end = elevated[0];
  for (let i = 1; i < elevated.length; i++) {
    if (elevated[i] <= end + 2) {
      end = elevated[i];
    } else {
      segments.push([start, end]);
      start = elevated[i];
      end = elevated[i];
    }
  }
  segments.push([start, end]);

  return segments
    .slice(0, 2)
    .map(([s, e]) => `${pad2(s)}:00–${e + 1 >= 24 ? '24:00' : `${pad2(e + 1)}:00`}`)
    .join(', ');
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
  return {
    updatedAt: today.toISOString(),
    source: 'fallback',
    islandRain: noRainData,
    sourcesUsed: ['Open-Meteo', 'IPMA'],
    coast: { tempC: 20, feelsLikeC: 19, humidity: 68, windKmh: 14, rainPast7dMm: null, rainNext7dMm: null },
    mountains: { tempC: 8, feelsLikeC: 4, humidity: 78, windKmh: 18, rainPast7dMm: null, rainNext7dMm: null },
    ocean: { tempC: 19, waveHeightM: 1.1 },
    airport: { days: [], hourly: [], warnings: [] },
    wardrobe: { summerPct: 50, winterPct: 50 },
    animMode: isMadeiraNightFallback(today) ? 'night' : 'sun',
  };
}

export async function getMadeiraTodayData(): Promise<MadeiraTodayData> {
  if (cache && Date.now() < cache.expiresAt) {
    return cache.data;
  }

  const sourcesUsed: string[] = [];

  // 167 earlier timestamps plus the current hour end, then 168 future ends.
  const rainQuery = '&hourly=precipitation,snowfall,rain,showers&past_hours=167&forecast_hours=169&timezone=GMT';
  const funchalUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.6506&longitude=-16.9087' +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day,cloud_cover' +
    rainQuery;

  const mountainUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.735&longitude=-16.928&elevation=1818' +
    '&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code' +
    rainQuery;

  const airportUrl =
    'https://api.open-meteo.com/v1/forecast?latitude=32.6933&longitude=-16.7745' +
    '&daily=wind_gusts_10m_max,wind_speed_10m_max,precipitation_sum,weather_code' +
    '&hourly=wind_speed_10m,wind_gusts_10m,weather_code' +
    '&wind_speed_unit=kmh&forecast_days=7&timezone=Atlantic%2FMadeira';

  const marineUrl =
    'https://marine-api.open-meteo.com/v1/marine?latitude=32.64&longitude=-16.91' +
    '&current=sea_surface_temperature,wave_height&timezone=Atlantic%2FMadeira';

  const ipmaWarningsUrl = 'https://api.ipma.pt/open-data/forecast/warnings/warnings_www.json';
  const ipmaObsUrl = 'https://api.ipma.pt/open-data/observation/meteorology/stations/observations.json';

  const [islandRes, funchalRes, mountainRes, airportRes, marineRes, warningsRes, ipmaObsRes] = await Promise.allSettled([
    islandForecast(rainQuery),
    fetchJsonWithTimeout(funchalUrl),
    fetchJsonWithTimeout(mountainUrl),
    fetchJsonWithTimeout(airportUrl),
    fetchJsonWithTimeout(marineUrl),
    fetchJsonWithTimeout(ipmaWarningsUrl),
    fetchJsonWithTimeout(ipmaObsUrl),
  ]);

  const islandRain = islandRes.status === 'fulfilled' ? islandRes.value : noRainData;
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
  const mCur = (mData.current ?? {}) as Record<string, unknown>;
  const aDaily = (aData.daily ?? {}) as Record<string, unknown>;
  const aHourly = (aData.hourly ?? {}) as Record<string, unknown>;
  const marCur = (marData.current ?? {}) as Record<string, unknown>;

  const coastTemp = ipmaFunchalTemp ?? round1(fCur.temperature_2m, 20);
  const coastFeels = round1(fCur.apparent_temperature, coastTemp - 1);
  const coastHum = round1(fCur.relative_humidity_2m, 68);
  const coastWind = round1(fCur.wind_speed_10m, 14);
  const coastRainPast = rainWeek(fData.hourly, 0);
  const coastRainNext = rainWeek(fData.hourly, 168);

  const mTemp = ipmaArieiroTemp ?? round1(mCur.temperature_2m, 8);
  const mFeels = round1(mCur.apparent_temperature, mTemp - 3);
  const mHum = round1(mCur.relative_humidity_2m, 78);
  const mWind = round1(mCur.wind_speed_10m, 18);
  const mRainPast = rainWeek(mData.hourly, 0);
  const mRainNext = rainWeek(mData.hourly, 168);

  const oceanTemp = round1(marCur.sea_surface_temperature, 19);
  const waveHeight = Number.isFinite(Number(marCur.wave_height)) ? Math.round(Number(marCur.wave_height) * 10) / 10 : 1.1;

  const hasRedWarning = warnings.some(w => w.level === 'red');
  const airportDates: unknown[] = Array.isArray(aDaily.time) ? aDaily.time : [];
  const airportGusts: unknown[] = Array.isArray(aDaily.wind_gusts_10m_max) ? aDaily.wind_gusts_10m_max : [];
  const airportSustained: unknown[] = Array.isArray(aDaily.wind_speed_10m_max) ? aDaily.wind_speed_10m_max : [];
  const airportRain = Array.isArray(aDaily.precipitation_sum) ? aDaily.precipitation_sum : [];
  const airportCodes = Array.isArray(aDaily.weather_code) ? aDaily.weather_code : [];

  const hourlyTimes: unknown[] = Array.isArray(aHourly.time) ? aHourly.time : [];
  const hourlyWinds: unknown[] = Array.isArray(aHourly.wind_speed_10m) ? aHourly.wind_speed_10m : [];
  const hourlyGusts: unknown[] = Array.isArray(aHourly.wind_gusts_10m) ? aHourly.wind_gusts_10m : [];
  const hourlyCodes: unknown[] = Array.isArray(aHourly.weather_code) ? aHourly.weather_code : [];

  const validDateSet = new Set(
    airportDates
      .slice(0, 7)
      .filter((d): d is string => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(Date.parse(d))),
  );

  const airportHourly: AirportHourForecast[] = [];
  for (let i = 0; i < hourlyTimes.length; i++) {
    const time = hourlyTimes[i];
    if (typeof time !== 'string' || time.length < 13) continue;
    const date = time.slice(0, 10);
    if (!validDateSet.has(date)) continue;
    const hour = Number.parseInt(time.slice(11, 13), 10);
    if (!Number.isFinite(hour) || hour < 0 || hour > 23) continue;
    const gustRaw = hourlyGusts[i];
    if (typeof gustRaw !== 'number' || !Number.isFinite(gustRaw) || gustRaw < 0) continue;
    const gustKmh = Math.round(gustRaw);
    const windRaw = hourlyWinds[i];
    const windKmh =
      typeof windRaw === 'number' && Number.isFinite(windRaw) && windRaw >= 0
        ? Math.min(gustKmh, Math.round(windRaw))
        : Math.round(gustKmh * 0.65);
    const weatherCode = round1(hourlyCodes[i], 1);
    airportHourly.push({
      time,
      date,
      hour,
      windKmh,
      gustKmh,
      weatherCode,
      level: classifyAirportWind(gustKmh, weatherCode, false),
    });
  }

  const hourlyByDate = new Map<string, AirportHourForecast[]>();
  for (const item of airportHourly) {
    const bucket = hourlyByDate.get(item.date);
    if (bucket) bucket.push(item);
    else hourlyByDate.set(item.date, [item]);
  }

  const airportDays = airportDates.slice(0, 7).flatMap((date, idx): AirportDayForecast[] => {
    const gust = airportGusts[idx];
    // Missing gusts are not calm conditions. Keep genuine zero readings.
    if (
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(date)) ||
      typeof gust !== 'number' ||
      !Number.isFinite(gust) ||
      gust < 0
    ) {
      return [];
    }
    const dayHours = hourlyByDate.get(date) ?? [];
    const peakEntry = dayHours.reduce<AirportHourForecast | null>(
      (best, cur) => (!best || cur.gustKmh > best.gustKmh ? cur : best),
      null,
    );
    const kmh = Math.max(Math.round(gust), peakEntry?.gustKmh ?? 0);
    const sustainedFromHours = dayHours.reduce((m, cur) => Math.max(m, cur.windKmh), 0);
    const sustainedMaxKmh = Math.max(
      round1(airportSustained[idx], sustainedFromHours || Math.round(kmh * 0.65)),
      sustainedFromHours,
    );
    const code = round1(airportCodes[idx], peakEntry?.weatherCode ?? 1);
    const rain = round1(airportRain[idx], 0);
    const peakHour = peakEntry ? `${pad2(peakEntry.hour)}:00` : '14:00';
    return [{
      date,
      windKmh: kmh,
      windKnots: Math.round(kmh * 0.539957),
      sustainedMaxKmh,
      peakHour,
      windyHours: dayHours.filter(h => h.level !== 'ok').length,
      windyWindow: formatWindyWindow(dayHours),
      rainMm: rain,
      weatherCode: code,
      level: classifyAirportWind(kmh, code, idx === 0 && hasRedWarning),
    }];
  });
  const airport = { days: airportDays, hourly: airportHourly, warnings };
  if (funchalRes.status !== 'fulfilled' && mountainRes.status !== 'fulfilled') {
    const fb = { ...getFallbackMadeiraToday(), airport, islandRain };
    cache = { expiresAt: Date.now() + 60_000, data: fb };
    return fb;
  }
  // Dynamic Wardrobe Ratio
  let summerPct = 50;
  if (mRainPast !== null && mRainNext !== null && coastTemp >= 24 && mRainPast < 15 && mRainNext < 15) summerPct = 80;
  else if (mRainPast !== null && coastTemp >= 21 && mRainPast < 25) summerPct = 65;
  else if ((mRainPast ?? 0) >= 40 || (mRainNext ?? 0) >= 30 || coastTemp <= 17) summerPct = 25;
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
    islandRain,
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
    airport,
    wardrobe: { summerPct, winterPct },
    animMode,
  };

  cache = { expiresAt: Date.now() + CACHE_TTL_MS, data };
  return data;
}
