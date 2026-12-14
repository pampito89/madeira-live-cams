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
