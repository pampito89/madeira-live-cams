import PlaceStructuredData from './PlaceStructuredData';
import Breadcrumbs from './Breadcrumbs';
import { useText } from '../lib/i18n/TranslationProvider';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from './Layout';
import NearbyLinks from './NearbyLinks';
import type { Restaurant } from '../data/restaurants';
import type { Activity } from '../data/activities';
import { getLocalizedLocation, type Location } from '../lib/locationFormat';
import { useMessages } from '../lib/i18n/useMessages';
import { bicaDaCanaSeoMeta } from '../lib/i18n/viewpointVisibility';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import { getExploreH1Override, getExploreSeoOverride, getFaqHeading, getLocationCameraBanner, getLocationFaqs, shortExploreTitleSuffix } from '../lib/seoOverrides';
import { breadcrumbNavLabels } from '../lib/seoHubs';
import type { LocationCoordinates } from '../lib/locationWeather';
import { type NearbyLinksData } from '../lib/nearbyLinks';
import { getViewpointVisibilityConfig, type ViewpointVisibilityForecast } from '../lib/visibilityForecast';
import ViewpointVisibilityBlock from './ViewpointVisibilityBlock';

const LevadaNovaRoute = dynamic(() => import('./LevadaNovaRoute'));
const RestaurantPage = dynamic(() => import('./RestaurantPage'));
const ActivityPage = dynamic(() => import('./ActivityPage'));
const PicoSunriseForecastSection = dynamic(() => import('./PicoSunriseForecastSection'));

export type LocationDetailProps = {
    location: Location;
    restaurant?: Restaurant | null;
    activity?: Activity | null;
    hasPhoto?: boolean;
    coordinates?: LocationCoordinates | null;
    nearby?: NearbyLinksData;
    initialForecast?: ViewpointVisibilityForecast | null;
    generatedAt?: string;
};
type Coordinates = {
    latitude: number;
    longitude: number;
};
const navigationDestinations: Record<string, Coordinates> = {
    'cristo-rei': { latitude: 32.6395228, longitude: -16.8516118 },
    'monte-palace-tropical-garden': { latitude: 32.6748547, longitude: -16.9005373 },
    funchal: { latitude: 32.6476583, longitude: -16.9033456 },
    'mercado-dos-lavradores': { latitude: 32.6476583, longitude: -16.9033456 },
    'pico-ruivo': { latitude: 32.7649509, longitude: -16.9208276 },
    'levada-nova-levada-do-moinho': { latitude: 32.6896838, longitude: -17.0916296 },
    'calheta-beach': { latitude: 32.717068, longitude: -17.169304 },
    'praia-do-porto-do-seixal': { latitude: 32.8227967, longitude: -17.1023316 },
    'porto-moniz-natural-pools': { latitude: 32.866443, longitude: -17.1684326 },
    'ribeira-da-janela': { latitude: 32.8547476, longitude: -17.1537419 },
    "ribeira-brava-beach": {
        "latitude": 32.6722295,
        "longitude": -17.0681673
    }
};
const picoSectionLabels = {
    en: ['On this page', 'Sunrise forecast', 'Webcams', 'Practical tips'],
    pt: ['Nesta página', 'Previsão do nascer do sol', 'Webcams', 'Dicas práticas'],
    de: ['Auf dieser Seite', 'Sonnenaufgang', 'Webcams', 'Praktische Tipps'],
    fr: ['Sur cette page', 'Lever du soleil', 'Webcams', 'Conseils pratiques'],
    es: ['En esta página', 'Previsión del amanecer', 'Webcams', 'Consejos prácticos'],
    pl: ['Na tej stronie', 'Prognoza wschodu słońca', 'Kamery', 'Praktyczne wskazówki'],
    uk: ['На цій сторінці', 'Прогноз світанку', 'Вебкамери', 'Практичні поради'],
    ru: ['На этой странице', 'Прогноз рассвета', 'Вебкамеры', 'Практические советы']
} as const;

function StandardLocationPage({ location, coordinates, nearby, initialForecast, generatedAt }: LocationDetailProps) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const { locale, messages } = useMessages();
    const display = getLocalizedLocation(location, locale);
    const uk = locale === 'uk';
    const isPico = display.slug === 'pico-do-arieiro';
    const [pageNavLabel, sunriseLabel, webcamsLabel, tipsLabel] = picoSectionLabels[translationLanguage];
    const sectionLinks = [
        { id: 'sunrise-forecast', label: sunriseLabel },
        ...(nearby?.cameras.length ? [{ id: 'nearby-webcams', label: webcamsLabel }] : []),
        { id: 'practical-tip', label: tipsLabel },
    ];
    const [routeOpen, setRouteOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const url = `https://madeiralivecams.com${translationLanguage === "en" ? "" : "/" + translationLanguage}/explore/${display.slug}`;
    const image = `https://madeiralivecams.com${display.image}`;
    const hasSocialImage = Boolean(display.image) && !display.image.endsWith('.svg');
    const visibilityConfig = getViewpointVisibilityConfig(display.slug);
    const customSeo = display.slug === 'bica-da-cana'
        ? bicaDaCanaSeoMeta[translationLanguage]
        : getExploreSeoOverride(display.slug, translationLanguage);
    const seoTitle = customSeo
        ? fitSeoTitle(customSeo.title)
        : fitSeoTitle([localize(display.name), localize(" | "), localize(messages.location.pageTitleSuffix)].join(""), 60, shortExploreTitleSuffix(translationLanguage));
    const seoDescription = fitSeoDescription(customSeo ? customSeo.description : localize(display.summary), translationLanguage, 'explore');
    const ogTitle = customSeo ? seoTitle : localize(`${localize(display.name)} | ${messages.location.ogTitleSuffix}`);
    const twitterTitle = customSeo ? seoTitle : localize(localizeFormat("__VAR_0__ | Madeira Live Cams", localize(display.name)));
    const cameraBanner = getLocationCameraBanner(display.slug, translationLanguage);
    const pageHeading = getExploreH1Override(display.slug, translationLanguage) ?? localize(display.name);
    const faqs = getLocationFaqs(display.slug, translationLanguage);
    const faqSchema = faqs.length > 0 ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(item => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
    } : null;
    const destination = navigationDestinations[display.slug];
    const navigationQuery = destination
        ? `${destination.latitude},${destination.longitude}`
        : display.mapQuery;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(display.mapQuery)}`;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(navigationQuery)}&travelmode=driving`;
    const wazeUrl = destination
        ? `https://www.waze.com/ul?ll=${encodeURIComponent(navigationQuery)}&navigate=yes`
        : `https://www.waze.com/ul?q=${encodeURIComponent(navigationQuery)}&navigate=yes`;
    const actionClass = 'inline-flex h-10 items-center justify-center rounded-lg border border-accent px-3 text-sm font-semibold text-accent transition hover:bg-accentHover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2';
    const ticketLabel = { en: 'Tickets', pt: 'Bilhetes', de: 'Tickets', fr: 'Billets', es: 'Entradas', pl: 'Bilety', uk: 'Квитки', ru: 'Билеты' }[translationLanguage];
    const share = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: localize(display.name),
                    text: localize(uk ? `Подивіться ${localize(display.name)} на Madeira Live Cams` : localizeFormat("See __VAR_0__ on Madeira Live Cams", localize(display.name))),
                    url
                });
                return;
            }
            await navigator.clipboard.writeText(url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        }
        catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError')
                return;
            window.prompt(localize(uk ? 'Скопіюйте це посилання:' : 'Copy this link:'), url);
        }
    };
    const placeType = location.tags.includes('Airport')
        ? 'Airport'
        : location.tags.includes('Beaches')
            ? 'Beach'
            : 'TouristAttraction';
    const crumbLabels = breadcrumbNavLabels[translationLanguage];
    const pageDateModified = visibilityConfig ? (initialForecast?.fetchedAt ?? generatedAt) : undefined;
    return (<Layout><PlaceStructuredData name={display.name} description={display.summary} url={url} mapUrl={mapsUrl} image={hasSocialImage ? image : undefined} latitude={coordinates?.latitude} longitude={coordinates?.longitude} area={display.area} dateModified={pageDateModified} placeType={placeType}/>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription}/>
        <meta property="og:title" content={ogTitle}/>
        <meta property="og:description" content={seoDescription}/>
        <meta property="og:type" content="article"/>
        {hasSocialImage && <meta key="og:image" property="og:image" content={image}/>}
        {hasSocialImage && <meta key="og:image:alt" property="og:image:alt" content={localize(display.imageAlt)}/>}
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content={twitterTitle}/>
        <meta name="twitter:description" content={seoDescription}/>
        {hasSocialImage && <meta key="twitter:image" name="twitter:image" content={image}/>}
        {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }}/>}
      </Head>
      <main className="page-shell flex flex-col gap-8 sm:gap-10">
        <div>
          <Breadcrumbs
            locale={translationLanguage}
            currentPath={`/explore/${display.slug}`}
            items={[
              { label: crumbLabels.home, href: '/' },
              { label: crumbLabels.locations, href: '/cameras' },
              { label: localize(display.name) },
            ]}
          />
        <header className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-hairline bg-surface2 lg:col-span-6 lg:aspect-auto lg:min-h-[320px]">
            <Image src={display.image} alt={localize(display.imageAlt)} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 576px"/>
          </div>
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-accent">{localize(display.category)}{localize(" \u00B7 ")}{localize(display.area)}</p>
              <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{pageHeading}</h1>
              {isPico && (
                <nav aria-label={pageNavLabel} className="mt-2">
                  <ul className="flex flex-wrap gap-x-4 gap-y-1">
                    {sectionLinks.map(({ id, label }) => (
                      <li key={id}><a href={`#${id}`} className="inline-block py-1 text-sm font-medium text-accentHover underline underline-offset-2 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{label}</a></li>
                    ))}
                  </ul>
                </nav>
              )}
              <p className="mt-3 text-sm leading-6 text-inkMuted sm:text-base sm:leading-7">{localize(display.article.intro)}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href={`/trip-plan?addLocation=${encodeURIComponent(display.slug)}`} className={`${actionClass} bg-accent text-white`}>{localize("+ ")}{localize(uk ? 'До плану' : 'Add to plan')}</Link>
              <div className="relative">
                <button type="button" onClick={() => setRouteOpen((current) => !current)} aria-expanded={routeOpen} aria-controls="location-route-options" className={`${actionClass} bg-accent text-white`}>{localize("\uD83D\uDDFA\uFE0F")}{localize(uk ? 'Маршрут' : 'Route')}
                </button>
                {localize(routeOpen && (<div id="location-route-options" className="absolute left-0 top-12 z-20 w-48 rounded-xl border border-hairline bg-surface1 p-2 shadow-xl">
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Google Maps")}</a>
                    <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Waze")}</a>
                    <button type="button" onClick={() => setRouteOpen(false)} className="block w-full px-3 py-2 text-left text-sm">{localize(uk ? 'Закрити' : 'Close')}</button>
                  </div>))}
              </div>
              {display.slug === 'cabo-girao-skywalk' && (<a href="https://simplifica.madeira.gov.pt/services/78-79-256/start" target="_blank" rel="noopener noreferrer" className={actionClass}>{ticketLabel}</a>)}
              <button type="button" onClick={share} className={actionClass}>{localize(copied ? (uk ? 'Скопійовано' : 'Copied') : (uk ? 'Поділитися' : 'Share'))}</button>
            </div>
          </div>
        </header>
        </div>

        {cameraBanner && (<section className="flex flex-col gap-3 rounded-xl border border-hairlineStrong bg-surface1 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{cameraBanner.eyebrow}</p>
            <h2 className="mt-1 text-base font-semibold text-ink sm:text-lg">{cameraBanner.title}</h2>
            <p className="mt-1 text-sm leading-6 text-inkMuted">{cameraBanner.description}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {cameraBanner.links.map(link => (<Link key={link.href} href={link.href} locale={translationLanguage} className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-semibold text-white transition hover:bg-accentHover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60">
              {link.label}
            </Link>))}
          </div>
        </section>)}

        {isPico && (<PicoSunriseForecastSection />)}

        {visibilityConfig && (<ViewpointVisibilityBlock config={visibilityConfig} locale={translationLanguage} initialForecast={initialForecast} generatedAt={generatedAt}/>)}

        <div className="grid grid-cols-1 items-start gap-8 border-t border-hairline pt-8 lg:grid-cols-12">
          <article className="min-w-0 space-y-8 lg:col-span-8">
            <section>
              <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{localize(messages.location.history)}</h2>
              <p className="mt-3 text-sm leading-7 text-inkMuted sm:text-base">{localize(display.article.history)}</p>
            </section>
            <div className="border-t border-hairline pt-6">
              {localize(display.slug === 'levada-nova-levada-do-moinho' ? (<LevadaNovaRoute locale={locale}/>) : (<section>
                  <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{localize(messages.location.whyVisit)}</h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-inkMuted sm:text-base">
                    {localize(display.article.highlights.map((highlight) => (<li key={highlight} className="flex gap-2.5 leading-6">
                        <span className="font-bold text-accent" aria-hidden="true">{localize("\u2022")}</span><span>{localize(highlight)}</span>
                      </li>)))}
                  </ul>
                </section>))}
            </div>
          </article>

          <aside className="min-w-0 border-t border-hairline pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <h2 id={isPico ? 'practical-tip' : undefined} tabIndex={isPico ? -1 : undefined} className="scroll-mt-24 text-lg font-bold tracking-tight text-ink sm:text-xl">{localize(messages.location.practicalTip)}</h2>
            <p className="mt-2.5 text-sm leading-6 text-inkMuted">{localize(display.article.practicalTip)}</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} mt-5 w-full`}>{localize("\uD83D\uDCCD ")}{localize(uk ? 'Відкрити точку на карті' : 'View location on map')}</a>
          </aside>
        </div>

        {faqs.length > 0 && (<section className="space-y-4 border-t border-hairline pt-6">
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">{getFaqHeading(translationLanguage)}</h2>
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {faqs.map(item => (<div key={item.question} className="rounded-xl border border-hairline bg-surface1 p-4">
              <dt className="font-semibold text-ink">{item.question}</dt>
              <dd className="mt-2 text-sm leading-6 text-inkMuted">{item.answer}</dd>
            </div>))}
          </dl>
        </section>)}

        <NearbyLinks nearby={nearby} variant="location" cameraHeadingId={isPico ? "nearby-webcams" : undefined}/>
      </main>
    </Layout>);
}
export default function LocationPage(props: LocationDetailProps) {
    if (props.activity)
        return <ActivityPage restaurant={props.activity} hasPhoto={Boolean(props.hasPhoto)} nearby={props.nearby}/>;
    return props.restaurant
        ? <RestaurantPage restaurant={props.restaurant} hasPhoto={Boolean(props.hasPhoto)} nearby={props.nearby}/>
        : <StandardLocationPage {...props}/>;
}
