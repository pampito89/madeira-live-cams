import type { GetServerSideProps } from 'next';
import { cameras } from '../components/cameraData';
import { locations } from '../data/plannerLocations';
import { EXPLORE_HUB_SLUGS } from '../lib/exploreHubs';
import { GUIDE_SUBPAGE_SLUGS } from '../lib/i18n/privateGuideSubpages';
import { localePath, type Locale } from '../lib/i18n/config';
import { defaultPageLocale, indexableLocales } from '../lib/i18n/coverage';
import { VIEWPOINT_VISIBILITY_CONFIGS } from '../lib/visibilityForecast';
const ORIGIN = 'https://madeiralivecams.com';
const STATIC_LASTMOD = '2026-12-27';
const LIVE_PATHS = new Set([
  '/',
  '/live-cams',
  '/parties',
  '/trail-availability',
  '/cameras/madeira-airport',
  '/explore/where-is-it-sunny-madeira',
  '/explore/pico-do-arieiro',
  ...Object.keys(VIEWPOINT_VISIBILITY_CONFIGS).map(slug => `/explore/${slug}`),
]);
function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, character => {
    const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
    return entities[character];
  });
}
function urlEntry(path: string, locale: Locale, alternates: readonly Locale[], todayDate: string) {
  const lastmod = LIVE_PATHS.has(path) ? todayDate : STATIC_LASTMOD;
  return [
    '  <url>',
    `    <loc>${escapeXml(`${ORIGIN}${localePath(locale, path)}`)}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    ...alternates.map(alternate => `    <xhtml:link rel="alternate" hreflang="${alternate}" href="${escapeXml(`${ORIGIN}${localePath(alternate, path)}`)}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${ORIGIN}${localePath(defaultPageLocale(path), path)}`)}" />`,
    '  </url>',
  ].join('\n');
}
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const todayDate = new Date().toISOString().slice(0, 10);
  const paths = Array.from(new Set([
    '/', '/live-cams', '/about', '/parties', '/privacy', '/cameras', '/trip-plan', '/trail-availability', '/car-rental', '/private-guide', '/explore/madeira-in-2006',
    ...GUIDE_SUBPAGE_SLUGS.map(slug => `/private-guide/${slug}`),
    ...cameras.map(camera => `/cameras/${camera.id}`),
    ...EXPLORE_HUB_SLUGS.map(slug => `/explore/${slug}`),
    ...locations.filter(location => !location.hiddenFromExplore).map(location => `/explore/${location.slug}`),
  ]));
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...paths.flatMap(path => {
      const locales = indexableLocales(path);
      return locales.map(locale => urlEntry(path, locale, locales, todayDate));
    }),
    '</urlset>',
  ].join('\n');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
  res.setHeader('CDN-Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(xml);
  return { props: {} };
};
export default function SitemapPages() { return null; }
