const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');

// Load the TypeScript module in isolation to give each case a fresh forecast cache.
function loadForecast() {
  const filename = require.resolve('../lib/madeiraToday.ts');
  const source = fs.readFileSync(filename, 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const result = { exports: {} };
  const clouds = {};
  const code = fs.readFileSync(require.resolve('../lib/cloudForecast.ts'), 'utf8');
  new Function('exports', ts.transpile(code, { module: ts.ModuleKind.CommonJS }))(clouds);
  new Function('module', 'exports', 'require', outputText)(result, result.exports, name =>
    name === './cloudForecast' ? clouds : { default: require('../lib/mapPoints.json') });
  return result.exports;
}

function mockWeather(t, { airport, landDown = false, warnings = [] } = {}) {
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    if (url.hostname === 'api.open-meteo.com') {
      if (url.searchParams.get('latitude') === '32.6933') {
        return airport === undefined ? new Response(null, { status: 503 }) : Response.json(airport);
      }
      return landDown ? new Response(null, { status: 503 }) : Response.json({ current: { temperature_2m: 18 } });
    }
    if (url.pathname.endsWith('/warnings_www.json')) return Response.json(warnings);
    return Response.json({});
  });
}

const dates = ['2026-12-12', '2026-12-13', '2026-12-14'];
const redWarning = { idAreaAviso: 'MCS', awarenessLevelID: 'red', text: 'Strong wind' };

test('airport-only outage does not invent seven normal days or suppress IPMA warnings', async t => {
  mockWeather(t, { warnings: [redWarning] });
  const result = await loadForecast().getMadeiraTodayData();
  assert.equal(result.source, 'live');
  assert.deepEqual(result.airport.days, []);
  assert.equal(result.airport.warnings[0]?.level, 'red');
});

test('missing gusts are not converted to calm wind; real zero and strong wind still count', async t => {
  mockWeather(t, { airport: { daily: { time: dates, wind_gusts_10m_max: [null, 0, 60] } } });
  const { airport } = await loadForecast().getMadeiraTodayData();
  assert.deepEqual(airport.days.map(d => [d.date, d.windKnots, d.level]), [
    ['2026-12-13', 0, 'ok'],
    ['2026-12-14', 32, 'danger'],
  ]);
});

test('complete outage and initial fallback contain no invented airport forecast', async t => {
  mockWeather(t, { landDown: true });
  const { getFallbackMadeiraToday, getMadeiraTodayData } = loadForecast();
  assert.deepEqual(getFallbackMadeiraToday().airport.days, []);
  const result = await getMadeiraTodayData();
  assert.equal(result.source, 'fallback');
  assert.deepEqual(result.airport.days, []);
});

test('land weather outage does not hide a valid airport forecast or IPMA alert', async t => {
  mockWeather(t, {
    landDown: true,
    warnings: [redWarning],
    airport: { daily: { time: [dates[0]], wind_gusts_10m_max: [10] } },
  });
  const result = await loadForecast().getMadeiraTodayData();
  assert.equal(result.source, 'fallback');
  assert.equal(result.airport.days[0]?.level, 'danger');
  assert.equal(result.airport.warnings[0]?.level, 'red');
});

test('hero separates the last and next 168 hourly amounts and preserves light showers', async t => {
  const values = () => Array(336).fill(0);
  const hourly = { time: values(), rain: values(), showers: values(), snowfall: values(), precipitation: values() };
  hourly.precipitation[167] = 4;
  hourly.precipitation[168] = hourly.showers[168] = 0.21;
  hourly.precipitation[335] = 0.05;
  t.mock.method(globalThis, 'fetch', async input => {
    const params = new URL(input).searchParams;
    if (!params.has('past_hours')) return Response.json({});
    assert.equal(params.get('past_hours'), '167');
    assert.equal(params.get('forecast_hours'), '169');
    if (params.get('latitude').includes(',')) {
      const elevations = params.get('elevation').split(',').map(Number);
      assert.equal(elevations.length, 27);
      assert.ok(elevations.every(h => h > 0));
      return Response.json(elevations.map((_, i) => {
        const precipitation = [...hourly.precipitation];
        if (i === 0) precipitation[170] = 100;
        return { hourly: { ...hourly, precipitation } };
      }));
    }
    return Response.json({ hourly });
  });
  const result = await loadForecast().getMadeiraTodayData();
  assert.deepEqual(result.islandRain, [{ region: 'island', past: 4, next: 100.26 }]);
  assert.equal(result.mountains.rainPast7dMm, 4);
  assert.equal(result.mountains.rainNext7dMm, 0.26);
  hourly.precipitation[200] = hourly.rain[200] = hourly.showers[200] = null;
  const incomplete = await loadForecast().getMadeiraTodayData();
  assert.ok(incomplete.islandRain.length && incomplete.islandRain.every(r => r.next === null));
  assert.equal(incomplete.mountains.rainNext7dMm, null);
  assert.equal(loadForecast().getFallbackMadeiraToday().mountains.rainNext7dMm, null);
});

test('rain summary names isolated towns, groups nearby locations and keeps weekly maxima separate', () => {
  const { regionalRain } = loadForecast();
  const rain = values => Object.assign(Array(27).fill(0), values);
  assert.deepEqual(regionalRain(rain({}), rain({})), [{ region: 'island', past: 0, next: 0 }]);
  assert.deepEqual(regionalRain(rain({}), rain({3: 3})), [
    { region: 'north', place: 'Santana', past: 0, next: 3 },
  ]);
  assert.deepEqual(regionalRain(rain({0: 2}), rain({3: 0.4})), [
    { region: 'north', place: 'Santana', past: 0, next: 0.4 },
    { region: 'south', place: 'Funchal', past: 2, next: 0 },
  ]);
  assert.deepEqual(regionalRain(rain({2: 5}), rain({21: 3, 22: 4})), [
    { region: 'southwest', past: 5, next: 4 },
  ]);
  assert.deepEqual(regionalRain(Array(27).fill(null), Array(27).fill(null)), []);
});
