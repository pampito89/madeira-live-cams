import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { PopularTrailDayLoad, PopularTrailLoadRow, PopularTrailsLoadPayload } from '../lib/popularTrailsLoad';

type Props = {
  uk: boolean;
  locale: string;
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

function formatDayHeader(dateStr: string, uk: boolean): { weekday: string; dayNum: string; full: string } {
  const d = new Date(`${dateStr}T12:00:00Z`);
  const weekday = new Intl.DateTimeFormat(uk ? 'uk-UA' : 'en-GB', {
    weekday: 'short',
    timeZone: 'Atlantic/Madeira',
  }).format(d);
  const dayNum = dateStr.slice(8, 10);
  const monthNum = dateStr.slice(5, 7);
  return { weekday, dayNum, full: `${weekday} ${dayNum}.${monthNum}` };
}

function pickInitialSelection(payload: PopularTrailsLoadPayload | null | undefined) {
  if (!payload) return null;
  const firstTrail = payload.trails.find(t => t.days.some(d => d.avgPct !== null));
  const firstDay = firstTrail?.days.find(d => d.avgPct !== null);
  return firstTrail && firstDay ? { trail: firstTrail, day: firstDay } : null;
}

export default function PopularTrailsLoadChart({ uk, locale, initialData = null }: Props) {
  const [data, setData] = useState<PopularTrailsLoadPayload | null>(initialData);
  const [loading, setLoading] = useState(!initialData);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<{ trail: PopularTrailLoadRow; day: PopularTrailDayLoad } | null>(() =>
    pickInitialSelection(initialData),
  );

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    fetch('/api/popular-trails-load', { signal: controller.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(new Error('unavailable'))))
      .then((payload: PopularTrailsLoadPayload) => {
        if (!active) return;
        const hasValues = payload.trails.some(t => t.days.some(d => d.avgPct !== null));
        if (hasValues || !initialData) {
          setData(payload);
          setSelected(prev => prev ?? pickInitialSelection(payload));
        }
        setLoading(false);
      })
      .catch(() => {
        if (!active || controller.signal.aborted) return;
        if (!initialData) setFailed(true);
        setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [initialData]);

  return (
    <section className="cockpit-card p-4 sm:p-6 space-y-3.5" aria-labelledby="popular-trails-load-title">
      {/* Header */}
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-accent">
            {uk ? 'SIMplifica · 7 днів · 5 топ-маршрутів' : 'SIMplifica · 7 Days · Top 5 PR Trails'}
          </div>
          <h2 id="popular-trails-load-title" className="mt-1 text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {uk ? 'Завантаженість популярних маршрутів' : '7-Day Load for Top 5 PR Trails'}
          </h2>
        </div>
        <Link
          href="/trail-availability"
          locale={locale}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg border border-hairlineStrong bg-surface2 px-3 py-1.5 text-xs font-medium text-inkMuted transition hover:border-accent/60 hover:text-ink sm:self-center"
        >
          <span>{uk ? 'Усі маршрути і слоти →' : 'All trails & slots →'}</span>
        </Link>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-inkSubtle">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-statusOk" />{uk ? '< 40% · Вільно' : '< 40% · Low'}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />{uk ? '40–74% · Помірно' : '40–74% · Moderate'}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />{uk ? '75–94% · Високе' : '75–94% · Busy'}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />{uk ? '95%+ · Зайнято' : '95%+ · Full'}</span>
        </div>
        <span>{uk ? 'Середня завантаженість слотів за день (нерезиденти)' : 'Average daily slot load (visitors)'}</span>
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
      {!loading && (failed || !data) && (
        <div className="rounded-lg border border-hairline bg-surface2 p-3.5 text-xs text-inkMuted" role="status">
          {uk
            ? 'Дані завантаженості SIMplifica тимчасово недоступні. Перевірте слоти на сторінці завантаженості маршрутів.'
            : 'Live SIMplifica load data is temporarily unavailable. Check individual time slots on the trail availability page.'}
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
                  {selected.trail.code} · {uk ? selected.trail.nameUk : selected.trail.nameEn}
                </span>
                <span className="text-inkSubtle">{formatDayHeader(selected.day.date, uk).full}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs tabular-nums">
                {selected.day.avgPct !== null ? (
                  <>
                    <span className="text-ink">
                      {uk ? 'Середня' : 'Avg'}: <strong className={CELL_STYLES[classifyLoad(selected.day.avgPct)].text}>{selected.day.avgPct}%</strong>
                    </span>
                    {selected.day.peakPct !== null && (
                      <span className="text-inkSubtle">
                        {uk ? 'Пік' : 'Peak'}: {selected.day.peakPct}%
                        {selected.day.peakStart ? ` (${selected.day.peakStart})` : ''}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-inkSubtle">{uk ? 'Немає відкритих слотів' : 'No open slots'}</span>
                )}
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <div className="min-w-[480px] space-y-1.5">
              {/* Day Column Headers */}
              <div className="grid grid-cols-[minmax(125px,1.5fr)_repeat(7,minmax(44px,1fr))] items-center gap-1 sm:gap-1.5 px-1">
                <div className="text-[11px] font-medium text-inkSubtle">
                  {uk ? 'Маршрут' : 'Trail'}
                </div>
                {data.dates.map(date => {
                  const { weekday, dayNum } = formatDayHeader(date, uk);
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
                    locale={locale}
                    className="group min-w-0 rounded-lg px-1.5 py-1 transition hover:bg-surface2"
                  >
                    <div className="flex items-center gap-1.5">
                      <span className="shrink-0 rounded border border-hairlineStrong bg-surface2 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-accentHover">
                        {trail.code}
                      </span>
                      <span className="truncate text-xs font-medium text-ink group-hover:text-accentHover">
                        {uk ? trail.nameUk : trail.nameEn}
                      </span>
                    </div>
                  </Link>

                  {trail.days.map(day => {
                    const level = classifyLoad(day.avgPct);
                    const st = CELL_STYLES[level];
                    const isSelected = selected?.trail.id === trail.id && selected?.day.date === day.date;
                    return (
                      <button
                        key={day.date}
                        type="button"
                        onClick={() => setSelected({ trail, day })}
                        onMouseEnter={() => setSelected({ trail, day })}
                        className={`relative overflow-hidden rounded-lg border ${st.border} ${st.bg} px-1 py-2 text-center transition ${
                          isSelected ? 'ring-1 ring-accent' : 'hover:border-hairlineStrong'
                        }`}
                        aria-label={`${trail.code} ${day.date}: ${day.avgPct !== null ? `${day.avgPct}%` : 'unavailable'}`}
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
        </>
      )}
    </section>
  );
}
