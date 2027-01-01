import { useEffect, useState } from 'react';
import { useText } from '../lib/i18n/TranslationProvider';
import { useMessages } from '../lib/i18n/useMessages';
import { weatherUi } from '../lib/i18n/weatherUi';
import {
  MADEIRA_TIME_ZONE,
  clockChange,
  clockMessages,
  formatSunrise,
  summitCloudHint,
  sunriseDays,
  type SummitCloudHint,
  type SunriseDay,
} from '../lib/sunriseTime';

const sunriseTravelNote = {
  en: "Check clouds, rain and wind before planning an early mountain visit.",
  pt: "Verifique nuvens, chuva e vento antes de sair cedo.",
  de: "Prüfen Sie Wolken, Regen und Wind vor der frühen Abfahrt.",
  fr: "Vérifiez nuages, pluie et vent avant de partir tôt.",
  es: "Comprueba nubes, lluvia y viento antes de salir temprano.",
  pl: "Sprawdź zachmurzenie, deszcz i wiatr przed zaplanowaniem wczesnego wyjazdu w góry.",
  uk: "Перевіряйте хмарність, дощ і вітер перед ранньою поїздкою в гори.",
  ru: "Check clouds, rain and wind before planning an early mountain visit."
} as const;

type ForecastState = { loading: boolean; error: string | null; days: SunriseDay[] };

export default function PicoSunriseForecastSection() {
  const { translate: localize } = useText();
  const { siteLocale, messages } = useMessages();
  const [forecast, setForecast] = useState<ForecastState>({ loading: true, error: null, days: [] });
  const ui = weatherUi[siteLocale];
  const text = messages.weatherGuide;

  function sunriseRating(day: SunriseDay, hint: SummitCloudHint | null) {
    if ([day.visibilityMetres, day.lowClouds, day.midClouds, day.highClouds, day.rainChance, day.windSpeed].includes(null)) {
      return { title: ui.unavailable, description: ui.unavailable, className: 'border-hairlineStrong text-inkMuted', icon: '—' };
    }
    const clear = hint !== 'fogRisk' && day.midClouds === 0 && day.highClouds === 0 && day.lowClouds! <= 70 && day.rainChance === 0;
    if (clear && day.windSpeed! <= 5) return { ...text.ratings.excellent, className: 'border-statusOk/40 bg-statusOk/15 text-[#6ee787]', icon: '☀️' };
    if (clear) return { ...text.ratings.good, className: 'border-accent/40 bg-accent/15 text-ink', icon: '🌤️' };
    if (day.rainChance! > 0) return { ...text.ratings.cloudyRisk, className: 'border-amber-500/40 bg-amber-500/15 text-amber-300', icon: '🌧️' };
    return { ...text.ratings.mixed, className: 'border-hairlineStrong bg-surface2 text-inkMuted', icon: '☁️' };
  }

  useEffect(() => {
    const controller = new AbortController();
    async function loadForecast() {
      try {
        const response = await fetch('/api/pico-sunrise', { signal: controller.signal });
        if (!response.ok) throw new Error(text.errorFallback);
        const days = sunriseDays(await response.json());
        if (days.length === 0) throw new Error(text.errorFallback);
        setForecast({ loading: false, error: null, days });
      } catch {
        if (!controller.signal.aborted) setForecast({ loading: false, error: text.errorFallback, days: [] });
      }
    }
    loadForecast();
    return () => controller.abort();
  }, [text.errorFallback]);

  return (
    <section
      id="sunrise-forecast"
      tabIndex={-1}
      aria-labelledby="pico-sunrise-heading"
      data-testid="pico-sunrise-forecast"
      className="scroll-mt-24 space-y-4"
    >
      <div className="space-y-1">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">{localize(text.eyebrow)}</p>
        <h2 id="pico-sunrise-heading" className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          {localize(text.title)}
        </h2>
        <p className="max-w-3xl text-sm leading-6 text-inkMuted">{sunriseTravelNote[siteLocale]}</p>
      </div>

      {forecast.loading && (
        <div className="cockpit-card p-4 text-sm text-inkSubtle">{localize(text.loading)}</div>
      )}
      {forecast.error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
          {localize(forecast.error)} {localize(text.errorRetry)}
        </div>
      )}

      {!forecast.loading && !forecast.error && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {forecast.days.map(day => {
            const hint = summitCloudHint(day);
            const rating = sunriseRating(day, hint);
            const change = clockChange(day.date);
            const dateLabel = new Intl.DateTimeFormat(ui.intlLocale, {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              timeZone: MADEIRA_TIME_ZONE,
            }).format(new Date(`${day.date}T12:00:00Z`));

            return (
              <article key={day.date} className="cockpit-card min-w-0 overflow-hidden transition hover:border-hairlineStrong">
                <div className="flex items-center justify-between gap-2 px-3.5 py-3">
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink">{localize(dateLabel)}</h3>
                    <p className="font-mono text-xs tabular-nums text-inkSubtle">
                      ☀️ <time dateTime={day.sunrise}>{formatSunrise(day.sunrise, ui.intlLocale)}</time>
                    </p>
                  </div>
                  <div
                    className={`flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${rating.className}`}
                    aria-label={localize(`${rating.title}: ${rating.description}`)}
                    title={localize(`${rating.title}: ${rating.description}`)}
                  >
                    <span aria-hidden="true">{rating.icon}</span>
                    <span>{localize(rating.title)}</span>
                  </div>
                </div>

                {change && (
                  <p role="note" className="mx-3.5 mb-2.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1.5 text-xs leading-4 text-amber-200">
                    <span aria-hidden="true">↻ </span>{clockMessages[siteLocale][change]}
                  </p>
                )}

                <div className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline bg-surface2/50 text-center">
                  {([
                    [`☁️ ${ui.cloudLayers.low}`, `${localize(text.lowClouds)} (${ui.cloudLayers.low})`, day.lowClouds],
                    [`☁️ ${ui.cloudLayers.mid}`, `${localize(text.midClouds)} (${ui.cloudLayers.mid})`, day.midClouds],
                    [`☁️ ${ui.cloudLayers.high}`, `${localize(text.highClouds)} (${ui.cloudLayers.high})`, day.highClouds],
                  ] as const).map(([label, title, value]) => (
                    <div key={title} className="px-1.5 py-2" title={title}>
                      <p className="whitespace-nowrap text-[11px] font-medium leading-4 text-inkSubtle" aria-hidden="true">{label}</p>
                      <p className="mt-1 font-mono text-sm font-semibold tabular-nums leading-4 text-ink">{value === null ? '—' : `${localize(value)}%`}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 divide-x divide-hairline border-t border-hairline bg-surface2/30">
                  <div className="flex items-center justify-center gap-1 px-1.5 py-2" title={localize(text.rainChance)}>
                    <span aria-hidden="true">🌧️</span>
                    <span className="font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">{day.rainChance === null ? '—' : `${localize(day.rainChance)}%`}</span>
                  </div>
                  <div className="flex items-center justify-center gap-1 px-1.5 py-2" title={localize(text.windAtSunrise)}>
                    <span aria-hidden="true">💨</span>
                    <span className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">{day.windSpeed === null ? '—' : `${localize(day.windSpeed)} ${localize(ui.windUnit)}`}</span>
                    {day.windDirection !== null && <span
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-sm font-bold leading-none text-accent sm:text-base"
                      style={{ transform: `rotate(${day.windDirection}deg)` }}
                      aria-label={`${day.windDirection}°`}
                      title={`${day.windDirection}°`}
                    >↑</span>}
                  </div>
                  <div className="flex items-center justify-center gap-1 px-1.5 py-2" title={ui.pressureLabel}>
                    <span className="whitespace-nowrap font-mono text-xs font-semibold tabular-nums leading-4 text-ink sm:text-sm">
                      {day.pressureHpa !== null ? `${day.pressureHpa} hPa` : '—'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="border-t border-hairline pt-4 text-xs leading-5 text-inkSubtle">
        <h3 className="text-sm font-semibold text-ink">{localize(ui.legend.title)}</h3>
        <div className="mt-2 grid gap-x-4 gap-y-1.5 sm:grid-cols-2">
          {([
            ['☀️', ui.legend.sunrise],
            ['2 000 m', ui.exactCloud],
            [`☁️ ${ui.cloudLayers.low}`, ui.legend.lowClouds],
            [`☁️ ${ui.cloudLayers.mid}`, ui.legend.midClouds],
            [`☁️ ${ui.cloudLayers.high}`, ui.legend.highClouds],
            ['🌧️', ui.legend.rain],
            ['💨', ui.legend.wind],
            ['hPa', ui.legend.pressure],
          ] as const).map(([icon, label]) => (
            <p key={label}><span className="font-medium text-inkMuted" aria-hidden="true">{icon}</span> — {label}</p>
          ))}
        </div>
        <p className="mt-2 text-inkMuted">{ui.cloudMethod}</p>
        <p className="mt-2 text-inkTertiary">
          <span className="mr-1 inline-flex h-4 w-4 items-center justify-center text-base font-bold leading-none text-accent" aria-hidden="true">↑</span>
          {localize(ui.legend.arrow)}
        </p>
        <p className="mt-1.5 border-t border-hairline pt-2 text-inkMuted">{ui.legend.ratings}</p>
      </div>
    </section>
  );
}
