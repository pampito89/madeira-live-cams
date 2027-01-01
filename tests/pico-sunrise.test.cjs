const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
const path = require('node:path');

function load(file, dependencies = {}, fetch) {
  const src = fs.readFileSync(path.resolve(__dirname, '../lib', file), 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  }}).outputText;
  const exports = {};
  new Function('exports', 'require', 'fetch', js)(exports, name => dependencies[name] || require(name), fetch);
  return exports;
}

const { sunriseDays, summitCloudHint } = load('sunriseTime.ts');

test('Pico uses one IFS request and preserves native layers, zeroes and missing values', async () => {
  const dates = [2, 3, 4, 5].map(d => '2027-01-0' + d);
  const daily = { time: dates, sunrise: dates.map(d => d + 'T08:10') };
  const hourly = {
    time: dates.map(d => d + 'T08:00'),
    cloud_cover_low: [100, 100, 100, 100], cloud_cover_mid: [0, 0, 0, 0],
    cloud_cover_high: [0, 74, 0, 0], visibility: [540, 240, 220, 240],
    wind_speed_10m: [3.1, 4.8, 6.6, 8], precipitation_probability: [0, 0, 43, 53],
    pressure_msl: [1030.6, 1031.2, 1031.5, 1030.5],
  };
  let requests = 0;
  const service = load('cloudForecast.server.ts', {
    './cloudForecast': load('cloudForecast.ts'),
    './events/cache': { readCache: async () => null, writeCache: async () => {} },
    './mapPoints.json': { default: require('../lib/mapPoints.json') },
    '@upstash/redis': { Redis: { fromEnv: () => null } },
  }, async url => {
    requests++;
    const params = new URL(url).searchParams;
    assert.equal(params.get('models'), 'ecmwf_ifs');
    assert.equal(params.get('daily'), 'sunrise');
    for (const key of Object.keys(hourly).slice(1)) assert.ok(params.get('hourly').split(',').includes(key));
    return { ok: true, json: async () => ({ daily, hourly }) };
  });
  const result = await service.getPicoForecast();
  assert.equal(requests, 1);
  const now = new Date('2027-01-01T10:00Z');
  const days = sunriseDays(result, now);
  assert.deepEqual(days.map(d => [d.lowClouds, d.midClouds, d.highClouds]),
    [[100, 0, 0], [100, 0, 74], [100, 0, 0], [100, 0, 0]]);
  assert.equal(summitCloudHint(days[0]), 'fogRisk');
  assert.equal(summitCloudHint({ ...days[0], visibilityMetres: 1000 }), null);
  result.hourly.cloud_cover_low[0] = null;
  assert.equal(sunriseDays(result, now)[0].lowClouds, null);
});
