import React, { useEffect, useState } from 'react';
import HomeWeatherMap from '../components/HomeWeatherMap';
import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import Layout from '../components/Layout';
import HeroBackgroundVideo from '../components/HeroBackgroundVideo';
import AirportWindChart from '../components/AirportWindChart';
import PopularTrailsLoadChart from '../components/PopularTrailsLoadChart';
import PackingGuide from '../components/PackingGuide';
import { useMessages } from '../lib/i18n/useMessages';
import { useText } from '../lib/i18n/TranslationProvider';
import { withStaticTranslations } from '../lib/i18n/pageTranslations';
import { madeiraGreeting } from '../lib/i18n/madeiraGreeting';
import { madeiraTodayUi, type MadeiraTodayUi } from '../lib/i18n/madeiraTodayUi';
import { localePath } from '../lib/i18n/config';
import { buildHomeStructuredData } from '../lib/organizationSchema';
import { getFallbackMadeiraToday, getMadeiraTodayData, type MadeiraTodayData } from '../lib/madeiraToday';
import { getPopularTrailsLoad, type PopularTrailsLoadPayload } from '../lib/popularTrailsLoad';

type Props = {
  initialData: MadeiraTodayData;
  initialTrailsLoad: PopularTrailsLoadPayload | null;
};

function getSeasonLabel(monthIndex: number, seasons: MadeiraTodayUi['seasons']): string {
  if (monthIndex === 11 || monthIndex <= 1) return seasons.winter;
  if (monthIndex >= 2 && monthIndex <= 4) return seasons.spring;
  if (monthIndex >= 5 && monthIndex <= 8) return seasons.summer;
  return seasons.autumn;
}

export default function MadeiraTodayPage({ initialData, initialTrailsLoad }: Props) {
  const { translate: localize, language: translationLanguage } = useText();
  const { siteLocale, messages } = useMessages();
  const ui = madeiraTodayUi[siteLocale];
  const [data, setData] = useState<MadeiraTodayData>(initialData);
  const [flightNumber, setFlightNumber] = useState('');

  const trackFlight = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanFlightNumber = flightNumber.trim().replace(/\s+/g, '').toUpperCase();
    if (!cleanFlightNumber) return;
    window.open(`https://www.flightradar24.com/${cleanFlightNumber.toLowerCase()}`, '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    let active = true;
    fetch('/api/madeira-today')
      .then(res => (res.ok ? res.json() : null))
      .then((fresh: MadeiraTodayData | null) => {
        if (!active || !fresh) return;
        setData(fresh);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const nowDate = new Date(data.updatedAt);
  const dateLabel = new Intl.DateTimeFormat(ui.intlLocale, {
    day: 'numeric',
    month: 'long',
    timeZone: 'Atlantic/Madeira',
  }).format(nowDate);
  const seasonLabel = getSeasonLabel(nowDate.getUTCMonth(), ui.seasons);

  const { tempC: oceanTemp } = data.ocean;
  const waterFeelsText = oceanTemp == null ? '—' :
    oceanTemp >= 22 ? ui.hero.waterIdeal :
    oceanTemp >= 19 ? ui.hero.waterRefreshing : ui.hero.waterCool;

  const number = new Intl.NumberFormat(ui.intlLocale, { maximumFractionDigits: 1 });
  const signedNumber = new Intl.NumberFormat(ui.intlLocale, { signDisplay: 'exceptZero', maximumFractionDigits: 1 });
  const percent = new Intl.NumberFormat(ui.intlLocale, { style: 'percent' });
  const temperature = (value: number | null) => value == null ? '—' : signedNumber.format(value) + '°C';
  const wind = (value: number | null) => value == null ? '—' : number.format(value) + ' ' + ui.kmh;
  const rainText = (mm: number | null) => mm == null ? '—' :
    mm > 0 && mm < 0.1 ? '<' + number.format(0.1) : number.format(mm);
  const coastTemp = temperature(data.coast.tempC);
  const mountainTemp = temperature(data.mountains.tempC);
  const waterTemp = temperature(oceanTemp);
  const hasTemperatures = data.coast.tempC != null && data.mountains.tempC != null && oceanTemp != null;
  const mix = data.packing?.summerPct;
  const pageTitle = ui.seo.title;
  const pageDesc = hasTemperatures ? ui.seo.description(dateLabel, coastTemp, waterTemp, mountainTemp) : ui.hero.subtitle;
  const pageUrl = `https://madeiralivecams.com${localePath(siteLocale, '/')}`;
  const homeSchema = buildHomeStructuredData(siteLocale, pageDesc);

  const geoSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      ...homeSchema['@graph'],
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        inLanguage: siteLocale,
        name: pageTitle,
        description: pageDesc,
        dateModified: data.updatedAt,
        isPartOf: { '@id': 'https://madeiralivecams.com/#website' },
      },
      ...(hasTemperatures || mix != null ? [{
        '@type': 'FAQPage',
        mainEntity: [
          ...(hasTemperatures ? [{
            '@type': 'Question',
            name: ui.seo.faqWeatherQ,
            acceptedAnswer: {
              '@type': 'Answer',
              text: [ui.hero.heading(coastTemp, mountainTemp), ui.hero.oceanWater + ' ' + waterTemp].join(' · '),
            },
          }] : []),
          ...(mix != null ? [{
            '@type': 'Question',
            name: ui.seo.faqClothesQ,
            acceptedAnswer: {
              '@type': 'Answer',
              text: [
                ui.wardrobe.summerLabel + ' ' + percent.format(mix / 100),
                ui.wardrobe.warmLabel + ' ' + percent.format((100 - mix) / 100),
              ].join(' · '),
            },
          }] : []),
        ],
      }] : []),
    ],
  };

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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(geoSchema).replace(/</g, '\\u003c') }} />
      </Head>

      {/* BLOCK 1: MADEIRA TODAY HERO (full-bleed background video, open on canvas) */}
      <section className="relative overflow-hidden">
        <HeroBackgroundVideo />
        <div className="relative z-10 mx-auto max-w-6xl space-y-4 px-4 pb-6 pt-5 sm:space-y-5 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-statusOk/40 bg-statusOk/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6ee787] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
                {ui.hero.badgePrefix} · {dateLabel}
              </span>
              <span className="rounded-full border border-hairlineStrong bg-surface2/80 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted backdrop-blur-sm">
                {seasonLabel}
              </span>
            </div>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {madeiraGreeting[siteLocale].h1}
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-inkMuted sm:text-sm">
              {ui.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/live-cams"
                locale={translationLanguage}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition hover:bg-accentHover sm:text-sm"
              >
                <span aria-hidden="true">📷</span>
                <span>{madeiraGreeting[siteLocale].cams}</span>
              </Link>
              <a
                href="#weather-map"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface2/85 px-3 py-2 text-xs font-medium text-inkMuted backdrop-blur-sm transition hover:border-accent/60 hover:text-ink sm:text-sm"
              >
                <span aria-hidden="true">☀️</span>
                <span>{madeiraGreeting[siteLocale].map}</span>
              </a>
              <a
                href="#packing"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface2/85 px-3 py-2 text-xs font-medium text-inkMuted backdrop-blur-sm transition hover:border-accent/60 hover:text-ink sm:text-sm"
              >
                <span aria-hidden="true">🎒</span>
                <span>{madeiraGreeting[siteLocale].packing}</span>
              </a>
              <a
                href="#airport-wind"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface2/85 px-3 py-2 text-xs font-medium text-inkMuted backdrop-blur-sm transition hover:border-accent/60 hover:text-ink sm:text-sm"
              >
                <span aria-hidden="true">✈️</span>
                <span>{madeiraGreeting[siteLocale].airport}</span>
              </a>
              <a
                href="#trails-load"
                className="inline-flex items-center gap-1.5 rounded-lg border border-hairlineStrong bg-surface2/85 px-3 py-2 text-xs font-medium text-inkMuted backdrop-blur-sm transition hover:border-accent/60 hover:text-ink sm:text-sm"
              >
                <span aria-hidden="true">🥾</span>
                <span>{madeiraGreeting[siteLocale].trails}</span>
              </a>
            </div>
          </div>

          {/* 4 Live Telemetry Cards (2 per row on mobile, 4 per row on desktop) */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.airFunchal}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">{coastTemp}</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">58 {ui.m} · {wind(data.coast.windKmh)}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.oceanWater}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">{waterTemp}</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[#6ee787] truncate">{waterFeelsText}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.mountainsPico}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">{mountainTemp}</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">1818 {ui.m} · {wind(data.mountains.windKmh)}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle">{ui.hero.rainWindow}, {ui.mm}</div>
              <dl className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-1 sm:gap-x-3">
                {(['north', 'east', 'south', 'mountains'] as const).map(region => (
                  <div key={region} className="flex flex-nowrap items-baseline justify-between gap-x-1">
                    <dt className="whitespace-nowrap text-[11px] leading-4 text-inkMuted sm:text-xs">{ui.hero.rainRegions[region]}</dt>
                    <dd className="whitespace-nowrap font-mono text-sm font-semibold tabular-nums text-ink">{rainText(data.islandRain?.[region] ?? null)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <p className="rounded-xl border border-hairline bg-surface1/80 px-3.5 py-2.5 text-xs leading-relaxed text-inkMuted backdrop-blur-md">
            <strong className="font-semibold text-ink">Madeira Live Cams ({dateLabel}):</strong>{' '}
            {hasTemperatures ? `${ui.hero.heading(coastTemp, mountainTemp)} · ${ui.hero.oceanWater} ${waterTemp}. ` : ''}
            25 live webcams, PR1–PR18 trail slots &amp; LPMA/FNC runway wind · Sources:{' '}
            <a href="https://www.ipma.pt/en/otempo/prev.localidade.hora/#Madeira&Funchal" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">IPMA</a>
            {' · '}
            <a href="https://simplifica.madeira.gov.pt/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">IFCN / SIMplifica</a>
            {' · '}
            <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">Open-Meteo ECMWF</a>.
          </p>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-5 pt-4 sm:gap-10 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8">
        <HomeWeatherMap locale={siteLocale} />

        <PackingGuide locale={siteLocale} packing={data.packing} />

        {/* BLOCK 4: 7-DAY HOURLY AIRPORT (FNC) WIND CHART */}
        <AirportWindChart
          days={data.airport.days}
          hourly={data.airport.hourly ?? []}
          warnings={data.airport.warnings}
          locale={siteLocale}
          linkLocale={translationLanguage}
        />

        {/* BLOCK 4B: FLIGHT TRACKER (FLIGHTRADAR24) */}
        <section className="space-y-3" aria-labelledby="home-flight-tracker-title">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="text-xs font-medium uppercase tracking-wider text-accent">{ui.flightTracker.eyebrow}</div>
              <h2 id="home-flight-tracker-title" className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                {localize(messages.home.flightTitle)}
              </h2>
              <p className="mt-1 text-xs text-inkSubtle sm:text-sm">{ui.flightTracker.subtitle}</p>
            </div>
            <Link
              href="/cameras/madeira-airport"
              locale={translationLanguage}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-hairlineStrong bg-surface2 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-accent/60 hover:text-ink sm:self-center"
            >
              <span aria-hidden="true">✈️</span>
              <span>{ui.flightTracker.camLink}</span>
            </Link>
          </div>
          <form onSubmit={trackFlight} className="flex items-stretch gap-2">
            <input
              type="text"
              value={flightNumber}
              onChange={event => setFlightNumber(event.target.value)}
              placeholder={localize(messages.home.flightPlaceholder)}
              aria-label={localize(messages.home.flightAriaLabel)}
              className="min-w-0 flex-1 rounded-lg border border-hairline bg-surface1 px-3 py-2.5 text-sm text-ink outline-none placeholder:text-inkTertiary focus:border-accent focus:ring-2 focus:ring-accent/40"
            />
            <button type="submit" className="cockpit-btn-primary shrink-0 whitespace-nowrap px-4">
              {localize(messages.home.trackFlight)}
            </button>
          </form>
        </section>

        {/* BLOCK 4C: TOP 5 SIMPLIFICA PR TRAILS 7-DAY LOAD */}
        <PopularTrailsLoadChart siteLocale={siteLocale} linkLocale={translationLanguage} initialData={initialTrailsLoad} />

        {/* BLOCK 5: PORTAL DEEP TOOLS (LIVE CAMS MOVED TO /live-cams) */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{ui.tools.title}</h2>
            <span className="text-xs text-inkSubtle">{data.sourcesUsed.join(' · ')}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/live-cams" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-base leading-none" aria-hidden="true">📹</span>
                  <span className="truncate text-sm font-semibold text-ink">{ui.tools.camsTitle}</span>
                </div>
                <span className="shrink-0 rounded-full border border-statusOk/30 bg-statusOk/15 px-2 py-0.5 text-[10px] font-medium text-[#6ee787]">LIVE</span>
              </div>
              <p className="text-xs text-inkSubtle">{ui.tools.camsDesc}</p>
            </Link>

            <Link href="/explore/pico-do-arieiro" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-base leading-none" aria-hidden="true">☀️</span>
                  <span className="truncate text-sm font-semibold text-ink">{ui.tools.picoTitle}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-inkSubtle">1818 {ui.m}</span>
              </div>
              <p className="text-xs text-inkSubtle">{ui.tools.picoDesc}</p>
            </Link>

            <Link href="/trail-availability" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-base leading-none" aria-hidden="true">📈</span>
                  <span className="truncate text-sm font-semibold text-ink">{ui.tools.slotsTitle}</span>
                </div>
                <span className="shrink-0 text-[11px] text-accentHover">SIMplifica</span>
              </div>
              <p className="text-xs text-inkSubtle">{ui.tools.slotsDesc}</p>
            </Link>

            <Link href="/cameras/madeira-airport" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 text-base leading-none" aria-hidden="true">✈️</span>
                  <span className="truncate text-sm font-semibold text-ink">{ui.tools.airportTitle}</span>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[#6ee787]">LPMA</span>
              </div>
              <p className="text-xs text-inkSubtle">{ui.tools.airportDesc}</p>
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<Props> = withStaticTranslations<Props>(async () => {
  const [initialData, initialTrailsLoad] = await Promise.all([
    getMadeiraTodayData().catch(() => getFallbackMadeiraToday()),
    getPopularTrailsLoad().catch(() => null),
  ]);
  return {
    props: { initialData, initialTrailsLoad },
    revalidate: 600,
  };
}, '/');
