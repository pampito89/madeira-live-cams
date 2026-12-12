import PlaceStructuredData from '../../components/PlaceStructuredData';
import { withStaticTranslations, withServerTranslations, translatedStaticProps } from '../../lib/i18n/pageTranslations';
import { useText } from '../../lib/i18n/TranslationProvider';
import { useState } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../../components/Layout';
import NearbyLinks from '../../components/NearbyLinks';
import LevadaNovaRoute from '../../components/LevadaNovaRoute';
import RestaurantPage from '../../components/RestaurantPage';
import ActivityPage from '../../components/ActivityPage';
import ViewpointVisibilityBlock from '../../components/ViewpointVisibilityBlock';
import { getRestaurant, type Restaurant } from '../../data/restaurants';
import { getActivity } from '../../data/activities';
import { getLocalizedLocation, getLocationBySlug, locations, type Location, } from '../../data/plannerLocations';
import { useMessages } from '../../lib/i18n/useMessages';
import { bicaDaCanaSeoMeta } from '../../lib/i18n/viewpointVisibility';
import { fitSeoDescription, fitSeoTitle } from '../../lib/seoMeta';
import { getNearbyForLocation, type NearbyLinksData } from '../../lib/nearbyLinks';
import { getViewpointVisibilityConfig } from '../../lib/visibilityForecast';
type Props = {
    location: Location;
    restaurant?: Restaurant | null;
    hasPhoto?: boolean;
    nearby?: NearbyLinksData;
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
function StandardLocationPage({ location, nearby }: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const { locale, messages } = useMessages();
    const display = getLocalizedLocation(location, locale);
    const uk = locale === 'uk';
    const [routeOpen, setRouteOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const url = `https://madeiralivecams.com${translationLanguage === "en" ? "" : "/" + translationLanguage}/explore/${display.slug}`;
    const image = `https://madeiralivecams.com${display.image}`;
    const hasSocialImage = Boolean(display.image) && !display.image.endsWith('.svg');
    const visibilityConfig = getViewpointVisibilityConfig(display.slug);
    const customSeo = display.slug === 'bica-da-cana' ? bicaDaCanaSeoMeta[translationLanguage] : null;
    const seoTitle = fitSeoTitle(customSeo ? customSeo.title : [localize(display.name), localize(" | "), localize(messages.location.pageTitleSuffix)].join(""));
    const seoDescription = fitSeoDescription(customSeo ? customSeo.description : localize(display.summary), translationLanguage, 'explore');
    const ogTitle = customSeo ? seoTitle : localize(`${localize(display.name)} | ${messages.location.ogTitleSuffix}`);
    const twitterTitle = customSeo ? seoTitle : localize(localizeFormat("__VAR_0__ | Madeira Live Cams", localize(display.name)));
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
    const ticketLabel = { en: 'Tickets', pt: 'Bilhetes', de: 'Tickets', fr: 'Billets', es: 'Entradas', pl: 'Bilety', uk: 'Квитки' }[translationLanguage];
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
    return (<Layout><PlaceStructuredData name={display.name} description={display.summary} url={url} mapUrl={mapsUrl} image={hasSocialImage ? image : undefined}/>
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
      </Head>
      <main className="page-shell">

        <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-hairline bg-surface1 shadow-sm">
          <div className="relative aspect-[16/9] bg-surface2">
            <Image src={display.image} alt={localize(display.imageAlt)} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px"/>
          </div>
          <div className="p-5 sm:p-8">
            <p className="text-sm font-medium text-accent">{localize(display.category)}{localize(" \u00B7 ")}{localize(display.area)}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{localize(display.name)}</h1>
            <div className="mt-3 flex flex-wrap gap-2">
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
            {visibilityConfig && (<ViewpointVisibilityBlock config={visibilityConfig} locale={translationLanguage}/>)}
            <p className="mt-5 text-base leading-7 text-inkMuted">{localize(display.article.intro)}</p>
            <section className="mt-8">
              <h2 className="text-xl font-semibold text-ink">{localize(messages.location.history)}</h2>
              <p className="mt-3 leading-7 text-inkMuted">{localize(display.article.history)}</p>
            </section>
            {localize(display.slug === 'levada-nova-levada-do-moinho' ? (<LevadaNovaRoute locale={locale}/>) : (<section className="mt-8">
                <h2 className="text-xl font-semibold text-ink">{localize(messages.location.whyVisit)}</h2>
                <ul className="mt-3 space-y-2 text-inkMuted">
                  {localize(display.article.highlights.map((highlight) => (<li key={highlight} className="flex gap-2 leading-6">
                      <span className="font-bold text-accent" aria-hidden="true">{localize("\u2022")}</span><span>{localize(highlight)}</span>
                    </li>)))}
                </ul>
              </section>))}
            <section className="mt-8 rounded-xl bg-surface2 p-4">
              <h2 className="font-semibold text-ink">{localize(messages.location.practicalTip)}</h2>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(display.article.practicalTip)}</p>
            </section>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} mt-8`}>{localize("\uD83D\uDCCD ")}{localize(uk ? 'Відкрити точку на карті' : 'View location on map')}</a>
          </div>
        </article>
        <NearbyLinks nearby={nearby} variant="location"/>
      </main>
    </Layout>);
}
export const getStaticPaths: GetStaticPaths = async () => ({
    paths: locations.filter(location => !location.tags.includes("Villas")).flatMap((location) => ["en", "pt", "de", "fr", "es", "pl", "uk"].map((locale) => ({ params: { slug: location.slug }, locale }))),
    fallback: false,
});
export const getStaticProps: GetStaticProps<Props> = withStaticTranslations<Props>(async ({ params }) => {
    const slug = params?.slug;
    const location = typeof slug === 'string' ? getLocationBySlug(slug) : undefined;
    if (!location)
        return { notFound: true };
    const restaurant = getRestaurant(location.slug) ?? getActivity(location.slug) ?? null;
    let hasPhoto = false;
    if (restaurant) {
        try {
            const { stat } = await import('node:fs/promises');
            const { join } = await import('node:path');
            const file = await stat(join(process.cwd(), 'public', restaurant.image));
            hasPhoto = file.isFile() && file.size > 0 && file.size <= 100000;
        }
        catch {
            hasPhoto = false;
        }
    }
    const fallbackCoords = restaurant ? { latitude: restaurant.latitude, longitude: restaurant.longitude } : null;
    const nearby = getNearbyForLocation(location.slug, fallbackCoords, location.mapQuery);
    return { props: { location, restaurant, hasPhoto, nearby } };
}, "/explore/[slug]");
export default function LocationPage(props: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const activity = getActivity(props.location.slug);
    if (activity)
        return <ActivityPage restaurant={activity} hasPhoto={Boolean(props.hasPhoto)} nearby={props.nearby}/>;
    return props.restaurant
        ? <RestaurantPage restaurant={props.restaurant} hasPhoto={Boolean(props.hasPhoto)} nearby={props.nearby}/>
        : <StandardLocationPage {...props}/>;
}
