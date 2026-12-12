const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
const path = require('node:path');
const points = require('../lib/mapPoints.json');

function load(file, dependencies = {}) {
  const src = fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX,
  }}).outputText;
  const exports = {};
  new Function('exports', 'require', js)(exports, name => dependencies[name] || require(name));
  return exports;
}

const messages = load('lib/i18n/weatherMap.ts');
const { sunnyAnswer } = load('components/HomeWeatherMap.tsx', {
  '../lib/i18n/weatherMap': messages, '../lib/mapPoints.json': { default: points },
});

test('each site locale has a localized question, five layers and a ranked daily answer', () => {
  const { supportedLocales } = load('lib/i18n/config.ts');
  assert.equal(messages.weatherCopy.en.title, 'Where is it sunny in Madeira today?');
  assert.equal(messages.weatherCopy.uk.title, 'Де сьогодні сонячно на Мадейрі?');
  for (const locale of supportedLocales) {
    const copy = messages.weatherCopy[locale];
    assert.equal(copy.layers.length, 5);
    assert.equal(sunnyAnswer(locale, null), copy.fallback);
    const answer = sunnyAnswer(locale, {date:'2026-12-13',hours:[2,5,4,0,9,3,1]});
    assert.match(answer, /Machico.*Porto Moniz.*Calheta/);
    assert.doesNotMatch(answer, /Santana/);
  }
});

test('public map includes no internal camera or satellite routes', () => {
  for (const file of ['map.html', 'map.js']) {
    const body = fs.readFileSync(path.resolve(__dirname, '../public/weather', file), 'utf8');
    assert.doesNotMatch(body, /youtube|netmadeira|\/cameras?|\/thumb\/|\/satellite/i);
  }
  assert.ok(points.every(p => p.length === 4));
});
