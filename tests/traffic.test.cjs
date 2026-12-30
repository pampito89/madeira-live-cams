const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, dependencies, globals = {}) {
  const source = fs.readFileSync(require.resolve(file), 'utf8');
  const js = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022,
  } }).outputText;
  const exports = {};
  vm.runInNewContext(js, { exports, require: key => dependencies[key], ...globals });
  return exports;
}

test('camera timers pause offscreen and in hidden tabs without catch-up bursts', () => {
  let now = 0, intersect, visibility, cleanup, timer, disconnected = false;
  const updates = [];
  const react = {
    useRef: () => ({ current: {} }),
    useState: () => [null, value => { if (value) updates.push(value.bucket); }],
    useEffect: fn => { cleanup = fn(); },
  };
  const document = {
    hidden: false,
    addEventListener: (_, fn) => { visibility = fn; },
    removeEventListener: (_, fn) => { assert.equal(fn, visibility); visibility = null; },
  };
  const { useSnapshotRefresh } = load('../lib/useSnapshotRefresh.ts', { react }, {
    Date: { now: () => now }, document,
    window: { setTimeout(fn) { timer = fn; return 1; }, clearTimeout() { timer = null; } },
    IntersectionObserver: class {
      constructor(fn) { intersect = isIntersecting => fn([{ isIntersecting }]); }
      observe() {}
      disconnect() { disconnected = true; }
    },
  });
  assert.equal(useSnapshotRefresh('machico', true).url, '/api/camera-snapshot/machico');
  assert.equal(timer, null);
  intersect(true);
  now = 300000;
  timer();
  intersect(false);
  assert.equal(timer, null);
  now = 1200000;
  document.hidden = true;
  intersect(true);
  assert.deepEqual(updates, [1]);
  document.hidden = false;
  visibility();
  visibility();
  assert.deepEqual(updates, [1, 4]);
  cleanup();
  assert.ok(disconnected && !timer && !visibility);
});

test('only complete public trail weeks are shared for a minute', async () => {
  let days = Array.from({ length: 7 }, () => ({}));
  const handler = load('../pages/api/trail-availability.ts', {
    '../../lib/simplifica': { getTrails: async () => [{ id: 1 }], getWeek: async () => days },
    '../../lib/trailAvailability': { madeiraDate: () => '2026-12-30', validDate: () => true, addDays: () => '2027-03-30' },
  }).default;
  for (const errors of [0, 1, 7]) {
    const headers = {};
    days = days.map((_, i) => ({ error: i < errors }));
    await handler({ method: 'GET', query: { route: '1', start: '2026-12-30' } }, {
      setHeader(k, v) { headers[k] = v; }, status(code) { assert.equal(code, errors === 7 ? 503 : 200); return this; }, json() {},
    });
    assert.equal(headers['Cache-Control'], 'no-store');
    assert.equal(headers['Vercel-CDN-Cache-Control'], errors ? undefined : 'public, s-maxage=60');
  }
});

test('forecast edge cache stops at sunrise and hour boundaries', async () => {
  for (const [time, sunrise, ttl] of [['05:30', '06:10', 300], ['05:59', '06:10', 60], ['06:08', '06:10', 120], ['06:10', '06:10', 0]]) {
    const iso = t => '2026-12-30T' + t + ':00Z';
    const handler = load('../pages/api/viewpoint-visibility/[slug].ts', {
      '../../../lib/visibilityForecast': { getViewpointVisibilityConfig: () => ({}) },
      '../../../lib/visibilityForecast.server': { getViewpointVisibilityForecast: async () => ({
        evaluatedAt: iso(time), nextSunrise: { sunriseTime: iso(sunrise) },
      }) },
    }).default;
    const headers = {};
    await handler({ method: 'GET', query: { slug: 'test' } }, {
      setHeader(k, v) { headers[k] = v; }, status(code) { assert.equal(code, 200); return this; }, json() {},
    });
    assert.equal(headers['CDN-Cache-Control'], ttl ? 'public, s-maxage=' + ttl : 'no-store');
  }
});
