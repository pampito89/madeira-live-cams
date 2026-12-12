import { localizeStructuredData } from '../lib/i18n/structuredData';
import { useText } from '../lib/i18n/TranslationProvider';
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from './Layout';
import NearbyLinks from './NearbyLinks';
import ActivityPhoto from './ActivityPhoto';
import type { Activity } from '../data/activities';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import type { NearbyLinksData } from '../lib/nearbyLinks';
type Props = {
    restaurant: Activity;
    hasPhoto: boolean;
    nearby?: NearbyLinksData;
};
const ORIGIN = 'https://madeiralivecams.com';
export default function ActivityPage({ restaurant: activity, hasPhoto, nearby }: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const { locale } = useMessages();
    const uk = locale === 'uk';
    const [routeOpen, setRouteOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const url = `${ORIGIN}${translationLanguage === "en" ? "" : "/" + translationLanguage}/explore/${activity.slug}`;
    const description = activity.summary[locale];
    const seoTitle = fitSeoTitle([localize(activity.name), localize(" \u2014 "), localize(activity.area), localize(" | Madeira Live Cams")].join(""));
    const seoDescription = fitSeoDescription(localize(description), translationLanguage, 'activity');
    const position = `${activity.latitude},${activity.longitude}`;
    const actionClass = 'inline-flex h-10 items-center justify-center rounded-lg border border-accent px-3 text-sm font-semibold text-accent transition hover:bg-accentHover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2';
    const share = async () => {
        try {
            if (navigator.share) {
                await navigator.share({ title: localize(activity.name), text: localize(description), url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setCopied(true);
        }
        catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError')
                return;
            window.prompt(localize(uk ? 'Скопіюйте посилання:' : 'Copy this link:'), url);
        }
    };
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'TouristAttraction',
        name: activity.name,
        url,
        description,
        hasMap: activity.googleMapsUrl,
        geo: { '@type': 'GeoCoordinates', latitude: activity.latitude, longitude: activity.longitude },
        ...(hasPhoto ? { image: `${ORIGIN}${activity.image}` } : {}),
    };
    return (<Layout>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription}/>
        <meta property="og:title" content={localize(localizeFormat("__VAR_0__ | Madeira Live Cams", activity.name))}/>
        <meta property="og:description" content={seoDescription}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content={hasPhoto ? 'summary_large_image' : 'summary'}/>
        <meta name="twitter:title" content={localize(activity.name)}/>
        <meta name="twitter:description" content={seoDescription}/>
        {hasPhoto && <meta key="og:image" property="og:image" content={`${ORIGIN}${activity.image}`}/>}
        {hasPhoto && <meta key="og:image:alt" property="og:image:alt" content={localize(activity.name)}/>}
        {hasPhoto && <meta key="twitter:image" name="twitter:image" content={`${ORIGIN}${activity.image}`}/>}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localizeStructuredData(schema, localize)).replace(/</g, '\\u003c') }}/>
      </Head>
      <main className="page-shell flex flex-col gap-5 sm:gap-6">
        <header className="cockpit-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="overflow-hidden rounded-t-xl lg:col-span-5 lg:rounded-l-xl lg:rounded-tr-none [&>div]:h-full [&>div]:lg:aspect-auto [&>div]:lg:min-h-[300px]">
              <ActivityPhoto src={activity.image} name={activity.name} locale={locale} available={hasPhoto}/>
            </div>
            <div className="flex min-w-0 flex-col justify-between p-4 sm:p-6 lg:col-span-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-accent">{localize(uk ? 'Активний відпочинок' : 'Outdoor activities')}{localize(" \u00B7 ")}{localize(activity.area)}</p>
                <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">{localize(activity.name)}</h1>
                <p className="mt-3 text-base font-semibold text-ink sm:text-lg">
                  <span aria-hidden="true">{localize("\u2605 ")}</span>{localize(activity.rating.toLocaleString(translationLanguage, { minimumFractionDigits: 1 }))}{localize("/ 5")}<span className="text-sm font-normal text-inkMuted">{localize(" \u00B7 ")}{localize(activity.reviewCount.toLocaleString(translationLanguage))} {localize(uk ? 'відгуків у Google Maps' : 'Google Maps reviews')}</span>
                </p>
                <p className="mt-1 text-xs text-inkSubtle">
                  {localize(uk ? 'Перевірено' : 'Checked')} <time dateTime={activity.checkedAt}>{localize(activity.checkedAt)}</time>{localize(" \u00B7 ")}{localize(uk ? 'Оцінка може змінюватися' : 'Rating may change')}
                </p>
                {localize(activity.temporarilyClosed && (<p role="note" className="mt-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2.5 text-sm text-amber-200">
                    {localize(uk ? 'Google Maps позначає заклад як тимчасово закритий. Уточніть стан перед поїздкою.' : 'Google Maps marks this venue as temporarily closed. Confirm its status before travelling.')}
                  </p>))}
                <p className="mt-4 text-sm leading-6 text-inkMuted sm:text-base sm:leading-7">{localize(description)}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={`/trip-plan?addLocation=${encodeURIComponent(activity.slug)}`} className={`${actionClass} bg-accent text-white`}>{localize("+ ")}{localize(uk ? 'До плану' : 'Add to plan')}</Link>
                <div className="relative">
                  <button type="button" onClick={() => setRouteOpen((current) => !current)} aria-expanded={routeOpen} aria-controls="activity-route-options" className={`${actionClass} bg-accent text-white`}>{localize("\uD83D\uDDFA\uFE0F")}{localize(uk ? 'Маршрут' : 'Route')}
                  </button>
                  {localize(routeOpen && (<div id="activity-route-options" className="absolute left-0 top-12 z-20 w-48 rounded-xl border border-hairline bg-surface1 p-2 shadow-xl">
                      <a href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(position)}&travelmode=driving`} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Google Maps")}</a>
                      <a href={`https://www.waze.com/ul?ll=${encodeURIComponent(position)}&navigate=yes`} target="_blank" rel="noopener noreferrer" className="block rounded-lg px-3 py-2 text-sm hover:bg-surface2">{localize("Waze")}</a>
                      <button type="button" onClick={() => setRouteOpen(false)} className="block w-full px-3 py-2 text-left text-sm">{localize(uk ? 'Закрити' : 'Close')}</button>
                    </div>))}
                </div>
                <button type="button" onClick={share} className={actionClass}>{localize(copied ? (uk ? 'Скопійовано' : 'Copied') : (uk ? 'Поділитися' : 'Share'))}</button>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-3" aria-labelledby="activity-reviews">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="activity-reviews" className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{localize(uk ? 'Що кажуть відвідувачі' : 'What visitors say')}</h2>
            <a href={activity.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent hover:underline">{localize(uk ? 'Переглянути відгуки в Google Maps' : 'Read reviews on Google Maps')}{localize(" \u2197")}</a>
          </div>
          <p className="text-xs leading-5 text-inkSubtle sm:text-sm">
            {localize(uk
            ? `Редакційний підсумок вибірки з ${activity.reviewSampleSize} доступних відгуків у Google Maps. Він не представляє всі ${activity.reviewCount.toLocaleString(translationLanguage)} відгуків.`
            : localizeFormat("An editorial summary of __VAR_0__ available Google Maps reviews. It does not represent all __VAR_1__ reviews.", activity.reviewSampleSize, activity.reviewCount.toLocaleString(translationLanguage)))}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="cockpit-card min-w-0 p-4 sm:p-5">
              <h3 className="font-semibold text-ink">{localize(uk ? 'Що хвалять' : 'What guests praise')}</h3>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(activity.praised[locale] || (uk ? 'Недостатньо текстів відгуків для висновку.' : 'Not enough review text is available to draw a conclusion.'))}</p>
            </div>
            <div className="cockpit-card min-w-0 p-4 sm:p-5">
              <h3 className="font-semibold text-ink">{localize(uk ? 'Зауваження гостей' : 'Guest criticisms')}</h3>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(activity.criticism?.[locale] ?? (uk ? 'У прочитаній вибірці конкретних зауважень не виявлено. Це не означає, що негативних відгуків немає.' : 'No specific criticism was found in the sample read. This does not mean there are no negative reviews.'))}</p>
            </div>
          </div>
        </section>

        <section className="cockpit-card p-4 sm:p-6">
          <h2 className="text-base font-semibold text-ink sm:text-lg">{localize(uk ? 'Перед відвідуванням' : 'Before visiting')}</h2>
          <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(activity.practical[locale])}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={activity.website} target="_blank" rel="noopener noreferrer" className={actionClass}>{localize(uk ? 'Офіційний сайт і бронювання' : 'Official website and booking')}{localize(" \u2197")}</a>
            <a href={activity.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>{localize("\uD83D\uDCCD ")}{localize(uk ? 'Відкрити точку на карті' : 'View location on map')}</a>
          </div>
        </section>

        <NearbyLinks nearby={nearby} variant="location"/>
      </main>
    </Layout>);
}
