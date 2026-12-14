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
  const packing = {};
  const packingCode = fs.readFileSync(require.resolve('../lib/packing.ts'), 'utf8');
  new Function('exports', ts.transpile(packingCode, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }))(packing);
  const clouds = {};
  const code = fs.readFileSync(require.resolve('../lib/cloudForecast.ts'), 'utf8');
  new Function('exports', ts.transpile(code, { module: ts.ModuleKind.CommonJS }))(clouds);
  new Function('module', 'exports', 'require', outputText)(result, result.exports, name =>
    name === './packing' ? packing : name === './cloudForecast' ? clouds : { default: require('../lib/mapPoints.json') });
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

test('hero uses tomorrow in Madeira and packing separates the last and next 168 hourly amounts and preserves light showers', async t => {
  const values = () => Array(336).fill(0);
  const hourly = { time: values(), rain: values(), showers: values(), snowfall: values(), precipitation: values() };
  hourly.precipitation[167] = 4;
  hourly.precipitation[168] = hourly.showers[168] = 0.21;
  hourly.precipitation[335] = 0.05;
  t.mock.method(globalThis, 'fetch', async input => {
    const params = new URL(input).searchParams;
    if (params.get('latitude')?.includes(',')) {
      assert.equal(params.get('timezone'), 'Atlantic/Madeira');
      assert.equal(params.get('forecast_days'), '7');
      assert.ok(params.get('daily').split(',').includes('precipitation_sum'));
      const heights = params.get('elevation').split(',').map(Number);
      assert.equal(heights.length, 27);
      assert.ok(heights.every(h => h > 0));
      return Response.json(heights.map((_, i) => ({ daily: { precipitation_sum: [99, i === 3 ? 1.2 : 0] } })));
    }
    if (!params.has('past_hours')) return Response.json({});
    assert.equal(params.get('past_hours'), '167');
    assert.equal(params.get('forecast_hours'), '169');
    return Response.json({ hourly });
  });
  const result = await loadForecast().getMadeiraTodayData();
  assert.deepEqual(result.islandRain, { north: 1.2, east: 0, south: 0, mountains: 0 });
  assert.equal(result.mountains.rainPast7dMm, 4);
  assert.equal(result.mountains.rainNext7dMm, 0.26);
  hourly.precipitation[200] = hourly.rain[200] = hourly.showers[200] = null;
  const incomplete = await loadForecast().getMadeiraTodayData();
  assert.equal(incomplete.mountains.rainNext7dMm, null);
  assert.equal(loadForecast().getFallbackMadeiraToday().mountains.rainNext7dMm, null);
});

test('four regional daily maxima distinguish dry areas from missing totals', () => {
  const { regionalRain } = loadForecast();
  const totals = Object.assign(Array(27).fill(0), { 0: 1, 3: 3, 5: 2, 6: 4, 23: 5 });
  assert.deepEqual(regionalRain(totals), { north: 5, east: 0, south: 1, mountains: 2 });
  totals[5] = null;
  assert.equal(regionalRain(totals).mountains, null);
  assert.equal(regionalRain([]).east, null);
});

test('only relevant unexpired Madeira rain warnings override a dry packing forecast', async t => {
  const hour = 3600000;
  const alert = {
    awarenessTypeName: 'Precipitação', awarenessLevelID: 'yellow', idAreaAviso: 'MRM',
    startTime: new Date(Date.now()+hour).toISOString().slice(0,19),
    endTime: new Date(Date.now()+2*hour).toISOString().slice(0,19),
  };
  const warnings = [{ ...alert, idAreaAviso:'MPS' }, { ...alert, endTime:new Date(Date.now()-hour).toISOString() }];
  mockWeather(t, {warnings});
  const first = await loadForecast().getMadeiraTodayData();
  assert.equal(first.packing.jacket, false);
  assert.equal(first.packing.gaiters, false);
  warnings.push(alert);
  const next = await loadForecast().getMadeiraTodayData();
  assert.equal(next.packing.mountainWarning, true);
  assert.equal(next.packing.jacket, true);
  assert.equal(next.packing.gaiters, true);
  assert.equal(next.packing.summerPct, null);
  assert.equal(next.ocean.tempC, null);
});
