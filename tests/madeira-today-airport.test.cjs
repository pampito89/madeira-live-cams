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
  new Function('module', 'exports', outputText)(result, result.exports);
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
