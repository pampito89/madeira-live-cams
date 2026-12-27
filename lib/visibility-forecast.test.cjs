const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const cache = new Map();
function loadTs(filePath) {
  const resolved = path.resolve(filePath);
  if (cache.has(resolved)) return cache.get(resolved).exports;
  const mod = { exports: {} };
  cache.set(resolved, mod);
  const source = fs.readFileSync(resolved, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const localRequire = (specifier) => {
    if (specifier.startsWith('.')) {
      const base = path.resolve(path.dirname(resolved), specifier);
      const target = fs.existsSync(`${base}.ts`) ? `${base}.ts` : `${base}.js`;
      return loadTs(target);
    }
    return require(specifier);
  };
  const fn = new Function('require', 'module', 'exports', transpiled);
  fn(localRequire, mod, mod.exports);
  return mod.exports;
}

const forecastMod = loadTs(path.resolve(__dirname, 'visibilityForecast.ts'));
const i18nMod = loadTs(path.resolve(__dirname, 'i18n/viewpointVisibility.ts'));
const configMod = loadTs(path.resolve(__dirname, 'i18n/config.ts'));
const seoMod = loadTs(path.resolve(__dirname, 'seoMeta.ts'));

const bicaConfig = forecastMod.getViewpointVisibilityConfig('bica-da-cana');

function makePayload(startIsoHour, count, overrides = {}, sunrises = ['2026-12-12T08:00', '2026-12-13T08:01']) {
  const startMs = Date.parse(startIsoHour);
  const time = [];
  const visibility = [];
  const cloud_cover_low = [];
  const cloud_cover_mid = [];
  const cloud_cover_high = [];
  const precipitation = [];
  const precipitation_probability = [];
  const wind_speed_10m = [];
  const cloud_cover_850hPa = [];
  const cloud_cover_800hPa = [];
  const relative_humidity_850hPa = [];
  const relative_humidity_800hPa = [];

  for (let i = 0; i < count; i++) {
    const iso = new Date(startMs + i * 3_600_000).toISOString().slice(0, 16);
    time.push(iso);
    visibility.push(overrides.visibility !== undefined ? overrides.visibility : 22000);
    cloud_cover_low.push(overrides.low !== undefined ? overrides.low : 10);
    cloud_cover_mid.push(overrides.mid !== undefined ? overrides.mid : 5);
    cloud_cover_high.push(overrides.high !== undefined ? overrides.high : 10);
    precipitation.push(overrides.precip !== undefined ? overrides.precip : 0);
    precipitation_probability.push(overrides.precipProb !== undefined ? overrides.precipProb : 5);
    wind_speed_10m.push(overrides.wind !== undefined ? overrides.wind : 12);
    cloud_cover_850hPa.push(overrides.c850 !== undefined ? overrides.c850 : 5);
    cloud_cover_800hPa.push(overrides.c800 !== undefined ? overrides.c800 : 5);
    relative_humidity_850hPa.push(overrides.rh850 !== undefined ? overrides.rh850 : 55);
    relative_humidity_800hPa.push(overrides.rh800 !== undefined ? overrides.rh800 : 40);
  }

  return {
    elevation: 1590,
    daily: { time: sunrises.map((s) => s.slice(0, 10)), sunrise: sunrises },
    hourly: {
      time,
      visibility,
      cloud_cover_low,
      cloud_cover_mid,
      cloud_cover_high,
      precipitation,
      precipitation_probability,
      wind_speed_10m,
      cloud_cover_850hPa,
      cloud_cover_800hPa,
      relative_humidity_850hPa,
      relative_humidity_800hPa,
    },
  };
}

test('config is enabled for bica-da-cana and pico-ruivo with verified viewpoint coordinates and nearby cameras', () => {
  assert.ok(bicaConfig);
  assert.equal(bicaConfig.slug, 'bica-da-cana');
  assert.equal(bicaConfig.latitude, 32.7561);
  assert.equal(bicaConfig.longitude, -17.0553);
  assert.equal(bicaConfig.alternativeGuideHref, '/explore/pico-do-arieiro');
  assert.deepEqual(
    bicaConfig.nearbyCameras.map((c) => ({ id: c.id, href: c.href, kind: c.kind })),
    [
      { id: 'rabacal', href: '/cameras/rabacal', kind: 'video' },
      { id: 'boaventura', href: '/cameras/boaventura', kind: 'snapshot' },
    ],
  );

  const picoRuivoConfig = forecastMod.getViewpointVisibilityConfig('pico-ruivo');
  assert.ok(picoRuivoConfig);
  assert.equal(picoRuivoConfig.slug, 'pico-ruivo');
  assert.equal(picoRuivoConfig.latitude, 32.7586);
  assert.equal(picoRuivoConfig.longitude, -16.9422);
  assert.equal(picoRuivoConfig.elevationMeters, 1862);
  assert.equal(picoRuivoConfig.alternativeGuideHref, '/explore/pico-do-arieiro');
  assert.deepEqual(
    picoRuivoConfig.nearbyCameras.map((c) => ({ id: c.id, href: c.href, kind: c.kind })),
    [
      { id: 'achada-do-teixeira', href: '/cameras/achada-do-teixeira', kind: 'snapshot' },
      { id: 'pico-do-arieiro', href: '/cameras/pico-do-arieiro', kind: 'snapshot' },
    ],
  );

  for (const slug of [
    'fanal-forest',
    'cabo-girao-skywalk',
    'ponta-de-sao-lourenco',
    'pr6-25-fontes',
    'pr9-levada-do-caldeirao-verde',
    'anjos-waterfall',
    'achadas-da-cruz-cable-car',
    'porto-moniz-natural-pools',
    'praia-do-porto-do-seixal',
    'ponta-do-rosto',
    'miradouro-do-guindaste',
  ]) {
    const cfg = forecastMod.getViewpointVisibilityConfig(slug);
    assert.ok(cfg, `Expected visibility config for ${slug}`);
    assert.equal(cfg.slug, slug);
    assert.ok(cfg.nearbyCameras.length >= 2, `Expected >=2 nearby cameras for ${slug}`);
  }

  assert.equal(forecastMod.getViewpointVisibilityConfig('pico-do-arieiro'), null);
  assert.equal(forecastMod.getViewpointVisibilityConfig('mercado-dos-lavradores'), null);
});

test('good visibility scenario returns good verdict and hourly rows', () => {
  const now = new Date('2026-12-12T10:15:00Z');
  const payload = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: 24000,
    low: 10,
    c850: 5,
    rh850: 50,
    precip: 0,
    precipProb: 0,
  });
  const result = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, { now });
  assert.equal(result.stale, false);
  assert.equal(result.nextHours.verdict, 'good');
  assert.equal(result.nextHours.cloudLayer, null);
  assert.equal(result.nextHours.hours.length, 4);
  assert.equal(result.nextSunrise.verdict, 'good');
  assert.equal(result.nextSunrise.isTomorrow, true);
  assert.equal(result.nextSunrise.madeiraDate, '2026-12-13');
});

test('low clouds at viewpoint elevation (850hPa) returns fog_risk and in_cloud', () => {
  const now = new Date('2026-12-12T10:15:00Z');
  const payload = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: 1500,
    low: 85,
    c850: 75,
    rh850: 95,
  });
  const result = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, { now });
  assert.equal(result.nextHours.verdict, 'fog_risk');
  assert.equal(result.nextHours.cloudLayer, 'in_cloud');
  assert.equal(result.nextSunrise.verdict, 'fog_risk');
  assert.equal(result.nextSunrise.cloudLayer, 'in_cloud');
});

test('clouds below viewpoint is only inferred when pressure-level data confirms clear dry air at 850hPa', () => {
  const now = new Date('2026-12-12T10:15:00Z');
  const payloadBelow = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: 20000,
    low: 65,
    c850: 5,
    c800: 0,
    rh850: 55,
  });
  const resultBelow = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payloadBelow, { now });
  assert.equal(resultBelow.nextHours.cloudLayer, 'clouds_below');
  assert.equal(resultBelow.nextHours.verdict, 'good');

  // Without pressure-level cloud cover, surface low clouds alone must NOT produce clouds_below or optimistic verdict.
  const payloadNoPressure = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: 20000,
    low: 65,
    c850: null,
    c800: null,
    rh850: 55,
  });
  const resultNoPressure = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payloadNoPressure, { now });
  assert.equal(resultNoPressure.nextHours.cloudLayer, null);
  assert.equal(resultNoPressure.nextHours.verdict, 'fog_risk');
});

test('incomplete or empty data returns insufficient_data and never an optimistic verdict', () => {
  const now = new Date('2026-12-12T10:15:00Z');
  const incompletePayload = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: null,
    low: 10,
    c850: null,
    rh850: null,
  });
  const incompleteResult = forecastMod.buildViewpointVisibilityForecast(bicaConfig, incompletePayload, { now });
  assert.equal(incompleteResult.nextHours.verdict, 'insufficient_data');
  assert.equal(incompleteResult.nextHours.cloudLayer, null);

  const emptyResult = forecastMod.buildViewpointVisibilityForecast(bicaConfig, {}, { now });
  assert.equal(emptyResult.nextHours.verdict, 'insufficient_data');
  assert.equal(emptyResult.nextSunrise.verdict, 'insufficient_data');
  assert.equal(emptyResult.nextSunrise.sunriseTime, null);
});

test('stale forecast data returns stale=true and insufficient_data', () => {
  const now = new Date('2026-12-12T12:00:00Z');
  const staleFetchedAt = new Date(now.getTime() - 120 * 60 * 1000).toISOString();
  const payload = makePayload('2026-12-12T06:00:00Z', 36, {
    visibility: 25000,
    low: 0,
    c850: 0,
    rh850: 40,
  });
  const result = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, {
    now,
    fetchedAt: staleFetchedAt,
  });
  assert.equal(result.stale, true);
  assert.equal(result.nextHours.verdict, 'insufficient_data');
  assert.equal(result.nextSunrise.verdict, 'insufficient_data');
  assert.equal(result.nextHours.cloudLayer, null);
});

test('sunrise selection switches from today to tomorrow once today sunrise passes', () => {
  const payload = makePayload('2026-12-12T05:00:00Z', 40, {}, [
    '2026-12-12T08:00',
    '2026-12-13T08:01',
  ]);

  const beforeSunrise = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, {
    now: new Date('2026-12-12T07:15:00Z'),
  });
  assert.equal(beforeSunrise.nextSunrise.isTomorrow, false);
  assert.equal(beforeSunrise.nextSunrise.madeiraDate, '2026-12-12');
  assert.equal(beforeSunrise.nextSunrise.sunriseTime, '2026-12-12T08:00:00.000Z');

  const afterSunrise = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, {
    now: new Date('2026-12-12T08:05:00Z'),
  });
  assert.equal(afterSunrise.nextSunrise.isTomorrow, true);
  assert.equal(afterSunrise.nextSunrise.madeiraDate, '2026-12-13');
  assert.equal(afterSunrise.nextSunrise.sunriseTime, '2026-12-13T08:01:00.000Z');
});

test('Madeira summer time (UTC+1) date rollover treats 23:30Z as already next calendar day in Atlantic/Madeira', () => {
  // In July, Atlantic/Madeira is WEST (UTC+1).
  // 2026-07-10T23:30:00Z is 2026-07-11 00:30 in Madeira!
  // So 2026-07-11 sunrise (06:10Z = 07:10 WEST) is TODAY in Madeira (isTomorrow === false).
  const now = new Date('2026-07-10T23:30:00Z');
  const payload = makePayload('2026-07-10T22:00:00Z', 36, {}, [
    '2026-07-10T06:09',
    '2026-07-11T06:10',
    '2026-07-12T06:11',
  ]);
  const result = forecastMod.buildViewpointVisibilityForecast(bicaConfig, payload, { now });
  assert.equal(result.nextSunrise.madeiraDate, '2026-07-11');
  assert.equal(result.nextSunrise.isTomorrow, false);
  assert.equal(forecastMod.formatMadeiraHour(result.nextSunrise.sunriseTime, 'en-GB'), '07:10');
});

test('all 7 locales have complete visibility copy and valid Bica da Cana SEO metadata', () => {
  for (const locale of configMod.supportedLocales) {
    const copy = i18nMod.viewpointVisibilityCopy[locale];
    assert.ok(copy, `missing copy for ${locale}`);
    assert.ok(copy.heading('Bica da Cana').includes('Bica da Cana'));
    assert.ok(copy.verdicts.good.trim().length > 0);
    assert.ok(copy.verdicts.fog_risk.trim().length > 0);
    assert.ok(copy.verdicts.insufficient_data.trim().length > 0);
    assert.ok(copy.cloudLayers.clouds_below.trim().length > 0);
    assert.ok(copy.cloudLayers.in_cloud.trim().length > 0);
    assert.ok(copy.cameraKindLabels.snapshot.trim().length > 0);
    assert.ok(!/video|відео|stream|трансляц/i.test(copy.cameraKindLabels.snapshot), `snapshot label for ${locale} must not claim video stream`);

    const seo = i18nMod.bicaDaCanaSeoMeta[locale];
    assert.ok(seo, `missing SEO meta for ${locale}`);
    const fittedTitle = seoMod.fitSeoTitle(seo.title);
    const fittedDesc = seoMod.fitSeoDescription(seo.description, locale, 'explore');
    assert.ok(fittedTitle.includes('Bica da Cana'), `title missing Bica da Cana for ${locale}`);
    assert.ok(fittedTitle.length <= 60, `title too long for ${locale}: ${fittedTitle.length}`);
    assert.ok(fittedDesc.length >= 115 && fittedDesc.length <= 158, `desc length out of bounds for ${locale}: ${fittedDesc.length}`);
  }
});

test('browser timeout rejects and aborts even when an upstream response never settles', async () => {
  const { fetchViewpointVisibility } = loadTs(path.resolve(__dirname, 'viewpointVisibilityClient.ts'));
  const original = global.fetch;
  let operation;
  global.fetch = (url, options) => {
    assert.equal(url, '/api/viewpoint-visibility/bica-da-cana');
    operation = options.signal;
    return new Promise(() => {});
  };
  try {
    const lifetime = new AbortController();
    await assert.rejects(fetchViewpointVisibility('bica-da-cana', lifetime.signal, 5), /timed out/);
    assert.equal(operation.aborted, true);
    assert.equal(lifetime.signal.aborted, false);
  } finally {
    global.fetch = original;
  }
});

test('legacy query endpoint is never cacheable and only configured slugs redirect', () => {
  const legacy = loadTs(path.resolve(__dirname, '../pages/api/viewpoint-visibility.ts')).default;
  const response = () => ({
    headers: {}, code: 0,
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(value) { this.body = value; return this; },
    redirect(code, href) { this.code = code; this.href = href; return this; },
  });
  for (const [slug, code] of [['bica-da-cana', 307], ['fanal-forest', 307], ['mercado-dos-lavradores', 404], [undefined, 400]]) {
    const res = response();
    legacy({ method: 'GET', query: { slug } }, res);
    assert.equal(res.code, code);
    assert.equal(res.headers['Cache-Control'], 'no-store');
    assert.equal(res.headers['CDN-Cache-Control'], 'no-store');
    if (code === 307) assert.equal(res.href, `/api/viewpoint-visibility/${slug}`);
  }
});
