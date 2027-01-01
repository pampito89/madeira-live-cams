import { packingGuide, stationData, reading, type DailyRow, type Packing, type Observations } from './packing';
import points from './mapPoints.json';
import { liquidRain, type Hourly } from './cloudForecast';
import type { WeatherAnimMode } from '../components/WeatherAtmosphereCanvas';
import {
  assessLpmaWind,
  maxRiskLevel,
  type AirportRiskLevel,
  type AirportWindSector,
} from './lpmaWindLimits';

export type { AirportRiskLevel, AirportWindSector };

export type AirportHourForecast = {
  time: string;
  date: string;
  hour: number;
  windKmh: number;
  gustKmh: number;
  windDirDeg: number | null;
  windDirMagDeg: number | null;
  sector: AirportWindSector;
  limitMeanKmh: number;
  limitGustKmh: number;
  limitRatio: number;
  mandatoryAip: boolean;
  weatherCode: number;
  level: AirportRiskLevel;
};

export type AirportDayForecast = {
  date: string;
  windKnots: number;
  windKmh: number;
  sustainedMaxKmh: number;
  peakHour: string;
  peakWindDirDeg: number | null;
  peakWindDirMagDeg: number | null;
  peakSector: AirportWindSector;
  peakLimitMeanKmh: number;
  peakLimitGustKmh: number;
  peakLimitRatio: number;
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
    tempC: number | null;
    feelsLikeC: number | null;
    humidity: number | null;
    windKmh: number | null;
    rainPast7dMm: number | null;
    rainNext7dMm: number | null;
  };
  mountains: {
    tempC: number | null;
    feelsLikeC: number | null;
    humidity: number | null;
    windKmh: number | null;
    rainPast7dMm: number | null;
    rainNext7dMm: number | null;
  };
  ocean: {
    tempC: number | null;
    waveHeightM: number | null;
  };
  airport: {
    days: AirportDayForecast[];
    hourly: AirportHourForecast[];
    warnings: IpmaWarning[];
  };
  packing: Packing;
  animMode: WeatherAnimMode;
};

type CachedEntry = { expiresAt: number; data: MadeiraTodayData };
let cache: CachedEntry | null = null;
let pendingMadeiraToday: Promise<MadeiraTodayData> | null = null;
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

type Region = 'north' | 'east' | 'south' | 'mountains';
type IslandRain = Record<Region, number | null>;
const noRainData: IslandRain = { north: null, east: null, south: null, mountains: null };
const land = points.filter(p => Number(p[3]) > 0);

// Match map locations by name, including the stations that share a town.
const districts: Record<string, Region> = {
  'Porto Moniz': 'north', 'Lombo da Terça': 'north',
  'São Vicente': 'north', Santana: 'north', 'S. Jorge, Santana': 'north',
  Machico: 'east', 'S. Lourenço': 'east', 'Santa Catarina (Aeródromo)': 'east', 'Santo da Serra': 'east',
  'Pico do Arieiro': 'mountains', 'Pico do Areeiro': 'mountains', Areeiro: 'mountains',
  'Bica da Cana': 'mountains', 'Pico Alto': 'mountains',
  Funchal: 'south', 'Funchal, Lido': 'south', Monte: 'south', Cancela: 'south',
  'Quinta Grande': 'south', 'Ponta do Sol/Lugar de Baixo': 'south',
  'Prazeres (Calheta)': 'south', Calheta: 'south',
};

function regionFor(name: string | number, lat: string | number): Region {
  return name === 'Calheta' && Number(lat) > 32.8 ? 'north' : districts[String(name)];
}

// Largest point total in each region for the next local calendar day.
export function regionalRain(amounts: (number | null)[]): IslandRain {
  if (amounts.length !== land.length) return noRainData;
  const result = { ...noRainData };
  const missing = new Set<Region>();
  land.forEach(([name, lat], i) => {
    const region = regionFor(name,lat);
    const mm = amounts[i];
    if (mm == null || !Number.isFinite(mm) || mm < 0) missing.add(region);
    else result[region] = Math.max(result[region] ?? 0, mm);
  });
  missing.forEach(region => { result[region] = null; });
  return result;
}

let islandCache: { hour: number; pending: Promise<DailyRow[]> } | undefined;

function islandForecast(): Promise<DailyRow[]> {
  const hour = Math.floor(Date.now() / 3600000);
  if (islandCache?.hour === hour) return islandCache.pending;
  const params = new URLSearchParams({
    current: 'temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day,cloud_cover',
    daily: 'precipitation_sum,temperature_2m_max,apparent_temperature_min,wind_speed_10m_max,uv_index_max,sunshine_duration,relative_humidity_2m_max',
    forecast_days: '7',
    timezone: 'Atlantic/Madeira',
    latitude: land.map(p => p[1]).join(','),
    longitude: land.map(p => p[2]).join(','),
    elevation: land.map(p => p[3]).join(','),
  });
  const pending = fetchJsonWithTimeout('https://api.open-meteo.com/v1/forecast?' + params)
    .then(rows => {
      if (!Array.isArray(rows) || rows.length !== land.length) {
        throw new Error('Incomplete island forecast');
      }
      return rows as DailyRow[];
    }).catch(() => {
      if (islandCache?.hour === hour) islandCache = undefined;
      return [] as DailyRow[];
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

export function classifyAirportWind(
  gustKmh: number,
  weatherCode: number,
  hasSevereWarning = false,
  windKmh?: number | null,
  windDirTrueDeg?: number | null,
): AirportRiskLevel {
  return assessLpmaWind({
    windKmh,
    gustKmh,
    windDirTrueDeg,
    weatherCode,
    hasSevereWarning,
  }).level;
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
    sourcesUsed: [],
    coast: { tempC: null, feelsLikeC: null, humidity: null, windKmh: null, rainPast7dMm: null, rainNext7dMm: null },
    mountains: { tempC: null, feelsLikeC: null, humidity: null, windKmh: null, rainPast7dMm: null, rainNext7dMm: null },
    ocean: { tempC: null, waveHeightM: null },
    airport: { days: [], hourly: [], warnings: [] },
    packing: packingGuide(),
    animMode: isMadeiraNightFallback(today) ? 'night' : 'sun',
  };
}

// The public IPMA feed covers only 24 hours. Retain the last week of station
// rows across refreshes and merge by UTC hour, never counting overlaps twice.
let history: Observations = {};
async function mergeStationHistory(raw: Observations): Promise<Observations> {
  const cutoff = Date.now() - 171 * 3600000;
  const ids = ['1210970','1210972','1210973','1210974','1200522'];
  const incoming: Observations = {};
  for (const [time,row] of Object.entries(raw)) {
    if (!row || !/^\d{4}-\d\d-\d\dT\d\d:00$/.test(time) || Date.parse(time+'Z') < cutoff) continue;
    incoming[time] = {};
    for (const id of ids) {
      if (!row[id]) continue;
      const { precAcumulada, temperatura } = row[id];
      incoming[time][id] = { precAcumulada, temperatura };
    }
  }
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    try {
      const { Redis } = await import('@upstash/redis');
      const redis = Redis.fromEnv();
      const key = 'madeira:packing:stations:v1';
      const stored = await redis.get<Observations>(key);
      if (stored) history = { ...stored, ...history };
      merge();
      if (Object.keys(incoming).length) await redis.set(key, history, { ex: 8 * 86400 });
      return history;
    } catch { /* Continue with available local observations. */ }
  }
  merge();
  return history;

  function merge() {
    for (const time of Object.keys(history)) if (Date.parse(time+'Z') < cutoff) delete history[time];
    for (const [time,row] of Object.entries(incoming)) history[time] = { ...history[time], ...row };
  }
}

export async function getMadeiraTodayData(): Promise<MadeiraTodayData> {
  if (cache && Date.now() < cache.expiresAt) {
    return cache.data;
  }
  if (!pendingMadeiraToday) {
    pendingMadeiraToday = fetchMadeiraTodayData().finally(() => {
      pendingMadeiraToday = null;
    });
  }
  return pendingMadeiraToday;
}

async function fetchMadeiraTodayData(): Promise<MadeiraTodayData> {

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
    'https://api.open-meteo.com/v1/forecast?latitude=32.6933&longitude=-16.7745&elevation=58' +
    '&daily=wind_gusts_10m_max,wind_speed_10m_max,wind_direction_10m_dominant,precipitation_sum,weather_code' +
    '&hourly=wind_speed_10m,wind_gusts_10m,wind_direction_10m,weather_code' +
    '&wind_speed_unit=kmh&forecast_days=7&timezone=Atlantic%2FMadeira';

  const marineUrl =
    'https://marine-api.open-meteo.com/v1/marine?latitude=32.64&longitude=-16.91' +
    '&current=sea_surface_temperature,wave_height&timezone=Atlantic%2FMadeira';

  const ipmaWarningsUrl = 'https://api.ipma.pt/open-data/forecast/warnings/warnings_www.json';
  const ipmaObsUrl = 'https://api.ipma.pt/open-data/observation/meteorology/stations/observations.json';

  const [islandRes, funchalRes, mountainRes, airportRes, marineRes, warningsRes, ipmaObsRes] = await Promise.allSettled([
    islandForecast(),
    fetchJsonWithTimeout(funchalUrl),
    fetchJsonWithTimeout(mountainUrl),
    fetchJsonWithTimeout(airportUrl),
    fetchJsonWithTimeout(marineUrl),
    fetchJsonWithTimeout(ipmaWarningsUrl),
    fetchJsonWithTimeout(ipmaObsUrl),
  ]);

  const rows = islandRes.status === 'fulfilled' ? islandRes.value : [];
  const islandRain = regionalRain(rows.map(r => {
    const daily = r?.daily?.precipitation_sum;
    return Array.isArray(daily) ? reading(daily[1]) : null;
  }));
  if (rows.length || funchalRes.status === 'fulfilled' || mountainRes.status === 'fulfilled') sourcesUsed.push('Open-Meteo');
  const wetAreas = new Map<string, [string, string]>();
  const utc = (value: unknown) => Date.parse(String(value).replace(/(T\d\d:\d\d(:\d\d)?)$/, '$1Z'));

  // Parse IPMA Madeira Warnings (MCS = South Coast, MCN = North Coast, MRM = Mountains)
  const warnings: IpmaWarning[] = [];
  if (warningsRes.status === 'fulfilled' && Array.isArray(warningsRes.value)) {
    sourcesUsed.push('IPMA Warnings');
    const madeiraAreas = new Set(['MCS', 'MCN', 'MRM', 'MPS']);
    for (const w of warningsRes.value as Array<Record<string, unknown>>) {
      const area = String(w.idAreaAviso ?? '');
      const level = String(w.awarenessLevelID ?? 'green');
      if (madeiraAreas.has(area) && level !== 'green') {
        const start = utc(w.startTime), end = utc(w.endTime);
        if (area !== 'MPS' && /precipita|chuva/i.test(String(w.awarenessTypeName)) &&
            end > Date.now() && start < end && start < Date.now() + 7 * 86400000) {
          const previous = wetAreas.get(area);
          if (!previous || start < Date.parse(previous[0])) {
            wetAreas.set(area, [new Date(start).toISOString(), new Date(end).toISOString()]);
          }
        }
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

  const raw = ipmaObsRes.status === 'fulfilled' && ipmaObsRes.value && typeof ipmaObsRes.value === 'object'
    ? ipmaObsRes.value as Observations : {};
  const stations = stationData(await mergeStationHistory(raw));
  if (stations.funchal != null || stations.pico != null || stations.observations.length) sourcesUsed.push('IPMA Stations');

  const fData = funchalRes.status === 'fulfilled' ? (funchalRes.value as Record<string, Record<string, unknown>>) : {};
  const mData = mountainRes.status === 'fulfilled' ? (mountainRes.value as Record<string, Record<string, unknown>>) : {};
  const aData = airportRes.status === 'fulfilled' ? (airportRes.value as Record<string, Record<string, unknown>>) : {};
  const marData = marineRes.status === 'fulfilled' ? (marineRes.value as Record<string, Record<string, unknown>>) : {};

  const currentAt = (name: string) => rows[land.findIndex(point => point[0] === name)]?.current;
  const fCur = (fData.current ?? currentAt('Funchal') ?? {}) as Record<string, unknown>;
  const mCur = (mData.current ?? currentAt('Pico do Arieiro') ?? {}) as Record<string, unknown>;
  const aDaily = (aData.daily ?? {}) as Record<string, unknown>;
  const aHourly = (aData.hourly ?? {}) as Record<string, unknown>;
  const marCur = (marData.current ?? {}) as Record<string, unknown>;

  const packing = packingGuide(rows.map((row,i) => ({
    row, place: String(land[i][0]), region: regionFor(land[i][0], land[i][1]),
  })), stations.observations, marCur, wetAreas.size > 0, wetAreas.has('MRM'));
  if (wetAreas.size) packing.rainPeriod = Array.from(wetAreas.values()).sort((a,b) => a[0].localeCompare(b[0]))[0];
  const mountainPeriod = wetAreas.get('MRM');
  if (mountainPeriod) packing.mountainPeriod = mountainPeriod;
  if (packing.water != null || packing.waves != null) sourcesUsed.push('Open-Meteo Marine');
  const rounded = (n: number | null) => n == null ? null : Math.round(n) || 0;
  const coastTemp = stations.funchal ?? rounded(reading(fCur.temperature_2m, -40, 60));
  const coastFeels = rounded(reading(fCur.apparent_temperature, -80, 80));
  const coastHum = rounded(reading(fCur.relative_humidity_2m, 0, 100));
  const coastWind = rounded(reading(fCur.wind_speed_10m));
  const coastRainPast = rainWeek(fData.hourly, 0);
  const coastRainNext = rainWeek(fData.hourly, 168);

  const mTemp = stations.pico ?? rounded(reading(mCur.temperature_2m, -40, 60));
  const mFeels = rounded(reading(mCur.apparent_temperature, -80, 80));
  const mHum = rounded(reading(mCur.relative_humidity_2m, 0, 100));
  const mWind = rounded(reading(mCur.wind_speed_10m));
  const mRainPast = rainWeek(mData.hourly, 0);
  const mRainNext = rainWeek(mData.hourly, 168);

  const oceanTemp = rounded(packing.water);
  const waveHeight = packing.waves == null ? null : Math.round(packing.waves * 10) / 10;

  const hasRedWarning = warnings.some(w => w.level === 'red');
  const airportDates: unknown[] = Array.isArray(aDaily.time) ? aDaily.time : [];
  const airportGusts: unknown[] = Array.isArray(aDaily.wind_gusts_10m_max) ? aDaily.wind_gusts_10m_max : [];
  const airportSustained: unknown[] = Array.isArray(aDaily.wind_speed_10m_max) ? aDaily.wind_speed_10m_max : [];
  const airportDirs: unknown[] = Array.isArray(aDaily.wind_direction_10m_dominant) ? aDaily.wind_direction_10m_dominant : [];
  const airportRain = Array.isArray(aDaily.precipitation_sum) ? aDaily.precipitation_sum : [];
  const airportCodes = Array.isArray(aDaily.weather_code) ? aDaily.weather_code : [];

  const hourlyTimes: unknown[] = Array.isArray(aHourly.time) ? aHourly.time : [];
  const hourlyWinds: unknown[] = Array.isArray(aHourly.wind_speed_10m) ? aHourly.wind_speed_10m : [];
  const hourlyGusts: unknown[] = Array.isArray(aHourly.wind_gusts_10m) ? aHourly.wind_gusts_10m : [];
  const hourlyDirs: unknown[] = Array.isArray(aHourly.wind_direction_10m) ? aHourly.wind_direction_10m : [];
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
    const dirRaw = hourlyDirs[i];
    const windDirTrueDeg = typeof dirRaw === 'number' && Number.isFinite(dirRaw) ? dirRaw : null;
    const weatherCode = round1(hourlyCodes[i], 1);
    const assessment = assessLpmaWind({
      windKmh,
      gustKmh,
      windDirTrueDeg,
      weatherCode,
      hasSevereWarning: false,
    });
    airportHourly.push({
      time,
      date,
      hour,
      windKmh,
      gustKmh: assessment.effectiveGustKmh,
      windDirDeg: assessment.trueDeg,
      windDirMagDeg: assessment.magDeg,
      sector: assessment.sector,
      limitMeanKmh: assessment.limitMeanKmh,
      limitGustKmh: assessment.limitGustKmh,
      limitRatio: assessment.limitRatio,
      mandatoryAip: assessment.mandatoryAip,
      weatherCode,
      level: assessment.level,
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
    const criticalEntry = dayHours.reduce<AirportHourForecast | null>((best, cur) => {
      if (!best) return cur;
      if (cur.limitRatio !== best.limitRatio) return cur.limitRatio > best.limitRatio ? cur : best;
      return cur.gustKmh > best.gustKmh ? cur : best;
    }, null);
    const maxGustEntry = dayHours.reduce<AirportHourForecast | null>(
      (best, cur) => (!best || cur.gustKmh > best.gustKmh ? cur : best),
      null,
    );
    const dailyGust = Math.round(gust);
    const kmh = criticalEntry ? criticalEntry.gustKmh : Math.max(dailyGust, maxGustEntry?.gustKmh ?? 0);
    const sustainedFromHours = dayHours.reduce((m, cur) => Math.max(m, cur.windKmh), 0);
    const sustainedMaxKmh = Math.max(
      round1(airportSustained[idx], sustainedFromHours || Math.round(kmh * 0.65)),
      sustainedFromHours,
    );
    const code = round1(airportCodes[idx], criticalEntry?.weatherCode ?? 1);
    const rain = round1(airportRain[idx], 0);
    const peakHour = criticalEntry ? `${pad2(criticalEntry.hour)}:00` : '14:00';
    const dailyDirRaw = airportDirs[idx];
    const dailyDirTrueDeg = typeof dailyDirRaw === 'number' && Number.isFinite(dailyDirRaw) ? dailyDirRaw : null;
    const dailyAssessment = assessLpmaWind({
      windKmh: typeof airportSustained[idx] === 'number' ? Number(airportSustained[idx]) : null,
      gustKmh: dailyGust,
      windDirTrueDeg: dailyDirTrueDeg,
      weatherCode: code,
      hasSevereWarning: idx === 0 && hasRedWarning,
    });
    const level = criticalEntry
      ? maxRiskLevel(
          criticalEntry.level,
          idx === 0 && hasRedWarning || code >= 95 ? 'danger' : 'ok',
        )
      : dailyAssessment.level;
    return [{
      date,
      windKmh: kmh,
      windKnots: Math.round(kmh * 0.539957),
      sustainedMaxKmh,
      peakHour,
      peakWindDirDeg: criticalEntry ? criticalEntry.windDirDeg : dailyAssessment.trueDeg,
      peakWindDirMagDeg: criticalEntry ? criticalEntry.windDirMagDeg : dailyAssessment.magDeg,
      peakSector: criticalEntry ? criticalEntry.sector : dailyAssessment.sector,
      peakLimitMeanKmh: criticalEntry ? criticalEntry.limitMeanKmh : dailyAssessment.limitMeanKmh,
      peakLimitGustKmh: criticalEntry ? criticalEntry.limitGustKmh : dailyAssessment.limitGustKmh,
      peakLimitRatio: criticalEntry ? criticalEntry.limitRatio : dailyAssessment.limitRatio,
      windyHours: dayHours.filter(h => h.level !== 'ok').length,
      windyWindow: formatWindyWindow(dayHours),
      rainMm: rain,
      weatherCode: code,
      level,
    }];
  });
  const airport = { days: airportDays, hourly: airportHourly, warnings };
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
  } else if ((mHum ?? 0) >= 88 || fCode === 45 || fCode === 48 || mCode === 45 || mCode === 48) {
    animMode = 'fog';
  } else if ((mWind ?? 0) >= 30 || (coastWind ?? 0) >= 28) {
    animMode = 'wind';
  } else if (!isDay) {
    animMode = 'night';
  } else if (cloudCover >= 65 || fCode === 3) {
    animMode = 'cloudy';
  }

  const data: MadeiraTodayData = {
    updatedAt: new Date().toISOString(),
    source: coastTemp != null || mTemp != null ? 'live' : 'fallback',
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
    packing,
    animMode,
  };

  cache = { expiresAt: Date.now() + (data.source === 'live' && rows.length ? CACHE_TTL_MS : 60_000), data };
  return data;
}
