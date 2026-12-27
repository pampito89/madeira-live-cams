const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText, file);

const { getEnRedirectLocation } = require('./enRedirect.ts');

test('redirects /en and /en/* to root canonical paths without trailing /en prefix', () => {
  assert.equal(getEnRedirectLocation('https://madeiralivecams.com/en'), 'https://madeiralivecams.com/');
  assert.equal(getEnRedirectLocation('https://madeiralivecams.com/en/'), 'https://madeiralivecams.com/');
  assert.equal(getEnRedirectLocation('https://madeiralivecams.com/en/live-cams'), 'https://madeiralivecams.com/live-cams');
  assert.equal(
    getEnRedirectLocation('https://madeiralivecams.com/en/explore/monte-palace-tropical-garden?ref=gsc'),
    'https://madeiralivecams.com/explore/monte-palace-tropical-garden?ref=gsc',
  );
  assert.equal(
    getEnRedirectLocation('http://localhost:3000/en/cameras/madeira-airport'),
    'http://localhost:3000/cameras/madeira-airport',
  );
});

test('does NOT redirect canonical /, other locales, non-locale /en* prefixes, APIs, or Next internals (no loop)', () => {
  const noRedirect = [
    'https://madeiralivecams.com/',
    'https://madeiralivecams.com/live-cams',
    'https://madeiralivecams.com/pt',
    'https://madeiralivecams.com/pt/cameras/funchal-pontinha',
    'https://madeiralivecams.com/de',
    'https://madeiralivecams.com/de/explore/fanal-forest',
    'https://madeiralivecams.com/fr/trip-plan',
    'https://madeiralivecams.com/es/explore/anjos-waterfall',
    'https://madeiralivecams.com/pl/cameras/madeira-airport',
    'https://madeiralivecams.com/uk/car-rental',
    'https://madeiralivecams.com/english-guide',
    'https://madeiralivecams.com/energy',
    'https://madeiralivecams.com/_next/data/build123/en/index.json',
    'https://madeiralivecams.com/api/madeira-today',
  ];
  for (const url of noRedirect) {
    assert.equal(getEnRedirectLocation(url), null, `Unexpected redirect for ${url}`);
  }
});

test('next.config.mjs and middleware.ts configure skipMiddlewareUrlNormalize and locale: false matcher', () => {
  const nextConfig = fs.readFileSync('next.config.mjs', 'utf8');
  const middlewareSrc = fs.readFileSync('middleware.ts', 'utf8');
  assert.ok(nextConfig.includes('skipMiddlewareUrlNormalize: true'), 'next.config.mjs must enable skipMiddlewareUrlNormalize');
  assert.ok(middlewareSrc.includes("source: '/en', locale: false"), 'middleware.ts must match /en with locale: false');
  assert.ok(middlewareSrc.includes("source: '/en/:path*', locale: false"), 'middleware.ts must match /en/:path* with locale: false');
});

test('redirect target itself never triggers a second redirect (loop-free)', () => {
  const inputs = [
    'https://madeiralivecams.com/en',
    'https://madeiralivecams.com/en/',
    'https://madeiralivecams.com/en/live-cams',
    'https://madeiralivecams.com/en/explore/fanal-forest?x=1',
  ];
  for (const input of inputs) {
    const target = getEnRedirectLocation(input);
    assert.ok(target, `Expected redirect for ${input}`);
    assert.equal(getEnRedirectLocation(target), null, `Loop detected: ${input} -> ${target}`);
  }
});
