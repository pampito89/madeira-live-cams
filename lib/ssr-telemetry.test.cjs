const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

require.extensions['.ts'] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
}).outputText, file);

const {
  buildAirportSsrSummary,
  buildHomeSsrSummary,
  buildSunnyHubSsrSummary,
  buildViewpointSsrSummary,
  computeRunway0523Crosswind,
} = require('./ssrTelemetrySummary.ts');
const { getFallbackMadeiraToday } = require('./madeiraToday.ts');
const { getViewpointVisibilityConfig } = require('./visibilityForecast.ts');
const { supportedLocales } = require('./i18n/config.ts');

test('computeRunway0523Crosswind calculates crosswind component accurately', () => {
  // Wind straight down Runway 05 (050°) => 0 kt crosswind
  const aligned = computeRunway0523Crosswind(20, 50);
  assert.equal(aligned.crosswindKt, 0);
  assert.equal(aligned.runway, '05');

  // Wind perpendicular (140°) => full crosswind
  const perp = computeRunway0523Crosswind(20, 140);
  assert.equal(perp.crosswindKt, 20);
  assert.equal(perp.crosswindKmh, 37);

  // Variable wind returns null
  assert.equal(computeRunway0523Crosswind(12, 'VRB'), null);
});

test('airport SSR summary includes UTC time, METAR numbers, crosswind, and honest fallback', () => {
  const sampleMetar = {
    observedAt: '2026-12-27T09:30:00.000Z',
    fetchedAt: '2026-12-27T09:35:00.000Z',
    temperature: 19,
    windKnots: 18,
    gustKnots: 28,
    direction: 20,
    visibilityKm: 10,
    visibilityAtLeast: true,
    category: 'VFR',
    phenomena: '',
    raw: 'METAR LPMA 270930Z 02018G28KT 9999 BKN015 19/11 Q1033',
  };
  for (const locale of supportedLocales) {
    const live = buildAirportSsrSummary(sampleMetar, null, locale, '2026-12-27T09:35:00.000Z');
    assert.ok(live.includes('09:30 UTC'), live);
    assert.ok(live.includes('18 kt'), live);
    assert.ok(live.includes('NOAA AviationWeather'), live);
    assert.ok(!/undefined|NaN|null/.test(live), live);

    const fb = buildAirportSsrSummary(null, null, locale, '2026-12-27T09:35:00.000Z');
    assert.ok(fb.includes('09:35 UTC'), fb);
    assert.ok(fb.includes('NOAA AviationWeather'), fb);
    assert.ok(!/undefined|NaN|null/.test(fb), fb);
  }
});

test('viewpoint and sunny hub SSR summaries format live Open-Meteo telemetry with numbers, UTC time, and source across 7 locales', () => {
  const fanal = getViewpointVisibilityConfig('fanal-forest');
  const liveForecast = {
    slug: 'fanal-forest',
    source: 'Open-Meteo',
    fetchedAt: '2026-12-27T10:15:00.000Z',
    evaluatedAt: '2026-12-27T10:15:00.000Z',
    stale: false,
    elevationMeters: 1150,
    modelElevationMeters: 1140,
    nextHours: {
      verdict: 'fog_risk',
      cloudLayer: 'in_cloud',
      hours: [
        {
          time: '2026-12-27T10:00:00.000Z',
          visibilityMeters: 920,
          lowCloudPct: 82,
          midCloudPct: 30,
          highCloudPct: 10,
          precipitationMm: 0.2,
          precipitationProbPct: 45,
          windSpeedKmh: 16,
          cloud850Pct: 75,
          cloud800Pct: 20,
          humidity850Pct: 92,
          humidity800Pct: 60,
        },
      ],
    },
    nextSunrise: {
      verdict: 'good',
      cloudLayer: 'clouds_below',
      hours: [],
      sunriseTime: '2026-12-28T08:04:00.000Z',
      madeiraDate: '2026-12-28',
      isTomorrow: true,
    },
  };
  const liveSunny = {
    source: 'Open-Meteo',
    fetchedAt: '2026-12-27T10:15:00.000Z',
    spots: [
      { slug: 'calheta-beach', cameraId: 'calheta-beach', regionKey: 'southwest', elevationMeters: 10, tempC: 21.4, cloudCoverPct: 12, windKmh: 10, precipMm: 0, sunshineHoursToday: 8.5, condition: 'sunny' },
      { slug: 'anjos-waterfall', cameraId: 'ponta-do-sol', regionKey: 'southwest', elevationMeters: 30, tempC: 21.1, cloudCoverPct: 18, windKmh: 11, precipMm: 0, sunshineHoursToday: 8.1, condition: 'sunny' },
      { slug: 'funchal', cameraId: 'funchal-pontinha', regionKey: 'south', elevationMeters: 25, tempC: 20.5, cloudCoverPct: 25, windKmh: 14, precipMm: 0, sunshineHoursToday: 7.4, condition: 'sunny' },
      { slug: 'porto-moniz-natural-pools', cameraId: 'porto-moniz', regionKey: 'northwest', elevationMeters: 5, tempC: 18.2, cloudCoverPct: 74, windKmh: 22, precipMm: 0.3, sunshineHoursToday: 3.0, condition: 'rainy' },
    ],
  };

  for (const locale of supportedLocales) {
    const vpLive = buildViewpointSsrSummary(fanal, liveForecast, locale, liveForecast.fetchedAt);
    assert.ok(vpLive.includes('10:15 UTC') && vpLive.includes('920') && vpLive.includes('82%') && vpLive.includes('Open-Meteo'), vpLive);
    assert.ok(!/undefined|NaN|null/.test(vpLive), vpLive);

    const sunnyLive = buildSunnyHubSsrSummary(liveSunny, locale, liveSunny.fetchedAt);
    assert.ok(sunnyLive.includes('10:15 UTC') && sunnyLive.includes('Calheta') && sunnyLive.includes('12%') && sunnyLive.includes('Open-Meteo'), sunnyLive);
    assert.ok(!/undefined|NaN|null/.test(sunnyLive), sunnyLive);
  }
});

test('viewpoint, sunny hub, and home SSR summaries return honest fallbacks with zero empty values', () => {
  const fanal = getViewpointVisibilityConfig('fanal-forest');
  const homeFallback = getFallbackMadeiraToday();

  for (const locale of supportedLocales) {
    const vpFb = buildViewpointSsrSummary(fanal, null, locale, '2026-12-27T10:00:00.000Z');
    assert.ok(vpFb.includes('10:00 UTC') && vpFb.includes('Open-Meteo'), vpFb);
    assert.ok(!/undefined|NaN|null/.test(vpFb), vpFb);

    const sunnyFb = buildSunnyHubSsrSummary(null, locale, '2026-12-27T10:00:00.000Z');
    assert.ok(sunnyFb.includes('10:00 UTC') && sunnyFb.includes('Open-Meteo'), sunnyFb);
    assert.ok(!/undefined|NaN|null/.test(sunnyFb), sunnyFb);

    const homeStr = buildHomeSsrSummary(homeFallback, locale);
    assert.ok(homeStr.includes('UTC') && homeStr.includes('Open-Meteo'), homeStr);
    assert.ok(!/undefined|NaN|null|, mm/.test(homeStr), homeStr);
  }
});
