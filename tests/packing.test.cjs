const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');
const packing = {};
const source = fs.readFileSync(require.resolve('../lib/packing.ts'), 'utf8');
new Function('exports', ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }))(packing);
const { stationData, packingGuide } = packing;
const now = Date.parse('2026-12-14T18:00Z');

test('IPMA uses the summit and Funchal stations, excludes stale and incomplete records', () => {
  const raw = {};
  for (let i = 1; i <= 169; i++) {
    raw[new Date(now - i*3600000).toISOString().slice(0,16)] = {
      1210974: { temperatura: 6.4, precAcumulada: i === 1 ? 0.8 : 0 },
      1210975: { temperatura: 13.2, precAcumulada: 9 },
      1210978: { temperatura: 19.2 },
      1200522: { temperatura: 19.7 },
      1210973: { precAcumulada: i === 3 ? -99 : 0 },
    };
  }
  const station = stationData(raw, now);
  assert.equal(station.funchal,20);
  assert.equal(station.pico,6);
  assert.deepEqual(station.observations.map(r => [r.place,r.mm,r.hours]), [
    ['Areeiro',0,2],['Pico do Areeiro',0.8,168],
  ]);
  assert.deepEqual(stationData(raw, now+4*3600000), {funchal:null,pico:null,observations:[]});
});

const week = n => Array(7).fill(n);
function forecast() {
  return ['north','south','east','mountains'].map((region,i) => ({
    region, place: ['Santana','Funchal','Machico','Pico do Arieiro'][i],
    row: { daily: {precipitation_sum:week(0), temperature_2m_max:week(24), apparent_temperature_min:week(14),
      wind_speed_10m_max:week(10), relative_humidity_2m_max:week(97), uv_index_max:week(4), sunshine_duration:week(18000)} },
  }));
}

test('absent data stays unknown, full dry weeks stay zero and missing hours never become a week', () => {
  const rows = forecast();
  rows[0].row.daily.precipitation_sum[4] = null;
  const guide = packingGuide(rows,[],{sea_surface_temperature:null,wave_height:null});
  assert.equal(guide.regions.north,null);
  assert.equal(guide.regions.south.mm,0);
  assert.equal(guide.summerPct,null);
  assert.equal(guide.water,null);
  assert.equal(guide.waves,null);
  assert.equal(guide.moreSwim,false);
  assert.equal(packingGuide().uv,null);
});

test('each regional trigger and IPMA warnings can independently change the checklist', () => {
  for (const rain of [[1,1,0,0,0,0,0],[0,0,5,0,0,0,0]]) {
    const rows = forecast();
    rows[0].row.daily.precipitation_sum = rain;
    const guide = packingGuide(rows);
    assert.ok(guide.jacket);
    assert.equal(guide.gaiters,false);
  }
  const dry = packingGuide(forecast());
  assert.equal(dry.jacket,false);
  assert.equal(dry.gaiters,false);
  const warned = packingGuide(forecast(),[],{},true,true);
  assert.ok(warned.jacket && warned.gaiters);
  assert.ok(warned.summerPct < dry.summerPct);
  assert.equal(packingGuide(forecast(),[{mm:1}]).gaiters,true);
});

test('mountain wind and cold affect balance, swim advice uses waves, sun and water', () => {
  const rows = forecast();
  const sea = {sea_surface_temperature:21.6,wave_height:0.6};
  const calm = packingGuide(rows,[],sea);
  assert.ok(calm.moreSwim && !calm.warm);
  rows[3].row.daily.wind_speed_10m_max[4] = 45;
  rows[3].row.daily.apparent_temperature_min[5] = -2;
  const windy = packingGuide(rows,[],{...sea,wave_height:2});
  assert.ok(windy.warm && !windy.moreSwim);
  assert.ok(windy.summerPct < calm.summerPct);
  rows[1].row.daily.sunshine_duration = week(1200);
  assert.equal(packingGuide(rows,[],sea).moreSwim,false);
});

test('all locales show layering and practical packing advice without repeated alerts or tables', () => {
  const React = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  function load(file, dependencies = {}) {
    const src = fs.readFileSync(require.resolve(file), 'utf8');
    const js = ts.transpileModule(src, { compilerOptions: {
      module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX,
    }}).outputText;
    const result = {};
    new Function('exports','require',js)(result, name => dependencies[name] || require(name));
    return result;
  }
  const translations = load('../lib/i18n/packingUi.ts');
  const Guide = load('../components/PackingGuide.tsx', {
    '../lib/packing':packing,
    '../lib/i18n/packingUi':translations,
    '../lib/i18n/madeiraTodayUi':load('../lib/i18n/madeiraTodayUi.ts'),
  }).default;
  for (const locale of load('../lib/i18n/config.ts').supportedLocales) {
    const copy = translations.packingUi[locale];
    const render = data => renderToStaticMarkup(React.createElement(Guide,{locale,packing:data}));
    const html = render(packingGuide(forecast(),[{place:'Pico do Areeiro',end:new Date(now).toISOString(),hours:24,mm:0.8}],{},true,true));
    assert.ok(html.includes(copy.layering) && html.includes(copy.shoesWhy), locale);
    assert.doesNotMatch(html, /<table|<dl|Pico do Areeiro|packing-forecast-title|Santana|24\/168/);
    assert.ok(html.includes(copy.rainAlert), locale);
    assert.doesNotMatch(html, /IPMA|Гамаші/);
    assert.ok(!render(packingGuide(forecast())).includes(copy.rainAlert), locale);
    const rainyRows = forecast();
    rainyRows[0].row.daily.precipitation_sum = [6, 4, 0, 0, 0, 0, 0];
    const rainyHtml = render(packingGuide(rainyRows));
    assert.ok(rainyHtml.includes(copy.rainDays(2)), locale);
    assert.doesNotMatch(html,/NaN|undefined|null°C/);
    const unavailable = render(packingGuide());
    assert.doesNotMatch(unavailable,/0 mm|0 мм|NaN|undefined|<table/);
  }
});
