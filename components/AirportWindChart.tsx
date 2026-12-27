import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import type { AirportDayForecast, AirportHourForecast, AirportRiskLevel, IpmaWarning } from '../lib/madeiraToday';
import { formatCompass } from '../lib/lpmaWindLimits';
import type { Locale } from '../lib/i18n/config';
import { localizeIpmaWarning, pickPrimaryIpmaWarning } from '../lib/i18n/ipmaWarnings';
import { madeiraTodayUi } from '../lib/i18n/madeiraTodayUi';

type Props = {
  days: AirportDayForecast[];
  hourly: AirportHourForecast[];
  warnings: IpmaWarning[];
  locale: Locale;
  linkLocale?: Locale;
};

type ViewMode = 'week' | 'day';

const RISK_STYLES: Record<
  AirportRiskLevel,
  { border: string; bg: string; bar: string; text: string; hex: string }
> = {
  ok: { border: 'border-statusOk/35', bg: 'bg-statusOk/10', bar: 'bg-statusOk', text: 'text-[#6ee787]', hex: '#27a644' },
  mod: { border: 'border-amber-400/35', bg: 'bg-amber-400/10', bar: 'bg-amber-400', text: 'text-amber-300', hex: '#fbbf24' },
  hard: { border: 'border-orange-500/40', bg: 'bg-orange-500/10', bar: 'bg-orange-500', text: 'text-orange-300', hex: '#f97316' },
  danger: { border: 'border-red-500/50', bg: 'bg-red-500/15', bar: 'bg-red-500', text: 'text-red-300', hex: '#ef4444' },
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatShortDay(dateStr: string, intlLocale: string): { weekday: string; dayNum: string; fullShort: string } {
  const dObj = new Date(`${dateStr}T12:00:00Z`);
  const weekday = new Intl.DateTimeFormat(intlLocale, {
    weekday: 'short',
    timeZone: 'Atlantic/Madeira',
  }).format(dObj);
  const dayNum = dateStr.slice(8, 10);
  const monthNum = dateStr.slice(5, 7);
  return { weekday, dayNum, fullShort: `${weekday} ${dayNum}.${monthNum}` };
}

function getMadeiraNowDateHour(): { date: string; hour: number } | null {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hour12: false,
      timeZone: 'Atlantic/Madeira',
    }).formatToParts(now);
    const get = (t: string) => parts.find(p => p.type === t)?.value ?? '';
    const hourRaw = Number.parseInt(get('hour'), 10);
    return {
      date: `${get('year')}-${get('month')}-${get('day')}`,
      hour: Number.isFinite(hourRaw) ? hourRaw % 24 : 12,
    };
  } catch {
    return null;
  }
}

function isMoreCritical(a: AirportHourForecast, b: AirportHourForecast): boolean {
  if (a.limitRatio !== b.limitRatio) return a.limitRatio > b.limitRatio;
  return a.gustKmh > b.gustKmh;
}

/** Normalized runway load percentage (100 = official LPMA landing limit for that wind direction). */
function riskPct(pt: Pick<AirportHourForecast, 'limitRatio' | 'level'>): number {
  const raw = Math.round(Math.max(0, pt.limitRatio) * 100);
  if (pt.level === 'danger') return Math.max(100, raw);
  return raw;
}

function WindDirArrow({ deg }: { deg: number | null }) {
  if (deg === null) return null;
  const compass = formatCompass(deg);
  return (
    <span className="inline-flex items-center gap-1 text-inkSubtle">
      <svg
        width="10"
        height="10"
        viewBox="0 0 12 12"
        className="shrink-0"
        style={{ transform: `rotate(${(deg + 180) % 360}deg)` }}
        aria-hidden="true"
      >
        <path d="M6 1.5L9.2 9.8L6 8L2.8 9.8L6 1.5Z" fill="currentColor" />
      </svg>
      <span>{compass}</span>
    </span>
  );
}

export default function AirportWindChart({ days, hourly, warnings, locale, linkLocale }: Props) {
  const ui = madeiraTodayUi[locale];
  const t = ui.airport;

  const [selectedDayIdx, setSelectedDayIdx] = useState(() => {
    const idx = days.findIndex(d => d.level === 'danger' || d.level === 'hard');
    return idx >= 0 ? idx : 0;
  });
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [nowSlot, setNowSlot] = useState<{ date: string; hour: number } | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setNowSlot(getMadeiraNowDateHour());
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const idx = days.findIndex(d => d.level === 'danger' || d.level === 'hard');
    if (idx >= 0) {
      setSelectedDayIdx(prev => (prev >= days.length ? idx : prev));
    }
  }, [days]);

  const safeDayIdx = Math.min(selectedDayIdx, Math.max(0, days.length - 1));
  const selectedDay = days[safeDayIdx] || days[0];

  const visiblePoints = useMemo(() => {
    if (viewMode === 'day' && selectedDay) {
      const dayPts = hourly.filter(h => h.date === selectedDay.date);
      if (dayPts.length > 0) return dayPts;
    }
    return hourly;
  }, [hourly, selectedDay, viewMode]);

  // SVG layout constants (compact viewBox on mobile keeps labels readable)
  const W = isMobile ? 390 : 720;
  const H = isMobile ? 204 : 212;
  const padL = isMobile ? 36 : 42;
  const padR = isMobile ? 10 : 14;
  const padT = isMobile ? 22 : 20;
  const padB = isMobile ? 28 : 26;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const plotBottom = padT + plotH;

  const maxPctInView = useMemo(() => {
    let m = 0;
    for (const p of visiblePoints) {
      const v = riskPct(p);
      if (v > m) m = v;
    }
    return m;
  }, [visiblePoints]);

  // Always show above the 100% landing limit line so danger spikes are obvious
  const yMax = Math.max(125, Math.ceil((maxPctInView + 15) / 25) * 25);

  const xForIndex = (idx: number) => {
    if (visiblePoints.length <= 1) return padL;
    return padL + (idx / (visiblePoints.length - 1)) * plotW;
  };
  const yForPct = (pct: number) => plotBottom - (Math.min(Math.max(pct, 0), yMax) / yMax) * plotH;

  const riskLinePath = useMemo(() => {
    if (visiblePoints.length === 0) return '';
    return visiblePoints
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xForIndex(i).toFixed(1)},${yForPct(riskPct(p)).toFixed(1)}`)
      .join(' ');
  }, [visiblePoints, yMax, W, H]);

  const riskAreaPath = useMemo(() => {
    if (visiblePoints.length === 0) return '';
    const firstX = xForIndex(0).toFixed(1);
    const lastX = xForIndex(visiblePoints.length - 1).toFixed(1);
    return `${riskLinePath} L${lastX},${plotBottom.toFixed(1)} L${firstX},${plotBottom.toFixed(1)} Z`;
  }, [riskLinePath, visiblePoints.length, W, H]);

  // Vertical gradient anchored to the exact landing-limit thresholds (70% / 85% / 100%)
  const stopMod = Math.min(1, 70 / yMax);
  const stopHard = Math.min(1, 85 / yMax);
  const stopDanger = Math.min(1, 100 / yMax);

  const daySpans = useMemo(() => {
    if (viewMode !== 'week') return [];
    return days
      .map((d, dIdx) => {
        const startIdx = visiblePoints.findIndex(p => p.date === d.date);
        let endIdx = -1;
        for (let i = visiblePoints.length - 1; i >= 0; i--) {
          if (visiblePoints[i].date === d.date) {
            endIdx = i;
            break;
          }
        }
        if (startIdx < 0 || endIdx < 0) return null;
        let peakIdx = startIdx;
        for (let i = startIdx; i <= endIdx; i++) {
          if (isMoreCritical(visiblePoints[i], visiblePoints[peakIdx])) peakIdx = i;
        }
        return { day: d, dayIdx: dIdx, startIdx, endIdx, peakIdx };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [days, visiblePoints, viewMode]);

  const globalPeakIdx = useMemo(() => {
    if (visiblePoints.length === 0) return -1;
    let best = 0;
    for (let i = 1; i < visiblePoints.length; i++) {
      if (isMoreCritical(visiblePoints[i], visiblePoints[best])) best = i;
    }
    return best;
  }, [visiblePoints]);

  const nowIdx = useMemo(() => {
    if (!nowSlot) return -1;
    return visiblePoints.findIndex(p => p.date === nowSlot.date && p.hour === nowSlot.hour);
  }, [nowSlot, visiblePoints]);

  const handlePointer = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || visiblePoints.length === 0) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const relX = ((clientX - rect.left) / rect.width) * W;
    const clamped = Math.max(padL, Math.min(W - padR, relX));
    const ratio = (clamped - padL) / plotW;
    const idx = Math.round(ratio * (visiblePoints.length - 1));
    setHoveredIdx(Math.max(0, Math.min(visiblePoints.length - 1, idx)));
  };

  const activePoint = hoveredIdx !== null ? visiblePoints[hoveredIdx] : null;
  const activePointStyle = activePoint ? RISK_STYLES[activePoint.level] : null;
  const activePointCopy = activePoint ? t.risks[activePoint.level] : null;
  const selectedDayStyle = selectedDay ? RISK_STYLES[selectedDay.level] : RISK_STYLES.ok;
  const selectedDayCopy = selectedDay ? t.risks[selectedDay.level] : t.risks.ok;

  const limitY = yForPct(100);

  return (
    <section id="airport-wind" className="scroll-mt-20 space-y-3.5">
      {/* Header + View Switcher */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-accent">{t.eyebrow}</div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">{t.title}</h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
          <div className="inline-flex rounded-lg border border-hairlineStrong bg-surface2 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setViewMode('week');
                setHoveredIdx(null);
              }}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === 'week' ? 'bg-accent text-white shadow-sm' : 'text-inkSubtle hover:text-ink'
              }`}
            >
              {t.weekBtn}
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('day');
                setHoveredIdx(null);
              }}
              className={`rounded-md px-2.5 py-1 font-medium transition ${
                viewMode === 'day' ? 'bg-accent text-white shadow-sm' : 'text-inkSubtle hover:text-ink'
              }`}
            >
              {t.dayBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Simple 4-state legend (desktop/tablet) */}
      <div className="hidden flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-inkSubtle sm:flex">
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-statusOk" />{t.legendNormal}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-400" />{t.legendMod}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-orange-500" />{t.legendDelays}</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-500" />{t.legendDiversion}</span>
      </div>

      {/* IPMA / Storm Banner */}
      {(() => {
        const primaryWarning = pickPrimaryIpmaWarning(warnings);
        if (!primaryWarning) return null;
        const localized = localizeIpmaWarning(primaryWarning, locale);
        const tone =
          localized.severity === 'red'
            ? { box: 'border-red-500/40 bg-red-500/10 text-red-200', title: 'text-red-100', desc: 'text-red-200/90' }
            : localized.severity === 'orange'
              ? { box: 'border-orange-500/40 bg-orange-500/10 text-orange-200', title: 'text-orange-100', desc: 'text-orange-200/90' }
              : { box: 'border-amber-400/35 bg-amber-400/10 text-amber-100', title: 'text-amber-100', desc: 'text-amber-200/90' };
        const metaParts = [localized.levelLabel, localized.areaLabel].filter(Boolean).join(' · ');
        return (
          <div className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs ${tone.box}`}>
            <span className="mt-0.5 shrink-0 text-sm leading-none" aria-hidden="true">⚠️</span>
            <div className="min-w-0 leading-relaxed">
              <span className={`font-semibold ${tone.title}`}>
                {t.ipmaWarning.replace(/\s*:$/, '')}
                {metaParts ? ` (${metaParts})` : ''}:
              </span>{' '}
              <span className={tone.desc}>{localized.description}</span>
            </div>
          </div>
        );
      })()}

      {days.length < 7 && (
        <p className="rounded-lg border border-hairline bg-surface2 p-3 text-xs text-inkMuted" role="status">
          {days.length === 0 ? t.unavailableAll : t.unavailableSome}
        </p>
      )}

      {/* Clear Verdict Readout Strip */}
      {(activePoint || selectedDay) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-surface2 px-3 py-2 text-xs">
          {activePoint && activePointStyle && activePointCopy ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${activePointStyle.bar}`} />
                <span className="font-semibold text-ink">
                  {formatShortDay(activePoint.date, ui.intlLocale).fullShort} · {pad2(activePoint.hour)}:00
                </span>
                <span className={`font-medium ${activePointStyle.text}`}>
                  {activePointCopy.label} · {activePointCopy.note}
                </span>
              </div>
              <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums text-inkMuted">
                <span>
                  {t.gustsLabel}: <strong className={activePointStyle.text}>{activePoint.gustKmh} {ui.kmh}</strong>
                </span>
                <WindDirArrow deg={activePoint.windDirMagDeg} />
              </div>
            </>
          ) : selectedDay ? (
            <>
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${selectedDayStyle.bar}`} />
                <span className="font-semibold text-ink">
                  {formatShortDay(selectedDay.date, ui.intlLocale).fullShort}
                </span>
                <span className={`font-medium ${selectedDayStyle.text}`}>
                  {selectedDayCopy.label} · {selectedDayCopy.note}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs tabular-nums text-inkMuted">
                <span>
                  {t.peakLabel}: <strong className={selectedDayStyle.text}>{selectedDay.windKmh} {ui.kmh}</strong>{' '}
                  <span className="text-inkSubtle">({selectedDay.peakHour})</span>
                </span>
                <span>
                  {`${t.runwayLimitKey}: ${Math.round(selectedDay.peakLimitRatio * 100)}%`}
                </span>
                <WindDirArrow deg={selectedDay.peakWindDirMagDeg} />
                <span className="text-inkSubtle">
                  {selectedDay.windyWindow ? `${t.windyPrefix} ${selectedDay.windyWindow}` : t.calmAllDay}
                </span>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Simplified Single-Curve Landing Risk SVG Chart */}
      {visiblePoints.length > 0 && (
        <div className="relative -mx-4 overflow-hidden border-y border-hairline bg-[#0b0c0f] py-2 sm:mx-0 sm:rounded-xl sm:border sm:px-2">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            className="block h-auto w-full select-none touch-pan-y"
            role="img"
            aria-label={t.chartAria}
            onPointerMove={e => handlePointer(e.clientX)}
            onPointerDown={e => handlePointer(e.clientX)}
            onPointerLeave={() => setHoveredIdx(null)}
          >
            <defs>
              <linearGradient id="fnc-risk-stroke" gradientUnits="userSpaceOnUse" x1="0" y1={plotBottom} x2="0" y2={padT}>
                <stop offset="0%" stopColor="#27a644" />
                <stop offset={`${(stopMod * 100).toFixed(1)}%`} stopColor="#27a644" />
                <stop offset={`${(stopMod * 100).toFixed(1)}%`} stopColor="#fbbf24" />
                <stop offset={`${(stopHard * 100).toFixed(1)}%`} stopColor="#fbbf24" />
                <stop offset={`${(stopHard * 100).toFixed(1)}%`} stopColor="#f97316" />
                <stop offset={`${(stopDanger * 100).toFixed(1)}%`} stopColor="#f97316" />
                <stop offset={`${(stopDanger * 100).toFixed(1)}%`} stopColor="#ef4444" />
                <stop offset="100%" stopColor="#ef4444" />
              </linearGradient>

              <linearGradient id="fnc-risk-fill" gradientUnits="userSpaceOnUse" x1="0" y1={plotBottom} x2="0" y2={padT}>
                <stop offset="0%" stopColor="#27a644" stopOpacity="0.04" />
                <stop offset={`${(stopMod * 100).toFixed(1)}%`} stopColor="#27a644" stopOpacity="0.16" />
                <stop offset={`${(stopHard * 100).toFixed(1)}%`} stopColor="#fbbf24" stopOpacity="0.22" />
                <stop offset={`${(stopDanger * 100).toFixed(1)}%`} stopColor="#f97316" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ef4444" stopOpacity="0.34" />
              </linearGradient>
            </defs>

            {/* Danger Zone Tint Above the 100% Landing Limit */}
            <rect
              x={padL}
              y={padT}
              width={plotW}
              height={Math.max(0, limitY - padT)}
              fill="#ef4444"
              fillOpacity="0.08"
            />

            {/* Selected Day Highlight Band in Week Mode */}
            {viewMode === 'week' &&
              daySpans.map(span => {
                if (span.dayIdx !== safeDayIdx) return null;
                const x1 = xForIndex(span.startIdx);
                const x2 = xForIndex(span.endIdx);
                return (
                  <g key={`sel-${span.day.date}`}>
                    <rect x={x1} y={padT} width={Math.max(4, x2 - x1)} height={plotH} fill="#5e6ad2" fillOpacity="0.10" />
                    <line x1={x1} y1={padT} x2={x2} y2={padT} stroke="#5e6ad2" strokeWidth="1.5" strokeOpacity="0.8" />
                  </g>
                );
              })}

            {/* Minimal Horizontal Reference Lines: 0%, 50%, and 100% (Landing Limit) */}
            <line x1={padL} y1={plotBottom} x2={W - padR} y2={plotBottom} stroke="#23252a" strokeWidth="1" />
            <line x1={padL} y1={yForPct(50)} x2={W - padR} y2={yForPct(50)} stroke="#23252a" strokeWidth="0.8" strokeDasharray="3 4" />
            <text
              x={padL - 5}
              y={yForPct(50) + 4}
              textAnchor="end"
              fill="#6b7280"
              fontSize={isMobile ? '11' : '10.5'}
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              50%
            </text>

            {/* The Single Clear Landing Limit Line (100%) */}
            <line
              x1={padL}
              y1={limitY}
              x2={W - padR}
              y2={limitY}
              stroke="#ef4444"
              strokeOpacity="0.7"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            <text
              x={padL - 5}
              y={limitY + 4}
              textAnchor="end"
              fill="#f87171"
              fontSize={isMobile ? '11' : '10.5'}
              fontWeight="600"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              100%
            </text>
            <text
              x={W - padR - 4}
              y={limitY - 5}
              textAnchor="end"
              fill="#f87171"
              fillOpacity="0.9"
              fontSize={isMobile ? '11' : '10.5'}
              fontWeight="600"
            >
              {t.runwayLimitKey}
            </text>

            {/* Vertical Day Dividers & Labels (Week Mode) */}
            {viewMode === 'week' &&
              daySpans.map((span, idx) => {
                const xStart = xForIndex(span.startIdx);
                const xMid = (xStart + xForIndex(span.endIdx)) / 2;
                const { weekday, dayNum } = formatShortDay(span.day.date, ui.intlLocale);
                const isSel = span.dayIdx === safeDayIdx;
                return (
                  <g key={`div-${span.day.date}`}>
                    {idx > 0 && (
                      <line x1={xStart} y1={padT} x2={xStart} y2={plotBottom} stroke="#23252a" strokeWidth="1" strokeDasharray="2 3" />
                    )}
                    <text
                      x={xMid}
                      y={H - 8}
                      textAnchor="middle"
                      fill={isSel ? '#f7f8f8' : '#a0a6b1'}
                      fontWeight={isSel ? '700' : '500'}
                      fontSize={isMobile ? '12' : '11'}
                    >
                      {weekday} {dayNum}
                    </text>
                  </g>
                );
              })}

            {/* Vertical Hour Dividers & Labels (24h Day Mode) */}
            {viewMode === 'day' &&
              visiblePoints.map((pt, i) => {
                const step = isMobile ? 4 : 3;
                if (pt.hour % step !== 0 && i !== visiblePoints.length - 1) return null;
                const x = xForIndex(i);
                return (
                  <g key={`hr-${pt.time}`}>
                    <line x1={x} y1={padT} x2={x} y2={plotBottom} stroke="#23252a" strokeWidth="1" strokeDasharray="2 3" />
                    <text
                      x={x}
                      y={H - 8}
                      textAnchor="middle"
                      fill="#a0a6b1"
                      fontSize={isMobile ? '12' : '11'}
                      fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    >
                      {pad2(pt.hour)}:00
                    </text>
                  </g>
                );
              })}

            {/* "Now" Vertical Indicator */}
            {nowIdx >= 0 && (
              <g>
                <line x1={xForIndex(nowIdx)} y1={padT} x2={xForIndex(nowIdx)} y2={plotBottom} stroke="#828fff" strokeWidth="1.4" strokeDasharray="3 2" strokeOpacity="0.85" />
                <text
                  x={Math.min(W - padR - 22, Math.max(padL + 20, xForIndex(nowIdx)))}
                  y={padT - 6}
                  textAnchor="middle"
                  fill="#9ca6ff"
                  fontSize={isMobile ? '11.5' : '10.5'}
                  fontWeight="600"
                >
                  {t.nowLabel}
                </text>
              </g>
            )}

            {/* Single Clean Risk Area & Curve */}
            {riskAreaPath && <path d={riskAreaPath} fill="url(#fnc-risk-fill)" />}
            {riskLinePath && (
              <path
                d={riskLinePath}
                fill="none"
                stroke="url(#fnc-risk-stroke)"
                strokeWidth={isMobile ? '2.6' : '2.3'}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}

            {/* Clean Peak Dots (only for elevated days in Week Mode, no cluttering numbers) */}
            {viewMode === 'week' &&
              daySpans.map(span => {
                const pt = visiblePoints[span.peakIdx];
                if (!pt || pt.level === 'ok') return null;
                const st = RISK_STYLES[pt.level];
                const cx = xForIndex(span.peakIdx);
                const cy = yForPct(riskPct(pt));
                const isDanger = pt.level === 'danger' || pt.level === 'hard';
                return (
                  <circle
                    key={`pk-${span.day.date}`}
                    cx={cx}
                    cy={cy}
                    r={isDanger ? 4.2 : 3.2}
                    fill={st.hex}
                    stroke="#0b0c0f"
                    strokeWidth="1.5"
                  />
                );
              })}

            {/* Peak Dot (24h Day Mode) */}
            {viewMode === 'day' && globalPeakIdx >= 0 && visiblePoints[globalPeakIdx] && (() => {
              const pt = visiblePoints[globalPeakIdx];
              const cx = xForIndex(globalPeakIdx);
              const cy = yForPct(riskPct(pt));
              const st = RISK_STYLES[pt.level];
              return (
                <circle cx={cx} cy={cy} r="4.5" fill={st.hex} stroke="#0b0c0f" strokeWidth="1.5" />
              );
            })()}

            {/* Interactive Hover/Touch Crosshair */}
            {hoveredIdx !== null && activePoint && activePointStyle && (
              <g>
                <line x1={xForIndex(hoveredIdx)} y1={padT} x2={xForIndex(hoveredIdx)} y2={plotBottom} stroke="#d0d6e0" strokeWidth="1" strokeOpacity="0.6" />
                <circle cx={xForIndex(hoveredIdx)} cy={yForPct(riskPct(activePoint))} r="5" fill={activePointStyle.hex} stroke="#f7f8f8" strokeWidth="1.5" />
              </g>
            )}
          </svg>
        </div>
      )}

      {/* 7-Day Compact Selector Strip */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 empty:hidden">
        {days.map((day, idx) => {
          const st = RISK_STYLES[day.level];
          const dayCopy = t.risks[day.level];
          const { weekday, dayNum } = formatShortDay(day.date, ui.intlLocale);
          const active = idx === safeDayIdx ? 'ring-1 ring-accent' : 'opacity-85 hover:opacity-100';
          return (
            <button
              key={day.date}
              type="button"
              onClick={() => {
                setSelectedDayIdx(idx);
                setHoveredIdx(null);
              }}
              className={`flex flex-col items-center gap-1 rounded-lg border ${st.border} ${st.bg} ${active} px-1 py-2 text-center transition`}
            >
              <span className="text-[10px] leading-none text-inkSubtle">{weekday}</span>
              <span className="text-xs font-semibold leading-none text-ink">{dayNum}</span>
              <span className={`my-0.5 h-1.5 w-5 rounded-full sm:w-8 ${st.bar}`} />
              <span className={`truncate max-w-full text-[10px] font-semibold leading-none sm:text-[11px] ${st.text}`}>
                <span className="sm:hidden">{day.windKmh}</span>
                <span className="hidden sm:inline">{dayCopy.label}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Simple mobile legend + 1-line human explanation */}
      <div className="space-y-2 text-[11px] text-inkSubtle">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 sm:hidden">
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-statusOk" />{t.legendNormal}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />{t.legendMod}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />{t.legendDelays}</span>
          <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />{t.legendDiversion}</span>
        </div>
        <p className="leading-relaxed">
          {t.hint}{' '}
          <Link
            href="/cameras/madeira-airport"
            locale={linkLocale ?? locale}
            className="font-medium text-accent underline decoration-accent/40 underline-offset-2 transition hover:text-accentHover"
          >
            {t.runwayCamAnchor}
          </Link>
        </p>
      </div>
    </section>
  );
}
