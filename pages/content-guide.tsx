import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import { localePath } from '../lib/i18n/config';
import { contentGuideCopy, type PackageId } from '../lib/i18n/contentGuidePage';
import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';

const ORIGIN = 'https://madeiralivecams.com';
const HERO_IMAGE = '/videos/content-guide/hero-madeira-poster.webp';
const HERO_VIDEO_SRC = '/videos/content-guide/hero-madeira.mp4';
const WHATSAPP_BASE = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || 'https://wa.me/351932006352';
const TELEGRAM_BASE = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';

const fieldClass =
  'mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-hairlineStrong bg-surface1 px-3.5 py-2.5 text-sm text-ink placeholder:text-inkTertiary transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-base';

function LazyAutoplayVideo({
  src,
  poster,
  className,
  eager = false,
}: {
  src: string;
  poster: string;
  className: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const tryPlay = () => {
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {});
      }
    };

    if (eager) {
      tryPlay();
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      tryPlay();
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            tryPlay();
          } else if (!video.paused) {
            video.pause();
          }
        });
      },
      { rootMargin: '120px 0px', threshold: 0.15 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? 'metadata' : 'none'}
      aria-hidden="true"
      className={className}
    />
  );
}

export default function ContentGuidePage() {
  const { siteLocale } = useMessages();
  const copy = contentGuideCopy[siteLocale];

  const [selectedPackage, setSelectedPackage] = useState<PackageId>('drone-tour');
  const [guests, setGuests] = useState(copy.booking.guestsOptions[0].value);
  const [dates, setDates] = useState('');
  const [note, setNote] = useState('');

  const seoTitle = fitSeoTitle(`${copy.seoTitle} | Madeira Live Cams`);
  const seoDescription = fitSeoDescription(copy.seoDescription, siteLocale, 'generic');
  const pageUrl = `${ORIGIN}${localePath(siteLocale, '/content-guide')}`;

  const activePackage =
    copy.packagesSection.items.find(item => item.id === selectedPackage) ?? copy.packagesSection.items[1];
  const validGuestValue = copy.booking.guestsOptions.some(option => option.value === guests)
    ? guests
    : copy.booking.guestsOptions[0].value;

  const buildInquiryMessage = () =>
    [
      copy.booking.messageIntro,
      `${copy.booking.messageFormatPrefix} ${activePackage.inquiryLabel}`,
      `${copy.booking.messageGuestsPrefix} ${validGuestValue}`,
      dates.trim() ? `${copy.booking.messageDatePrefix} ${dates.trim()}` : '',
      note.trim() ? `${copy.booking.messageNotePrefix} ${note.trim()}` : '',
      copy.booking.messageOutro,
    ]
      .filter(Boolean)
      .join('\n');

  const openChannel = (channel: 'whatsapp' | 'telegram') => {
    const text = encodeURIComponent(buildInquiryMessage());
    const base = channel === 'telegram' ? TELEGRAM_BASE : WHATSAPP_BASE;
    const separator = base.includes('?') ? '&' : '?';
    window.open(`${base}${separator}text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    openChannel(submitter?.value === 'telegram' ? 'telegram' : 'whatsapp');
  };

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: copy.breadcrumbHome, item: `${ORIGIN}${localePath(siteLocale, '/')}` },
        { '@type': 'ListItem', position: 2, name: copy.breadcrumbPage, item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: copy.seoTitle,
      description: seoDescription,
      url: pageUrl,
      areaServed: { '@type': 'Place', name: 'Madeira, Portugal' },
      provider: { '@type': 'Person', name: 'Alex' },
      offers: [
        { '@type': 'Offer', name: copy.packagesSection.items[0].name, price: '200', priceCurrency: 'EUR' },
        { '@type': 'Offer', name: copy.packagesSection.items[1].name, price: '300', priceCurrency: 'EUR' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: copy.faqSection.items.map(item => ({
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
        <meta key="og:image" property="og:image" content={`${ORIGIN}${HERO_IMAGE}`} />
        <meta key="og:image:alt" property="og:image:alt" content={copy.hero.imageAlt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
        <meta key="twitter:image" name="twitter:image" content={`${ORIGIN}${HERO_IMAGE}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </Head>

      <Layout>
        <main className="page-shell space-y-12 pb-24 sm:space-y-16 sm:pb-16">
          {/* 1. Hero — full-width cinematic frame on the single page shell */}
          <header className="relative isolate overflow-hidden rounded-xl border border-hairline bg-surface1 px-5 py-8 sm:px-9 sm:py-12 lg:px-12 lg:py-16">
            <LazyAutoplayVideo
              src={HERO_VIDEO_SRC}
              poster={HERO_IMAGE}
              eager
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/95 via-canvas/75 to-canvas/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-canvas/90 via-transparent to-canvas/25"
            />

            <div className="max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-hairlineStrong bg-surface1/85 px-3 py-1 text-xs font-medium text-inkMuted backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
                  {copy.hero.eyebrow}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-inkSubtle tabular-nums">
                  {copy.hero.telemetryTag}
                </span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[44px] lg:leading-[1.12]">
                {copy.hero.title}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-inkMuted sm:text-base sm:leading-7">
                {copy.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a href="#book-guide" className="cockpit-btn-primary min-h-11 px-5 py-2.5 text-sm font-semibold">
                  {copy.hero.primaryCta}
                </a>
                <a href="#formats" className="cockpit-btn-secondary min-h-11 bg-surface1/85 px-5 py-2.5 text-sm backdrop-blur">
                  {copy.hero.secondaryCta}
                </a>
              </div>

              <p className="text-xs text-inkSubtle">{copy.hero.reassurance}</p>
            </div>
          </header>

          {/* 2. Instant Proof Strip — 4 discrete leaf tiles on canvas */}
          <section aria-label={copy.hero.eyebrow}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {copy.proofStrip.map(item => (
                <div key={item.value} className="min-w-0 rounded-xl border border-hairline bg-surface1 p-4 sm:p-5">
                  <p className="font-mono text-lg font-semibold text-ink tabular-nums sm:text-xl">{item.value}</p>
                  <p className="mt-1.5 text-xs leading-5 text-inkSubtle sm:text-sm">{item.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Visual Showcase — 4:5 vertical Reels clips */}
          <section aria-labelledby="showcase-title" className="space-y-6 border-t border-hairline pt-10 sm:pt-14">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.showcase.eyebrow}</p>
              <h2 id="showcase-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.showcase.title}
              </h2>
              <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.showcase.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.showcase.spots.map(spot => (
                <article
                  key={spot.id}
                  className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface1"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-surface2">
                    {spot.videoSrc ? (
                      <LazyAutoplayVideo
                        src={spot.videoSrc}
                        poster={spot.poster}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={spot.poster}
                        alt={spot.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas/95 via-canvas/40 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 truncate rounded-md border border-hairlineStrong bg-canvas/80 px-2.5 py-1 font-mono text-[10px] font-medium text-inkMuted backdrop-blur tabular-nums">
                      {spot.telemetry}
                    </span>
                  </div>
                  <div className="space-y-1.5 p-4">
                    <h3 className="text-base font-semibold text-ink">{spot.title}</h3>
                    <p className="text-xs leading-5 text-inkSubtle sm:text-sm sm:leading-6">{spot.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-xs text-inkTertiary">{copy.showcase.videoReadyNote}</p>
          </section>

          {/* 4. Contrast Section — Standard vs. With Alex */}
          <section aria-labelledby="contrast-title" className="space-y-6 border-t border-hairline pt-10 sm:pt-14">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.contrast.eyebrow}</p>
              <h2 id="contrast-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.contrast.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              <div className="min-w-0 rounded-xl border border-hairline bg-surface1 p-5 sm:p-6">
                <h3 className="text-base font-semibold text-inkMuted sm:text-lg">{copy.contrast.standardTitle}</h3>
                <ul className="mt-4 divide-y divide-hairline text-sm leading-6 text-inkSubtle">
                  {copy.contrast.standardItems.map(item => (
                    <li key={item} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                      <span className="mt-0.5 font-mono text-inkTertiary" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 rounded-xl border border-accent/45 bg-surface1 p-5 sm:p-6">
                <h3 className="text-base font-semibold text-ink sm:text-lg">{copy.contrast.alexTitle}</h3>
                <ul className="mt-4 divide-y divide-hairline text-sm leading-6 text-inkMuted">
                  {copy.contrast.alexItems.map(item => (
                    <li key={item} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                      <span className="mt-0.5 font-mono text-statusOk" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. Meet Alex — open-canvas editorial split */}
          <section aria-labelledby="about-alex-title" className="border-t border-hairline pt-10 sm:pt-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.about.eyebrow}</p>
                <h2 id="about-alex-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {copy.about.title}
                </h2>
                <div className="max-w-2xl space-y-4 text-sm leading-7 text-inkMuted sm:text-base">
                  {copy.about.paragraphs.map(paragraph => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <dl className="min-w-0 divide-y divide-hairline border-y border-hairline lg:col-span-5">
                {copy.about.facts.map(fact => (
                  <div key={fact.label} className="py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-inkSubtle">{fact.label}</dt>
                    <dd className="mt-1 text-sm leading-6 text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* 6. Packages & Transparent Pricing */}
          <section id="formats" aria-labelledby="formats-title" className="scroll-mt-24 space-y-6 border-t border-hairline pt-10 sm:pt-14">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.packagesSection.eyebrow}</p>
              <h2 id="formats-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.packagesSection.title}
              </h2>
              <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.packagesSection.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {copy.packagesSection.items.map(pkg => {
                const isFeatured = pkg.id === 'drone-tour';
                return (
                  <article
                    key={pkg.id}
                    className={`flex min-w-0 flex-col justify-between rounded-xl border p-5 sm:p-6 ${
                      isFeatured ? 'border-accent/60 bg-surface2' : 'border-hairline bg-surface1'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
                        {pkg.badge ? (
                          <span className="shrink-0 rounded-full bg-accent/20 px-2.5 py-0.5 text-[11px] font-medium text-[#b5beff]">
                            {pkg.badge}
                          </span>
                        ) : null}
                      </div>

                      <div>
                        <p className="font-mono text-3xl font-semibold text-ink tabular-nums">{pkg.price}</p>
                        <p className="mt-1 text-xs text-inkSubtle">{pkg.priceNote}</p>
                      </div>

                      <p className="text-sm leading-6 text-inkMuted">{pkg.audience}</p>

                      <ul className="space-y-2.5 border-t border-hairline pt-4 text-sm leading-6 text-inkMuted">
                        {pkg.features.map(feature => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span className="mt-0.5 font-mono text-statusOk" aria-hidden="true">
                              ✓
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6">
                      <a
                        href="#book-guide"
                        onClick={() => setSelectedPackage(pkg.id)}
                        className={`w-full min-h-11 px-4 py-2.5 text-sm font-semibold ${
                          isFeatured ? 'cockpit-btn-primary' : 'cockpit-btn-secondary'
                        }`}
                      >
                        {pkg.cta}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="max-w-3xl text-sm leading-6 text-inkSubtle">{copy.packagesSection.transportNote}</p>
          </section>

          {/* 7. How It Works — 4 steps */}
          <section aria-labelledby="steps-title" className="space-y-6 border-t border-hairline pt-10 sm:pt-14">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.stepsSection.eyebrow}</p>
              <h2 id="steps-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.stepsSection.title}
              </h2>
            </div>

            <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {copy.stepsSection.steps.map(step => (
                <li key={step.num} className="min-w-0 rounded-xl border border-hairline bg-surface1 p-5">
                  <span className="font-mono text-xs font-semibold text-accent tabular-nums">{step.num}</span>
                  <h3 className="mt-2 text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-inkSubtle">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 8. FAQ — clean hairline accordion on open canvas */}
          <section aria-labelledby="faq-title" className="space-y-6 border-t border-hairline pt-10 sm:pt-14">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.faqSection.eyebrow}</p>
              <h2 id="faq-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                {copy.faqSection.title}
              </h2>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline">
              {copy.faqSection.items.map(item => (
                <details key={item.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-ink transition hover:text-inkMuted">
                    <span>{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-mono text-lg text-inkSubtle transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-inkSubtle sm:text-base">{item.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* 9. Direct Inquiry Builder — open-canvas 12-col split */}
          <section
            id="book-guide"
            aria-labelledby="booking-title"
            className="scroll-mt-24 border-t border-hairline pt-10 sm:pt-14"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{copy.booking.eyebrow}</p>
                <h2 id="booking-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  {copy.booking.title}
                </h2>
                <p className="text-sm leading-7 text-inkSubtle sm:text-base">{copy.booking.subtitle}</p>
                <p className="pt-1 font-mono text-xs text-inkSubtle">{copy.booking.directHint}</p>
              </div>

              <form onSubmit={handleSubmit} className="min-w-0 space-y-4 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="guide-format" className="block text-xs font-medium uppercase tracking-wider text-inkSubtle">
                      {copy.booking.formatLabel}
                    </label>
                    <select
                      id="guide-format"
                      value={selectedPackage}
                      onChange={event => setSelectedPackage(event.target.value as PackageId)}
                      className={fieldClass}
                    >
                      {copy.packagesSection.items.map(pkg => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.inquiryLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="guide-guests" className="block text-xs font-medium uppercase tracking-wider text-inkSubtle">
                      {copy.booking.guestsLabel}
                    </label>
                    <select
                      id="guide-guests"
                      value={validGuestValue}
                      onChange={event => setGuests(event.target.value)}
                      className={fieldClass}
                    >
                      {copy.booking.guestsOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="min-w-0">
                  <label htmlFor="guide-dates" className="block text-xs font-medium uppercase tracking-wider text-inkSubtle">
                    {copy.booking.dateLabel}
                  </label>
                  <input
                    id="guide-dates"
                    type="text"
                    value={dates}
                    onChange={event => setDates(event.target.value)}
                    placeholder={copy.booking.datePlaceholder}
                    className={fieldClass}
                  />
                </div>

                <div className="min-w-0">
                  <label htmlFor="guide-note" className="block text-xs font-medium uppercase tracking-wider text-inkSubtle">
                    {copy.booking.noteLabel}
                  </label>
                  <textarea
                    id="guide-note"
                    rows={3}
                    value={note}
                    onChange={event => setNote(event.target.value)}
                    placeholder={copy.booking.notePlaceholder}
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    value="whatsapp"
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-[#04140a] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50 sm:flex-initial"
                  >
                    {copy.booking.whatsappCta}
                  </button>
                  <button
                    type="submit"
                    value="telegram"
                    className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-[#229ED9] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#229ED9]/50 sm:flex-initial"
                  >
                    {copy.booking.telegramCta}
                  </button>
                </div>
              </form>
            </div>
          </section>
        </main>

        {/* Sticky mobile CTA bar */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairlineStrong bg-canvas/95 px-4 py-2.5 backdrop-blur sm:hidden">
          <a href="#book-guide" className="cockpit-btn-primary flex min-h-11 w-full items-center justify-center text-sm font-semibold">
            {copy.booking.stickyCta}
          </a>
        </div>
      </Layout>
    </>
  );
}

export const getStaticProps = translatedStaticProps('/content-guide');
