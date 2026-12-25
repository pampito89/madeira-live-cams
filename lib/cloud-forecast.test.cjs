const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const mod = { exports: {} };
const source = fs.readFileSync(require.resolve('./cloudForecast.ts'), 'utf8');
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
new Function('exports', js)(mod.exports);
const { cloudBands, median } = mod.exports;

test('summit terrain, exact height, column total and native upper cloud are independent', () => {
  const hourly = { time: ['2026-12-13T08:00'], cloud_cover: [98], cloud_cover_high: [100], cloud_cover_low: [23] };
  const levels = [925, 850, 800, 700, 500, 300];
  const heights = [800, 1500, 2100, 3000, 5500, 9000];
  const cloud = [100, 30, 0, 0, 0, 0];
  levels.forEach((p, i) => {
    hourly['cloud_cover_' + p + 'hPa'] = [cloud[i]];
    hourly['geopotential_height_' + p + 'hPa'] = [heights[i]];
  });
  const result = cloudBands(hourly, 0, 1818, levels);
  assert.equal(result.cloud_2000m, 5);
  assert.equal(Math.round(result.cloud_cover_low), 14);
  assert.equal(result.cloud_cover_mid, 5);
  assert.equal(result.cloud_cover_high, 100);
  assert.equal(result.cloud_cover, 98);
});

test('missing profiles cannot produce a clear forecast or remove a valid zero', () => {
  const result = cloudBands({ time: ['t'], cloud_cover_high: [85], cloud_cover: [null] }, 0, 1818, [850]);
  assert.equal(result.cloud_2000m, null);
  assert.equal(result.cloud_cover_low, null);
  assert.equal(result.cloud_cover_mid, null);
  assert.equal(result.cloud_cover_high, 85);
  assert.equal(result.cloud_cover, null);
  assert.equal(median([null, 0, 50, 95]), 50);
  assert.equal(median([null, 0]), 0);
  assert.equal(median([null, null]), null);
});

test('rain layer includes showers once, preserves drizzle and excludes snow', () => {
  const { liquidRain } = mod.exports;
  const hourly = {
    rain:          [0, 0.2, 0,    0, 0.1, null, 0, null],
    showers:       [1, 0.3, 0,    0, 0.2, 0.4,  0, null],
    precipitation: [1, 0.5, 0.04, 2, 1.5, null, 0, null],
    snowfall:      [0, 0,   0,    1, 0.8, null, 0, null],
  };
  assert.deepEqual(hourly.rain.map((_, i) => liquidRain(hourly, i)),
    [1, 0.5, 0.04, 0, 0.1 + 0.2, 0.4, 0, null]);
});

test('weather map uses ECMWF IFS values for all layers and fills nulls from fallback', () => {
  const { buildWeatherMapHourly, hasMissingWeatherMapValues } = mod.exports;
  const primary = {
    time: ['2026-12-25T12:00', '2026-12-25T13:00'],
    cloud_cover_low: [73, null],
    cloud_cover_mid: [0, 25],
    cloud_cover_high: [5, 0],
    cloud_cover: [74, 30],
    wind_speed_10m: [14.1, 12.5],
    wind_direction_10m: [39, 45],
    rain: [0, 0.2],
    showers: [0.3, 0],
    precipitation: [0.3, 0.2],
    snowfall: [0, 0],
  };
  const fallback = {
    time: ['2026-12-25T12:00', '2026-12-25T13:00'],
    cloud_cover_low: [10, 62],
    cloud_cover_mid: [12, 10],
    cloud_cover_high: [20, 15],
    cloud_cover: [25, 65],
    wind_speed_10m: [24.2, 18.0],
    wind_direction_10m: [90, 80],
    rain: [0, 0],
    showers: [0, 0],
    precipitation: [0, 0],
    snowfall: [0, 0],
  };
  assert.equal(hasMissingWeatherMapValues([{ hourly: primary }]), true);
  assert.equal(hasMissingWeatherMapValues([{ hourly: fallback }]), false);

  const merged = buildWeatherMapHourly(primary, fallback);
  assert.deepEqual(merged.cloud_cover_low, [73, 62]);
  assert.deepEqual(merged.cloud_cover_mid, [0, 25]);
  assert.deepEqual(merged.cloud_cover_high, [5, 0]);
  assert.deepEqual(merged.cloud_cover, [74, 30]);
  assert.deepEqual(merged.wind_speed_10m, [14.1, 12.5]);
  assert.deepEqual(merged.wind_direction_10m, [39, 45]);
  assert.deepEqual(merged.rain, [0.3, 0.2]);
  assert.equal(merged.showers, undefined);
  assert.equal(merged.precipitation, undefined);
  assert.equal(merged.snowfall, undefined);
});
