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
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const HomeWeatherMap = load('components/HomeWeatherMap.tsx', {
  '../lib/i18n/weatherMap': messages, '../lib/mapPoints.json': { default: points },
  'next/link': { default: ({ href, locale, ...props }) => React.createElement(
    'a', { ...props, href: (locale === 'en' ? '' : '/' + locale) + href },
  ) },
}).default;

test('each site locale has a localized question, five forecast layers and two actionable links', () => {
  const { supportedLocales } = load('lib/i18n/config.ts');
  assert.equal(messages.weatherCopy.en.title, 'Where is it sunny in Madeira today?');
  assert.equal(messages.weatherCopy.uk.title, 'Де сьогодні сонячно на Мадейрі?');
  for (const locale of supportedLocales) {
    const copy = messages.weatherCopy[locale];
    assert.equal(copy.layers.length, 5);
    const html = renderToStaticMarkup(React.createElement(HomeWeatherMap, { locale }));
    const camsPath = (locale === 'en' ? '' : '/' + locale) + '/live-cams';
    assert.ok(html.includes('href="' + camsPath + '"'));
    assert.ok(html.includes('href="#private-guide"'));
    assert.ok(html.includes(copy.camerasLink));
    assert.ok(html.includes(copy.guideLink));
    assert.ok(html.includes('src="/weather/map.html"'));
  }
});

test('public map includes no internal camera or satellite routes', () => {
  for (const file of ['map.html', 'map.js']) {
    const body = fs.readFileSync(path.resolve(__dirname, '../public/weather', file), 'utf8');
    assert.doesNotMatch(body, /youtube|netmadeira|\/cameras?|\/thumb\/|\/satellite/i);
  }
  assert.ok(points.every(p => p.length === 4));
});
