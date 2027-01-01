import Head from 'next/head';
import Link from 'next/link';
import Layout from './Layout';
import Breadcrumbs from './Breadcrumbs';
import { cameras, getLocalizedCamera } from './cameraData';
import { getLocationBySlug } from '../data/plannerLocations';
import { localePath } from '../lib/i18n/config';
import { useMessages } from '../lib/i18n/useMessages';
import { useText } from '../lib/i18n/TranslationProvider';
import { EXPLORE_HUBS, EXPLORE_HUB_SLUGS, type ExploreHubSlug } from '../lib/exploreHubs';
import { breadcrumbNavLabels } from '../lib/seoHubs';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import type { Locale } from '../lib/i18n/config';
import type { SunnyHubTelemetry } from '../lib/sunnyHubTelemetry.server';
import { buildSunnyHubSsrSummary, formatUtcTime, SUNNY_CONDITION_LABELS } from '../lib/ssrTelemetrySummary';

const SITE_URL = 'https://madeiralivecams.com';

const SUNNY_TABLE_COPY: Record<Locale, {
  heading: string;
  cols: { spot: string; temp: string; clouds: string; wind: string; rain: string; status: string };
  sourceNote: string;
}> = {
  en: {
    heading: 'Live Madeira Microclimate Comparison (Where Is It Sunny Now)',
    cols: { spot: 'Location', temp: 'Temp', clouds: 'Clouds', wind: 'Wind', rain: 'Rain', status: 'Sky now' },
    sourceNote: 'Source: Open-Meteo current hourly model (refreshed every 15 min).',
  },
  pt: {
    heading: 'Comparação em Direto dos Microclimas da Madeira',
    cols: { spot: 'Local', temp: 'Temp.', clouds: 'Nuvens', wind: 'Vento', rain: 'Chuva', status: 'Estado' },
    sourceNote: 'Fonte: modelo Open-Meteo (atualizado a cada 15 min).',
  },
  de: {
    heading: 'Live-Mikroklima-Vergleich Madeira (Wo scheint die Sonne?)',
    cols: { spot: 'Ort', temp: 'Temp.', clouds: 'Wolken', wind: 'Wind', rain: 'Regen', status: 'Wetter' },
    sourceNote: 'Quelle: Open-Meteo (alle 15 Min. aktualisiert).',
  },
  fr: {
    heading: 'Comparaison en Direct des Microclimats de Madère',
    cols: { spot: 'Lieu', temp: 'Temp.', clouds: 'Nuages', wind: 'Vent', rain: 'Pluie', status: 'Ciel' },
    sourceNote: 'Source : Open-Meteo (actualisé toutes les 15 min).',
  },
  es: {
    heading: 'Comparativa en Directo de Microclimas en Madeira',
    cols: { spot: 'Lugar', temp: 'Temp.', clouds: 'Nubes', wind: 'Viento', rain: 'Lluvia', status: 'Estado' },
    sourceNote: 'Fuente: Open-Meteo (actualizado cada 15 min).',
  },
  pl: {
    heading: 'Porównanie Mikroklimatu Madery na Żywo (Gdzie jest słońce?)',
    cols: { spot: 'Miejsce', temp: 'Temp.', clouds: 'Chmury', wind: 'Wiatr', rain: 'Deszcz', status: 'Niebo' },
    sourceNote: 'Źródło: Open-Meteo (odświeżane co 15 min).',
  },
  uk: {
    heading: 'Порівняння мікроклімату Мадейри наживо (де зараз сонячно)',
    cols: { spot: 'Локація', temp: 'Темп.', clouds: 'Хмари', wind: 'Вітер', rain: 'Дощ', status: 'Небо зараз' },
    sourceNote: 'Джерело: Open-Meteo (оновлення кожні 15 хв).',
  },
  ru: {
    heading: 'Сравнение микроклимата Мадейры в реальном времени (где сейчас солнечно)',
    cols: { spot: 'Локация', temp: 'Темп.', clouds: 'Облака', wind: 'Ветер', rain: 'Дождь', status: 'Небо сейчас' },
    sourceNote: 'Источник: Open-Meteo (обновление каждые 15 мин).',
  }
};

export default function ExploreHubPage({
  hubSlug,
  sunnyTelemetry = null,
  generatedAt,
}: {
  hubSlug: ExploreHubSlug;
  sunnyTelemetry?: SunnyHubTelemetry | null;
  generatedAt?: string;
}) {
  const { translate: localize, language } = useText();
  const { locale, siteLocale } = useMessages();
  const hub = EXPLORE_HUBS[hubSlug];
  const copy = hub.copy[siteLocale];
  const pageTitle = fitSeoTitle(copy.title);
  const pageDesc = fitSeoDescription(copy.description, siteLocale, 'explore');
  const currentPath = `/explore/${hub.slug}`;
  const canonicalUrl = `${SITE_URL}${localePath(siteLocale, currentPath)}`;

  const resolvedSpots = hub.spots
    .map(spot => {
      const location = getLocationBySlug(spot.slug);
      if (!location) return null;
      const camera = spot.cameraId ? cameras.find(c => c.id === spot.cameraId) ?? null : null;
      return { spot, location, camera };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: copy.h1,
    url: canonicalUrl,
    numberOfItems: resolvedSpots.length,
    itemListElement: resolvedSpots.map(({ location }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: locale === 'uk' ? location.name.uk : localize(location.name.en),
      url: `${SITE_URL}${localePath(siteLocale, `/explore/${location.slug}`)}`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy.faqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  const isSunnyHub = hubSlug === 'where-is-it-sunny-madeira';
  const sunnyDateModified = isSunnyHub ? (sunnyTelemetry?.fetchedAt ?? generatedAt) : undefined;
  const sunnySsrSummary = isSunnyHub
    ? buildSunnyHubSsrSummary(sunnyTelemetry, siteLocale, generatedAt ?? '2026-12-27T00:00:00.000Z')
    : null;
  const sunnyTableCopy = SUNNY_TABLE_COPY[siteLocale];
  const sunnySpotBySlug = new Map((sunnyTelemetry?.spots ?? []).map(s => [s.slug, s]));
  const webPageSchema = isSunnyHub ? {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description: pageDesc,
    url: canonicalUrl,
    inLanguage: siteLocale,
    ...(sunnyDateModified ? { dateModified: sunnyDateModified } : {}),
    isPartOf: { '@type': 'WebSite', name: 'Madeira Live Cams', url: SITE_URL },
  } : null;

  const otherHubs = EXPLORE_HUB_SLUGS.filter(slug => slug !== hubSlug);

  return (
    <Layout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, '\\u003c') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />
        {webPageSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema).replace(/</g, '\\u003c') }} />}
      </Head>
      <main className="page-shell space-y-8">
        <Breadcrumbs
          locale={siteLocale}
          currentPath={currentPath}
          items={[
            { label: breadcrumbNavLabels[siteLocale].home, href: '/' },
            { label: breadcrumbNavLabels[siteLocale].locations, href: '/cameras' },
            { label: copy.navLabel },
          ]}
        />

        <header className="space-y-3 rounded-2xl border border-hairline bg-surface1 p-5 sm:p-7">
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{copy.h1}</h1>
          {sunnySsrSummary && (
            <p className="rounded-lg border border-hairline bg-surface2/80 px-3 py-2 text-xs leading-6 text-ink sm:text-sm" data-testid="sunny-hub-ssr-summary">
              {sunnySsrSummary}
            </p>
          )}
          <p className="max-w-3xl text-sm leading-relaxed text-inkMuted sm:text-base">{copy.answerFirst}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={hub.ctaHref}
              locale={language}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accentHover sm:text-sm"
            >
              <span>{hub.ctaLabel[siteLocale]}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <span className="text-xs text-inkSubtle">
              Data:{' '}
              <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Open-Meteo</a>
              {' · '}
              <a href="https://www.ipma.pt/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">IPMA</a>
              {' · '}
              <a href="https://simplifica.madeira.gov.pt/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">IFCN / SIMplifica</a>
            </span>
          </div>
        </header>

        {isSunnyHub && sunnyTelemetry && sunnyTelemetry.spots.length > 0 && (
          <section aria-labelledby="sunny-live-table-heading" className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 id="sunny-live-table-heading" className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                {sunnyTableCopy.heading}
              </h2>
              <span className="font-mono text-xs text-inkSubtle">
                <time dateTime={sunnyTelemetry.fetchedAt}>{formatUtcTime(sunnyTelemetry.fetchedAt)}</time>
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-hairline bg-surface1">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-hairline bg-surface2/70 text-[11px] font-semibold text-inkSubtle">
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.spot}</th>
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.temp}</th>
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.clouds}</th>
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.wind}</th>
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.rain}</th>
                    <th scope="col" className="px-3 py-2.5">{sunnyTableCopy.cols.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline font-mono tabular-nums">
                  {resolvedSpots.map(({ location, spot }) => {
                    const row = sunnySpotBySlug.get(location.slug);
                    if (!row) return null;
                    const locName = locale === 'uk' ? location.name.uk : localize(location.name.en);
                    return (
                      <tr key={location.slug}>
                        <td className="px-3 py-2 font-sans font-semibold text-ink">
                          <Link href={`/explore/${location.slug}`} locale={language} className="hover:text-accent hover:underline">
                            {locName}
                          </Link>
                          {spot.badge && <span className="ml-2 text-[11px] font-normal text-inkSubtle">{spot.badge}</span>}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2 text-ink">{row.tempC !== null ? `${row.tempC.toFixed(1)}°C` : '—'}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-inkMuted">{row.cloudCoverPct !== null ? `${row.cloudCoverPct}%` : '—'}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-inkMuted">{row.windKmh !== null ? `${row.windKmh} km/h` : '—'}</td>
                        <td className="whitespace-nowrap px-3 py-2 text-inkMuted">{row.precipMm !== null ? `${row.precipMm} mm` : '—'}</td>
                        <td className="whitespace-nowrap px-3 py-2 font-sans text-ink">{SUNNY_CONDITION_LABELS[siteLocale][row.condition]}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-inkSubtle">
              {sunnyTableCopy.sourceNote}{' '}
              <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Open-Meteo</a>
            </p>
          </section>
        )}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resolvedSpots.map(({ spot, location, camera }) => {
            const locName = locale === 'uk' ? location.name.uk : localize(location.name.en);
            const locSummary = locale === 'uk' ? location.summary.uk : localize(location.summary.en);
            const displayCam = camera ? getLocalizedCamera(camera, locale) : null;
            return (
              <article key={location.slug} className="flex flex-col justify-between rounded-xl border border-hairline bg-surface1 p-4 transition hover:border-hairlineStrong hover:bg-surface2">
                <div className="space-y-2">
                  {spot.badge && (
                    <span className="inline-block rounded-full border border-hairlineStrong bg-surface2 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted">
                      {spot.badge}
                    </span>
                  )}
                  <h2 className="text-base font-semibold text-ink">
                    <Link href={`/explore/${location.slug}`} locale={language} className="hover:text-accent hover:underline">
                      {locName}
                    </Link>
                  </h2>
                  <p className="text-xs leading-relaxed text-inkMuted sm:text-sm">{locSummary}</p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-hairline pt-3">
                  <Link
                    href={`/explore/${location.slug}`}
                    locale={language}
                    className="rounded-lg border border-hairlineStrong bg-surface2 px-3 py-1.5 text-xs font-medium text-ink transition hover:border-accent"
                  >
                    {localize('Guide & forecast')} →
                  </Link>
                  {displayCam && (
                    <Link
                      href={`/cameras/${displayCam.id}`}
                      locale={language}
                      className="rounded-lg border border-statusOk/35 bg-statusOk/10 px-3 py-1.5 text-xs font-medium text-[#6ee787] transition hover:border-statusOk"
                    >
                      📹 {localize(displayCam.name)}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        <section className="space-y-4 border-t border-hairline pt-6">
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.faqHeading}</h2>
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {copy.faqs.map(item => (
              <div key={item.question} className="rounded-xl border border-hairline bg-surface1 p-4">
                <dt className="font-semibold text-ink">{item.question}</dt>
                <dd className="mt-2 text-sm leading-6 text-inkMuted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <nav aria-label="More Madeira guides" className="flex flex-wrap gap-2 border-t border-hairline pt-6">
          {otherHubs.map(slug => (
            <Link
              key={slug}
              href={`/explore/${slug}`}
              locale={language}
              className="rounded-full border border-hairline bg-surface1 px-3.5 py-1.5 text-xs font-medium text-inkMuted transition hover:border-accent hover:text-ink"
            >
              {EXPLORE_HUBS[slug].copy[siteLocale].navLabel} →
            </Link>
          ))}
        </nav>
      </main>
    </Layout>
  );
}
