const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

function load(file, dependencies = {}) {
  const src = fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true,
  }}).outputText;
  const exports = {};
  new Function('exports', 'require', js)(exports, name => dependencies[name] ?? require(name));
  return exports;
}

const trailDates = load('lib/trailAvailability.ts');
const summary = load('lib/popularTrailsLoad.ts', {
  './simplifica': {},
  './trailAvailability': trailDates,
});
const chart = load('components/PopularTrailsLoadChart.tsx', {
  'next/link': ({ children }) => React.createElement('a', {}, children),
  '../lib/i18n/madeiraTodayUi': load('lib/i18n/madeiraTodayUi.ts'),
}).default;
const date = '2026-12-12';
const slot = (start, end, visitor) => ({ date, start, end, percentages: { visitor, resident: 100, operator: 50 } });
const example = { date, error: false, checkedAt: '2026-12-12T08:30:01Z', slots: [
  slot('08:00', '08:30', 5), slot('08:30', '09:00', 50), slot('09:00', '09:30', 0),
  slot('09:30', '10:00', 100), slot('10:00', '10:30', null),
] };

test('shows every reported slot, but daily usage excludes started and unknown slots', () => {
  const result = summary.summarizeDay(example, date, '08:30');
  assert.equal(result.slots.length, 5);
  assert.deepEqual(result.slots.map(({ passed }) => passed), [true, true, false, false, false]);
  assert.deepEqual(result.slots.map(({ loadPct }) => loadPct), [95, 50, 100, 0, null]);
  assert.equal(result.slotsCount, 2);
  assert.equal(result.avgPct, 50);
  assert.equal(result.peakStart, '09:00');
});

test('after closing, all time windows still appear on the Ukrainian home chart', () => {
  const row = summary.summarizeDay(example, date, '18:30');
  assert.equal(row.avgPct, null);
  const markup = renderToStaticMarkup(React.createElement(chart, {
    siteLocale: 'uk', linkLocale: 'uk', initialData: {
      updatedAt: example.checkedAt, startDate: date, dates: [date], source: trailDates.BOOKING_URL,
      trails: [{ ...summary.POPULAR_SIMPLIFICA_TRAILS[0], available: true, days: [row] }],
    },
  }));
  assert.match(markup, /Усі слоти · час Мадейри/);
  assert.equal((markup.match(/Час минув/g) || []).length, 5);
  assert.match(markup, /08:00–08:30/);
  assert.match(markup, /10:00–10:30/);
});

test('an upstream failure is not counted as an empty booking day', () => {
  const result = summary.summarizeDay({ ...example, error: true }, date, '08:30');
  assert.equal(result.error, true);
  assert.equal(result.avgPct, null);
  assert.deepEqual(result.slots, []);
});

test('partial calendar responses are not cached at the edge', async () => {
  for (const [error, expected] of [[true, 'no-store'], [false, 'public, max-age=0, s-maxage=120']]) {
    const handler = load('pages/api/popular-trails-load.ts', {
      '../../lib/popularTrailsLoad': { getPopularTrailsLoad: async () => ({ trails: [{ days: [{ error }] }] }) },
    }).default;
    const headers = {};
    let code;
    await handler({ method: 'GET' }, {
      setHeader: (name, value) => { headers[name] = value; },
      status: status => { code = status; return { json() {} }; },
    });
    assert.equal(code, 200);
    assert.equal(headers['Cache-Control'], expected);
  }
});
