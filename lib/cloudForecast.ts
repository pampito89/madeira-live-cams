export type Numeric = number | null;
export type Hourly = { time: string[] } & { [field: string]: (Numeric | string)[] };
export type CloudPoint = [string, number, number, number];
export type RawWeather = { hourly: Hourly; daily?: { time: string[]; sunrise: string[] } };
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
