import { localizeStructuredData } from '../lib/i18n/structuredData';
import { useText } from '../lib/i18n/TranslationProvider';
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Layout from './Layout';
import NearbyLinks from './NearbyLinks';
import RestaurantPhoto from './RestaurantPhoto';
import type { Restaurant } from '../data/restaurants';
import { useMessages } from '../lib/i18n/useMessages';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';
import type { NearbyLinksData } from '../lib/nearbyLinks';
type Props = {
    restaurant: Restaurant;
    hasPhoto: boolean;
    nearby?: NearbyLinksData;
};
type OfficialRestaurantInfo = {
    website: string;
    menuSummary: {
        en: string;
        uk: string;
    };
};
const ORIGIN = 'https://madeiralivecams.com';
const officialRestaurantInfo: Record<string, OfficialRestaurantInfo> = {
    'restaurant-portus-villa': {
        website: 'https://portusvilla.pt/',
        menuSummary: {
            en: 'The official Portus Villa website highlights fillet mignon, octopus à Portus, stuffed bread with cheese and bacon, and seared tuna. Dishes, prices and availability can change, so confirm the current menu directly with the restaurant.',
            uk: 'На офіційному сайті Portus Villa серед фірмових страв зазначені філе міньйон, восьминіг à Portus, хліб із сиром і беконом та обсмажений тунець. Страви, ціни й наявність можуть змінюватися, тому перевіряйте актуальне меню безпосередньо в ресторані.',
        },
    },
};
export default function RestaurantPage({ restaurant: r, hasPhoto, nearby }: Props) {
    const { translate: localize, language: translationLanguage, format: localizeFormat } = useText();
    const { locale } = useMessages();
    const uk = locale === 'uk';
    const [routeOpen, setRouteOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const canonical = `${ORIGIN}${translationLanguage === "en" ? "" : "/" + translationLanguage}/explore/${r.slug}`;
    const position = `${r.latitude},${r.longitude}`;
    const planner = `/trip-plan?addRestaurant=${encodeURIComponent(r.slug)}`;
    const description = uk
        ? `${r.name} у ${r.area}: рейтинг, підсумок відгуків, карта та посилання для перевірки актуального меню, годин роботи й наявності столиків.`
        : localizeFormat("Plan a visit to __VAR_0__ in __VAR_1__: rating, review summary, map, and links to check the current menu, opening hours and table availability.", r.name, r.area);
    const seoTitle = uk
        ? `${r.name}, ${r.area}: меню, відгуки та інформація`
        : localizeFormat("__VAR_0__, __VAR_1__: Reviews, Menu & Visitor Info", r.name, r.area);
    const fittedTitle = fitSeoTitle(localize(seoTitle));
    const fittedDescription = fitSeoDescription(localize(description), translationLanguage, 'restaurant');
    const officialInfo = officialRestaurantInfo[r.slug];
    const actionClass = 'inline-flex h-10 items-center justify-center rounded-lg border border-accent px-3 text-sm font-semibold text-accent transition hover:bg-accentHover hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2';
    const share = async () => {
        try {
            if (navigator.share) {
                await navigator.share({ title: localize(r.name), text: localize(description), url: canonical });
                return;
            }
            await navigator.clipboard.writeText(canonical);
            setCopied(true);
        }
        catch (error) {
            if (error instanceof DOMException && error.name === 'AbortError')
                return;
            window.prompt(localize(uk ? 'Скопіюйте посилання:' : 'Copy this link:'), canonical);
        }
    };
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Restaurant',
        name: r.name,
        url: canonical,
        description,
        hasMap: r.googleMapsUrl,
        geo: { '@type': 'GeoCoordinates', latitude: r.latitude, longitude: r.longitude },
        ...(hasPhoto ? { image: `${ORIGIN}${r.image}` } : {}),
        ...(officialInfo ? { sameAs: [officialInfo.website] } : {}),
    };
    return (<Layout>
      <Head>
        <title>{fittedTitle}</title>
        <meta name="description" content={fittedDescription}/>
        <meta property="og:title" content={fittedTitle}/>
        <meta property="og:description" content={fittedDescription}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content={hasPhoto ? 'summary_large_image' : 'summary'}/>
        <meta name="twitter:title" content={fittedTitle}/>
        <meta name="twitter:description" content={fittedDescription}/>
        {hasPhoto && <meta key="og:image" property="og:image" content={`${ORIGIN}${r.image}`}/>}
        {hasPhoto && <meta key="og:image:alt" property="og:image:alt" content={localize(r.name)}/>}
        {hasPhoto && <meta key="twitter:image" name="twitter:image" content={`${ORIGIN}${r.image}`}/>}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localizeStructuredData(schema, localize)).replace(/</g, '\\u003c') }}/>
      </Head>
      <main className="page-shell flex flex-col gap-5 sm:gap-6">
        <header className="cockpit-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="overflow-hidden rounded-t-xl lg:col-span-5 lg:rounded-l-xl lg:rounded-tr-none [&>div]:h-full [&>div]:lg:aspect-auto [&>div]:lg:min-h-[300px]">
              <RestaurantPhoto src={r.image} name={r.name} locale={locale} available={hasPhoto}/>
            </div>
            <div className="flex min-w-0 flex-col justify-between p-4 sm:p-6 lg:col-span-7">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-accent">{localize(uk ? 'Ресторан' : 'Restaurant')}{localize(" \u00B7 ")}{localize(r.area)}</p>
                <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-3xl lg:text-4xl">{localize(r.name)}</h1>
                <p className="mt-3 text-base font-semibold text-ink sm:text-lg">
                  <span aria-hidden="true">{localize("\u2605 ")}</span>{localize(r.rating.toLocaleString(translationLanguage, { minimumFractionDigits: 1 }))}{localize("/ 5")}<span className="text-sm font-normal text-inkMuted">{localize(" \u00B7 ")}{localize(r.reviewCount.toLocaleString(translationLanguage))} {localize(uk ? 'відгуків у Google Maps' : 'Google Maps reviews')}</span>
                </p>
                <p className="mt-1 text-xs text-inkSubtle">
                  {localize(uk ? 'Перевірено' : 'Checked')} <time dateTime={r.checkedAt}>{localize(r.checkedAt)}</time>{localize(" \u00B7 ")}{localize(uk ? 'Оцінка може змінюватися' : 'Rating may change')}
                </p>
                {localize(r.temporarilyClosed && (<p role="note" className="mt-3 rounded-lg border border-amber-500/35 bg-amber-500/10 px-3 py-2.5 text-sm text-amber-200">
                    {localize(uk ? 'Google Maps позначає заклад як тимчасово закритий. Перед поїздкою уточніть, чи він відновив роботу.' : 'Google Maps marks this venue as temporarily closed. Confirm that it has reopened before travelling.')}
                  </p>))}
                <p className="mt-4 text-sm leading-6 text-inkMuted sm:text-base sm:leading-7">{localize(r.summary[locale])}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link href={planner} className={`${actionClass} bg-accent text-white`}>{localize("+ ")}{localize(uk ? 'До плану' : 'Add to plan')}</Link>
                <div className="relative">
                  <button type="button" onClick={() => setRouteOpen((current) => !current)} aria-expanded={routeOpen} aria-controls="restaurant-route-options" className={`${actionClass} bg-accent text-white`}>{localize("\uD83D\uDDFA\uFE0F")}{localize(uk ? 'Маршрут' : 'Route')}
                  </button>
                  {localize(routeOpen && (<div id="restaurant-route-options" className="absolute left-0 top-12 z-20 w-48 rounded-xl border border-hairline bg-surface1 p-2 shadow-xl">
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

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <section className="cockpit-card min-w-0 p-4 sm:p-6 lg:col-span-7" aria-labelledby="restaurant-menu">
            <h2 id="restaurant-menu" className="text-base font-semibold text-ink sm:text-lg">{localize(uk ? 'Меню та години роботи' : 'Menu and opening hours')}</h2>
            <p className="mt-2 text-sm leading-6 text-inkMuted">
              {localize(officialInfo
            ? officialInfo.menuSummary[locale]
            : uk
                ? 'Меню, ціни та години роботи можуть змінюватися. Перевірте актуальну інформацію безпосередньо у закладі або в його профілі Google Maps перед поїздкою.'
                : 'Menus, prices and opening hours can change. Confirm the latest information directly with the venue or on its Google Maps listing before travelling.')}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {localize(officialInfo && (<a href={officialInfo.website} target="_blank" rel="noopener noreferrer" className={actionClass}>
                  {localize(uk ? 'Офіційний сайт і меню' : 'Official website and menu')}{localize("\u2197")}</a>))}
              <a href={r.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={actionClass}>
                {localize(uk ? 'Актуальні години в Google Maps' : 'Current hours on Google Maps')}{localize("\u2197")}</a>
            </div>
          </section>

          <section className="cockpit-card flex min-w-0 flex-col justify-between p-4 sm:p-6 lg:col-span-5">
            <div>
              <h2 className="text-base font-semibold text-ink sm:text-lg">{localize(uk ? 'Перед відвідуванням' : 'Before visiting')}</h2>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(uk ? 'Уточніть години роботи, меню та наявність столика. Позначка прийому їжі у планувальнику не підтверджує графік закладу.' : 'Confirm opening hours, menu and table availability. Meal labels in the planner do not confirm opening hours.')}</p>
            </div>
            <a href={r.googleMapsUrl} target="_blank" rel="noopener noreferrer" className={`${actionClass} mt-4 w-full`}>{localize("\uD83D\uDCCD ")}{localize(uk ? 'Відкрити точку на карті' : 'View location on map')}</a>
          </section>
        </div>

        <section className="space-y-3" aria-labelledby="restaurant-reviews">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="restaurant-reviews" className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{localize(uk ? 'Що кажуть відвідувачі' : 'What visitors say')}</h2>
            <a href={r.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-accent hover:underline">{localize(uk ? 'Переглянути відгуки в Google Maps' : 'Read reviews on Google Maps')}{localize(" \u2197")}</a>
          </div>
          <p className="text-xs leading-5 text-inkSubtle sm:text-sm">
            {localize(uk
            ? `Редакційний підсумок вибірки з ${r.reviewSampleSize} доступних відгуків у Google Maps. Він не визначає думки серед усіх ${r.reviewCount.toLocaleString(translationLanguage)} відгуків.`
            : localizeFormat("An editorial summary of __VAR_0__ available Google Maps reviews. It does not represent all __VAR_1__ reviews.", r.reviewSampleSize, r.reviewCount.toLocaleString(translationLanguage)))}
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="cockpit-card min-w-0 p-4 sm:p-5">
              <h3 className="font-semibold text-ink">{localize(uk ? 'Що хвалять' : 'What guests praise')}</h3>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(r.praised[locale] || (uk ? 'Текстів відгуків поки недостатньо для висновку.' : 'Not enough review text is available to draw a conclusion.'))}</p>
            </div>
            <div className="cockpit-card min-w-0 p-4 sm:p-5">
              <h3 className="font-semibold text-ink">{localize(uk ? 'Зауваження гостей' : 'Guest criticisms')}</h3>
              <p className="mt-2 text-sm leading-6 text-inkMuted">{localize(r.criticism?.[locale] ?? (uk ? 'У прочитаній вибірці конкретних зауважень не виявлено. Це не означає, що негативних відгуків немає.' : 'No specific criticism was found in the sample read. This does not mean there are no negative reviews.'))}</p>
            </div>
          </div>
        </section>

        <NearbyLinks nearby={nearby} variant="location"/>
      </main>
    </Layout>);
}
