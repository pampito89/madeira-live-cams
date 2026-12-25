import type { FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import { localePath } from '../lib/i18n/config';
import { contentGuideCopy, type PackageId } from '../lib/i18n/contentGuidePage';
import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import { trackEvent } from '../lib/analytics';

const ORIGIN = 'https://madeiralivecams.com';
const HERO_IMAGE = '/videos/content-guide/hero-madeira-poster.webp?v=2';
const HERO_VIDEO_SRC = '/videos/content-guide/hero-madeira.mp4?v=2';
const ALEX_PORTRAIT = '/images/content-guide/alex-guide-cutout.webp';
const WHATSAPP_BASE = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || 'https://wa.me/351932006352';
const TELEGRAM_BASE = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';

const fieldClass =
  'mt-2 block min-h-11 w-full min-w-0 rounded-lg border border-hairlineStrong bg-surface1 px-3.5 py-2.5 text-sm text-ink placeholder:text-inkTertiary transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40 sm:text-base';

function LazyAutoplayVideo({
  src,
  poster,
  className,
  eager = false,
  paused = false,
}: {
  src: string;
  poster: string;
  className: string;
  eager?: boolean;
  paused?: boolean;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (paused) {
      if (!video.paused) video.pause();
      return;
    }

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
  }, [eager, paused]);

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

  const [heroPaused, setHeroPaused] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('drone-tour');
  const [guests, setGuests] = useState(copy.booking.guestsOptions[0].value);
  const [dates, setDates] = useState('');
  const [note, setNote] = useState('');
  const [showAllFaq, setShowAllFaq] = useState(false);
  const [openAboutIdx, setOpenAboutIdx] = useState<number | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  const seoTitle = fitSeoTitle(`${copy.seoTitle} | Madeira Live Cams`);
  const seoDescription = fitSeoDescription(copy.seoDescription, siteLocale, 'generic');
  const pageUrl = `${ORIGIN}${localePath(siteLocale, '/content-guide')}`;

  const activePackage =
    copy.pricingSection.items.find(item => item.id === selectedPackage) ?? copy.pricingSection.items[1];
  const validGuestValue = copy.booking.guestsOptions.some(option => option.value === guests)
    ? guests
    : copy.booking.guestsOptions[0].value;
  const activeRouteObj = copy.routesSection.items.find(route => route.id === selectedRoute);

  const buildInquiryMessage = () =>
    [
      copy.booking.messageIntro,
      activeRouteObj ? `${copy.booking.messageRoutePrefix} ${activeRouteObj.title}` : '',
      `${copy.booking.messageFormatPrefix} ${activePackage.inquiryLabel}`,
      `${copy.booking.messageGuestsPrefix} ${validGuestValue}`,
      dates.trim() ? `${copy.booking.messageDatePrefix} ${dates.trim()}` : '',
      note.trim() ? `${copy.booking.messageNotePrefix} ${note.trim()}` : '',
      copy.booking.messageOutro,
    ]
      .filter(Boolean)
      .join('\n');

  const buildDirectChannelUrl = (channel: 'whatsapp' | 'telegram', message: string) => {
    const base = channel === 'telegram' ? TELEGRAM_BASE : WHATSAPP_BASE;
    const separator = base.includes('?') ? '&' : '?';
    return `${base}${separator}text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value === 'telegram' ? 'telegram' : 'whatsapp';
    trackEvent(channel === 'telegram' ? 'Content Guide Telegram Click' : 'Content Guide WhatsApp Click', {
      locale: siteLocale,
      format: selectedPackage,
    });
    window.open(buildDirectChannelUrl(channel, buildInquiryMessage()), '_blank', 'noopener,noreferrer');
  };

  const visibleFaq = showAllFaq ? copy.faqSection.items : copy.faqSection.items.slice(0, 5);
  const hasExtraFaq = copy.faqSection.items.length > 5;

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
        { '@type': 'Offer', name: copy.pricingSection.items[0].name, price: '200', priceCurrency: 'EUR' },
        { '@type': 'Offer', name: copy.pricingSection.items[1].name, price: '300', priceCurrency: 'EUR' },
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
        <main className="w-full min-w-0 bg-canvas pb-24 sm:pb-16">
          {/* 1. Full-Bleed Editorial Hero (modeled after madeiraprivateguide.com/ru/) */}
          <section className="relative isolate w-full overflow-hidden border-b border-hairline">
            <LazyAutoplayVideo
              src={HERO_VIDEO_SRC}
              poster={HERO_IMAGE}
              eager
              paused={heroPaused}
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/95 via-canvas/70 to-canvas/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-gradient-to-t from-canvas via-canvas/25 to-canvas/40"
            />

            <div className="mx-auto flex w-full max-w-6xl flex-col justify-between px-4 pb-8 pt-10 sm:px-6 sm:pb-12 sm:pt-16 lg:min-h-[680px] lg:px-8 lg:pb-14 lg:pt-20">
              <div className="flex items-start justify-between gap-4">
                <div className="max-w-3xl space-y-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkMuted">
                    {copy.hero.eyebrow}
                  </p>

                  <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-5xl sm:leading-[1.08] lg:text-[56px]">
                    <span>{copy.hero.titleLead}</span>
                    <span className="font-normal italic text-inkMuted">{copy.hero.titleAccent}</span>
                  </h1>

                  <p className="max-w-xl text-sm leading-relaxed text-inkMuted sm:text-base sm:leading-7">
                    {copy.hero.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a href="#book-guide" className="cockpit-btn-primary min-h-11 rounded-full px-6 py-2.5 text-sm font-semibold">
                      {copy.hero.primaryCta}
                    </a>
                    <a
                      href="#routes"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-hairlineStrong bg-canvas/60 px-6 py-2.5 text-sm font-medium text-ink backdrop-blur transition hover:border-inkSubtle hover:bg-surface2"
                    >
                      {copy.hero.secondaryCta}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setHeroPaused(prev => !prev)}
                  aria-label={heroPaused ? copy.hero.playLabel : copy.hero.pauseLabel}
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairlineStrong bg-canvas/60 font-mono text-xs text-inkMuted backdrop-blur transition hover:border-inkSubtle hover:text-ink sm:inline-flex"
                >
                  {heroPaused ? '▶' : 'II'}
                </button>
              </div>

              {/* Frosted 4-column trust bar anchored at the Hero floor (hairline-divided, zero nested boxes) */}
              <div className="mt-10 grid grid-cols-2 divide-y divide-hairline overflow-hidden rounded-xl border border-hairlineStrong bg-canvas/75 backdrop-blur-md sm:mt-14 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                {copy.hero.trustItems.map((item, idx) => (
                  <a
                    key={item.value}
                    href={item.href ?? '#pricing'}
                    className={`min-w-0 p-4 transition hover:bg-surface2/70 sm:p-5 ${idx % 2 === 1 ? 'border-l border-hairline lg:border-l-0' : ''}`}
                  >
                    <p className="font-mono text-base font-semibold text-ink tabular-nums sm:text-lg">{item.value}</p>
                    <p className="mt-1 text-xs leading-5 text-inkSubtle">{item.label}</p>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Main Single Page Shell — open-canvas sections */}
          <div className="mx-auto w-full max-w-6xl space-y-16 px-4 pt-14 sm:space-y-24 sm:px-6 sm:pt-20 lg:px-8">
            {/* 2. Meet Alex — 2-column split with expandable accordions + real drone vertical reel */}
            <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 space-y-6 lg:col-span-7">
                  <div className="space-y-3">
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.about.eyebrow}</p>
                    <h2 id="about-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                      <span>{copy.about.titleLead}</span>
                      <span className="font-normal italic text-inkMuted">{copy.about.titleAccent}</span>
                    </h2>
                  </div>

                  <div className="max-w-2xl space-y-4 text-sm leading-7 text-inkMuted sm:text-base">
                    {copy.about.paragraphs.map(paragraph => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="divide-y divide-hairline border-y border-hairline">
                    {copy.about.accordions.map((item, index) => {
                      const isOpen = openAboutIdx === index;
                      return (
                        <div key={item.title} className="py-4">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenAboutIdx(isOpen ? null : index)}
                            className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-ink transition hover:text-inkMuted sm:text-base"
                          >
                            <span>{item.title}</span>
                            <span
                              aria-hidden="true"
                              className={`shrink-0 font-mono text-lg leading-none text-inkSubtle transition-transform duration-200 ${isOpen ? 'rotate-45 text-ink' : ''}`}
                            >
                              +
                            </span>
                          </button>
                          {isOpen ? (
                            <p className="mt-2.5 max-w-2xl text-sm leading-6 text-inkSubtle">{item.body}</p>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mx-auto w-full max-w-md min-w-0 space-y-4 lg:col-span-5 lg:max-w-none">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-hairline bg-[#0d0e11]">
                    <img
                      src={ALEX_PORTRAIT}
                      alt={copy.about.portraitAlt}
                      width={900}
                      height={1125}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas/95 via-canvas/45 to-transparent"
                    />
                    <p className="absolute bottom-3.5 left-4 right-4 text-center font-mono text-[11px] text-inkMuted">
                      {copy.about.mediaCaption}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={buildDirectChannelUrl('whatsapp', copy.booking.messageIntro)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#04140a] transition-opacity hover:opacity-90"
                    >
                      {copy.about.whatsappCta}
                    </a>
                    <a
                      href={buildDirectChannelUrl('telegram', copy.booking.messageIntro)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cockpit-btn-secondary min-h-11 flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium"
                    >
                      {copy.about.telegramCta}
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. Author Madeira Routes (modeled after madeiraprivateguide.com/ru/#routes) */}
            <section id="routes" aria-labelledby="routes-title" className="scroll-mt-24 space-y-8 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.routesSection.eyebrow}</p>
                <h2 id="routes-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.routesSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.routesSection.titleAccent}</span>
                </h2>
                <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.routesSection.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {copy.routesSection.items.map(route => (
                  <article
                    key={route.id}
                    className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-hairline bg-surface1 transition hover:border-hairlineStrong"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface2">
                      <img
                        src={route.image}
                        alt={route.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-canvas/35"
                      />
                      <div className="absolute left-3.5 top-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-md border border-hairlineStrong bg-canvas/80 px-2.5 py-1 font-mono text-[11px] font-medium text-ink backdrop-blur">
                          {route.region}
                        </span>
                        <span className="rounded-md border border-hairlineStrong bg-canvas/80 px-2.5 py-1 font-mono text-[11px] text-inkMuted backdrop-blur tabular-nums">
                          {route.duration}
                        </span>
                      </div>
                      {route.recommended ? (
                        <span className="absolute bottom-3 left-3.5 rounded-md bg-ink px-2.5 py-1 text-[11px] font-semibold text-canvas">
                          ★ {route.recommended}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold leading-snug text-ink sm:text-xl">{route.title}</h3>
                        <p className="text-sm leading-6 text-inkSubtle">{route.summary}</p>
                        <p className="font-mono text-xs text-inkMuted">
                          {route.stops.join('  ·  ')}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                        <div className="min-w-0">
                          <p className="font-mono text-sm font-semibold text-ink tabular-nums sm:text-base">{route.priceLabel}</p>
                          <p className="text-xs text-inkSubtle">{route.priceSub}</p>
                        </div>
                        <a
                          href="#book-guide"
                          onClick={() => {
                            setSelectedRoute(route.id);
                            if (route.id === 'content-day') {
                              setSelectedPackage('custom');
                            }
                          }}
                          className="cockpit-btn-primary min-h-10 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
                        >
                          {route.cta}
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Custom route builder strip — clean open-canvas hairline divider */}
              <div className="flex flex-col justify-between gap-5 rounded-xl border border-hairline bg-surface2 p-5 sm:p-7 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-1.5">
                  <h3 className="text-lg font-semibold text-ink sm:text-xl">{copy.routesSection.customBanner.title}</h3>
                  <p className="text-sm leading-6 text-inkSubtle">{copy.routesSection.customBanner.text}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="#book-guide"
                    onClick={() => {
                      setSelectedRoute('');
                      setSelectedPackage('custom');
                    }}
                    className="cockpit-btn-primary min-h-11 rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    {copy.routesSection.customBanner.primaryCta}
                  </a>
                  <Link
                    href="/trip-plan"
                    locale={siteLocale}
                    className="cockpit-btn-secondary min-h-11 rounded-full px-5 py-2.5 text-sm"
                  >
                    {copy.routesSection.customBanner.plannerCta}
                  </Link>
                </div>
              </div>
            </section>

            {/* 4. Real Madeira Video Reels Showcase */}
            <section id="reels" aria-labelledby="reels-title" className="scroll-mt-24 space-y-6 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.reelsSection.eyebrow}</p>
                <h2 id="reels-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.reelsSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.reelsSection.titleAccent}</span>
                </h2>
                <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.reelsSection.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {copy.reelsSection.spots.map(spot => (
                  <article key={spot.id} className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface1">
                    <div className="relative aspect-[4/5] overflow-hidden bg-surface2">
                      <LazyAutoplayVideo
                        src={spot.videoSrc}
                        poster={spot.poster}
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-canvas/95 via-canvas/35 to-transparent"
                      />
                      <span className="absolute bottom-3 left-3 right-3 truncate font-mono text-[10px] font-medium tracking-wide text-inkMuted tabular-nums">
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
              <p className="text-xs text-inkTertiary">{copy.reelsSection.note}</p>
            </section>

            {/* 5. Comfort, Transport & Gear — 3-card Fleet/Drone Showcase + 3x2 Logistics */}
            <section id="comfort" aria-labelledby="comfort-title" className="scroll-mt-24 space-y-8 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.comfortSection.eyebrow}</p>
                <h2 id="comfort-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.comfortSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.comfortSection.titleAccent}</span>
                </h2>
                <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.comfortSection.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {copy.comfortSection.showcase.map(item => (
                  <article key={item.id} className="min-w-0 overflow-hidden rounded-xl border border-hairline bg-surface1">
                    <div className="relative aspect-[4/3] overflow-hidden bg-surface2">
                      <img
                        src={item.image}
                        alt={item.alt}
                        width={960}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-canvas/85 to-transparent"
                      />
                      <span className="absolute bottom-3 left-3 right-3 truncate font-mono text-[10px] font-medium uppercase tracking-wider text-inkMuted">
                        {item.tag}
                      </span>
                    </div>
                    <div className="space-y-1.5 p-4 sm:p-5">
                      <h3 className="text-base font-semibold text-ink sm:text-lg">{item.title}</h3>
                      <p className="text-sm leading-6 text-inkSubtle">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {copy.comfortSection.items.map(item => (
                  <div key={item.num} className="min-w-0 rounded-xl border border-hairline bg-surface1 p-5 sm:p-6">
                    <span className="font-mono text-xs text-inkTertiary tabular-nums">{item.num}</span>
                    <h3 className="mt-2.5 text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-inkSubtle">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Native Live Webcams & Weather Tools Integration */}
            <section id="live-tools" aria-labelledby="live-tools-title" className="scroll-mt-24 space-y-8 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.liveToolsSection.eyebrow}</p>
                <h2 id="live-tools-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.liveToolsSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.liveToolsSection.titleAccent}</span>
                </h2>
                <p className="text-sm leading-relaxed text-inkSubtle sm:text-base">{copy.liveToolsSection.subtitle}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {copy.liveToolsSection.tools.map(tool => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    locale={siteLocale}
                    className="group flex min-w-0 flex-col justify-between rounded-xl border border-hairline bg-surface1 p-5 transition hover:border-hairlineStrong hover:bg-surface2 sm:p-6"
                  >
                    <div className="space-y-2.5">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-inkSubtle">
                        {tool.tag === 'LIVE' ? <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" /> : null}
                        {tool.tag}
                      </span>
                      <h3 className="text-lg font-semibold text-ink">{tool.title}</h3>
                      <p className="text-sm leading-6 text-inkSubtle">{tool.text}</p>
                    </div>
                    <span className="mt-5 inline-flex items-center text-sm font-medium text-inkMuted transition group-hover:text-ink">
                      {tool.cta}
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {/* 7. Pricing & What's Included (modeled after #pricing with per-person math & surface ladder) */}
            <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 space-y-8 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.pricingSection.eyebrow}</p>
                <h2 id="pricing-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.pricingSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.pricingSection.titleAccent}</span>
                </h2>
                <p className="text-sm leading-7 text-inkMuted sm:text-base">{copy.pricingSection.mathExplainer}</p>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                {copy.pricingSection.items.map(pkg => {
                  const isFeatured = pkg.id === 'drone-tour';
                  return (
                    <article
                      key={pkg.id}
                      className={`flex min-w-0 flex-col justify-between rounded-xl border p-5 sm:p-7 ${
                        isFeatured
                          ? 'border-hairlineStrong bg-surface3'
                          : 'border-hairline bg-surface1'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-inkSubtle">{pkg.durationTag}</span>
                          {pkg.badge ? (
                            <span className="rounded-md bg-ink px-2.5 py-0.5 text-[11px] font-semibold text-canvas">
                              {pkg.badge}
                            </span>
                          ) : null}
                        </div>

                        <div>
                          <h3 className="text-lg font-semibold text-ink">{pkg.name}</h3>
                          <p
                            className={`mt-2 text-3xl font-semibold text-ink sm:text-4xl ${
                              pkg.id === 'custom' ? 'tracking-tight' : 'font-mono tabular-nums'
                            }`}
                          >
                            {pkg.price}
                          </p>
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
                          className={`min-h-11 w-full rounded-full px-5 py-2.5 text-sm font-semibold ${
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

              {/* Clean included strip directly on canvas (hairline-divided, zero nested boxes) */}
              <ul className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline text-sm text-inkMuted sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
                {copy.pricingSection.included.map(item => (
                  <li key={item} className="flex items-start gap-2.5 py-4 lg:px-5 lg:first:pl-0 lg:last:pr-0">
                    <span className="mt-0.5 font-mono text-statusOk" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="max-w-3xl text-sm leading-6 text-inkSubtle">{copy.pricingSection.transportNote}</p>
            </section>

            {/* 8. FAQ Accordion (modeled after #faq with expandable toggle) */}
            <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 space-y-6 border-t border-hairline pt-14 sm:pt-20">
              <div className="max-w-3xl space-y-3">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.faqSection.eyebrow}</p>
                <h2 id="faq-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                  <span>{copy.faqSection.titleLead}</span>
                  <span className="font-normal italic text-inkMuted">{copy.faqSection.titleAccent}</span>
                </h2>
              </div>

              <div className="max-w-3xl divide-y divide-hairline border-y border-hairline">
                {visibleFaq.map((item, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={item.q} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left text-base font-medium text-ink transition hover:text-inkMuted"
                      >
                        <span>{item.q}</span>
                        <span
                          aria-hidden="true"
                          className={`shrink-0 font-mono text-lg leading-none text-inkSubtle transition-transform duration-200 ${isOpen ? 'rotate-45 text-ink' : ''}`}
                        >
                          +
                        </span>
                      </button>
                      {isOpen ? (
                        <p className="mt-3 text-sm leading-7 text-inkSubtle sm:text-base">{item.a}</p>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {hasExtraFaq ? (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowAllFaq(prev => !prev)}
                    className="cockpit-btn-secondary min-h-10 rounded-full px-5 py-2 text-sm"
                  >
                    {showAllFaq
                      ? copy.faqSection.showLess
                      : `${copy.faqSection.showMore} (${copy.faqSection.items.length - 5})`}
                  </button>
                </div>
              ) : null}
            </section>

            {/* 9. Final Direct Booking & Contact Section */}
            <section id="book-guide" aria-labelledby="booking-title" className="scroll-mt-24 border-t border-hairline pt-14 sm:pt-20">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-5">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-inkSubtle">{copy.booking.eyebrow}</p>
                  <h2 id="booking-title" className="text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
                    <span>{copy.booking.titleLead}</span>
                    <span className="font-normal italic text-inkMuted">{copy.booking.titleAccent}</span>
                  </h2>
                  <p className="text-sm leading-7 text-inkSubtle sm:text-base">{copy.booking.subtitle}</p>
                  <p className="font-mono text-xs text-inkSubtle">{copy.booking.directHint}</p>
                </div>

                <form onSubmit={handleSubmit} className="min-w-0 space-y-4 lg:col-span-7">
                  <div className="min-w-0">
                    <label htmlFor="guide-route" className="block font-mono text-xs uppercase tracking-wider text-inkSubtle">
                      {copy.booking.routeLabel}
                    </label>
                    <select
                      id="guide-route"
                      value={selectedRoute}
                      onChange={event => setSelectedRoute(event.target.value)}
                      className={fieldClass}
                    >
                      <option value="">{copy.booking.routeAny}</option>
                      {copy.routesSection.items.map(route => (
                        <option key={route.id} value={route.id}>
                          {route.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label htmlFor="guide-format" className="block font-mono text-xs uppercase tracking-wider text-inkSubtle">
                        {copy.booking.formatLabel}
                      </label>
                      <select
                        id="guide-format"
                        value={selectedPackage}
                        onChange={event => setSelectedPackage(event.target.value as PackageId)}
                        className={fieldClass}
                      >
                        {copy.pricingSection.items.map(pkg => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.inquiryLabel}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-0">
                      <label htmlFor="guide-guests" className="block font-mono text-xs uppercase tracking-wider text-inkSubtle">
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
                    <label htmlFor="guide-dates" className="block font-mono text-xs uppercase tracking-wider text-inkSubtle">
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
                    <label htmlFor="guide-note" className="block font-mono text-xs uppercase tracking-wider text-inkSubtle">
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
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#25D366] px-6 py-2.5 text-sm font-semibold text-[#04140a] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50 sm:flex-initial"
                    >
                      {copy.booking.whatsappCta}
                    </button>
                    <button
                      type="submit"
                      value="telegram"
                      className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-[#229ED9] px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#229ED9]/50 sm:flex-initial"
                    >
                      {copy.booking.telegramCta}
                    </button>
                  </div>
                </form>
              </div>
            </section>
          </div>
        </main>

        {/* Sticky mobile CTA bar */}
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairlineStrong bg-canvas/95 px-4 py-2.5 backdrop-blur sm:hidden">
          <a href="#book-guide" className="cockpit-btn-primary flex min-h-11 w-full items-center justify-center rounded-full text-sm font-semibold">
            {copy.booking.stickyCta}
          </a>
        </div>
      </Layout>
    </>
  );
}

export const getStaticProps = translatedStaticProps('/content-guide');
