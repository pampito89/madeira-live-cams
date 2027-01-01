import Head from 'next/head';
import Link from 'next/link';
import Layout from './Layout';
import { localePath } from '../lib/i18n/config';
import { contentGuideCopy } from '../lib/i18n/contentGuidePage';
import {
  GUIDE_SUBPAGE_SLUGS,
  guideSubpagesUi,
  privateGuideSubpages,
  type GuideSubpageSlug,
} from '../lib/i18n/privateGuideSubpages';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import { trackEvent } from '../lib/analytics';
import {
  buildGuideOffers,
  buildMessengerUrl,
  buildTouristTripSchema,
  GUIDE_ORIGIN,
  GUIDE_PROVIDER_SCHEMA,
} from '../lib/schema/privateGuide';

const ORIGIN = GUIDE_ORIGIN;
const WHATSAPP_BASE = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || 'https://wa.me/351932006352';
const TELEGRAM_BASE = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';

export default function PrivateGuideSubpageView({ slug }: { slug: GuideSubpageSlug }) {
  const { siteLocale } = useMessages();
  const hubCopy = contentGuideCopy[siteLocale];
  const ui = guideSubpagesUi[siteLocale];
  const copy = privateGuideSubpages[siteLocale][slug];
  const otherSlugs = GUIDE_SUBPAGE_SLUGS.filter(item => item !== slug);

  const seoTitle = fitSeoTitle(copy.seoTitle);
  const seoDescription = fitSeoDescription(copy.seoDescription, siteLocale, 'generic');
  const pageUrl = `${ORIGIN}${localePath(siteLocale, `/private-guide/${slug}`)}`;
  const hubUrl = `${ORIGIN}${localePath(siteLocale, '/private-guide')}`;
  const whatsappUrl = buildMessengerUrl(WHATSAPP_BASE, copy.whatsappText);
  const telegramUrl = buildMessengerUrl(TELEGRAM_BASE, copy.whatsappText);

  const offers = buildGuideOffers(
    copy.options.map(option => ({
      name: option.title,
      priceText: option.price,
      summary: option.summary,
    })),
    pageUrl,
  );
  const touristTripSchema = buildTouristTripSchema(slug, copy, pageUrl, seoDescription, offers);

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: hubCopy.breadcrumbHome, item: `${ORIGIN}${localePath(siteLocale, '/')}` },
        { '@type': 'ListItem', position: 2, name: hubCopy.breadcrumbPage, item: hubUrl },
        { '@type': 'ListItem', position: 3, name: copy.breadcrumbPage, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: copy.seoTitle,
      serviceType: copy.navTitle,
      description: seoDescription,
      url: pageUrl,
      areaServed: { '@type': 'Place', name: 'Madeira, Portugal' },
      provider: GUIDE_PROVIDER_SCHEMA,
      ...(offers.length > 0 ? { offers } : {}),
    },
    ...(touristTripSchema ? [touristTripSchema] : []),
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqs.map(item => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    },
  ];

  return (
    <>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="website" />
        <meta key="og:image" property="og:image" content={`${ORIGIN}${copy.heroImage}`} />
        <meta key="og:image:alt" property="og:image:alt" content={copy.heroImageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta key="twitter:image" name="twitter:image" content={`${ORIGIN}${copy.heroImage}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </Head>

      <Layout>
        <main className="w-full min-w-0 bg-canvas pb-16">
          {/* Hero */}
          <section className="relative isolate w-full overflow-hidden border-b border-hairline">
            <img
              src={copy.heroImage}
              alt={copy.heroImageAlt}
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/95 via-canvas/80 to-canvas/40" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-canvas via-canvas/30 to-canvas/45" />

            <div className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8 lg:pb-14">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-inkMuted">
                <Link href="/" locale={siteLocale} className="transition hover:text-ink">
                  {hubCopy.breadcrumbHome}
                </Link>
                <span aria-hidden="true">/</span>
                <Link href="/private-guide" locale={siteLocale} className="transition hover:text-ink">
                  {hubCopy.breadcrumbPage}
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-ink">{copy.breadcrumbPage}</span>
              </nav>

              <div className="max-w-3xl space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkMuted">
                  {copy.heroEyebrow}
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.08]">
                  {copy.heroTitle}
                </h1>
                <p className="max-w-2xl text-sm leading-relaxed text-inkMuted sm:text-base sm:leading-7">
                  {copy.heroSubtitle}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('Guide Subpage WhatsApp Click', { locale: siteLocale, slug })}
                    className="cockpit-btn-primary min-h-11 rounded-full px-6 py-2.5 text-sm font-semibold"
                  >
                    {copy.primaryCta}
                  </a>
                  <Link
                    href={copy.secondaryHref}
                    locale={siteLocale}
                    className="inline-flex min-h-11 items-center rounded-full border border-hairlineStrong bg-canvas/70 px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink/40"
                  >
                    {copy.secondaryCta}
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2 lg:grid-cols-4">
                {copy.highlights.map(item => (
                  <div key={item.value} className="cockpit-card p-4">
                    <p className="text-base font-semibold text-ink">{item.value}</p>
                    <p className="mt-1 text-xs leading-relaxed text-inkMuted">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mx-auto w-full max-w-6xl space-y-12 px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
            {/* Formats / Pricing */}
            <section className="space-y-5">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {copy.optionsTitle}
                </h2>
                <p className="text-sm leading-relaxed text-inkMuted sm:text-base">
                  {copy.optionsSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {copy.options.map(option => (
                  <article key={option.title} className="cockpit-card flex flex-col justify-between gap-5 p-6">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-xs uppercase tracking-wider text-inkSubtle">{option.meta}</p>
                          <h3 className="mt-1 text-xl font-semibold text-ink">{option.title}</h3>
                        </div>
                        <span className="shrink-0 rounded-full border border-hairlineStrong bg-surface2 px-3 py-1 text-sm font-semibold text-ink">
                          {option.price}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-inkMuted">{option.summary}</p>
                      <ul className="space-y-2 border-t border-hairline pt-3 text-sm text-inkMuted">
                        {option.bullets.map(bullet => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <a
                        href={buildMessengerUrl(WHATSAPP_BASE, `${copy.whatsappText} (${option.title})`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('Guide Subpage Option Click', { locale: siteLocale, slug, option: option.title })}
                        className="cockpit-btn-primary inline-flex min-h-11 items-center rounded-full px-5 py-2 text-sm font-semibold"
                      >
                        {ui.whatsappButton}
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Why this format */}
            <section className="space-y-5 border-t border-hairline pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.whyTitle}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {copy.whyPoints.map(point => (
                  <article key={point.title} className="cockpit-card space-y-2 p-5">
                    <h3 className="text-base font-semibold text-ink">{point.title}</h3>
                    <p className="text-sm leading-relaxed text-inkMuted">{point.text}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Related live tool */}
            <section className="border-t border-hairline pt-10">
              <div className="cockpit-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-inkSubtle">
                    {copy.relatedLiveLink.eyebrow}
                  </p>
                  <h2 className="text-lg font-semibold text-ink">{copy.relatedLiveLink.title}</h2>
                  <p className="max-w-2xl text-sm text-inkMuted">{copy.relatedLiveLink.text}</p>
                </div>
                <Link
                  href={copy.relatedLiveLink.href}
                  locale={siteLocale}
                  className="cockpit-btn-primary inline-flex min-h-11 shrink-0 items-center rounded-full px-5 py-2 text-sm font-semibold"
                >
                  {copy.relatedLiveLink.cta}
                </Link>
              </div>
            </section>

            {/* FAQ */}
            <section className="space-y-5 border-t border-hairline pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.faqTitle}
              </h2>
              <div className="space-y-3">
                {copy.faqs.map(item => (
                  <article key={item.q} className="cockpit-card space-y-2 p-5">
                    <h3 className="text-base font-semibold text-ink">{item.q}</h3>
                    <p className="text-sm leading-relaxed text-inkMuted">{item.a}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Direct CTA */}
            <section className="space-y-4 border-t border-hairline pt-10">
              <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.ctaTitle}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-inkMuted sm:text-base">
                {copy.ctaSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Guide Subpage Footer WhatsApp', { locale: siteLocale, slug })}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-[#04140a] transition-opacity hover:opacity-90"
                >
                  {ui.whatsappButton}
                </a>
                <a
                  href={telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('Guide Subpage Footer Telegram', { locale: siteLocale, slug })}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#229ED9] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  {ui.telegramButton}
                </a>
                <Link
                  href="/private-guide"
                  locale={siteLocale}
                  className="inline-flex min-h-11 items-center rounded-full border border-hairlineStrong px-5 py-2.5 text-sm font-medium text-ink transition hover:border-ink/40"
                >
                  {ui.backToHub}
                </Link>
              </div>
            </section>

            {/* Cross-links to sibling spokes */}
            <section className="space-y-4 border-t border-hairline pt-10">
              <h2 className="text-lg font-semibold text-ink">{ui.otherFormatsTitle}</h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {otherSlugs.map(otherSlug => {
                  const other = privateGuideSubpages[siteLocale][otherSlug];
                  return (
                    <Link
                      key={otherSlug}
                      href={`/private-guide/${otherSlug}`}
                      locale={siteLocale}
                      className="cockpit-card group flex flex-col justify-between gap-2 p-5 transition hover:border-ink/30"
                    >
                      <div className="space-y-1.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-inkSubtle">{other.cardTag}</p>
                        <h3 className="text-base font-semibold text-ink group-hover:text-accent">{other.navTitle}</h3>
                        <p className="text-sm text-inkMuted">{other.cardSummary}</p>
                      </div>
                      <span className="text-xs font-semibold text-ink">{ui.hubLinkLabel}</span>
                    </Link>
                  );
                })}
              </div>
            </section>
          </div>
        </main>
      </Layout>
    </>
  );
}
