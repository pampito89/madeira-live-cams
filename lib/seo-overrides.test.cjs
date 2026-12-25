const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (mod, file) => mod._compile(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, file);
}

const { cameras } = require('../components/cameraData.ts');
const { supportedLocales } = require('../lib/i18n/config.ts');
const { fitSeoDescription, fitSeoTitle } = require('../lib/seoMeta.ts');
const {
  getCameraSeoOverride,
  getCameraSocialImage,
  getExploreSeoOverride,
  getLocationCameraBanner,
  getLocationFaqs,
  shortExploreTitleSuffix,
} = require('../lib/seoOverrides.ts');

const optimizedImages = JSON.parse(fs.readFileSync('data/optimized-images.json', 'utf8'));
const validCameraIds = new Set(cameras.map(camera => camera.id));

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

for (const slug of ['bica-da-cana', 'anjos-waterfall']) {
  for (const locale of supportedLocales) {
    const faqs = getLocationFaqs(slug, locale);
    assert.ok(faqs.length >= 1, `Missing FAQs for ${slug} [${locale}]`);
  }
}

console.log('PASS: all origin/main SEO fixes, overrides, footer/sitemap guards, camera images, banners, and FAQs verified across all 7 locales.');
