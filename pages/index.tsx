import React, { useEffect, useState } from 'react';
import HomeWeatherMap from '../components/HomeWeatherMap';
import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import Layout from '../components/Layout';
import WeatherAtmosphereCanvas from '../components/WeatherAtmosphereCanvas';
import AirportWindChart from '../components/AirportWindChart';
import PopularTrailsLoadChart from '../components/PopularTrailsLoadChart';
import { useMessages } from '../lib/i18n/useMessages';
import { useText } from '../lib/i18n/TranslationProvider';
import { withStaticTranslations } from '../lib/i18n/pageTranslations';
import { madeiraTodayUi, type MadeiraTodayUi } from '../lib/i18n/madeiraTodayUi';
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

  const waterFeelsText = data.ocean.tempC >= 22
    ? ui.hero.waterIdeal
    : data.ocean.tempC >= 19
      ? ui.hero.waterRefreshing
      : ui.hero.waterCool;

  const { rainPast7dMm: past, rainNext7dMm: next } = data.mountains;
  const rainNumber = new Intl.NumberFormat(siteLocale, { maximumFractionDigits: 1 });
  const rainText = (mm: number | null) => mm == null ? '—' :
    mm > 0 && mm < 0.1 ? '<' + rainNumber.format(0.1) : rainNumber.format(mm);
  const maxRain = Math.max(next ?? 0, data.coast.rainNext7dMm ?? 0);
  const packingItems = [
    ...(past == null ? [] : (past >= 25 || (next ?? 0) >= 20)
      ? [{
          icon: '🥾',
          title: ui.packing.gaitersTitle,
          why: ui.packing.gaitersWhy(past),
        }]
      : [{
          icon: '👟',
          title: ui.packing.shoesTitle,
          why: ui.packing.shoesWhy(past),
        }]),
    ...(maxRain >= 15
      ? [{
          icon: '🌧️',
          title: ui.packing.rainJacketTitle,
          why: ui.packing.rainJacketWhy(maxRain),
        }]
      : [{
          icon: '🧥',
          title: ui.packing.windbreakerTitle,
          why: ui.packing.windbreakerWhy(data.mountains.feelsLikeC, data.mountains.windKmh),
        }]),
    ...(data.coast.tempC >= 19
      ? [{
          icon: '🧴',
          title: ui.packing.sunscreenTitle,
          why: ui.packing.sunscreenWhy(data.coast.tempC),
        }]
      : []),
    {
      icon: '🩱',
      title: data.ocean.tempC >= 21 ? ui.packing.swimwearMoreTitle : ui.packing.swimwearStdTitle,
      why: ui.packing.swimwearWhy(data.ocean.tempC, data.ocean.waveHeightM),
    },
  ];

  const pageTitle = ui.seo.title;
  const pageDesc = ui.seo.description(dateLabel, data.coast.tempC, data.ocean.tempC, data.mountains.tempC);

  const geoSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDesc,
        dateModified: data.updatedAt,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: ui.seo.faqWeatherQ,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Coast (Funchal): +${data.coast.tempC}°C (feels like +${data.coast.feelsLikeC}°C). Mountains (Pico do Arieiro 1,818 m): +${data.mountains.tempC}°C (feels like +${data.mountains.feelsLikeC}°C). Ocean water: +${data.ocean.tempC}°C.`,
            },
          },
          {
            '@type': 'Question',
            name: ui.seo.faqClothesQ,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Recommended wardrobe balance: ${data.wardrobe.summerPct}% light/summer clothing for the coast and ${data.wardrobe.winterPct}% warm/windproof layers for mountains and levadas.`,
            },
          },
        ],
      },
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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(geoSchema).replace(/</g, '\\u003c') }} />
      </Head>

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-5 sm:gap-10 sm:px-6 sm:py-8 lg:px-8">
        {/* BLOCK 1: MADEIRA TODAY HERO (open on canvas, no outer card container) */}
        <section className="relative space-y-5">
          <div className="pointer-events-none absolute -inset-x-4 -top-5 bottom-0 overflow-hidden opacity-75 sm:-inset-x-6 sm:-top-8" aria-hidden="true">
            <WeatherAtmosphereCanvas mode={data.animMode} />
            <div className="absolute inset-0 bg-gradient-to-b from-canvas/30 via-canvas/70 to-canvas" />
          </div>

          <div className="relative z-10 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-statusOk/40 bg-statusOk/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6ee787] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
                {ui.hero.badgePrefix} · {dateLabel}
              </span>
              <span className="rounded-full border border-hairlineStrong bg-surface2/80 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted backdrop-blur-sm">
                {seasonLabel}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
              {ui.hero.heading(data.coast.tempC, data.mountains.tempC)}
            </h1>
            <p className="max-w-2xl text-xs text-inkMuted sm:text-sm">
              {ui.hero.subtitle}
            </p>
          </div>

          {/* 4 Live Telemetry Cards (2 per row on mobile, 4 per row on desktop) */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-hairline bg-surface1/90 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.airFunchal}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.coast.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">58 {ui.m} · {data.coast.windKmh} {ui.kmh}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/90 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.oceanWater}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.ocean.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[#6ee787] truncate">{waterFeelsText}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/90 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{ui.hero.mountainsPico}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.mountains.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">1818 {ui.m} · {data.mountains.windKmh} {ui.kmh}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/90 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle">{ui.hero.rainWindow}</div>
              <table className="mt-1 w-full text-[11px] leading-4 sm:text-xs tabular-nums [overflow-wrap:anywhere]">
                <thead className="text-inkMuted">
                  <tr>
                    <th scope="col" className="text-left font-normal">{ui.hero.rainMax}, {ui.mm}</th>
                    <th scope="col" className="text-right font-normal">{ui.hero.rainBefore}</th>
                    <th aria-hidden="true" className="px-1 text-center font-normal">→</th>
                    <th scope="col" className="text-right font-normal">{ui.hero.rainAfter}</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(data.islandRain) && data.islandRain.length ? data.islandRain.map(row => (
                    <tr key={row.place || row.region}>
                      <th scope="row" className="text-left font-normal text-inkMuted">{row.place || ui.hero.rainRegions[row.region]}</th>
                      <td className="text-right">{rainText(row.past)}</td>
                      <td aria-hidden="true" />
                      <td className="text-right font-semibold text-sky-300">{rainText(row.next)}</td>
                    </tr>
                  )) : <tr><td colSpan={4}>—</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <HomeWeatherMap locale={siteLocale} />

        {/* BLOCK 2 & 3: WARDROBE BALANCE & PACKING CHECKLIST (no outer card containers) */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-accent">{ui.wardrobe.eyebrow}</div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{ui.wardrobe.title}</h2>
            </div>

            <div className="space-y-2.5">
              <div className="flex flex-wrap justify-between gap-2 text-xs font-medium">
                <span className="text-amber-300">☀️ {ui.wardrobe.summerLabel}: {data.wardrobe.summerPct}%</span>
                <span className="text-accentHover">🧥 {ui.wardrobe.warmLabel}: {data.wardrobe.winterPct}%</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full border border-hairline bg-surface3">
                <div className="bg-amber-400 transition-all duration-300" style={{ width: `${data.wardrobe.summerPct}%` }} />
                <div className="bg-accent transition-all duration-300" style={{ width: `${data.wardrobe.winterPct}%` }} />
              </div>
              <p className="pt-1 text-sm text-inkMuted">{ui.wardrobe.layeringNote}</p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-statusOk">{ui.packing.eyebrow}</div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{ui.packing.title}</h2>
            </div>
            <ul className="divide-y divide-hairline border-y border-hairline text-sm">
              {packingItems.map(item => (
                <li key={item.title} className="flex items-start gap-3 py-3">
                  <span className="mt-0.5 shrink-0 text-lg leading-none" aria-hidden="true">{item.icon}</span>
                  <div className="min-w-0">
                    <div className="font-medium text-ink">{item.title}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-inkSubtle">{item.why}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* BLOCK 4: 7-DAY HOURLY AIRPORT (FNC) WIND CHART */}
        <AirportWindChart
          days={data.airport.days}
          hourly={data.airport.hourly ?? []}
          warnings={data.airport.warnings}
          locale={siteLocale}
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
