import { useEffect, useState } from 'react';
import type { LandingDayRecord, LandingHistoryStore } from '../lib/airportLandingHistory';
import type { AirportRiskLevel } from '../lib/lpmaWindLimits';
import { formatCompass } from '../lib/lpmaWindLimits';
import { airportLandingHistoryCopy } from '../lib/i18n/airportLandingHistory';
import type { Locale } from '../lib/i18n/config';

const RISK_BADGE: Record<AirportRiskLevel, string> = {
  ok: 'border-statusOk/35 bg-statusOk/10 text-[#6ee787]',
  mod: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
  hard: 'border-orange-500/40 bg-orange-500/10 text-orange-300',
  danger: 'border-red-500/45 bg-red-500/15 text-red-300',
};

function formatDateShort(dateStr: string, locale: string): string {
  try {
    const d = new Date(`${dateStr}T12:00:00Z`);
    return new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
      timeZone: 'Atlantic/Madeira',
    }).format(d);
  } catch {
    return dateStr;
  }
}

function formatTime(iso: string | null, locale: string): string {
  if (!iso) return '—';
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: 'Atlantic/Madeira',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date(iso));
  } catch {
    return '—';
  }
}

function formatDateTime(iso: string | null, locale: string): string {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: 'Atlantic/Madeira',
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

export default function AirportLandingHistory({ locale, initialData = null }: { locale: Locale; initialData?: LandingHistoryStore | null }) {
  const t = airportLandingHistoryCopy(locale);
  const [data, setData] = useState<LandingHistoryStore | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [expandedDate, setExpandedDate] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    fetch('/api/airport-landing-history', { signal: controller.signal })
      .then(r => (r.ok ? r.json() : null))
      .then((json: LandingHistoryStore | null) => {
        if (active && json && Array.isArray(json.days) && (json.days.length > 0 || !initialData)) {
          setData(json);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [initialData]);

  const days: LandingDayRecord[] = data?.days ?? [];
  const latest = days[0] ?? null;
  const visibleDays = showAll ? days : days.slice(0, 14);

  return (
    <section
      id="airport-landings"
      aria-labelledby="airport-landings-heading"
      className="mt-8 min-w-0 space-y-4 border-t border-hairline pt-6"
    >
      {/* Header directly on canvas */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="airport-landings-heading" className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {t.heading}
          </h2>
          <p className="mt-1 text-xs text-inkSubtle">{t.subtitle}</p>
        </div>
        <a
          href="https://www.madeiraairport.pt/en/fnc/flights-destinations/find-flights/real-time-arrivals"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-accent hover:underline"
        >
          {t.officialBoard} ↗
        </a>
      </div>

      {loading ? (
        <p role="status" className="text-xs text-inkSubtle">{t.loading}</p>
      ) : !latest ? (
        <p role="status" className="text-xs text-inkMuted">{t.emptyNotice}</p>
      ) : (
        <>
          {/* Latest Day KPI Strip */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-inkSubtle">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink">{formatDateShort(latest.date, locale)}</span>
                {latest.forecast && (
                  <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${RISK_BADGE[latest.forecast.level]}`}>
                    {t.forecastCol}: {t.riskLabels[latest.forecast.level]} ({Math.round(latest.forecast.peakLimitRatio * 100)}%)
                  </span>
                )}
              </div>
              {data?.updatedAt && (
                <span>
                  {t.updatedLabel}: <time dateTime={data.updatedAt}>{formatDateTime(data.updatedAt, locale)}</time>
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <div className="rounded-lg border border-statusOk/30 bg-statusOk/10 px-3 py-2.5">
                <div className="text-[11px] text-inkSubtle">{t.landed}</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-[#6ee787]">{latest.summary.landed}</div>
              </div>
              <div className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-3 py-2.5">
                <div className="text-[11px] text-inkSubtle">{t.delayed}</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-amber-300">{latest.summary.delayed}</div>
              </div>
              <div className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2.5">
                <div className="text-[11px] text-inkSubtle">{t.diverted}</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-red-300">{latest.summary.diverted}</div>
              </div>
              <div className="rounded-lg border border-orange-500/35 bg-orange-500/10 px-3 py-2.5">
                <div className="text-[11px] text-inkSubtle">{t.canceled}</div>
                <div className="mt-0.5 font-mono text-xl font-bold tabular-nums text-orange-300">{latest.summary.canceled}</div>
              </div>
            </div>
          </div>

          {/* Forecast vs Reality Verification Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-hairline text-[11px] text-inkSubtle">
                  <th className="py-2 pr-3 font-medium">{t.dateCol}</th>
                  <th className="py-2 pr-3 font-medium">{t.forecastCol}</th>
                  <th className="py-2 pr-3 font-medium">{t.windCol}</th>
                  <th className="py-2 font-medium">{t.realityCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {visibleDays.map(day => {
                  const hasDisrupted = day.disrupted.length > 0;
                  const isOpen = expandedDate === day.date;
                  const compass = formatCompass(day.forecast?.peakWindDirMagDeg);
                  const windVal = day.forecast?.peakGustKmh ?? day.metarPeak?.gustKmh ?? day.metarPeak?.windKmh ?? null;
                  return (
                    <tr
                      key={day.date}
                      onClick={() => hasDisrupted && setExpandedDate(isOpen ? null : day.date)}
                      className={hasDisrupted ? 'cursor-pointer hover:bg-surface2/60' : ''}
                    >
                      <td className="whitespace-nowrap py-2.5 pr-3 font-medium text-ink">
                        {formatDateShort(day.date, locale)}
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3">
                        {day.forecast ? (
                          <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${RISK_BADGE[day.forecast.level]}`}>
                            {t.riskLabels[day.forecast.level]} · {Math.round(day.forecast.peakLimitRatio * 100)}%
                          </span>
                        ) : (
                          <span className="text-inkSubtle">—</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap py-2.5 pr-3 font-mono tabular-nums text-inkMuted">
                        {windVal !== null ? `${windVal} km/h${compass ? ` ${compass}` : ''}` : '—'}
                      </td>
                      <td className="py-2.5">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
                          <span className="text-[#6ee787]">{t.landed}: {day.summary.landed}</span>
                          {day.summary.delayed > 0 && <span className="text-amber-300">{t.delayed}: {day.summary.delayed}</span>}
                          {day.summary.diverted > 0 && <span className="font-semibold text-red-300">{t.diverted}: {day.summary.diverted}</span>}
                          {day.summary.canceled > 0 && <span className="text-orange-300">{t.canceled}: {day.summary.canceled}</span>}
                          {hasDisrupted && (
                            <span className="text-[10px] text-inkSubtle">{isOpen ? '▲' : '▼'}</span>
                          )}
                        </div>
                        {isOpen && hasDisrupted && (
                          <ul className="mt-2 space-y-1 border-t border-hairline pt-2 text-[11px] text-inkMuted">
                            {day.disrupted.map(f => (
                              <li key={f.key} className="flex flex-wrap items-center gap-x-2">
                                <span className="font-mono text-inkSubtle">{formatTime(f.scheduled, locale)}</span>
                                <strong className="text-ink">{f.number}</strong>
                                <span>{f.origin || f.originCode}</span>
                                <span
                                  className={
                                    f.outcome === 'diverted'
                                      ? 'font-semibold text-red-300'
                                      : f.outcome === 'canceled'
                                        ? 'text-orange-300'
                                        : 'text-amber-300'
                                  }
                                >
                                  {f.outcome === 'diverted'
                                    ? t.diverted
                                    : f.outcome === 'canceled'
                                      ? t.canceled
                                      : `${t.delayed}${f.delayMin ? ` +${f.delayMin} ${t.delaySuffix}` : ''}`}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {days.length > 14 && (
            <button
              type="button"
              onClick={() => setShowAll(prev => !prev)}
              className="text-xs font-medium text-accent hover:underline"
            >
              {showAll ? t.showLess : t.showMore(days.length)}
            </button>
          )}
        </>
      )}
    </section>
  );
}
