import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Locale } from '../lib/i18n/config';
import { fetchViewpointVisibility, isUsableVisibilityForecast } from '../lib/viewpointVisibilityClient';
import { buildViewpointSsrSummary } from '../lib/ssrTelemetrySummary';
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
  generatedAt?: string;
};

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
    <div className="mt-3 -mx-3.5 overflow-x-auto border-t border-hairline sm:mx-0 sm:rounded-lg sm:border">
      <table className="w-full border-collapse text-left text-[11px] sm:text-xs">
        <thead>
          <tr className="border-b border-hairline bg-surface2/60 text-[10px] font-medium text-inkSubtle sm:text-[11px]">
            <th scope="col" className="px-2.5 py-2 sm:px-3">{copy.columns.time}</th>
            {hasVisibility && <th scope="col" className="px-2 py-2 sm:px-3">{copy.columns.visibility}</th>}
            {hasLowClouds && <th scope="col" className="px-2 py-2 sm:px-3">{copy.columns.lowClouds}</th>}
            {hasPrecip && <th scope="col" className="px-2 py-2 sm:px-3">{copy.columns.precipitation}</th>}
            {hasWind && <th scope="col" className="px-2.5 py-2 sm:px-3">{copy.columns.wind}</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-hairline font-mono tabular-nums text-ink">
          {hours.map((hour) => {
            const vis = formatVisibilityDistance(hour.visibilityMeters, copy.units.km, copy.units.m);
            return (
              <tr key={hour.time}>
                <td className="whitespace-nowrap px-2.5 py-2 font-semibold text-ink sm:px-3">
                  <time dateTime={hour.time}>{formatMadeiraHour(hour.time, copy.intlLocale)}</time>
                </td>
                {hasVisibility && (
                  <td className="whitespace-nowrap px-2 py-2 text-inkMuted sm:px-3">{vis ?? '—'}</td>
                )}
                {hasLowClouds && (
                  <td className="whitespace-nowrap px-2 py-2 text-inkMuted sm:px-3">
                    {hour.lowCloudPct !== null ? `${Math.round(hour.lowCloudPct)}%` : '—'}
                  </td>
                )}
                {hasPrecip && (
                  <td className="whitespace-nowrap px-2 py-2 text-inkMuted sm:px-3">
                    {formatPrecipitation(hour, copy)}
                  </td>
                )}
                {hasWind && (
                  <td className="whitespace-nowrap px-2.5 py-2 text-inkMuted sm:px-3">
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

export default function ViewpointVisibilityBlock({ config, locale, initialForecast = null, generatedAt }: Props) {
  const copy = viewpointVisibilityCopy[locale];
  const [forecast, setForecast] = useState(initialForecast);

  useEffect(() => {
    const lifetime = new AbortController();
    let pending = false;
    let timer: number | undefined;
    let nextCheck = 0;
    function schedule(value: Props['initialForecast']) {
      const now = Date.now();
      const evaluated = Date.parse(value?.evaluatedAt ?? '');
      const sunrise = Date.parse(value?.nextSunrise.sunriseTime ?? '');
      // Retry failures after a minute. Refresh valid windows at most every five
      // minutes, but never carry a verdict over sunrise or the hour boundary.
      nextCheck = value && Number.isFinite(evaluated)
        ? Math.min(evaluated + 300_000, (Math.floor(evaluated / 3_600_000) + 1) * 3_600_000,
            Number.isFinite(sunrise) ? sunrise : Infinity)
        : now + 60_000;
      window.clearTimeout(timer);
      timer = window.setTimeout(onVisible, nextCheck > now ? nextCheck - now : value === initialForecast ? 0 : 60_000);
    }
    const load = async () => {
      if (pending) return;
      pending = true;
      try {
        const payload = await fetchViewpointVisibility(config.slug, lifetime.signal);
        if (!lifetime.signal.aborted) { setForecast(payload); schedule(payload); }
      } catch {
        if (!lifetime.signal.aborted) {
          schedule(null);
          setForecast(current => isUsableVisibilityForecast(current, config.slug) ? current : null);
        }
      } finally {
        pending = false;
      }
    };
    setForecast(isUsableVisibilityForecast(initialForecast, config.slug) ? initialForecast : null);
    function onVisible() {
      if (document.hidden || lifetime.signal.aborted) return;
      setForecast(current => isUsableVisibilityForecast(current, config.slug) ? current : null);
      if (Date.now() >= nextCheck) void load();
    }
    if (isUsableVisibilityForecast(initialForecast, config.slug)) schedule(initialForecast);
    else onVisible();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      lifetime.abort();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [config.slug, initialForecast]);

  const nextHoursVerdict: VisibilityVerdict = forecast ? forecast.nextHours.verdict : 'insufficient_data';
  const nextSunriseVerdict: VisibilityVerdict = forecast ? forecast.nextSunrise.verdict : 'insufficient_data';

  const nextHoursDateLabel = forecast?.nextHours.hours[0]
    ? formatMadeiraDate(forecast.nextHours.hours[0].time, copy.intlLocale)
    : null;

  const sunriseHeadingMeta = forecast?.nextSunrise.sunriseTime
    ? `${forecast.nextSunrise.isTomorrow ? copy.tomorrowLabel : copy.todayLabel} · ${formatMadeiraDate(forecast.nextSunrise.sunriseTime, copy.intlLocale)} · ${formatMadeiraHour(forecast.nextSunrise.sunriseTime, copy.intlLocale)}`
    : null;

  const ssrSummary = buildViewpointSsrSummary(
    config,
    forecast,
    locale,
    forecast?.fetchedAt ?? generatedAt ?? '2026-12-27T00:00:00.000Z',
  );

  return (
    <section
      aria-labelledby="viewpoint-visibility-heading"
      data-testid="viewpoint-visibility-block"
      className="space-y-4"
    >
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="viewpoint-visibility-heading" className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {copy.heading(config.shortName)}
          </h2>
          <span className="text-xs text-inkSubtle">{copy.madeiraTimeNote}</span>
        </div>
        <p className="rounded-lg border border-hairline bg-surface2/80 px-3 py-2 text-xs leading-6 text-ink sm:text-sm" data-testid="viewpoint-ssr-summary">
          {ssrSummary}
        </p>
        <p className="max-w-3xl text-sm leading-6 text-inkMuted">{copy.ssrLead(config.shortName)}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Next few hours */}
        <div className="cockpit-card min-w-0 p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink sm:text-base">{copy.nextHoursTitle}</h3>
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
              className={`mt-2.5 inline-flex rounded-md border px-2 py-1 text-xs font-medium ${cloudLayerClass(forecast.nextHours.cloudLayer)}`}
            >
              {copy.cloudLayers[forecast.nextHours.cloudLayer]}
            </p>
          )}

          {!forecast && (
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
        <div className="cockpit-card min-w-0 p-3.5 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-ink sm:text-base">{copy.nextSunriseTitle}</h3>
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
              className={`mt-2.5 inline-flex rounded-md border px-2 py-1 text-xs font-medium ${cloudLayerClass(forecast.nextSunrise.cloudLayer)}`}
            >
              {copy.cloudLayers[forecast.nextSunrise.cloudLayer]}
            </p>
          )}

          {!forecast && (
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
      <div className="space-y-1 text-xs text-inkSubtle">
        <p>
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
        </p>
        <p className="leading-5">{copy.forecastNotice}</p>
      </div>

      {/* Verified nearby cameras + separate mountain viewpoint link */}
      <div className="space-y-3 pt-1">
        <div>
          <h3 className="text-sm font-semibold text-ink sm:text-base">{copy.nearbyCamerasTitle(config.shortName)}</h3>
          <p className="mt-0.5 text-xs leading-5 text-inkMuted">{copy.nearbyCamerasNote(config.shortName)}</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {config.nearbyCameras.map((camera) => {
            const label = copy.cameraNames[camera.id] ?? camera.id;
            const kindLabel = copy.cameraKindLabels[camera.kind];
            return (
              <Link
                key={camera.id}
                href={camera.href}
                locale={locale}
                className="cockpit-card-interactive flex min-h-11 min-w-0 items-center justify-between gap-2 px-3.5 py-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean focus-visible:ring-offset-2"
              >
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-ink">
                    <span aria-hidden="true" className="mr-1.5 text-accent">◉</span>
                    {label}
                  </span>
                  <span className="block truncate text-xs text-inkSubtle">{kindLabel}</span>
                </span>
                <span className="shrink-0 rounded-full bg-surface2 px-2.5 py-0.5 text-xs font-medium text-inkMuted ring-1 ring-hairline">
                  {copy.distanceAway(camera.distanceKm.toFixed(1))}
                </span>
              </Link>
            );
          })}

          <div className="cockpit-card flex min-w-0 flex-col justify-between gap-2 px-3.5 py-3 text-xs">
            <div className="min-w-0">
              <p className="font-medium text-ink">{copy.alternativeHeading}</p>
              <p className="mt-0.5 leading-5 text-inkSubtle">{copy.alternativeNote}</p>
            </div>
            <Link
              href={config.alternativeGuideHref}
              locale={locale}
              className="inline-block font-semibold text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean"
            >
              {copy.alternativeLinkLabel} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
