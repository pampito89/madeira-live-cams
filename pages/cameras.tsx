import tileStyles from "../styles/catalogTiles.module.css";
import { useTileWeather } from "../lib/useTileWeather";
import LocationStatusBadge from '../components/LocationStatusBadge';
import LocationQuickSearch, { locationSearchCopy, normalizeLocationSearch } from '../components/LocationQuickSearch';
import { useLocationStatuses } from '../lib/useLocationStatuses';
import type { LocationStatus } from '../lib/locationStatus';
import { getVerifiedVenueOperations, type VenueOperation } from '../lib/venueOperation';
import { useNavigationState, rememberNavigationPosition } from '../lib/useNavigationMemory';
import { cableCarLabels } from '../lib/scenicLabels';
import { withStaticTranslations } from "../lib/i18n/pageTranslations";
import { useText } from '../lib/i18n/TranslationProvider';
import heroStyles from '../styles/locationsHero.module.css';
import ActivityPhoto from '../components/ActivityPhoto';
import { useMemo } from "react";
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/Layout';
import { getLocalizedLocation, locations, plannerLocationPath } from '../data/plannerLocations';
import { useMessages } from '../lib/i18n/useMessages';
import { localePath } from '../lib/i18n/config';
import { EXPLORE_HUBS, EXPLORE_HUB_SLUGS } from '../lib/exploreHubs';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';

const liveCamsCrossLink = {
    en: 'Looking for live webcams? Open Madeira Live Webcams →',
    pt: 'Procura webcams em direto? Abrir Webcams da Madeira →',
    de: 'Suchen Sie Live-Webcams? Madeira Live-Webcams öffnen →',
    fr: 'Vous cherchez des webcams en direct ? Ouvrir les Webcams →',
    es: '¿Buscas webcams en directo? Abrir Webcams de Madeira →',
    pl: 'Szukasz kamer na żywo? Otwórz Kamery na Maderze →',
    uk: 'Шукаєте живі вебкамери? Відкрити вебкамери Мадейри →',
    ru: 'Looking for live webcams? Open Madeira Live Webcams →'
} as const;
type Props = {
    initialStatuses: Record<string, LocationStatus>;
    venueOperations: Record<string, VenueOperation>;
};
const visibleLocations = locations.filter(location => !location.hiddenFromExplore);
function getWeatherDetails(code: number, locale: 'en' | 'uk') {
    const weather = {
        clear: { icon: '☀️', en: 'Clear', uk: 'Сонячно' },
        partlyCloudy: { icon: '🌤️', en: 'Partly cloudy', uk: 'Мінлива хмарність' },
        cloudy: { icon: '☁️', en: 'Cloudy', uk: 'Хмарно' },
        fog: { icon: '🌫️', en: 'Fog', uk: 'Туман' },
        drizzle: { icon: '🌦️', en: 'Light rain', uk: 'Невеликий дощ' },
        rain: { icon: '🌧️', en: 'Rain', uk: 'Дощ' },
        snow: { icon: '❄️', en: 'Snow', uk: 'Сніг' },
        storm: { icon: '⛈️', en: 'Thunderstorm', uk: 'Гроза' },
    };
    let condition = weather.cloudy;
    if (code === 0)
        condition = weather.clear;
    else if (code === 1 || code === 2)
        condition = weather.partlyCloudy;
    else if (code === 45 || code === 48)
        condition = weather.fog;
    else if ([51, 53, 55, 56, 57].includes(code))
        condition = weather.drizzle;
    else if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code))
        condition = weather.rain;
    else if ([71, 73, 75, 77, 85, 86].includes(code))
        condition = weather.snow;
    else if ([95, 96, 99].includes(code))
        condition = weather.storm;
    return { icon: condition.icon, label: condition[locale] };
}
function getWindDirection(degrees: number, locale: 'en' | 'uk') {
    const directions = locale === 'uk'
        ? ['Північний', 'Північно-східний', 'Східний', 'Південно-східний', 'Південний', 'Південно-західний', 'Західний', 'Північно-західний']
        : ['North', 'North-east', 'East', 'South-east', 'South', 'South-west', 'West', 'North-west'];
    return directions[Math.round(degrees / 45) % 8];
}
function getWindArrow(degrees: number) {
    return ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'][Math.round(degrees / 45) % 8];
}
function formatUpdatedTime(time: string, locale: string) {
    const date = new Date(time);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'Atlantic/Madeira' }).format(date);
}
export default function CamerasPage({ initialStatuses, venueOperations }: Props) {
    const locationStatuses = useLocationStatuses(initialStatuses, true);
    const { translate: localize, language: translationLanguage } = useText();
    const { locale, messages } = useMessages();
    const seoTitle = fitSeoTitle(localize(messages.exploreList.pageTitle));
    const seoDescription = fitSeoDescription(localize(messages.exploreList.pageDescription), translationLanguage, 'generic');
    const [activeFilter, setActiveFilter] = useNavigationState('cameras:activeFilter', 'All');
    const [query, setQuery] = useNavigationState('cameras:search', '');
    const normalizedQuery = normalizeLocationSearch(query);
    const filters = [
        { value: 'All', label: messages.exploreList.filters.all },
        { value: 'Viewpoints', label: messages.exploreList.filters.viewpoints },
        { value: 'Hiking', label: messages.exploreList.filters.hiking },
        { value: 'Beaches', label: messages.exploreList.filters.beaches },
        { value: 'City & culture', label: messages.exploreList.filters.cityCulture },
        { value: 'Levada walks', label: messages.exploreList.filters.levadaWalks },
        { value: 'Airport', label: locale === 'uk' ? 'Аеропорт' : 'Airport' },
        { value: 'Lab Travel', label: 'Lab Travel' },
        { value: 'Outdoor activities', label: locale === 'uk' ? 'Активний відпочинок' : 'Outdoor activities' },
        { value: 'Cable cars', label: cableCarLabels[translationLanguage] },
    ];
    const searchIndex = useMemo(() => locations.map(location => {
        const display = getLocalizedLocation(location, locale);
        return { location, name: normalizeLocationSearch(localize(display.name)), text: normalizeLocationSearch([
                localize(display.name), localize(display.area), localize(display.category), location.slug,
                ...Object.values(location.name), ...Object.values(location.area), ...Object.values(location.category), ...location.tags,
            ].join(' ')) };
    }), [locale, localize]);
    const filteredLocations = useMemo(() => {
        if (!normalizedQuery)
            return visibleLocations.filter(location => activeFilter === 'All' || location.tags.includes(activeFilter));
        const words = normalizedQuery.split(' ');
        const rank = (name: string) => name === normalizedQuery ? 0 : name.startsWith(normalizedQuery) ? 1 : 2;
        return searchIndex.filter(entry => words.every(word => entry.text.includes(word)))
            .sort((a, b) => rank(a.name) - rank(b.name))
            .map(entry => entry.location);
    }, [activeFilter, normalizedQuery, searchIndex]);
    const weatherByLocation = useTileWeather(filteredLocations.map(location => location.slug));
    const catalogSchema = {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: seoTitle,
        description: seoDescription,
        inLanguage: translationLanguage,
        url: `https://madeiralivecams.com${localePath(translationLanguage, '/cameras')}`,
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: visibleLocations.length,
            itemListElement: visibleLocations.slice(0, 60).map((location, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: localize(getLocalizedLocation(location, locale).name),
                url: `https://madeiralivecams.com${localePath(translationLanguage, plannerLocationPath(location))}`,
            })),
        },
    };
    return <Layout>
      <Head>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription}/>
        <meta property="og:title" content={seoTitle}/>
        <meta property="og:description" content={seoDescription}/>
        <meta property="og:type" content="website"/>
        <meta name="twitter:card" content="summary_large_image"/>
        <meta name="twitter:title" content={seoTitle}/>
        <meta name="twitter:description" content={seoDescription}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema).replace(/</g, '\\u003c') }}/>
      </Head>
      <main className="page-shell">
        <section className={heroStyles.hero}>
          <p className="text-sm font-medium text-accent">{localize(messages.exploreList.eyebrow)}</p>
          <h1 className="mt-1 text-2xl font-semibold text-ink sm:text-3xl">{localize(messages.exploreList.title)}</h1>
          <p className="mt-3 text-sm leading-6 text-inkMuted sm:text-base">{localize(messages.exploreList.intro)}</p>
          <Link href="/live-cams" locale={translationLanguage} className="mt-3 inline-flex items-center text-sm font-semibold text-accent transition hover:underline">
            {liveCamsCrossLink[translationLanguage]}
          </Link>
          <nav aria-label="Featured Madeira guides" className="mt-4 flex flex-wrap gap-2">
            {EXPLORE_HUB_SLUGS.map(slug => (
              <Link
                key={slug}
                href={`/explore/${slug}`}
                locale={translationLanguage}
                className="rounded-full border border-hairlineStrong bg-surface2/90 px-3 py-1 text-xs font-medium text-inkMuted transition hover:border-accent hover:text-ink"
              >
                {EXPLORE_HUBS[slug].copy[translationLanguage].navLabel} →
              </Link>
            ))}
          </nav>
        </section>
        <section className="mt-6" aria-label={localize(messages.exploreList.filterAriaLabel)}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-ink">{localize(messages.exploreList.browseByInterest)}</p>
            <LocationQuickSearch value={query} onChange={setQuery}/>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            {filters.map(filter => {
            const isActive = !normalizedQuery && activeFilter === filter.value;
            return <button key={filter.value} type="button" aria-pressed={isActive} onClick={() => { setActiveFilter(filter.value); setQuery(''); }} className={`shrink-0 rounded-full border px-3 py-2 text-sm font-medium transition ${isActive ? 'border-accent bg-accent text-white' : 'border-hairline bg-surface1 text-ink hover:border-hairlineStrong hover:text-ink'}`}>{localize(filter.label)}</button>;
        })}
          </div>
          <p role="status" aria-live="polite" aria-atomic="true" className="mt-2 text-sm text-inkSubtle">
            {localize(messages.exploreList.showing)} {filteredLocations.length} {localize(messages.exploreList.of)} {normalizedQuery ? locations.length : visibleLocations.length} {localize(messages.exploreList.places)}
          </p>
        </section>
        <section id="location-search-results" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label={localize(messages.exploreList.locationsAriaLabel)}>
          {filteredLocations.length === 0 && <p className="col-span-full py-6 text-sm text-inkSubtle">{locationSearchCopy[translationLanguage].empty}</p>}
          {filteredLocations.map(location => {
            const displayLocation = getLocalizedLocation(location, locale);
            const weather = weatherByLocation[location.slug];
            const weatherDetails = weather ? getWeatherDetails(weather.weatherCode, locale) : null;
            const isPracticalPlace = location.tags.some(tag => ['Restaurants', 'Villas', 'Supermarkets'].includes(tag));
            return <Link prefetch={false} key={location.slug} href={plannerLocationPath(location)} onClick={() => rememberNavigationPosition()} className={tileStyles.card + " group flex items-start gap-4 rounded-2xl border border-hairline bg-surface1 p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-leaf hover:shadow-md"} data-weather-slug={location.slug}>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wide text-accent">{localize(displayLocation.category)}</p>
                  <h2 className="mt-1 text-lg font-semibold text-ink">{localize(displayLocation.name)}</h2>
                  <p className="mt-1 text-sm font-medium text-inkSubtle">{localize(displayLocation.area)}</p>
                  <p className="mt-3 text-sm leading-6 text-inkMuted">{localize(displayLocation.summary)}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-accent group-hover:underline">{localize(messages.exploreList.readGuide)}</span>
                </div>
                <div className="w-20 shrink-0 sm:w-24">
                  <div className="relative h-20 overflow-hidden rounded-xl bg-surface2 sm:h-24">
                    {!displayLocation.image ? <span role="img" aria-label={localize(locale === 'uk' ? 'Фото незабаром' : 'Photo coming soon')} className="flex h-full items-center justify-center text-3xl">📍</span> : location.tags.includes('Outdoor activities') ? <ActivityPhoto src={displayLocation.image} name={displayLocation.imageAlt} locale={locale} compact/> : <Image src={displayLocation.image} alt={localize(displayLocation.imageAlt)} fill unoptimized className="object-cover transition duration-300 group-hover:scale-105" sizes="(max-width: 640px) 80px, 96px"/>}
                  </div>
                  {weather && weatherDetails ? <div className="mt-2 rounded-lg border border-hairline bg-surface2 px-2 py-2 text-xs text-inkMuted">
                      <p className="flex items-center gap-1 font-semibold text-ink"><span aria-hidden="true">{weatherDetails.icon}</span><span>{weather.temperature}°C</span></p>
                      <p className="mt-1 leading-4">{localize(weatherDetails.label)}</p>
                      <p className="mt-1 leading-4" title={localize(`${getWindDirection(weather.windDirection, locale)}, ${weather.windSpeed} ${locale === 'uk' ? 'км/год' : 'km/h'}`)}>
                        <span className="font-semibold text-accent" aria-hidden="true">{getWindArrow(weather.windDirection)}</span> {weather.windSpeed} {localize(locale === 'uk' ? 'км/год' : 'km/h')}
                      </p>
                      <p className="mt-1 text-[10px] leading-3 text-inkTertiary">{localize(locale === 'uk' ? 'Оновлено' : 'Updated')} {formatUpdatedTime(weather.time, translationLanguage)}</p>
                    </div> : !isPracticalPlace && <div className="mt-2 flex items-center justify-center rounded-lg bg-surface2 px-1.5 py-1.5 text-center text-[11px] leading-tight text-inkSubtle break-normal" aria-busy={weather === undefined}>{weather === null ? localize(locale === "uk" ? "\u041F\u043E\u0433\u043E\u0434\u0430 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430" : "Weather unavailable") : <span className="animate-pulse" aria-hidden="true">…</span>}</div>}
                  {!isPracticalPlace && <LocationStatusBadge status={locationStatuses[location.slug]} operation={venueOperations[location.slug]}/>}
                </div>
              </Link>;
        })}
        </section>
      </main>
    </Layout>;
}
export const getStaticProps = withStaticTranslations<Props>(async () => ({ props: { initialStatuses: {}, venueOperations: getVerifiedVenueOperations() }, revalidate: 3600 }), "/cameras");
