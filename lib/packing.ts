type Region = 'north' | 'east' | 'south' | 'mountains';
type WetPoint = { mm: number; wetDays: number; peakMm: number; place: string };
export type DailyRow = { current?: Record<string, unknown>; daily?: Record<string, unknown> };
export type Observations = Record<string, Record<string, Record<string, unknown>>>;
type Reading = { place: string; mm: number; hours: number; end: string };
export type Packing = {
  regions: Record<Region, WetPoint | null>;
  observations: Reading[];
  summerPct: number | null;
  coastHigh: number | null;
  feelsLow: number | null;
  windMax: number | null;
  humidityMax: number | null;
  uv: number | null;
  water: number | null;
  waves: number | null;
  sunnyDays: number | null;
  gaiters: boolean;
  jacket: boolean;
  warm: boolean;
  moreSwim: boolean;
  rainPeriod?: [string, string];
  mountainPeriod?: [string, string];
  rainWarning: boolean;
  mountainWarning: boolean;
};

const mountainStations: Record<string, string> = {
  '1210974': 'Pico do Areeiro', '1210973': 'Areeiro',
  '1210970': 'Bica da Cana', '1210972': 'Pico Alto',
};

export function reading(value: unknown, min = 0, max = Infinity) {
  return typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max ? value : null;
}

const hour = 3600000;
const round = (n: number) => Math.round(n * 100) / 100;

// IPMA timestamps are UTC. Reject sentinel values, stale readings and future timestamps.
export function stationData(raw: Observations, now = Date.now()) {
  const times = Object.keys(raw).filter(t => /^\d{4}-\d\d-\d\dT\d\d:00$/.test(t))
    .map(t => [Date.parse(t + 'Z'), raw[t]] as const)
    .filter(([t, row]) => row && t <= now && now - t < 171 * hour)
    .sort(([a],[b]) => b - a);
  const recent = times.filter(([t]) => now - t <= 3 * hour);
  function temperature(id: string) {
    for (const [,row] of recent) {
      const t = reading(row[id]?.temperatura, -40, 60);
      if (t != null) return Math.round(t);
    }
    return null;
  }
  const observations: Reading[] = [];
  for (const [id, place] of Object.entries(mountainStations)) {
    let mm = 0, hours = 0, end = 0;
    for (const [t,row] of times) {
      const amount = reading(row[id]?.precAcumulada);
      if (!hours && amount == null) continue;
      if (!hours) end = t;
      if (now - end > 3 * hour || amount == null || hours === 168 || t !== end - hours * hour) break;
      mm += amount;
      hours++;
    }
    if (hours) observations.push({place, mm: round(mm), hours, end: new Date(end).toISOString()});
  }
  return { observations, funchal: temperature('1200522'), pico: temperature('1210974') };
}

function week(row: DailyRow | undefined, key: string, min = 0, max = Infinity): number[] | null {
  const values = row?.daily?.[key];
  if (!Array.isArray(values) || values.length !== 7 || values.some(v => reading(v,min,max) == null)) return null;
  return values;
}

type ForecastPoint = { place: string; region: Region; row: DailyRow };
export function packingGuide(points: ForecastPoint[] = [], observations: Reading[] = [],
  marine: Record<string,unknown> = {}, rainWarning = false, mountainWarning = false): Packing {
  const regions: Packing['regions'] = { north:null, east:null, south:null, mountains:null };
  const missing = new Set<Region>();
  for (const {place,region,row} of points) {
    const rain = week(row, 'precipitation_sum');
    if (!rain) { missing.add(region); continue; }
    const mm = round(rain.reduce((sum,n) => sum+n, 0));
    const wetDays = rain.filter(n => n >= 1).length;
    const peakMm = Math.max(...rain);
    if (!regions[region] || mm > regions[region]!.mm) regions[region] = { place, mm, wetDays, peakMm };
  }
  missing.forEach(region => { regions[region] = null; });
  const coast = points.find(p => p.place === 'Funchal')?.row;
  const pico = points.find(p => p.place === 'Pico do Arieiro')?.row;
  const highs = week(coast,'temperature_2m_max',-40,60);
  const feels = week(pico,'apparent_temperature_min',-80,80);
  const wind = week(pico,'wind_speed_10m_max');
  const humidity = week(pico,'relative_humidity_2m_max',0,100);
  const radiation = week(coast,'uv_index_max');
  const sun = week(coast,'sunshine_duration');
  const coastHigh = highs && Math.round(highs.reduce((sum,n) => sum+n,0)*10/7)/10;
  const feelsLow = feels && Math.min(...feels);
  const windMax = wind && Math.max(...wind);
  const humidityMax = humidity && Math.max(...humidity);
  const uv = radiation && Math.round(Math.max(...radiation)*10)/10;
  const sunnyDays = sun && sun.filter(seconds => seconds >= 5*3600).length;
  const water = reading(marine.sea_surface_temperature,-3,45);
  const waves = reading(marine.wave_height);
  const limits = packingThresholds;
  const wet = Object.values(regions).some(regionNeedsJacket);
  const mountainRain = regions.mountains?.mm;
  const observed = observations.some(r => r.mm >= limits.humidObservedMm);
  const gaiters = mountainWarning || observations.some(r => r.mm >= limits.observedGaitersMm) ||
    (mountainRain != null && mountainRain >= limits.forecastGaitersMm) ||
    (humidityMax != null && humidityMax >= limits.humidityGaitersPct && (observed || (mountainRain != null && mountainRain >= limits.humidForecastMm)));
  const jacket = rainWarning || wet;
  const warm = (feelsLow != null && feelsLow <= 12) || (windMax != null && windMax >= 30);
  const moreSwim = water != null && water >= 21 && waves != null && waves <= 1.5 && sunnyDays != null && sunnyDays >= 3;
  // Packing suggestion, rounded to five percentage points. Suppress incomplete estimates.
  let summerPct = null;
  if (coastHigh != null && feelsLow != null && windMax != null && Object.values(regions).every(Boolean)) {
    const score = 55 + (coastHigh-20)*3 + (feelsLow-10)*1.5 - Math.max(0,windMax-20)*0.4 - (jacket ? 10 : 0);
    summerPct = Math.min(85, Math.max(15, Math.round(score/5)*5));
  }
  return { regions, observations, summerPct, coastHigh, feelsLow, windMax, humidityMax, uv, water, waves,
    sunnyDays, gaiters, jacket, warm, moreSwim, rainWarning, mountainWarning };
}
export const packingThresholds = {
  observedGaitersMm: 10, forecastGaitersMm: 20, humidityGaitersPct: 95,
  humidObservedMm: 1, humidForecastMm: 5, jacketMm: 15, jacketWetDays: 2, jacketPeakMm: 5,
} as const;

export function regionNeedsJacket(r: WetPoint | null): boolean {
  const limits = packingThresholds;
  return !!r && (r.mm >= limits.jacketMm || r.wetDays >= limits.jacketWetDays || r.peakMm >= limits.jacketPeakMm);
}
