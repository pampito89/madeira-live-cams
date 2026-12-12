import { translatedStaticProps } from '../lib/i18n/pageTranslations';
import { useText } from '../lib/i18n/TranslationProvider';
import { useEffect, useState } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import { useMessages } from '../lib/i18n/useMessages';
import { weatherUi } from '../lib/i18n/weatherUi';
import { localePath, type Locale } from '../lib/i18n/config';
import { MADEIRA_TIME_ZONE, clockChange, clockMessages, formatSunrise, summitCloudHint, sunriseDays, windyCloudUrl, type SummitCloudHint, type SunriseDay } from '../lib/sunriseTime';
import { fitSeoDescription, fitSeoTitle } from '../lib/seoMeta';

type ForecastState = { loading: boolean; error: string | null; days: SunriseDay[] };
const availabilityLabels: Record<Locale, string> = {
    en: 'Trail availability', pt: 'Disponibilidade do percurso', de: 'Verfügbarkeit der Wanderroute',
    fr: 'Disponibilité du sentier', es: 'Disponibilidad de la ruta', pl: 'Dostępność szlaku', uk: 'Завантаженість маршруту',
};

export default function WeatherGuidePage() {
    const { translate: localize } = useText();
    const { siteLocale, messages } = useMessages();
    const [forecast, setForecast] = useState<ForecastState>({ loading: true, error: null, days: [] });
    const ui = weatherUi[siteLocale];
    const text = messages.weatherGuide;
    const seoTitle = fitSeoTitle(localize(text.pageTitle));
    const seoDescription = fitSeoDescription(localize(text.pageDescription), siteLocale, 'generic');
    const availabilityUrl = `${localePath(siteLocale, '/trail-availability')}?route=225&days=7&autoload=1#time-slots`;

    function sunriseRating(day: SunriseDay, hint: SummitCloudHint | null) {
        const clear = hint !== 'fogRisk' && day.midClouds === 0 && day.highClouds === 0 && day.lowClouds <= 70 && day.rainChance === 0;
        if (clear && day.windSpeed <= 5) return { ...text.ratings.excellent, className: 'border-statusOk/40 bg-statusOk/15 text-[#6ee787]', icon: '☀️' };
        if (clear) return { ...text.ratings.good, className: 'border-accent/40 bg-accent/15 text-ink', icon: '🌤️' };
        if (day.rainChance > 0) return { ...text.ratings.cloudyRisk, className: 'border-amber-500/40 bg-amber-500/15 text-amber-300', icon: '🌧️' };
        return { ...text.ratings.mixed, className: 'border-hairlineStrong bg-surface2 text-inkMuted', icon: '☁️' };
    }

    useEffect(() => {
        const controller = new AbortController();
        async function loadForecast() {
            try {
                const url = 'https://api.open-meteo.com/v1/forecast?latitude=32.7352&longitude=-16.928'
                    + '&hourly=cloud_cover_low,cloud_cover_mid,cloud_cover_high,cloud_cover_850hPa,cloud_cover_800hPa,relative_humidity_850hPa,relative_humidity_800hPa,precipitation_probability,wind_speed_10m,wind_direction_10m,pressure_msl'
                    + '&daily=sunrise&forecast_days=9&timezone=GMT';
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) throw new Error(text.errorFallback);
                const days = sunriseDays(await response.json());
                if (days.length !== 7) throw new Error(text.errorFallback);
                setForecast({ loading: false, error: null, days });
            } catch {
                if (!controller.signal.aborted) setForecast({ loading: false, error: text.errorFallback, days: [] });
            }
        }
        loadForecast();
        return () => controller.abort();
    }, [text.errorFallback]);

    const today = forecast.days[0];
    const todayHint = today ? summitCloudHint(today) : null;
    const todayRating = today ? sunriseRating(today, todayHint) : null;
    const isUk = siteLocale === 'uk';
    const picoGeoSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Dataset',
                name: 'Pico do Arieiro Sunrise & Cloud Inversion Weather Forecast (1,818 m)',
                description: '7-day hourly sunrise cloud cover (low, mid, high), cloud inversion outlook, rain probability, and wind speed forecast for Pico do Arieiro, Madeira.',
                url: `https://madeiralivecams.com${localePath(siteLocale, '/weather-guide')}`,
                spatialCoverage: { '@type': 'Place', name: 'Pico do Arieiro, Madeira, Portugal', geo: { '@type': 'GeoCoordinates', latitude: 32.7352, longitude: -16.928, elevation: '1818' } },
                temporalCoverage: 'P7D',
                dateModified: new Date().toISOString().split('T')[0],
            },
            {
                '@type': 'FAQPage',
                mainEntity: [
                    {
                        '@type': 'Question',
                        name: isUk ? 'Яка зараз погода і видимість на Піку-ду-Аріейру?' : 'What is the weather and cloud visibility at Pico do Arieiro today?',
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: today && todayRating
                                ? `Pico do Arieiro (1,818 m) sunrise at ${formatSunrise(today.sunrise, 'en-GB')}: ${todayRating.title}. Low clouds ${today.lowClouds}%, mid clouds ${today.midClouds}%, high clouds ${today.highClouds}%, rain chance ${today.rainChance}%, wind ${today.windSpeed} ${ui.windUnit}.`
                                : 'Live 7-day sunrise cloud cover (low, mid, high), rain probability, and wind speed forecast for Pico do Arieiro (1,818 m) updated continuously from Open-Meteo and live mountain webcams.',
                        },
                    },
                    {
                        '@type': 'Question',
                        name: isUk ? 'Як дізнатися, чи буде на Піку-ду-Аріейру море хмар на світанку?' : 'How do I check for a cloud inversion above the clouds at Pico do Arieiro sunrise?',
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: 'A classic above-the-clouds sunrise occurs when mid and high clouds are near 0% while low clouds stay below 1,600 m (<= 70% low cloud cover).',
                        },
                    },
                ],
            },
        ],
    };

    return (<Layout>
        <Head>
            <title>{seoTitle}</title>
            <meta name="description" content={seoDescription} />
            <meta property="og:title" content={seoTitle} />
            <meta property="og:description" content={seoDescription} />
            <meta property="og:type" content="website" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={seoTitle} />
            <meta name="twitter:description" content={seoDescription} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(picoGeoSchema).replace(/</g, '\\u003c') }} />
        </Head>
        <main className="page-shell">
            <section className="relative isolate mb-6 overflow-hidden rounded-xl border border-hairline bg-surface1 px-5 py-7 text-ink sm:px-8 sm:py-9">
                <div aria-hidden="true" className="absolute inset-0 -z-20 bg-cover bg-center md:hidden" style={{ backgroundImage: "url('/images/pico-radar-mobile.png')" }} />
                <div aria-hidden="true" className="absolute inset-0 -z-20 hidden bg-cover bg-center md:block" style={{ backgroundImage: "url('/images/pico-radar-desktop.png')" }} />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas/80 via-canvas/45 to-canvas/10" />
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{localize(text.eyebrow)}</p>
                <h1 className="mt-2 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{localize(text.title)}</h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-inkMuted sm:text-base">{localize(text.intro)}</p>
            </section>
            <section className="rounded-xl border border-hairline bg-surface1 p-3 sm:p-4">
                {forecast.loading && <div className="rounded-lg border border-hairline bg-surface2 p-4 text-sm text-inkSubtle">{localize(text.loading)}</div>}
                {forecast.error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">{localize(forecast.error)} {localize(text.errorRetry)}</div>}
                {!forecast.loading && !forecast.error && <div className="grid gap-3 lg:grid-cols-2">
                    {forecast.days.map(day => {
                        const hint = summitCloudHint(day);
                        const rating = sunriseRating(day, hint);
                        const change = clockChange(day.date);
                        const dateLabel = new Intl.DateTimeFormat(ui.intlLocale, { weekday: 'short', day: 'numeric', month: 'short', timeZone: MADEIRA_TIME_ZONE }).format(new Date(`${day.date}T12:00:00Z`));
                        return <article key={day.date} className="rounded-xl border border-hairline bg-surface2 p-3.5 transition hover:border-hairlineStrong">
                            <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                    <h2 className="text-sm font-semibold text-ink">{localize(dateLabel)}</h2>
                                    <p className="font-mono text-xs tabular-nums text-inkSubtle">☀️ <time dateTime={day.sunrise}>{formatSunrise(day.sunrise, ui.intlLocale)}</time></p>
                                </div>
                                <div className="flex shrink-0 items-center gap-1.5">
                                    <div className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${rating.className}`} aria-label={localize(`${rating.title}: ${rating.description}`)} title={localize(`${rating.title}: ${rating.description}`)}>
                                        <span aria-hidden="true">{rating.icon}</span><span>{localize(rating.title)}</span>
                                    </div>
                                </div>
                            </div>
                            {change && <p role="note" className="mt-2 rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-1.5 text-xs leading-4 text-amber-200"><span aria-hidden="true">↻ </span>{clockMessages[siteLocale][change]}</p>}
                            <div className="mt-2.5 grid grid-cols-3 overflow-hidden rounded-lg border border-hairline bg-surface1 text-center">
                                {([
                                    [`☁️ ${ui.cloudLayers.low}`, `${localize(text.lowClouds)} (${ui.cloudLayers.low})`, day.lowClouds],
                                    [`☁️ ${ui.cloudLayers.mid}`, `${localize(text.midClouds)} (${ui.cloudLayers.mid})`, day.midClouds],
                                    [`☁️ ${ui.cloudLayers.high}`, `${localize(text.highClouds)} (${ui.cloudLayers.high})`, day.highClouds],
                                ] as const).map(([label, title, value], index) => <div key={title} className={`${index < 2 ? 'border-r border-hairline ' : ''}px-1.5 py-2`} title={title}>
                                    <p className="whitespace-nowrap text-[11px] font-medium leading-4 text-inkSubtle" aria-hidden="true">{label}</p>
                                    <p className="mt-1 font-mono text-sm font-semibold tabular-nums leading-4 text-ink">{localize(value)}%</p>
                                </div>)}
                            </div>
                            <div className="mt-2 grid grid-cols-3 overflow-hidden rounded-lg border border-hairline bg-surface1">
                                <div className="flex items-center justify-center gap-1 border-r border-hairline px-1.5 py-2" title={localize(text.rainChance)}>
                                    <span aria-hidden="true">🌧️</span>
                                    <span className="font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">{localize(day.rainChance)}%</span>
                                </div>
                                <div className="flex items-center justify-center gap-1 border-r border-hairline px-1.5 py-2" title={localize(text.windAtSunrise)}>
                                    <span aria-hidden="true">💨</span>
                                    <span className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">{localize(day.windSpeed)} {localize(ui.windUnit)}</span>
                                    <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-sm font-bold leading-none text-accent sm:text-base" style={{ transform: `rotate(${day.windDirection}deg)` }} aria-label={`${day.windDirection}°`} title={`${day.windDirection}°`}>↑</span>
                                </div>
                                <div className="flex items-center justify-center gap-1 px-1.5 py-2" title={ui.pressureLabel}>
                                    <span className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">
                                        {day.pressureHpa !== null ? `${day.pressureHpa} hPa` : '—'}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-2.5 flex gap-2">
                                <a href={availabilityUrl} className="cockpit-btn-secondary flex-1 py-1.5 text-xs">{availabilityLabels[siteLocale]}</a>
                                <a href={windyCloudUrl(day.sunrise)} target="_blank" rel="noopener noreferrer" className="cockpit-btn-primary flex-1 py-1.5 text-xs">{localize(text.openWindy)}</a>
                            </div>
                        </article>;
                    })}
                </div>}
                <section className="mt-4 rounded-lg border border-hairline bg-surface2 px-3.5 py-3 text-xs leading-5 text-inkSubtle">
                    <h2 className="text-sm font-semibold text-ink">{localize(ui.legend.title)}</h2>
                    <div className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
                        {([
                            ['☀️', ui.legend.sunrise],
                            [`☁️ ${ui.cloudLayers.low}`, ui.legend.lowClouds],
                            [`☁️ ${ui.cloudLayers.mid}`, ui.legend.midClouds],
                            [`☁️ ${ui.cloudLayers.high}`, ui.legend.highClouds],
                            ['🌧️', ui.legend.rain],
                            ['💨', ui.legend.wind],
                            ['hPa', ui.legend.pressure],
                        ] as const).map(([icon, label]) => <p key={label}><span className="font-medium text-inkMuted" aria-hidden="true">{icon}</span> — {label}</p>)}
                    </div>
                    <p className="mt-2 text-inkTertiary"><span className="mr-1 inline-flex h-4 w-4 items-center justify-center text-base font-bold leading-none text-accent" aria-hidden="true">↑</span>{localize(ui.legend.arrow)}</p>
                    <p className="mt-1.5 border-t border-hairline pt-2 text-inkMuted">{ui.legend.ratings}</p>
                </section>
            </section>
        </main>
    </Layout>);
}
export const getStaticProps = translatedStaticProps('/weather-guide');
