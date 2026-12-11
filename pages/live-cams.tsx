import { useNavigationState } from '../lib/useNavigationMemory';
import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useText } from '../lib/i18n/TranslationProvider';
import React, { useMemo, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import { cameras, type CameraCategory } from '../components/cameraData';
import CameraCard from '../components/CameraCard';
import { useMessages } from '../lib/i18n/useMessages';
import { homePageText } from '../lib/i18n/homePage';
import { layoutText } from '../lib/i18n/layoutText';
import { buildHomeStructuredData } from '../lib/organizationSchema';

const cameraFilters: CameraCategory[] = ['Mountains', 'Beaches', 'Towns', 'North Coast', 'South Coast', 'East Coast'];
const directoryCameras = cameras.filter(camera => camera.id !== 'madeira-airport' && !camera.hiddenFromHome);

export default function LiveCamsPage() {
    const { translate: localize, language: translationLanguage } = useText();
    const { siteLocale, messages } = useMessages();
    const [activeFilter, setActiveFilter] = useNavigationState<CameraCategory | 'All'>("index:cameraFilter:v2", 'All');
    const [flightNumber, setFlightNumber] = useState('');
    const text = homePageText[siteLocale];
    const navText = layoutText[siteLocale];
    const homeSchema = buildHomeStructuredData(siteLocale, localize(text.description));
    const trackFlight = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const cleanFlightNumber = flightNumber.trim().replace(/\s+/g, '').toUpperCase();
        if (!cleanFlightNumber)
            return;
        window.open(`https://www.flightradar24.com/${cleanFlightNumber.toLowerCase()}`, '_blank', 'noopener,noreferrer');
    };
    const filtered = useMemo(() => activeFilter === 'All' ? directoryCameras : directoryCameras.filter(camera => camera.category.includes(activeFilter)), [activeFilter]);
    return <Layout>
      <Head>
        <title>{localize(text.title)}</title>
        <meta name="description" content={localize(text.description)}/>
        <meta property="og:title" content={localize(text.title)}/>
        <meta property="og:description" content={localize(text.description)}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content="summary"/>
        <meta name="twitter:title" content={localize(text.title)}/>
        <meta name="twitter:description" content={localize(text.description)}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema).replace(/</g, '\\u003c') }}/>
      </Head>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="relative isolate overflow-hidden rounded-xl border border-hairline bg-surface1 px-5 py-6 text-ink sm:px-7 sm:py-7">
          <Image src="/images/madeira-coast-heading-v1.png" alt="" fill priority sizes="(max-width: 1152px) calc(100vw - 32px), 1120px" className="pointer-events-none -z-20 object-cover object-right opacity-35"/>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-canvas/95 via-canvas/80 to-surface1/55"/>
          <div className="max-w-3xl sm:pr-16">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-hairlineStrong bg-surface2/90 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted">
              <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
              <span>Madeira Guide Telemetry · {directoryCameras.length + 1} Cams</span>
            </div>
            <h1 className="text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">{localize(text.heading)}</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-inkMuted sm:text-base">{localize(text.description)}</p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <Link href="/weather-guide" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">Pico do Arieiro</span>
              <span className="mt-0.5 block truncate text-ink">☀ {localize(messages.nav.sunrise)}</span>
            </Link>
            <Link href="/trail-availability" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">SIMplifica PR</span>
              <span className="mt-0.5 block truncate text-ink">📈 {localize(navText.trails)}</span>
            </Link>
            <Link href="/cameras/madeira-airport" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">FNC Wind &amp; Flights</span>
              <span className="mt-0.5 block truncate text-ink">⚠️ {localize(navText.weatherWarnings)}</span>
            </Link>
            <Link href="/trip-plan" locale={translationLanguage} className="rounded-lg border border-hairline bg-surface1/90 px-3 py-2.5 text-xs font-medium text-ink transition hover:border-hairlineStrong hover:bg-surface2">
              <span className="block text-[11px] text-inkSubtle">Route Builder</span>
              <span className="mt-0.5 block truncate text-ink">🗺️ {localize(navText.tripPlan)}</span>
            </Link>
          </div>
        </header>
        <section aria-labelledby="airport-camera-title">
          <div className="flex flex-col gap-3 rounded-xl border border-hairline bg-surface1 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="airport-camera-title" className="font-semibold text-ink">{localize(messages.home.airportCameraTitle)}</h2>
                <p className="mt-1 text-xs text-inkSubtle">{localize(messages.home.airportCameraDescription)}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-statusOk/30 bg-statusOk/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6ee787]">
                <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
                {localize(messages.home.live)}
              </span>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg border border-hairline bg-surface3">
              <iframe className="h-full w-full" src="https://www.youtube.com/embed/1_1svopiuqg?autoplay=1&mute=1" title={localize(messages.home.airportCameraTitle)} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>
            </div>
            <form onSubmit={trackFlight} className="mt-1">
              <div className="flex flex-col gap-2">
                <div>
                  <h3 className="text-sm font-medium text-ink">{localize(messages.home.flightTitle)}</h3>
                </div>
                <div className="flex gap-2">
                  <input type="text" value={flightNumber} onChange={event => setFlightNumber(event.target.value)} placeholder={localize(messages.home.flightPlaceholder)} className="min-w-0 flex-1 rounded-lg border border-hairline bg-surface2 px-3 py-2 text-sm text-ink outline-none placeholder:text-inkTertiary focus:border-accent focus:ring-2 focus:ring-accent/40" aria-label={localize(messages.home.flightAriaLabel)}/>
                  <button type="submit" className="cockpit-btn-primary shrink-0">{localize(messages.home.trackFlight)}</button>
                </div>
              </div>
            </form>
          </div>
        </section>
        <section className="flex flex-col gap-3" aria-labelledby="all-cameras-title">
          <div>
            <h2 id="all-cameras-title" className="text-lg font-semibold tracking-tight text-ink">{localize(messages.home.allCameras)}</h2>
            <p className="mt-1 text-sm text-inkSubtle">{localize(text.showing(filtered.length, directoryCameras.length))}</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2" aria-label={localize(text.filtersLabel)}>
            <button type="button" aria-pressed={activeFilter === 'All'} onClick={() => setActiveFilter('All')} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${activeFilter === 'All' ? 'border-hairlineStrong bg-surface2 text-ink' : 'border-hairline bg-canvas text-inkSubtle hover:border-hairlineStrong hover:text-ink'}`}>{localize(text.all)}</button>
            {cameraFilters.map(filter => <button key={filter} type="button" aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${activeFilter === filter ? 'border-hairlineStrong bg-surface2 text-ink' : 'border-hairline bg-canvas text-inkSubtle hover:border-hairlineStrong hover:text-ink'}`}>{text.filters[filter]}</button>)}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {filtered.map(camera => <CameraCard key={camera.id} camera={camera}/>)}
          </div>
        </section>
      </div>
    </Layout>;
}
export const getStaticProps = translatedStaticProps('/');
