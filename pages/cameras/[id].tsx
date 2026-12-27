import { useEffect, useRef, useState } from 'react';
import { localizeStructuredData } from '../../lib/i18n/structuredData';
import { withStaticTranslations } from '../../lib/i18n/pageTranslations';
import { useText } from '../../lib/i18n/TranslationProvider';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { useMessages } from '../../lib/i18n/useMessages';
import { cameraPageText } from '../../lib/i18n/cameraPage';
import { cameraPreviewLabel, translateCameraLabel } from '../../lib/i18n/cameraUi';
import { localePath, supportedLocales } from '../../lib/i18n/config';
import { fitSeoDescription, fitSeoTitle } from '../../lib/seoMeta';
import { getCameraSeoOverride, getCameraSocialImage, getFaqHeading } from '../../lib/seoOverrides';
import { AIRPORT_FAQS, AIRPORT_WIND_TABLE_COPY, LPMA_WIND_LIMIT_ROWS } from '../../lib/airportSeoContent';
import { breadcrumbNavLabels } from '../../lib/seoHubs';
import { getNearbyForCamera, type NearbyLinksData } from '../../lib/nearbyLinks';
import type { AirportWeather } from '../../lib/airportWeather';
import type { LandingHistoryStore } from '../../lib/airportLandingHistory';
import type { AirportDayForecast } from '../../lib/madeiraToday';
import { buildAirportSsrSummary } from '../../lib/ssrTelemetrySummary';
import Layout from '../../components/Layout';
import Breadcrumbs from '../../components/Breadcrumbs';
import NearbyLinks from '../../components/NearbyLinks';
import AirportLandingHistory from '../../components/AirportLandingHistory';
import AirportWeatherPanel from '../../components/AirportWeatherPanel';
import AirportUpdatesPanel from '../../components/AirportUpdatesPanel';
import { cameras, getLocalizedCamera, type Camera } from '../../components/cameraData';
type CameraPageProps = {
    camera: Camera;
    nearby: NearbyLinksData;
    initialWeather?: AirportWeather | null;
    initialLandingHistory?: LandingHistoryStore | null;
    initialTodayAirport?: AirportDayForecast | null;
    generatedAt?: string;
};
const SITE_URL = 'https://madeiralivecams.com';
const FALLBACK_CAMERA_IMAGE = '/images/cameras/madeira-camera-2.png';
const SNAPSHOT_REFRESH_MS = 300_000;
const CAMERA_TO_EXPLORE_GUIDE: Record<string, { slug: string; label: string }> = {
    'madeira-airport': { slug: 'madeira-international-airport', label: 'Madeira Airport (FNC) Runway & Arrival Guide' },
    'pico-do-arieiro': { slug: 'pico-do-arieiro', label: 'Pico do Arieiro Sunrise Forecast & Guide' },
    'eira-do-serrado': { slug: 'eira-do-serrado', label: 'Eira do Serrado Viewpoint Guide' },
    'calheta-beach': { slug: 'calheta-beach', label: 'Calheta Beach Visitor Guide' },
    'machico-beach': { slug: 'machico-beach', label: 'Machico Beach Visitor Guide' },
    'porto-moniz': { slug: 'porto-moniz-natural-pools', label: 'Porto Moniz Natural Pools Guide' },
    'seixal-beach': { slug: 'praia-do-porto-do-seixal', label: 'Seixal Black Sand Beach Guide' },
    'rabacal': { slug: 'pr6-25-fontes', label: 'PR6 Levada das 25 Fontes Guide' },
    'achada-do-teixeira': { slug: 'pico-ruivo', label: 'Pico Ruivo & PR1.2 Trail Guide' },
    'funchal-pontinha': { slug: 'funchal', label: 'Funchal Travel Guide' },
    'ribeira-brava': { slug: 'ribeira-brava-beach', label: 'Ribeira Brava Beach Guide' },
    'santana': { slug: 'santana-typical-houses', label: 'Santana Typical Houses Guide' },
};
export default function CameraPage({ camera, nearby, initialWeather = null, initialLandingHistory = null, initialTodayAirport = null, generatedAt }: CameraPageProps) {
    const { translate: localize } = useText();
    const { locale, siteLocale, messages } = useMessages();
    const displayCamera = getLocalizedCamera(camera, locale);
    const snapshotImageRef = useRef<HTMLImageElement | null>(null);
    const [snapshotBucket, setSnapshotBucket] = useState<number | null>(null);
    const [failedCameraId, setFailedCameraId] = useState<string | null>(null);
    const isSnapshotCamera = !displayCamera.youtubeId && (displayCamera.sourceUrl.includes('netmadeira.com/webcams-madeira/') || displayCamera.sourceUrl.includes('worldcam.eu/'));
    const snapshotFailed = failedCameraId === camera.id;
    useEffect(() => {
        setSnapshotBucket(null);
        if (!isSnapshotCamera)
            return;
        const interval = window.setInterval(() => {
            if (document.visibilityState !== 'visible')
                return;
            setFailedCameraId(null);
            setSnapshotBucket(Math.floor(Date.now() / SNAPSHOT_REFRESH_MS));
        }, SNAPSHOT_REFRESH_MS);
        return () => window.clearInterval(interval);
    }, [camera.id, isSnapshotCamera]);
    useEffect(() => {
        if (!isSnapshotCamera || snapshotFailed)
            return;
        const img = snapshotImageRef.current;
        if (img && img.complete && img.naturalWidth === 0)
            setFailedCameraId(camera.id);
    }, [camera.id, isSnapshotCamera, snapshotFailed, snapshotBucket]);
    const text = cameraPageText[siteLocale];
    const isAirport = camera.id === 'madeira-airport';
    const region = translateCameraLabel(siteLocale, displayCamera.region);
    const previewLabel = cameraPreviewLabel(siteLocale);
    const snapshotUrl = snapshotBucket === null
        ? `/api/camera-snapshot?id=${encodeURIComponent(camera.id)}`
        : `/api/camera-snapshot?id=${encodeURIComponent(camera.id)}&t=${snapshotBucket}`;
    const seoOverride = getCameraSeoOverride(camera.id, siteLocale);
    const rawPageTitle = seoOverride?.title ?? (isAirport ? text.airportTitle : text.title(localize(displayCamera.name)));
    const rawDescription = seoOverride?.description ?? (isAirport ? text.airportDescription : text.description(localize(displayCamera.name), region));
    const pageTitle = fitSeoTitle(localize(rawPageTitle));
    const description = fitSeoDescription(localize(rawDescription), siteLocale, 'camera');
    const heading = isAirport ? text.airportHeading : text.heading(localize(displayCamera.name));
    const intro = isAirport ? text.airportIntro : text.intro(localize(displayCamera.name));
    const canonicalUrl = `${SITE_URL}${localePath(siteLocale, `/cameras/${camera.id}`)}`;
    const socialImage = getCameraSocialImage(displayCamera);
    const dateModified = isAirport
        ? (initialWeather?.observedAt ?? initialWeather?.fetchedAt ?? generatedAt)
        : undefined;
    const airportSsrSummary = isAirport
        ? buildAirportSsrSummary(initialWeather, initialTodayAirport, siteLocale, generatedAt ?? '2026-12-27T00:00:00.000Z')
        : null;
    const airportFaqs = isAirport ? AIRPORT_FAQS[siteLocale] : [];
    const windTableCopy = AIRPORT_WIND_TABLE_COPY[siteLocale];
    const schema = {
        '@context': 'https://schema.org', '@type': 'WebPage', name: pageTitle, description, url: canonicalUrl,
        inLanguage: siteLocale,
        ...(dateModified ? { dateModified } : {}),
        primaryImageOfPage: { '@type': 'ImageObject', url: socialImage },
        isPartOf: { '@type': 'WebSite', name: 'Madeira Live Cams', url: SITE_URL },
        about: { '@type': 'Place', name: localize(displayCamera.name), geo: { '@type': 'GeoCoordinates', latitude: displayCamera.latitude, longitude: displayCamera.longitude } },
    };
    const airportFaqSchema = isAirport && airportFaqs.length > 0 ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: airportFaqs.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    } : null;
    const airportDatasetSchema = isAirport && initialLandingHistory && initialLandingHistory.days.length > 0 ? {
        '@context': 'https://schema.org',
        '@type': 'Dataset',
        name: 'Madeira Airport (FNC / LPMA) Daily Landing Outcomes & Wind Verification',
        description: 'Daily count of landed, delayed, diverted, and canceled arrivals at Cristiano Ronaldo Madeira International Airport (FNC/LPMA) paired with Runway 05/23 wind forecasts and LPMA METAR peaks.',
        url: `${canonicalUrl}#airport-landings`,
        dateModified: initialLandingHistory.updatedAt ?? dateModified,
        creator: { '@type': 'Organization', name: 'Madeira Live Cams', url: SITE_URL },
        spatialCoverage: { '@type': 'Place', name: 'Madeira International Airport (FNC / LPMA), Santa Cruz, Madeira, Portugal' },
    } : null;
    const videoSchema = displayCamera.youtubeId ? {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        name: pageTitle,
        description,
        thumbnailUrl: [socialImage],
        embedUrl: `https://www.youtube.com/embed/${displayCamera.youtubeId}`,
        contentUrl: `https://www.youtube.com/watch?v=${displayCamera.youtubeId}`,
        uploadDate: '2026-01-01T00:00:00Z',
        isLiveBroadcast: true,
        publication: {
            '@type': 'BroadcastEvent',
            isLiveBroadcast: true,
            startDate: '2026-01-01T00:00:00Z',
        },
    } : null;
    return (<Layout>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={description}/>
        <meta property="og:title" content={pageTitle}/>
        <meta property="og:description" content={description}/>
        <meta property="og:type" content="website"/>
        <meta key="og:image" property="og:image" content={socialImage}/>
        <meta key="og:image:alt" property="og:image:alt" content={pageTitle}/>
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content={pageTitle}/>
        <meta name="twitter:description" content={description}/>
        <meta key="twitter:image" name="twitter:image" content={socialImage}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localizeStructuredData(schema, localize)).replace(/</g, '\\u003c') }}/>
        {videoSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema).replace(/</g, '\\u003c') }}/>}
        {airportFaqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(airportFaqSchema).replace(/</g, '\\u003c') }}/>}
        {airportDatasetSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(airportDatasetSchema).replace(/</g, '\\u003c') }}/>}
      </Head>
      <main className="page-shell">
        <Breadcrumbs
          locale={siteLocale}
          currentPath={`/cameras/${camera.id}`}
          items={[
            { label: breadcrumbNavLabels[siteLocale].home, href: '/' },
            { label: breadcrumbNavLabels[siteLocale].liveCams, href: '/live-cams' },
            { label: localize(displayCamera.name) },
          ]}
        />
        <article className="">
          <header className="max-w-3xl">
            <h1 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{localize(heading)}</h1>
            <p className={isAirport ? 'mt-2 text-xs leading-4 text-inkSubtle' : 'mt-3 text-base leading-7 text-inkMuted'}>{localize(intro)}</p>
            {airportSsrSummary && (
              <p className="mt-3 rounded-lg border border-hairline bg-surface1 px-3 py-2 text-xs leading-5 text-ink sm:text-sm" data-testid="airport-ssr-summary">
                {airportSsrSummary}
              </p>
            )}
          </header>
          <section className={`${isAirport ? 'mt-4' : 'mt-6'} grid items-start gap-6 md:grid-cols-[2fr,1.2fr]`}>
            <div className="flex min-w-0 flex-col gap-4">
              <div className="aspect-video overflow-hidden rounded-xl bg-surface3">
                {displayCamera.youtubeId ? (<iframe key={displayCamera.youtubeId} className="h-full w-full" src={`https://www.youtube.com/embed/${displayCamera.youtubeId}?autoplay=0&mute=1`} title={`${localize(displayCamera.name)} ${localize(messages.cameraCard.liveStreamTitleSuffix)}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen/>) : (<div className="relative h-full overflow-hidden">
                    <img ref={snapshotImageRef} key={camera.id} src={isSnapshotCamera && !snapshotFailed ? snapshotUrl : FALLBACK_CAMERA_IMAGE} alt={isSnapshotCamera && !snapshotFailed ? localize(`${localize(displayCamera.name)} — ${previewLabel}`) : ''} aria-hidden={!isSnapshotCamera || snapshotFailed} decoding="async" className="absolute inset-0 h-full w-full object-cover" onError={() => setFailedCameraId(camera.id)}/>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-navy/20 to-navy/15"/>
                    {isSnapshotCamera && !snapshotFailed && <div className="absolute left-3 top-3 z-10 rounded-full bg-navy/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur sm:left-4 sm:top-4">{localize(previewLabel)}</div>}
                    <div className="relative z-10 flex h-full flex-col items-center justify-end gap-3 p-4 text-center sm:p-6">
                      {(!isSnapshotCamera || snapshotFailed) && <p className="max-w-sm text-sm font-medium text-white">{localize(messages.cameraCard.streamOnSource)}</p>}
                      <a href={displayCamera.sourceUrl} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-surface1 px-4 py-2.5 text-sm font-semibold text-ink shadow-sm transition hover:bg-surface2">{localize(messages.cameraCard.openLiveCamera)}</a>
                    </div>
                  </div>)}
              </div>
              <p className="text-xs leading-5 text-inkSubtle">{localize(text.streamNotice)}</p>
            </div>
            {isAirport ? <AirportWeatherPanel locale={siteLocale} initialData={initialWeather}/> : (<aside className="rounded-xl border border-hairline bg-surface1 p-5 shadow-sm">
                <h2 className="text-base font-semibold text-ink">{localize(messages.cameraCard.watchDetails)}</h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div><dt className="text-inkSubtle">{localize(messages.cameraCard.region)}</dt><dd className="mt-1 font-medium text-ink">{localize(region)}</dd></div>
                  {displayCamera.altitudeMeters !== undefined ? <div><dt className="text-inkSubtle">{localize(messages.cameraCard.altitude)}</dt><dd className="mt-1 font-medium text-ink">{displayCamera.altitudeMeters}{localize(' m')}</dd></div> : null}
                  <div><dt className="text-inkSubtle">{localize(messages.cameraCard.coordinates)}</dt><dd className="mt-1 font-medium text-ink">{displayCamera.latitude.toFixed(3)}, {displayCamera.longitude.toFixed(3)}</dd></div>
                </dl>
                <a href={displayCamera.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-hairline bg-surface2 px-4 py-3 text-sm font-semibold text-ink transition hover:bg-surface2">{localize(messages.cameraCard.openOriginalSource)}</a>
              </aside>)}
          </section>
          {isAirport ? <>
            <AirportUpdatesPanel locale={siteLocale}/>
            <AirportLandingHistory locale={siteLocale} initialData={initialLandingHistory}/>
            <section id="lpma-wind-limits" className="mt-8 border-t border-hairline pt-6 space-y-3">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{windTableCopy.heading}</h2>
              <p className="max-w-3xl text-sm leading-6 text-inkMuted">{windTableCopy.intro}</p>
              <div className="overflow-x-auto rounded-xl border border-hairline bg-surface1">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-hairline bg-surface2/70 text-[11px] font-semibold text-inkSubtle">
                      <th scope="col" className="px-3 py-2.5">{windTableCopy.cols.sector}</th>
                      <th scope="col" className="px-3 py-2.5">{windTableCopy.cols.runway}</th>
                      <th scope="col" className="px-3 py-2.5">{windTableCopy.cols.mean}</th>
                      <th scope="col" className="px-3 py-2.5">{windTableCopy.cols.gusts}</th>
                      <th scope="col" className="px-3 py-2.5">{windTableCopy.cols.note}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {LPMA_WIND_LIMIT_ROWS.map(row => (
                      <tr key={row.sectorMag}>
                        <td className="whitespace-nowrap px-3 py-2 font-mono font-semibold text-ink">{row.sectorMag}</td>
                        <td className="whitespace-nowrap px-3 py-2 font-mono text-inkMuted">{row.runway}</td>
                        <td className="whitespace-nowrap px-3 py-2 font-mono text-ink">{row.meanLimit}</td>
                        <td className="whitespace-nowrap px-3 py-2 font-mono text-ink">{row.gustLimit}</td>
                        <td className="px-3 py-2 text-inkMuted">{row.note[siteLocale]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs leading-5 text-inkSubtle">
                {windTableCopy.sourceNote}{' '}
                <a href="https://ais.nav.pt/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">NAV Portugal AIP</a>
                {' · '}
                <a href="https://aviationweather.gov/data/metar/?id=LPMA" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">NOAA AviationWeather (LPMA)</a>
              </p>
            </section>
            {seoOverride?.localContext && <section className="mt-8 border-t border-hairline pt-6">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">Runway 05/23 Wind &amp; Latest LPMA METAR — {localize(text.checkHeading)}</h2>
              <p className="mt-2 max-w-3xl leading-7 text-inkMuted">{seoOverride.localContext}</p>
              <p className="mt-2 max-w-3xl text-xs leading-6 text-inkSubtle">
                Runway 05/23 (2,781 m, elevation 58 m, ICAO: LPMA / IATA: FNC) is subject to AIP Portugal wind limits for northerly mountain rotor gusts. Official telemetry:{' '}
                <a href="https://aviationweather.gov/data/metar/?id=LPMA" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">NOAA AviationWeather (LPMA METAR)</a>
                {' · '}
                <a href="https://www.ipma.pt/en/otempo/prev.localidade.hora/#Madeira&Santa%20Cruz" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">IPMA Madeira</a>
                {' · '}
                <a href="https://www.aeroportomadeira.pt/en/fnc/home" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">ANA Madeira Airport</a>.
              </p>
              {CAMERA_TO_EXPLORE_GUIDE[camera.id] && (
                <Link href={`/explore/${CAMERA_TO_EXPLORE_GUIDE[camera.id].slug}`} className="mt-3 inline-flex text-sm font-semibold text-accent hover:underline">
                  {localize(CAMERA_TO_EXPLORE_GUIDE[camera.id].label)} →
                </Link>
              )}
            </section>}
            {airportFaqs.length > 0 && (
              <section className="mt-8 space-y-4 border-t border-hairline pt-6">
                <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{getFaqHeading(siteLocale)}</h2>
                <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {airportFaqs.map(item => (
                    <div key={item.question} className="rounded-xl border border-hairline bg-surface1 p-4">
                      <dt className="font-semibold text-ink">{item.question}</dt>
                      <dd className="mt-2 text-sm leading-6 text-inkMuted">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </> : (<section className="mt-8 border-t border-hairline pt-6">
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{localize(text.checkHeading)}</h2>
              {seoOverride?.localContext && <p className="mt-2 max-w-3xl leading-7 text-ink">{seoOverride.localContext}</p>}
              {camera.id === 'funchal-pontinha' && (
                <p className="mt-2 max-w-3xl text-xs leading-6 text-inkSubtle">
                  {siteLocale === 'pt'
                    ? 'Navios de cruzeiro no Porto do Funchal hoje e estado do mar: '
                    : 'Cruise ships in Funchal Harbour & marine conditions: '}
                  <a href="https://www.portosdamadeira.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                    APRAM — Portos da Madeira
                  </a>
                  {' · '}
                  <a href="https://www.ipma.pt/en/maritima/costeira/" target="_blank" rel="noopener noreferrer" className="underline hover:text-ink">
                    IPMA Sea State
                  </a>
                </p>
              )}
              <p className="mt-2 max-w-3xl leading-7 text-inkMuted">{localize(text.cameraCheck)}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                {CAMERA_TO_EXPLORE_GUIDE[camera.id] && (
                  <Link href={`/explore/${CAMERA_TO_EXPLORE_GUIDE[camera.id].slug}`} className="inline-flex text-sm font-semibold text-accent hover:underline">
                    {localize(CAMERA_TO_EXPLORE_GUIDE[camera.id].label)} →
                  </Link>
                )}
                {CAMERA_TO_EXPLORE_GUIDE[camera.id]?.slug !== 'pico-do-arieiro' && (
                  <Link href="/explore/pico-do-arieiro" className="inline-flex text-sm font-semibold text-accent hover:underline">{localize(text.weatherLink)} →</Link>
                )}
              </div>
            </section>)}
          <NearbyLinks nearby={nearby} variant="camera"/>
        </article>
      </main>
    </Layout>);
}
export const getStaticPaths: GetStaticPaths = async () => ({
    paths: cameras.flatMap(camera => supportedLocales.map(locale => ({ params: { id: camera.id }, locale }))),
    fallback: false,
});
export const getStaticProps: GetStaticProps<CameraPageProps> = withStaticTranslations<CameraPageProps>(async ({ params }) => {
    const id = params?.id;
    const camera = typeof id === 'string' ? cameras.find(item => item.id === id) : undefined;
    if (!camera)
        return { notFound: true };
    if (camera.id === 'madeira-airport') {
        const [{ getAirportWeatherPreview }, { readLandingHistory, toPublicLandingHistory }, { getMadeiraTodayData }] = await Promise.all([
            import('../../lib/airportWeather.server'),
            import('../../lib/airportLandingHistory'),
            import('../../lib/madeiraToday'),
        ]);
        const [initialWeather, rawHistory, todayData] = await Promise.all([
            getAirportWeatherPreview(3500),
            readLandingHistory().catch(() => null),
            getMadeiraTodayData().catch(() => null),
        ]);
        return {
            props: {
                camera,
                nearby: getNearbyForCamera(camera.id),
                initialWeather,
                initialLandingHistory: rawHistory ? toPublicLandingHistory(rawHistory) : null,
                initialTodayAirport: todayData?.airport.days[0] ?? null,
                generatedAt: new Date().toISOString(),
            },
            revalidate: 600,
        };
    }
    return { props: { camera, nearby: getNearbyForCamera(camera.id) } };
}, '/cameras/[id]');
