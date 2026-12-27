const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, file);
}

const { cameras } = require('../components/cameraData.ts');
const { locations } = require('../data/plannerLocations.ts');
const { supportedLocales } = require('../lib/i18n/config.ts');
const { fitSeoDescription, fitSeoTitle } = require('../lib/seoMeta.ts');
const {
  getCameraSeoOverride,
  getCameraSocialImage,
  getExploreH1Override,
  getExploreSeoOverride,
  getLocationCameraBanner,
  getLocationFaqs,
  shortExploreTitleSuffix,
} = require('../lib/seoOverrides.ts');
const { AIRPORT_FAQS, LPMA_WIND_LIMIT_ROWS } = require('../lib/airportSeoContent.ts');
const { TRIP_PLAN_SEO } = require('../lib/tripPlanSeo.ts');
const { breadcrumbNavLabels, liveCamsGuideCopy, POPULAR_PR_GUIDES, trailAvailabilitySeo } = require('../lib/seoHubs.ts');
const { madeiraTodayUi } = require('../lib/i18n/madeiraTodayUi.ts');
const { isPrivateOrUtilityPath } = require('../lib/i18n/coverage.ts');
const { EXPLORE_HUBS, EXPLORE_HUB_SLUGS } = require('../lib/exploreHubs.ts');

const optimizedImages = JSON.parse(fs.readFileSync('data/optimized-images.json', 'utf8'));
const validCameraIds = new Set(cameras.map(camera => camera.id));
const validLocationSlugs = new Set(locations.map(location => location.slug));

// 1. SiteFooter must not contain broken /cameras/funchal link, sitemap must include /live-cams
const footerSrc = fs.readFileSync('components/SiteFooter.tsx', 'utf8');
assert.ok(!footerSrc.includes('"/cameras/funchal"'), 'SiteFooter must not link to non-existent /cameras/funchal');
assert.ok(footerSrc.includes('"/cameras/funchal-pontinha"'), 'SiteFooter must link to /cameras/funchal-pontinha');
const sitemapSrc = fs.readFileSync('pages/sitemap-pages.xml.tsx', 'utf8');
assert.ok(sitemapSrc.includes("'/live-cams'"), 'sitemap-pages.xml.tsx must include /live-cams');

// 2. fitSeoTitle preserves shortSuffix instead of leaving a bare place name
const fittedPt = fitSeoTitle(
  'Aeroporto Internacional da Madeira | Guia de viagem da Madeira',
  60,
  shortExploreTitleSuffix('pt'),
);
assert.equal(fittedPt, 'Aeroporto Internacional da Madeira | Guia Madeira');
assert.ok(fittedPt.length <= 60);

// 3. Validate camera overrides & social images across all locales
const priorityCameras = [
  'madeira-airport',
  'funchal-pontinha',
  'achada-do-teixeira',
  'boaventura',
  'eira-do-serrado',
  'pico-do-arieiro',
  'machico',
];
for (const cameraId of priorityCameras) {
  assert.ok(validCameraIds.has(cameraId), `Unknown camera id: ${cameraId}`);
  for (const locale of supportedLocales) {
    const override = getCameraSeoOverride(cameraId, locale);
    assert.ok(override, `Missing camera override for ${cameraId} [${locale}]`);
    assert.ok(override.title.length <= 60, `Camera title > 60 chars (${override.title.length}): ${cameraId} [${locale}]`);
    assert.ok(override.description.length <= 158, `Camera raw desc > 158 (${override.description.length}): ${cameraId} [${locale}]`);
    const desc = fitSeoDescription(override.description, locale, 'camera');
    assert.ok(desc.length >= 115 && desc.length <= 158, `Camera desc out of range (${desc.length}): ${cameraId} [${locale}]`);
    assert.ok(override.localContext.length >= 80, `Camera localContext too short: ${cameraId} [${locale}]`);
  }
}

for (const camera of cameras) {
  const image = getCameraSocialImage(camera);
  if (camera.youtubeId) {
    assert.equal(image, `https://i.ytimg.com/vi/${camera.youtubeId}/hqdefault.jpg`);
  } else {
    const pathname = new URL(image).pathname;
    assert.ok(
      optimizedImages[pathname] || fs.existsSync(`public${pathname}`),
      `Missing camera fallback image ${pathname} for ${camera.id}`,
    );
  }
}

// 4. Validate explore overrides, banners, and FAQs across all locales
const priorityExplore = [
  'madeira-international-airport',
  'anjos-waterfall',
  'pr13-vereda-do-fanal',
  'madeira-airport-spotting',
  'fanal-forest',
  'cabo-girao-skywalk',
  'ponta-de-sao-lourenco',
  'pr6-25-fontes',
  'pr9-levada-do-caldeirao-verde',
  'achadas-da-cruz-cable-car',
  'porto-moniz-natural-pools',
  'praia-do-porto-do-seixal',
  'ponta-do-rosto',
  'miradouro-do-guindaste',
];
for (const slug of priorityExplore) {
  for (const locale of supportedLocales) {
    const override = getExploreSeoOverride(slug, locale);
    assert.ok(override, `Missing explore override for ${slug} [${locale}]`);
    assert.ok(override.title.length <= 60, `Explore title > 60 chars (${override.title.length}): ${slug} [${locale}]`);
    assert.ok(override.description.length <= 158, `Explore raw desc > 158 (${override.description.length}): ${slug} [${locale}]`);
    const desc = fitSeoDescription(override.description, locale, 'explore');
    assert.ok(desc.length >= 115 && desc.length <= 158, `Explore desc out of range (${desc.length}): ${slug} [${locale}]`);
  }
}

for (const slug of ['madeira-international-airport', 'eira-do-serrado', 'pr13-vereda-do-fanal', 'madeira-airport-spotting']) {
  for (const locale of supportedLocales) {
    const banner = getLocationCameraBanner(slug, locale);
    assert.ok(banner && banner.links.length > 0, `Missing banner for ${slug} [${locale}]`);
    for (const link of banner.links) {
      if (link.href.startsWith('/cameras/')) {
        const id = link.href.slice('/cameras/'.length);
        assert.ok(validCameraIds.has(id), `Banner links to invalid camera ${id} on ${slug}`);
      }
    }
  }
}

const elevenTelemetrySlugs = [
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
];
for (const slug of elevenTelemetrySlugs) {
  for (const locale of supportedLocales) {
    const faqs = getLocationFaqs(slug, locale);
    assert.ok(faqs.length >= 3, `Expected >= 3 FAQs for ${slug} [${locale}], got ${faqs.length}`);
    const h1 = getExploreH1Override(slug, locale);
    assert.ok(h1 && h1.length >= 15, `Missing H1 override for ${slug} [${locale}]`);
  }
}
assert.ok(
  !/Teleférico/i.test(getExploreH1Override('achadas-da-cruz-cable-car', 'en')),
  'EN achadas-da-cruz-cable-car H1 must be in English, not Portuguese',
);
for (const slug of ['bica-da-cana']) {
  for (const locale of supportedLocales) {
    const faqs = getLocationFaqs(slug, locale);
    assert.ok(faqs.length >= 2, `Missing FAQs for ${slug} [${locale}]`);
  }
}

// Validate P1-3 (Airport FAQ + wind limits), P1-4 (Pontinha PT honest meta), P1-7 (/trip-plan), P3 hygiene
for (const locale of supportedLocales) {
  assert.ok(AIRPORT_FAQS[locale].length >= 3, `Missing airport FAQs [${locale}]`);
  const tp = TRIP_PLAN_SEO[locale];
  assert.ok(tp.title.length <= 60, `Trip plan title > 60 (${tp.title.length}) [${locale}]`);
  assert.ok(tp.description.length >= 115 && tp.description.length <= 158, `Trip plan desc out of range (${tp.description.length}) [${locale}]`);
  const introWords = tp.editorialParagraphs.join(' ').split(/\s+/).filter(Boolean).length;
  assert.ok(introWords >= 120 && introWords <= 240, `Trip plan editorial words out of range (${introWords}) [${locale}]`);
}
assert.ok(LPMA_WIND_LIMIT_ROWS.length >= 5, 'Expected at least 5 AIP LPMA wind limit rows');
const pontinhaPt = getCameraSeoOverride('funchal-pontinha', 'pt');
assert.ok(!/em direto 24h|\(HD\)/i.test(pontinhaPt.title + ' ' + pontinhaPt.description), 'Pontinha PT meta must not claim em direto 24h (HD)');
assert.ok(fs.readFileSync('components/HomeWeatherMap.tsx', 'utf8').includes('loading="lazy"'), 'HomeWeatherMap iframe must have loading="lazy"');
assert.ok(sitemapSrc.includes('<lastmod>'), 'sitemap-pages.xml.tsx must emit <lastmod>');

// 5. Validate P2 hub SEO (/trail-availability, /live-cams), breadcrumbs, PR guide links, and llms.txt
for (const locale of supportedLocales) {
  const trailSeo = trailAvailabilitySeo[locale];
  assert.ok(trailSeo.title.length <= 60, `Trail title > 60 (${trailSeo.title.length}) [${locale}]`);
  assert.ok(trailSeo.description.length >= 115 && trailSeo.description.length <= 158, `Trail desc out of range (${trailSeo.description.length}) [${locale}]`);
  const guide = liveCamsGuideCopy[locale];
  assert.equal(guide.regions.length, 3, `liveCamsGuideCopy regions must have 3 items [${locale}]`);
  assert.ok(guide.faqs.length >= 2, `liveCamsGuideCopy faqs missing [${locale}]`);
  assert.ok(breadcrumbNavLabels[locale].home && breadcrumbNavLabels[locale].liveCams && breadcrumbNavLabels[locale].locations);
}
for (const pr of POPULAR_PR_GUIDES) {
  assert.ok(validLocationSlugs.has(pr.slug), `Invalid PR guide slug in POPULAR_PR_GUIDES: ${pr.slug}`);
}
const llmsTxt = fs.readFileSync('public/llms.txt', 'utf8');
assert.ok(!llmsTxt.includes('/weather-guide'), 'public/llms.txt must not point to redirected /weather-guide');
assert.ok(llmsTxt.includes('/live-cams'), 'public/llms.txt must include /live-cams');
assert.ok(llmsTxt.includes('/content-guide') && llmsTxt.includes('https://madeiralivecams.com/car-rental') && llmsTxt.includes('/explore/madeira-airport-spotting') && llmsTxt.includes('Data freshness:'), 'public/llms.txt missing P3 entries');

// 6. Validate vercel.json edge 301 redirects, Event/ItemList schemas, and 5-locale airport spotting catalogs
const vercelConfig = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
assert.ok(Array.isArray(vercelConfig.redirects) && vercelConfig.redirects.length >= 5, 'vercel.json must define edge 301 redirects');
for (const rule of vercelConfig.redirects) {
  assert.equal(rule.statusCode, 301);
  assert.equal(rule.permanent, undefined, 'vercel.json redirect must not set both permanent and statusCode');
}
assert.ok(vercelConfig.redirects.some(r => r.source === '/explore' && !r.has && r.destination === '/cameras'), 'vercel.json must redirect /explore -> /cameras');
assert.ok(vercelConfig.redirects.some(r => r.source === '/stays' && !r.has && r.destination === '/trip-plan'), 'vercel.json must redirect /stays -> /trip-plan');

for (const locale of ['pt', 'es', 'de', 'fr', 'pl']) {
  const cat = JSON.parse(fs.readFileSync(`lib/i18n/catalogs/${locale}.json`, 'utf8'));
  assert.ok(cat['Madeira Airport Spotting'], `Missing Madeira Airport Spotting translation in ${locale}.json`);
  assert.ok(cat['Madeira Airport Bridge Viewpoint'], `Missing Madeira Airport Bridge Viewpoint translation in ${locale}.json`);
}
assert.ok(fs.readFileSync('pages/parties.tsx', 'utf8').includes("'@type': 'Event'"), 'pages/parties.tsx must emit Event JSON-LD');
assert.ok(fs.readFileSync('pages/cameras.tsx', 'utf8').includes("'@type': 'ItemList'"), 'pages/cameras.tsx must emit ItemList JSON-LD');

// 7. Validate Step 1 de-cannibalization & Next.js redirects / security headers
const airportWordRe = /\b(fnc|airport|aeroporto|flughafen|a[eé]roport|aeropuerto|lotnisko)\b|аеропорт/i;
const webcamWordRe = /\b(webcam|live cam|kamera)\b|вебкамер/i;
for (const locale of supportedLocales) {
  const homeTitle = madeiraTodayUi[locale].seo.title;
  assert.ok(homeTitle.length <= 60, `Home title > 60 chars (${homeTitle.length}) [${locale}]: ${homeTitle}`);
  assert.ok(!airportWordRe.test(homeTitle), `Home title must not cannibalize FNC airport [${locale}]: ${homeTitle}`);
  assert.ok(madeiraTodayUi[locale].airport.runwayCamAnchor.length >= 20, `Missing airport runwayCamAnchor [${locale}]`);

  const airportExplore = getExploreSeoOverride('madeira-international-airport', locale);
  assert.ok(!webcamWordRe.test(airportExplore.title), `Airport explore title must not cannibalize webcam [${locale}]: ${airportExplore.title}`);
}
const nextConfigSrc = fs.readFileSync('next.config.mjs', 'utf8');
assert.ok(nextConfigSrc.includes("source: '/explore'") && nextConfigSrc.includes("destination: '/cameras'"), 'next.config.mjs must redirect /explore -> /cameras');
assert.ok(nextConfigSrc.includes("source: '/stays'") && nextConfigSrc.includes("destination: '/trip-plan'"), 'next.config.mjs must redirect /stays -> /trip-plan');
assert.ok(nextConfigSrc.includes('X-Content-Type-Options') && nextConfigSrc.includes('Referrer-Policy'), 'next.config.mjs must include security headers');

// 8. Validate Step 3 index hygiene, robots.txt RFC 9309, homepage JSON-LD/Twitter, a11y, and footer hub links
assert.ok(!sitemapSrc.includes('/stays/'), 'sitemap-pages.xml.tsx must exclude orphan /stays/* URLs');
assert.equal(isPrivateOrUtilityPath('/stays/villa-kent'), true, '/stays/* must be marked private/noindex');
const appSrc = fs.readFileSync('pages/_app.tsx', 'utf8');
assert.ok(appSrc.includes('hiddenFromExplore'), '_app.tsx must noindex hiddenFromExplore location pages');
const robotsBlocks = fs.readFileSync('public/robots.txt', 'utf8').split(/\r?\n\r?\n/).filter(b => b.includes('User-agent:'));
assert.ok(robotsBlocks.length >= 8, 'robots.txt must define User-agent blocks');
for (const block of robotsBlocks) {
  assert.ok(block.includes('Disallow: /guide/') && block.includes('Disallow: /admin/'), `robots.txt block missing /guide/ or /admin/ disallow:\n${block}`);
}
const homeSrc = fs.readFileSync('pages/index.tsx', 'utf8');
assert.ok(homeSrc.includes('name="twitter:card"') && homeSrc.includes('buildHomeStructuredData'), 'pages/index.tsx must emit twitter:card and Organization/WebSite JSON-LD');
assert.ok(fs.readFileSync('components/Layout.tsx', 'utf8').includes('href="#main-content"'), 'Layout.tsx must include skip-to-content link');
assert.ok(fs.readFileSync('pages/trip-plan.tsx', 'utf8').includes('<textarea readOnly aria-label='), 'trip-plan.tsx textarea must have aria-label');
assert.ok(footerSrc.includes('href="/cameras"') && footerSrc.includes('href="/explore/bica-da-cana"'), 'SiteFooter must link to /cameras hub and flagship /explore/* guides');

// 9. Validate Step 5 thematic pSEO hubs & AI Citability (Answer-First + LPMA METAR)
assert.equal(EXPLORE_HUB_SLUGS.length, 5, 'Expected 5 thematic pSEO hubs');
for (const slug of EXPLORE_HUB_SLUGS) {
  const hub = EXPLORE_HUBS[slug];
  assert.ok(fs.existsSync(`pages/explore/${slug}.tsx`), `Missing static hub page pages/explore/${slug}.tsx`);
  assert.ok(llmsTxt.includes(`/explore/${slug}`), `public/llms.txt must list /explore/${slug}`);
  for (const spot of hub.spots) {
    assert.ok(validLocationSlugs.has(spot.slug), `Invalid location slug ${spot.slug} in hub ${slug}`);
    if (spot.cameraId) assert.ok(validCameraIds.has(spot.cameraId), `Invalid cameraId ${spot.cameraId} in hub ${slug}`);
  }
  for (const locale of supportedLocales) {
    const c = hub.copy[locale];
    assert.ok(c.title.length <= 60, `Hub title > 60 (${c.title.length}): ${slug} [${locale}]`);
    assert.ok(c.description.length >= 115 && c.description.length <= 158, `Hub desc out of range (${c.description.length}): ${slug} [${locale}]`);
    assert.ok(c.faqs.length >= 2, `Hub FAQs < 2: ${slug} [${locale}]`);
  }
}
assert.ok(sitemapSrc.includes('EXPLORE_HUB_SLUGS'), 'sitemap-pages.xml.tsx must include thematic pSEO hubs');
assert.ok(homeSrc.includes('ipma.pt') && homeSrc.includes('simplifica.madeira.gov.pt') && homeSrc.includes('open-meteo.com'), 'Homepage must cite official IPMA/IFCN/Open-Meteo sources');
assert.ok(fs.readFileSync('pages/cameras/[id].tsx', 'utf8').includes('Runway 05/23') && fs.readFileSync('components/AirportWeatherPanel.tsx', 'utf8').includes('Latest LPMA METAR'), 'FNC airport page must expose Runway 05/23 and Latest LPMA METAR');

console.log('PASS: all P0+P1+P2+Vercel SEO fixes, overrides, hubs, breadcrumbs, redirects, schemas, and translations verified across all 7 locales.');
