import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Locale } from '../lib/i18n/config';
import { viewpointVisibilityCopy, type ViewpointVisibilityCopy } from '../lib/i18n/viewpointVisibility';
import {
  formatMadeiraDate,
  formatMadeiraDateTime,
  formatMadeiraHour,
  formatVisibilityDistance,
  type CloudLayerStatus,
  type ViewpointVisibilityConfig,
  type ViewpointVisibilityForecast,
  type VisibilityHour,
  type VisibilityVerdict,
} from '../lib/visibilityForecast';

type Props = {
  config: ViewpointVisibilityConfig;
  locale: Locale;
  initialForecast?: ViewpointVisibilityForecast | null;
};

type FetchState =
  | { status: 'loading'; data: null }
  | { status: 'ready'; data: ViewpointVisibilityForecast }
  | { status: 'error'; data: null };

function verdictBadgeClass(verdict: VisibilityVerdict): string {
  if (verdict === 'good') {
    return 'border-statusOk/40 bg-statusOk/15 text-[#6ee787]';
  }
  if (verdict === 'fog_risk') {
    return 'border-amber-500/40 bg-amber-500/15 text-amber-300';
  }
  return 'border-hairlineStrong bg-surface3 text-inkMuted';
}

function verdictIcon(verdict: VisibilityVerdict): string {
  if (verdict === 'good') return '☀️';
  if (verdict === 'fog_risk') return '🌫️';
  return 'ℹ️';
}

function cloudLayerClass(layer: Exclude<CloudLayerStatus, null>): string {
  if (layer === 'clouds_below') {
    return 'border-accent/40 bg-accent/15 text-ink';
  }
  return 'border-amber-500/35 bg-amber-500/10 text-amber-200';
}

function formatPrecipitation(hour: VisibilityHour, copy: ViewpointVisibilityCopy): string {
  const parts: string[] = [];
  if (hour.precipitationMm !== null) {
    const rounded = hour.precipitationMm < 0.1 && hour.precipitationMm > 0
      ? hour.precipitationMm.toFixed(1)
      : String(Math.round(hour.precipitationMm * 10) / 10);
    parts.push(`${rounded} ${copy.units.mm}`);
  }
  if (hour.precipitationProbPct !== null) {
    parts.push(`${Math.round(hour.precipitationProbPct)}%`);
  }
  return parts.length > 0 ? parts.join(' · ') : '—';
}

function HourlyTable({
  hours,
  copy,
}: {
  hours: VisibilityHour[];
  copy: ViewpointVisibilityCopy;
}) {
  if (hours.length === 0) return null;

  const hasVisibility = hours.some((h) => h.visibilityMeters !== null);
  const hasLowClouds = hours.some((h) => h.lowCloudPct !== null);
  const hasPrecip = hours.some((h) => h.precipitationMm !== null || h.precipitationProbPct !== null);
  const hasWind = hours.some((h) => h.windSpeedKmh !== null);

  return (
    <div className="mt-3 overflow-x-auto rounded-lg border border-hairline bg-surface1">
      <table className="w-full border-collapse text-left text-[11px] sm:text-xs">
        <thead>
          <tr className="border-b border-hairline text-[10px] font-medium text-inkSubtle sm:text-[11px]">
            <th scope="col" className="px-2 py-1.5 sm:px-2.5">{copy.columns.time}</th>
            {hasVisibility && <th scope="col" className="px-1.5 py-1.5 sm:px-2.5">{copy.columns.visibility}</th>}
            {hasLowClouds && <th scope="col" className="px-1.5 py-1.5 sm:px-2.5">{copy.columns.lowClouds}</th>}
            {hasPrecip && <th scope="col" className="px-1.5 py-1.5 sm:px-2.5">{copy.columns.precipitation}</th>}
            {hasWind && <th scope="col" className="px-2 py-1.5 sm:px-2.5">{copy.columns.wind}</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline font-mono tabular-nums text-ink">
          {hours.map((hour) => {
            const vis = formatVisibilityDistance(hour.visibilityMeters, copy.units.km, copy.units.m);
            return (
              <tr key={hour.time}>
                <td className="whitespace-nowrap px-2 py-1.5 font-semibold text-ink sm:px-2.5">
                  <time dateTime={hour.time}>{formatMadeiraHour(hour.time, copy.intlLocale)}</time>
                </td>
                {hasVisibility && (
                  <td className="whitespace-nowrap px-1.5 py-1.5 text-inkMuted sm:px-2.5">{vis ?? '—'}</td>
                )}
                {hasLowClouds && (
                  <td className="whitespace-nowrap px-1.5 py-1.5 text-inkMuted sm:px-2.5">
                    {hour.lowCloudPct !== null ? `${Math.round(hour.lowCloudPct)}%` : '—'}
                  </td>
                )}
                {hasPrecip && (
                  <td className="whitespace-nowrap px-1.5 py-1.5 text-inkMuted sm:px-2.5">
                    {formatPrecipitation(hour, copy)}
                  </td>
                )}
                {hasWind && (
                  <td className="whitespace-nowrap px-2 py-1.5 text-inkMuted sm:px-2.5">
                    {hour.windSpeedKmh !== null ? `${Math.round(hour.windSpeedKmh)} ${copy.units.kmh}` : '—'}
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function ViewpointVisibilityBlock({ config, locale, initialForecast = null }: Props) {
  const copy = viewpointVisibilityCopy[locale];
  const [state, setState] = useState<FetchState>(
    initialForecast
      ? { status: 'ready', data: initialForecast }
      : { status: 'loading', data: null },
  );

  useEffect(() => {
    if (initialForecast) return;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 8_000);

    async function load() {
      try {
        const response = await fetch(
          `/api/viewpoint-visibility?slug=${encodeURIComponent(config.slug)}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error('Forecast unavailable');
        const payload = (await response.json()) as ViewpointVisibilityForecast;
        if (!controller.signal.aborted) {
          setState({ status: 'ready', data: payload });
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({ status: 'error', data: null });
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    }

    load();
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [config.slug, initialForecast]);

  const forecast = state.status === 'ready' ? state.data : null;
  const nextHoursVerdict: VisibilityVerdict = forecast ? forecast.nextHours.verdict : 'insufficient_data';
  const nextSunriseVerdict: VisibilityVerdict = forecast ? forecast.nextSunrise.verdict : 'insufficient_data';

  const nextHoursDateLabel = forecast?.nextHours.hours[0]
    ? formatMadeiraDate(forecast.nextHours.hours[0].time, copy.intlLocale)
    : null;

  const sunriseHeadingMeta = forecast?.nextSunrise.sunriseTime
    ? `${forecast.nextSunrise.isTomorrow ? copy.tomorrowLabel : copy.todayLabel} · ${formatMadeiraDate(forecast.nextSunrise.sunriseTime, copy.intlLocale)} · ${formatMadeiraHour(forecast.nextSunrise.sunriseTime, copy.intlLocale)}`
    : null;

  return (
    <section
      aria-labelledby="viewpoint-visibility-heading"
      data-testid="viewpoint-visibility-block"
      className="mt-6 rounded-2xl border border-hairline bg-surface2/80 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="viewpoint-visibility-heading" className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
          {copy.heading(config.shortName)}
        </h2>
        <span className="text-xs text-inkSubtle">{copy.madeiraTimeNote}</span>
      </div>

      <p className="mt-2 text-sm leading-6 text-inkMuted">{copy.ssrLead(config.shortName)}</p>

      <div className="mt-4 grid grid-cols-1 gap-3">
        {/* Next few hours */}
        <div className="min-w-0 rounded-xl border border-hairline bg-surface1 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink">{copy.nextHoursTitle}</h3>
              {nextHoursDateLabel && (
                <p className="text-xs text-inkSubtle">{nextHoursDateLabel}</p>
              )}
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${verdictBadgeClass(nextHoursVerdict)}`}
            >
              <span aria-hidden="true">{verdictIcon(nextHoursVerdict)}</span>
              <span>{copy.verdicts[nextHoursVerdict]}</span>
            </span>
          </div>

          {forecast?.nextHours.cloudLayer && (
            <p
              className={`mt-2 inline-flex rounded-md border px-2 py-1 text-xs font-medium ${cloudLayerClass(forecast.nextHours.cloudLayer)}`}
            >
              {copy.cloudLayers[forecast.nextHours.cloudLayer]}
            </p>
          )}

          {state.status === 'loading' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.loadingNote}</p>
          )}
          {state.status === 'error' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.unavailableNote}</p>
          )}
          {forecast?.stale && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.staleNote}</p>
          )}
          {forecast && !forecast.stale && forecast.nextHours.verdict === 'insufficient_data' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.incompleteNote}</p>
          )}

          {forecast && !forecast.stale && (
            <HourlyTable hours={forecast.nextHours.hours} copy={copy} />
          )}
        </div>

        {/* Next sunrise */}
        <div className="min-w-0 rounded-xl border border-hairline bg-surface1 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink">{copy.nextSunriseTitle}</h3>
              {sunriseHeadingMeta && (
                <p className="font-mono text-xs tabular-nums text-inkSubtle">{sunriseHeadingMeta}</p>
              )}
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${verdictBadgeClass(nextSunriseVerdict)}`}
            >
              <span aria-hidden="true">{verdictIcon(nextSunriseVerdict)}</span>
              <span>{copy.verdicts[nextSunriseVerdict]}</span>
            </span>
          </div>

          {forecast?.nextSunrise.cloudLayer && (
            <p
              className={`mt-2 inline-flex rounded-md border px-2 py-1 text-xs font-medium ${cloudLayerClass(forecast.nextSunrise.cloudLayer)}`}
            >
              {copy.cloudLayers[forecast.nextSunrise.cloudLayer]}
            </p>
          )}

          {state.status === 'loading' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.loadingNote}</p>
          )}
          {state.status === 'error' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.unavailableNote}</p>
          )}
          {forecast?.stale && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.staleNote}</p>
          )}
          {forecast && !forecast.stale && forecast.nextSunrise.verdict === 'insufficient_data' && (
            <p className="mt-3 text-xs text-inkSubtle">{copy.incompleteNote}</p>
          )}

          {forecast && !forecast.stale && (
            <HourlyTable hours={forecast.nextSunrise.hours} copy={copy} />
          )}
        </div>
      </div>

      {/* Source, update time & honest forecast disclaimer */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-hairline pt-2.5 text-xs text-inkSubtle">
        <span>
          {copy.sourceLabel}: Open-Meteo
          {forecast?.fetchedAt ? (
            <>
              {' · '}
              {copy.updatedLabel}:{' '}
              <time dateTime={forecast.fetchedAt} className="font-mono tabular-nums">
                {formatMadeiraDateTime(forecast.fetchedAt, copy.intlLocale)}
              </time>
            </>
          ) : null}
        </span>
      </div>
      <p className="mt-1.5 text-xs leading-5 text-inkSubtle">{copy.forecastNotice}</p>

      {/* Verified nearby cameras (always present in server HTML) */}
      <div className="mt-4 border-t border-hairline pt-4">
        <h3 className="text-sm font-semibold text-ink">{copy.nearbyCamerasTitle(config.shortName)}</h3>
        <p className="mt-1 text-xs leading-5 text-inkMuted">{copy.nearbyCamerasNote(config.shortName)}</p>
        <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {config.nearbyCameras.map((camera) => {
            const label = copy.cameraNames[camera.id] ?? camera.id;
            const kindLabel = copy.cameraKindLabels[camera.kind];
            return (
              <li key={camera.id} className="min-w-0">
                <Link
                  href={camera.href}
                  locale={locale}
                  className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-hairline bg-surface1 px-3 py-2 text-sm transition hover:border-hairlineStrong hover:bg-surface3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold text-ink">
                      <span aria-hidden="true" className="mr-1.5 text-accent">◉</span>
                      {label}
                    </span>
                    <span className="block truncate text-xs text-inkSubtle">{kindLabel}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-surface2 px-2 py-0.5 text-xs font-medium text-inkMuted ring-1 ring-hairline">
                    {copy.distanceAway(camera.distanceKm.toFixed(1))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Separate mountain viewpoint link without claiming better visibility */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-hairline bg-surface1 px-3 py-2.5 text-xs">
        <div className="min-w-0">
          <p className="font-medium text-ink">{copy.alternativeHeading}</p>
          <p className="text-inkSubtle">{copy.alternativeNote}</p>
        </div>
        <Link
          href={config.alternativeGuideHref}
          locale={locale}
          className="shrink-0 font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean"
        >
          {copy.alternativeLinkLabel} →
        </Link>
      </div>
    </section>
  );
}
