import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { PopularTrailDayLoad, PopularTrailLoadRow, PopularTrailsLoadPayload } from '../lib/popularTrailsLoad';
import type { Locale } from '../lib/i18n/config';
import { madeiraTodayUi } from '../lib/i18n/madeiraTodayUi';

type Props = {
  siteLocale: Locale;
  linkLocale: string;
  initialData?: PopularTrailsLoadPayload | null;
};

type LoadLevel = 'free' | 'mod' | 'high' | 'full' | 'none';

function classifyLoad(pct: number | null): LoadLevel {
  if (pct === null) return 'none';
  if (pct >= 95) return 'full';
  if (pct >= 75) return 'high';
  if (pct >= 40) return 'mod';
  return 'free';
}

const CELL_STYLES: Record<LoadLevel, { bg: string; border: string; text: string; bar: string }> = {
  free: { bg: 'bg-statusOk/12', border: 'border-statusOk/30', text: 'text-[#6ee787]', bar: 'bg-statusOk' },
  mod: { bg: 'bg-amber-400/12', border: 'border-amber-400/30', text: 'text-amber-300', bar: 'bg-amber-400' },
  high: { bg: 'bg-orange-500/15', border: 'border-orange-500/35', text: 'text-orange-300', bar: 'bg-orange-500' },
  full: { bg: 'bg-red-500/18', border: 'border-red-500/45', text: 'text-red-300', bar: 'bg-red-500' },
  none: { bg: 'bg-surface2', border: 'border-hairline', text: 'text-inkTertiary', bar: 'bg-hairlineStrong' },
};

function formatDayHeader(dateStr: string, intlLocale: string): { weekday: string; dayNum: string; full: string } {
  const d = new Date(`${dateStr}T12:00:00Z`);
  const weekday = new Intl.DateTimeFormat(intlLocale, {
    weekday: 'short',
    timeZone: 'Atlantic/Madeira',
  }).format(d);
  const dayNum = dateStr.slice(8, 10);
  const monthNum = dateStr.slice(5, 7);
  return { weekday, dayNum, full: `${weekday} ${dayNum}.${monthNum}` };
}

type Selection = { trailId: number; date: string };

function resolveSelection(payload: PopularTrailsLoadPayload | null, selection: Selection | null) {
  if (!payload) return null;
  const route = payload.trails.find(trail => trail.id === selection?.trailId);
  const day = route?.days.find(day => day.date === selection?.date);
  if (route && day) return { trail: route, day };
  for (const trail of payload.trails) {
    const next = trail.days.find(day => day.avgPct !== null) ?? trail.days.find(day => day.slots?.length);
    if (next) return { trail, day: next };
  }
  return null;
}

export default function PopularTrailsLoadChart({ siteLocale, linkLocale, initialData = null }: Props) {
  const ui = madeiraTodayUi[siteLocale];
  const t = ui.trailsLoad;
  const trailLabel = (trail: PopularTrailLoadRow) => t.trailNames[trail.id] ?? trail.nameEn;

  const [data, setData] = useState<PopularTrailsLoadPayload | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [failed, setFailed] = useState(false);
  const [selection, setSelection] = useState<Selection | null>(null);
  const selected = resolveSelection(data, selection);

  useEffect(() => {
    let controller: AbortController | null = null;
    let active = true;
    let retry: number | undefined;
    function refresh(allowRetry: boolean) {
      if (controller || document.visibilityState === 'hidden') return;
      const request = new AbortController();
      controller = request;
      const timeout = window.setTimeout(() => request.abort(), 35000);
      function retryOnce() {
        if (allowRetry && active && retry === undefined) {
          retry = window.setTimeout(() => {
            retry = undefined;
            refresh(false);
          }, 25000);
        }
      }
      fetch('/api/popular-trails-load', { signal: request.signal })
        .then(res => (res.ok ? res.json() : Promise.reject(new Error('unavailable'))))
        .then((payload: PopularTrailsLoadPayload) => {
          if (!active || request.signal.aborted) return;
          setData(previous => {
            if (!previous || previous.startDate !== payload.startDate ||
              Date.parse(payload.updatedAt) - Date.parse(previous.updatedAt) > 5 * 60_000) return payload;
            // Keep a recent successful row if only this date failed to refresh.
            // Never recover yesterday’s availability or override a successful empty day.
            const rows = new Map(previous.trails.map(trail => [trail.id, trail]));
            return {
              ...payload,
              trails: payload.trails.map(trail => {
                const earlier = rows.get(trail.id);
                return { ...trail, days: trail.days.map(day => {
                  const prior = earlier?.days.find(old => old.date === day.date);
                  return day.error && prior && !prior.error && prior.slots?.length && !prior.cached
                    ? { ...prior, cached: true }
                    : day;
                }) };
              }),
            };
          });
          setFailed(false);
          if (payload.trails.some(trail => trail.days.some(day => day.error))) retryOnce();
        })
        .catch(() => {
          if (active) setFailed(true);
          retryOnce();
        })
        .finally(() => {
          window.clearTimeout(timeout);
          if (controller === request) controller = null;
          if (active) setLoading(false);
        });
    }
    const refreshVisible = () => refresh(true);
    refreshVisible();
    document.addEventListener('visibilitychange', refreshVisible);
    return () => {
      active = false;
      controller?.abort();
      window.clearTimeout(retry);
      document.removeEventListener('visibilitychange', refreshVisible);
    };
  }, []);

  return (
    <section className="space-y-3.5" aria-labelledby="popular-trails-load-title">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-accent">{t.eyebrow}</div>
          <h2 id="popular-trails-load-title" className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
            {t.title}
          </h2>
        </div>
        <Link
          href="/trail-availability"
          locale={linkLocale}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-hairlineStrong bg-surface2 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-accent/60 hover:text-ink sm:self-center"
        >
          <span>{t.allSlotsBtn}</span>
        </Link>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-inkSubtle">
        <div className="hidden flex-wrap items-center gap-x-3 gap-y-1 sm:flex">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-statusOk" />{t.legendFree}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />{t.legendMod}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />{t.legendBusy}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />{t.legendFull}</span>
        </div>
        <span>{t.subtitle}</span>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="space-y-2 py-1" aria-busy="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-10 animate-pulse rounded-lg border border-hairline bg-surface2" />
          ))}
        </div>
      )}

      {/* Unavailable Fallback */}
      {!loading && (failed || !data || data.trails.every(tr => tr.days.every(day => day.error || !tr.available))) && (
        <div className="rounded-lg border border-hairline bg-surface2 p-3.5 text-xs text-inkMuted" role="status">
          {t.unavailable}
        </div>
      )}

      {/* Interactive 5x7 Matrix */}
      {!loading && data && (
        <>
          {selected && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-surface2 px-3 py-2 text-xs">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${CELL_STYLES[classifyLoad(selected.day.avgPct)].bar}`} />
                <span className="font-semibold text-ink">
                  {selected.trail.code} · {trailLabel(selected.trail)}
                </span>
                <span className="text-inkSubtle">{formatDayHeader(selected.day.date, ui.intlLocale).full}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
                {selected.day.avgPct !== null ? (
                  <>
                    <span className="text-ink">
                      {t.avgLabel}: <strong className={CELL_STYLES[classifyLoad(selected.day.avgPct)].text}>{selected.day.avgPct}%</strong>
                    </span>
                    {selected.day.peakPct !== null && (
                      <span className="text-inkSubtle">
                        {t.peakLabel}: {selected.day.peakPct}%
                        {selected.day.peakStart ? ` (${selected.day.peakStart})` : ''}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-inkSubtle">{selected.day.error ? t.noDayData :
                    selected.day.slots?.some(slot => !slot.passed) ? t.noDayData : t.noOpenSlots}</span>
                )}
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <div className="min-w-[480px] space-y-1.5">
              {/* Day Column Headers */}
              <div className="grid grid-cols-[minmax(125px,1.5fr)_repeat(7,minmax(44px,1fr))] items-center gap-1 sm:gap-1.5 px-1">
                <div className="text-[11px] font-medium text-inkSubtle">{t.trailCol}</div>
                {data.dates.map(date => {
                  const { weekday, dayNum } = formatDayHeader(date, ui.intlLocale);
                  return (
                    <div key={date} className="text-center">
                      <div className="text-[10px] leading-none text-inkSubtle">{weekday}</div>
                      <div className="mt-0.5 font-mono text-[11px] font-semibold leading-none text-ink">{dayNum}</div>
                    </div>
                  );
                })}
              </div>

              {/* 5 Trail Rows */}
              {data.trails.map(trail => (
                <div
                  key={trail.id}
                  className="grid grid-cols-[minmax(125px,1.5fr)_repeat(7,minmax(44px,1fr))] items-center gap-1 sm:gap-1.5"
                >
                  <Link
                    href={`/trail-availability?route=${trail.id}&days=7&autoload=1#time-slots`}
                    locale={linkLocale}
                    className="group min-w-0 rounded-lg px-1.5 py-1 transition hover:bg-surface2"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="shrink-0 rounded border border-hairlineStrong bg-surface2 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accentHover">
                        {trail.code}
                      </span>
                      <span className="truncate text-xs font-medium text-ink group-hover:text-accentHover">
                        {trailLabel(trail)}
                      </span>
                    </div>
                  </Link>

                  {trail.days.map(day => {
                    const level = classifyLoad(day.avgPct);
                    const st = CELL_STYLES[level];
                    const isSelected = selected?.trail.id === trail.id && selected?.day.date === day.date;
                    const dayLabel = day.avgPct !== null ? `${day.avgPct}%` :
                      day.error || day.slots?.some(slot => !slot.passed) ? t.noDayData : t.noOpenSlots;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => setSelection({ trailId: trail.id, date: day.date })}
                        className={`relative overflow-hidden rounded-lg border ${st.border} ${st.bg} px-1 py-2 text-center transition ${
                          isSelected ? 'ring-1 ring-accent' : 'hover:border-hairlineStrong'
                        }`}
                        aria-label={`${trail.code} · ${trailLabel(trail)} · ${day.date}: ${dayLabel}`}
                        aria-pressed={isSelected}
                      >
                        <span className={`block font-mono text-[11px] font-semibold tabular-nums leading-none ${st.text}`}>
                          {day.avgPct !== null ? `${day.avgPct}%` : '—'}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute bottom-0 left-0 h-0.5 ${st.bar}`}
                          style={{ width: `${day.avgPct !== null ? Math.max(8, day.avgPct) : 0}%` }}
                        />
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          {selected && selected.day.slots?.length > 0 && (
            <div className="space-y-2 rounded-lg border border-hairline bg-surface2 px-3 py-2.5">
              <h3 className="text-xs font-semibold text-ink">
                {t.slotListLabel} · {selected.trail.code} · {trailLabel(selected.trail)} · {formatDayHeader(selected.day.date, ui.intlLocale).full}
              </h3>
              {selected.day.cached && <p className="text-xs text-inkSubtle">{t.cachedSlotsLabel}</p>}
              <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-6">
                {selected.day.slots.map((slot, index) => (
                  <li key={`${slot.start}-${slot.end}-${index}`} className="rounded border border-hairline px-2 py-1 text-[11px]">
                    <span className="block font-mono tabular-nums text-ink">{slot.start}–{slot.end}</span>
                    <span className="text-inkSubtle">
                      {slot.passed ? t.passedSlotLabel : slot.loadPct === null ? t.noDayData :
                        `${t.slotLoadLabel}: ${new Intl.NumberFormat(ui.intlLocale, { maximumFractionDigits: 1 }).format(slot.loadPct)}%`}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
