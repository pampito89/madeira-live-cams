export const modelLevels = {
  ecmwf_ifs025: [1000, 925, 850, 700, 600, 500, 400, 300, 250, 200, 150, 100],
  gfs_global: [1000, 975, 950, 925, 900, 850, 800, 750, 700, 650, 600, 550, 500, 450, 400, 350, 300, 250, 200, 150, 100],
  icon_global: [1000, 975, 950, 925, 900, 850, 800, 700, 600, 500, 400, 300, 250, 200, 150, 100],
};
export type Model = keyof typeof modelLevels;
export type Numeric = number | null;
export type Hourly = { time: string[] } & { [field: string]: (Numeric | string)[] };
export type CloudPoint = [string, number, number, number];
export type RawWeather = { hourly: Hourly; daily?: { time: string[]; sunrise: string[] } };
type Profile = [number, number][];
// Open-Meteo separates showers from rain. Total precipitation also includes snow.
export function liquidRain(hourly: Hourly, index: number): Numeric {
  const total = readNumber(hourly, 'precipitation', index);
  if (total !== null && readNumber(hourly, 'snowfall', index) === 0) return total;
  const rain = readNumber(hourly, 'rain', index);
  const showers = readNumber(hourly, 'showers', index);
  if (rain === null && showers === null) return total === 0 ? 0 : null;
  return (rain ?? 0) + (showers ?? 0);
}

export function readNumber(hourly: Hourly, key: string, index: number): Numeric {
  const value = hourly[key]?.[index];
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

function maximum(values: Numeric[]) {
  const valid = values.filter((x): x is number => x !== null);
  return valid.length ? Math.max(...valid) : null;
}

export function median(values: Numeric[]) {
  const valid = values.filter((x): x is number => x !== null).sort((a, b) => a - b);
  if (!valid.length) return null;
  const mid = Math.floor(valid.length / 2);
  return Math.round((valid[mid] + valid[Math.floor((valid.length - 1) / 2)]) / 2);
}

export const weatherMapDirectFields = [
  'cloud_cover_low',
  'cloud_cover_mid',
  'cloud_cover_high',
  'cloud_cover',
  'wind_speed_10m',
  'wind_direction_10m',
] as const;

export const weatherMapQueryFields = [
  ...weatherMapDirectFields,
  'rain',
  'showers',
  'precipitation',
  'snowfall',
] as const;

export function hasMissingWeatherMapValues(records: RawWeather[]): boolean {
  for (const record of records) {
    const h = record.hourly;
    for (let i = 0; i < h.time.length; i++) {
      for (const field of weatherMapDirectFields) {
        if (readNumber(h, field, i) === null) return true;
      }
      if (liquidRain(h, i) === null) return true;
    }
  }
  return false;
}

// Build normalized weather-map hourly data from primary ECMWF IFS 9 km with optional fallback gap-filling.
export function buildWeatherMapHourly(primary?: Hourly, fallback?: Hourly): Hourly {
  const base = primary ?? fallback;
  if (!base) throw new Error('Missing weather map hourly data');
  const times = base.time;
  const primaryIndex = primary ? new Map(primary.time.map((t, i) => [t, i])) : null;
  const fallbackIndex = fallback ? new Map(fallback.time.map((t, i) => [t, i])) : null;
  const hourly: Hourly = { time: times };
  for (const field of weatherMapDirectFields) {
    hourly[field] = times.map(time => {
      const pi = primaryIndex?.get(time);
      const pv = pi !== undefined && primary ? readNumber(primary, field, pi) : null;
      if (pv !== null) return pv;
      const fi = fallbackIndex?.get(time);
      return fi !== undefined && fallback ? readNumber(fallback, field, fi) : null;
    });
  }
  hourly.rain = times.map(time => {
    const pi = primaryIndex?.get(time);
    const pv = pi !== undefined && primary ? liquidRain(primary, pi) : null;
    if (pv !== null) return pv;
    const fi = fallbackIndex?.get(time);
    return fi !== undefined && fallback ? liquidRain(fallback, fi) : null;
  });
  return hourly;
}

// Heights are geopotential metres above mean sea level for this point and hour.
export function cloudBands(hourly: Hourly, index: number, ground: number, levels: number[]) {
  const profile: Profile = [];
  for (const pressure of levels) {
    const height = readNumber(hourly, `geopotential_height_${pressure}hPa`, index);
    const cover = readNumber(hourly, `cloud_cover_${pressure}hPa`, index);
    if (height !== null && cover !== null) profile.push([height, cover]);
  }
  profile.sort((a, b) => a[0] - b[0]);
  function at(height: number): Numeric {
    const upper = profile.findIndex(([z]) => z >= height);
    if (upper < 0) return null;
    const [z2, v2] = profile[upper];
    if (z2 === height) return v2;
    if (upper === 0) return null;
    const [z1, v1] = profile[upper - 1];
    return v1 + (v2 - v1) * (height - z1) / (z2 - z1);
  }
  function band(bottom: number, top: number): Numeric {
    if (bottom > top || !profile.length) return null;
    const sampledBottom = Math.max(bottom, profile[0][0]);
    if (sampledBottom > top || at(top) === null) return null;
    return maximum([at(sampledBottom), at(top), ...profile.filter(([z]) => z >= bottom && z <= top).map(([, v]) => v)]);
  }
  const ceiling = profile.length ? profile[profile.length - 1][0] : 0;
  return {
    // The 0–2 km band uses altitude above sea level, including levels below the summit.
    cloud_cover_low: band(0, 2000),
    cloud_cover_mid: band(Math.max(2000, ground), 6000),
    // Native high cover retains thin upper decks missed between sampled levels.
    cloud_cover_high: maximum([band(Math.max(6000, ground), ceiling), readNumber(hourly, 'cloud_cover_high', index)]),
    cloud_2000m: ground <= 2000 ? at(2000) : null,
    cloud_at_summit: at(ground),
    cloud_cover: readNumber(hourly, 'cloud_cover', index),
  };
}
