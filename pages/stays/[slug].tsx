import PlaceStructuredData from '../../components/PlaceStructuredData';
import { withStaticTranslations, withServerTranslations, translatedStaticProps } from '../../lib/i18n/pageTranslations';
import { useText } from '../../lib/i18n/TranslationProvider';
import { useState } from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Layout from '../../components/Layout';
import NearbyLinks from '../../components/NearbyLinks';
import { useMessages } from '../../lib/i18n/useMessages';
import { getStayBySlug, stays, type Stay } from '../../data/stays';
import { fitSeoDescription, fitSeoTitle } from '../../lib/seoMeta';
import { getNearbyForStay, type NearbyLinksData } from '../../lib/nearbyLinks';
type Props = {
    stay: Stay;
    nearby: NearbyLinksData;
};
export default function StayPage({ stay, nearby }: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const { locale } = useMessages();
    const uk = locale === 'uk';
    const [routeOpen, setRouteOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const description = stay.shortDescription[locale];
    const seoTitle = fitSeoTitle([localize(stay.name), localize(" | Madeira Live Cams")].join(""));
    const seoDescription = fitSeoDescription(localize(description), translationLanguage, 'stay');
    const url = `https://madeiralivecams.com${translationLanguage === "en" ? "" : "/" + translationLanguage}/stays/${stay.slug}`;
    const coordinates = `${stay.latitude},${stay.longitude}`;
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`;
    const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coordinates)}&travelmode=driving`;
    const wazeUrl = `https://www.waze.com/ul?ll=${encodeURIComponent(coordinates)}&navigate=yes`;
    const actionClass = 'inline-flex h-10 items-center justify-center rounded-lg border border-accent px-3 text-sm font-semibold text-accent transition hover:bg-accentHover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2';
    const share = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: localize(localizeFormat("__VAR_0__ | Madeira Live Cams", stay.name)),
                    text: localize(uk ? `Перегляньте ${stay.name} на Madeira Live Cams` : localizeFormat("See __VAR_0__ on Madeira Live Cams", stay.name)),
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
    return (<Layout><PlaceStructuredData name={stay.name} description={description} url={url} mapUrl={mapsUrl}/>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription}/>
        <meta property="og:title" content={localize(localizeFormat("__VAR_0__ | Madeira Live Cams", stay.name))}/>
        <meta property="og:description" content={seoDescription}/>
        <meta property="og:type" content="article"/>
        <meta name="twitter:card" content="summary"/>
        <meta name="twitter:title" content={localize(stay.name)}/>
        <meta name="twitter:description" content={seoDescription}/>
      </Head>
      <main className="page-shell">

        <article className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-hairline bg-surface1 shadow-sm">
          <div className="relative aspect-[16/9] bg-surface2">
            <Image src="/images/cameras/madeira-camera-2.png" alt={localize(uk ? 'Карта Мадейри' : 'Madeira map')} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px"/>
          </div>
          <div className="p-5 sm:p-8">
            <p className="text-sm font-medium text-accent">{localize(uk ? 'Маршрут до вілли' : 'Route to the villa')}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{localize(stay.name)}</h1>
            <div className="mt-3 flex flex-wrap gap-2">
              <div className="relative">
                <button type="button" onClick={() => setRouteOpen((current) => !current)} aria-expanded={routeOpen} aria-controls="stay-route-options" className={`${actionClass} bg-accent text-white`}>{localize("\uD83D\uDDFA\uFE0F")}{localize(uk ? 'Маршрут' : 'Route')}
                </button>
                {localize(routeOpen && (<div id="stay-route-options" className="absolute left-0 top-12 z-20 w-48 rounded-xl border border-hairline bg-surface1 p-2 shadow-xl">
                    <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Google Maps")}</a>
                    <a href={wazeUrl} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Waze")}</a>
                    <button type="button" onClick={() => setRouteOpen(false)} className="block w-full px-3 py-2 text-left text-sm">{localize(uk ? 'Закрити' : 'Close')}</button>
                  </div>))}
              </div>
              <button type="button" onClick={share} className={actionClass}>{localize(copied ? (uk ? 'Скопійовано' : 'Copied') : (uk ? 'Поділитися' : 'Share'))}</button>
            </div>
            <p className="mt-5 text-base leading-7 text-inkMuted">{localize(description)}</p>
            <p className="mt-3 text-base leading-7 text-inkMuted">
              {localize(uk ? 'Інформація про віллу та точка повернення для програми подорожі.' : 'Villa information and a return point for a day-trip programme.')}
            </p>
            <section className="mt-8 rounded-xl bg-surface2 p-4">
              <h2 className="font-semibold text-ink">{localize(uk ? 'Координати' : 'Coordinates')}</h2>
              <p className="mt-2 font-mono text-sm leading-6 text-inkMuted">{localize(stay.latitude.toFixed(6))}{localize(", ")}{localize(stay.longitude.toFixed(6))}</p>
            </section>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} mt-8`}>{localize("\uD83D\uDCCD ")}{localize(uk ? 'Відкрити точку на карті' : 'View location on map')}</a>
          </div>
        </article>
        <NearbyLinks nearby={nearby} variant="location"/>
      </main>
    </Layout>);
}
export const getStaticPaths: GetStaticPaths = async () => ({
    paths: stays.flatMap((stay) => ["en", "pt", "de", "fr", "es", "pl", "uk"].map((locale) => ({ params: { slug: stay.slug }, locale }))),
    fallback: false,
});
export const getStaticProps: GetStaticProps<Props> = withStaticTranslations<Props>(async ({ params }) => {
    const slug = params?.slug;
    const stay = typeof slug === 'string' ? getStayBySlug(slug) : undefined;
    if (!stay)
        return { notFound: true };
    const nearby = getNearbyForStay({ latitude: stay.latitude, longitude: stay.longitude });
    return { props: { stay, nearby } };
}, "/stays/[slug]");
