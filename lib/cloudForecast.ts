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
    cloud_cover_low: band(Math.max(0, ground), 2000),
    cloud_cover_mid: band(Math.max(2000, ground), 6000),
    // Native high cover retains thin upper decks missed between sampled levels.
    cloud_cover_high: maximum([band(Math.max(6000, ground), ceiling), readNumber(hourly, 'cloud_cover_high', index)]),
    cloud_2000m: ground <= 2000 ? at(2000) : null,
    cloud_at_summit: at(ground),
    cloud_cover: readNumber(hourly, 'cloud_cover', index),
  };
}
