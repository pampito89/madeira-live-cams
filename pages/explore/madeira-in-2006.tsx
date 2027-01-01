import Head from 'next/head';
import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import Layout from '../../components/Layout';
import { localePath } from '../../lib/i18n/config';
import { madeiraIn2006Copy } from '../../lib/i18n/madeiraIn2006Page';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';
import { useText } from '../../lib/i18n/TranslationProvider';
import { useMessages } from '../../lib/i18n/useMessages';
import { breadcrumbNavLabels } from '../../lib/seoHubs';
import { fitSeoDescription, fitSeoTitle } from '../../lib/seoMeta';

const SITE_URL = 'https://madeiralivecams.com';
const PAGE_PATH = '/explore/madeira-in-2006';
const PUBLISHED_ISO = '2026-12-27';

export default function MadeiraIn2006Page() {
  const { language } = useText();
  const { siteLocale } = useMessages();
  const copy = madeiraIn2006Copy[siteLocale];
  const pageTitle = fitSeoTitle(copy.seoTitle);
  const pageDesc = fitSeoDescription(copy.seoDescription, siteLocale, 'explore');
  const canonicalUrl = `${SITE_URL}${localePath(siteLocale, PAGE_PATH)}`;
  const articleLanguage = siteLocale === 'uk' ? 'uk' : 'en';

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: copy.h1,
    description: pageDesc,
    url: canonicalUrl,
    inLanguage: articleLanguage,
    datePublished: PUBLISHED_ISO,
    dateModified: PUBLISHED_ISO,
    author: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: copy.authorName,
      url: `${SITE_URL}/about`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Madeira Live Cams',
      url: `${SITE_URL}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const extLinkClass = 'font-medium text-accent underline decoration-accent/45 underline-offset-4 transition hover:text-accentHover hover:decoration-accent';

  return (
    <Layout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={PUBLISHED_ISO} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
        />
      </Head>

      <main className="page-shell flex flex-col gap-8 sm:gap-10">
        <Breadcrumbs
          locale={siteLocale}
          currentPath={PAGE_PATH}
          items={[
            { label: breadcrumbNavLabels[siteLocale].home, href: '/' },
            { label: breadcrumbNavLabels[siteLocale].locations, href: '/cameras' },
            { label: copy.navLabel },
          ]}
        />

        <article className="flex flex-col gap-8 sm:gap-10">
          {/* Header directly on canvas */}
          <header className="space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.eyebrow}</p>
            <h1 className="max-w-4xl text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              {copy.h1}
            </h1>
            <p className="max-w-3xl text-sm leading-7 text-inkMuted sm:text-base">{copy.lead}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-inkSubtle">
              <span>
                {copy.authorLabel}:{' '}
                <Link href="/about" locale={language} className="font-medium text-ink transition hover:text-accent">
                  {copy.authorName}
                </Link>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {copy.publishedLabel}:{' '}
                <time dateTime={PUBLISHED_ISO} className="font-medium text-ink">
                  {copy.publishedDateFormatted}
                </time>
              </span>
            </div>
          </header>

          {/* Key numbers grid */}
          <section aria-label="Key facts" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {copy.stats.map(stat => (
              <div key={stat.value} className="cockpit-card p-4 sm:p-5">
                <p className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-5 text-inkMuted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </section>

          {/* Story intro */}
          <section className="space-y-4 border-t border-hairline pt-8">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.introHeading}</h2>
            <div className="max-w-3xl space-y-4 text-sm leading-7 text-inkMuted sm:text-base">
              <p>
                {copy.introP1BeforeLink}
                <a href="https://madeirablog.eu/" className={extLinkClass}>
                  {copy.introP1LinkText}
                </a>
                {copy.introP1AfterLink}
              </p>
              <p>
                {copy.introP2BeforeArchive}
                <a href="https://madeirablog.eu/archive/" className={extLinkClass}>
                  {copy.introP2ArchiveLinkText}
                </a>
                {copy.introP2AfterArchive}
              </p>
              <p>
                {copy.introP3BeforeWayback}
                <a
                  href="https://web.archive.org/web/20060827090450/http://madeirablog.eu/"
                  className={extLinkClass}
                >
                  {copy.introP3WaybackLinkText}
                </a>
                {copy.introP3AfterWayback}
              </p>
            </div>
          </section>

          {/* 2006 vs Live Webcams Today */}
          <section className="space-y-4 border-t border-hairline pt-8">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.thenNowHeading}</h2>
            <p className="max-w-3xl text-sm leading-7 text-inkMuted sm:text-base">{copy.thenNowLead}</p>
            <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-3">
              {copy.thenNowCards.map(card => (
                <div key={card.title} className="cockpit-card flex flex-col justify-between p-4 sm:p-5">
                  <div className="space-y-2.5">
                    <span className="inline-block rounded-full border border-hairlineStrong bg-surface2 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted">
                      {card.tag}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-ink">{card.title}</h3>
                    <p className="text-xs leading-6 text-inkMuted sm:text-sm">{card.text}</p>
                  </div>
                  <div className="mt-4 border-t border-hairline pt-3">
                    <Link
                      href={card.cameraHref}
                      locale={language}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition hover:text-accentHover sm:text-sm"
                    >
                      <span>{card.cameraLabel}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Five archive posts */}
          <section className="space-y-4 border-t border-hairline pt-8">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.archiveHeading}</h2>
            <p className="max-w-3xl text-sm leading-7 text-inkMuted sm:text-base">{copy.archiveLead}</p>
            <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
              {copy.archiveHighlights.map(item => (
                <div key={item.href} className="cockpit-card flex flex-col justify-between p-4 sm:p-5">
                  <div className="space-y-2">
                    <p className="text-xs font-medium uppercase tracking-wider text-inkSubtle">{item.date}</p>
                    <h3 className="text-base font-semibold leading-snug text-ink">{item.title}</h3>
                    <p className="text-xs leading-6 text-inkMuted sm:text-sm">{item.summary}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-hairline pt-3">
                    <a href={item.href} className="text-xs font-semibold text-accent transition hover:text-accentHover hover:underline sm:text-sm">
                      {item.linkLabel} →
                    </a>
                    {item.cameraHref && item.cameraLabel ? (
                      <Link
                        href={item.cameraHref}
                        locale={language}
                        className="text-xs font-medium text-inkMuted transition hover:text-ink"
                      >
                        · {item.cameraLabel}
                      </Link>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Madeira Blog today */}
          <section className="space-y-4 border-t border-hairline pt-8">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.todayHeading}</h2>
            <div className="max-w-3xl space-y-4 text-sm leading-7 text-inkMuted sm:text-base">
              <p>
                {copy.todayP1BeforeLink}
                <a href="https://madeirablog.eu/" className={extLinkClass}>
                  {copy.todayP1LinkText}
                </a>
                {copy.todayP1AfterLink}
              </p>
              <p>
                {copy.todayP2BeforeArchive}
                <a href="https://madeirablog.eu/archive/" className={extLinkClass}>
                  {copy.todayP2ArchiveLinkText}
                </a>
                {copy.todayP2AfterArchive}
              </p>
            </div>
          </section>

          {/* Live cams CTA */}
          <section className="space-y-3 border-t border-hairline pt-8">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{copy.ctaHeading}</h2>
            <p className="max-w-2xl text-sm leading-6 text-inkMuted sm:text-base">{copy.ctaText}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/live-cams"
                locale={language}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-accentHover"
              >
                <span>{copy.ctaPrimaryLabel}</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/cameras/madeira-airport"
                locale={language}
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface1 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-accent hover:bg-surface2"
              >
                <span>{copy.ctaSecondaryLabel}</span>
              </Link>
            </div>
          </section>
        </article>
      </main>
    </Layout>
  );
}

export const getStaticProps = translatedStaticProps('/explore/madeira-in-2006');
