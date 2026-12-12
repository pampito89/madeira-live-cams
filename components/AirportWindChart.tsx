import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { AirportDayForecast, AirportHourForecast, AirportRiskLevel, IpmaWarning } from '../lib/madeiraToday';

type Props = {
  days: AirportDayForecast[];
  hourly: AirportHourForecast[];
  warnings: IpmaWarning[];
  uk: boolean;
};

type ViewMode = 'week' | 'day';

const RISK_STYLES: Record<
  AirportRiskLevel,
  { border: string; bg: string; bar: string; text: string; hex: string; uk: string; en: string; noteUk: string; noteEn: string }
> = {
  ok: {
    border: 'border-statusOk/35',
    bg: 'bg-statusOk/10',
    bar: 'bg-statusOk',
    text: 'text-[#6ee787]',
    hex: '#27a644',
    uk: 'Штатно',
    en: 'Normal',
    noteUk: 'Посадки без затримок',
    noteEn: 'Normal operations',
  },
  mod: {
    border: 'border-amber-400/35',
    bg: 'bg-amber-400/10',
    bar: 'bg-amber-400',
    text: 'text-amber-300',
    hex: '#fbbf24',
    uk: 'Помірно',
    en: 'Moderate',
    noteUk: 'Можливі пориви та кола очікування',
    noteEn: 'Gusts / possible go-arounds',
  },
  hard: {
    border: 'border-orange-500/40',
    bg: 'bg-orange-500/10',
    bar: 'bg-orange-500',
    text: 'text-orange-300',
    hex: '#f97316',
    uk: 'Складно',
    en: 'Difficult',
    noteUk: 'Сильний вітер · ризик затримок',
    noteEn: 'Strong wind · delay risk',
  },
  danger: {
    border: 'border-red-500/50',
    bg: 'bg-red-500/15',
    bar: 'bg-red-500',
    text: 'text-red-300',
    hex: '#ef4444',
    uk: 'Шторм',
    en: 'Severe',
    noteUk: 'Штормові пориви / циклон',
    noteEn: 'Storm / cyclone gusts',
  },
};

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatShortDay(dateStr: string, uk: boolean): { weekday: string; dayNum: string; fullShort: string } {
  const dObj = new Date(`${dateStr}T12:00:00Z`);
  const weekday = new Intl.DateTimeFormat(uk ? 'uk-UA' : 'en-GB', {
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

export default function AirportWindChart({ days, hourly, warnings, uk }: Props) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(() => {
    const idx = days.findIndex(d => d.level === 'danger' || d.level === 'hard');
    return idx >= 0 ? idx : 0;
  });
  const [viewMode, setViewMode] = useState<ViewMode>('week');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [nowSlot, setNowSlot] = useState<{ date: string; hour: number } | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setNowSlot(getMadeiraNowDateHour());
  }, []);

  useEffect(() => {
    const idx = days.findIndex(d => d.level === 'danger' || d.level === 'hard');
    if (idx >= 0) {
      setSelectedDayIdx(prev => (prev >= days.length ? idx : prev));
    }
  }, [days]);

  const safeDayIdx = Math.min(selectedDayIdx, Math.max(0, days.length - 1));
  const selectedDay = days[safeDayIdx] || days[0];
  const hasStormAlert = warnings.length > 0 || days.some(d => d.level === 'danger');

  const unit = uk ? 'км/год' : 'km/h';

  const visiblePoints = useMemo(() => {
    if (viewMode === 'day' && selectedDay) {
      const dayPts = hourly.filter(h => h.date === selectedDay.date);
      if (dayPts.length > 0) return dayPts;
    }
    return hourly;
  }, [hourly, selectedDay, viewMode]);

  // SVG layout constants
  const W = 720;
  const H = 224;
  const padL = 36;
  const padR = 14;
  const padT = 22;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const plotBottom = padT + plotH;

  const maxGustInView = useMemo(() => {
    let m = 0;
    for (const p of visiblePoints) {
      if (p.gustKmh > m) m = p.gustKmh;
    }
    return m;
  }, [visiblePoints]);

  const yMax = Math.max(70, Math.ceil((maxGustInView + 10) / 10) * 10);

  const xForIndex = (idx: number) => {
    if (visiblePoints.length <= 1) return padL;
    return padL + (idx / (visiblePoints.length - 1)) * plotW;
  };
  const yForKmh = (kmh: number) => plotBottom - (Math.min(Math.max(kmh, 0), yMax) / yMax) * plotH;

  const gustLinePath = useMemo(() => {
    if (visiblePoints.length === 0) return '';
    return visiblePoints
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xForIndex(i).toFixed(1)},${yForKmh(p.gustKmh).toFixed(1)}`)
      .join(' ');
  }, [visiblePoints, yMax]);

  const gustAreaPath = useMemo(() => {
    if (visiblePoints.length === 0) return '';
    const firstX = xForIndex(0).toFixed(1);
    const lastX = xForIndex(visiblePoints.length - 1).toFixed(1);
    return `${gustLinePath} L${lastX},${plotBottom.toFixed(1)} L${firstX},${plotBottom.toFixed(1)} Z`;
  }, [gustLinePath, visiblePoints.length]);

  const sustainedLinePath = useMemo(() => {
    if (visiblePoints.length === 0) return '';
    return visiblePoints
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${xForIndex(i).toFixed(1)},${yForKmh(p.windKmh).toFixed(1)}`)
      .join(' ');
  }, [visiblePoints, yMax]);

  // Day ranges in week view
  const daySpans = useMemo(() => {
    if (viewMode !== 'week') return [];
    return days.map((d, dIdx) => {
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
        if (visiblePoints[i].gustKmh > visiblePoints[peakIdx].gustKmh) peakIdx = i;
      }
      return { day: d, dayIdx: dIdx, startIdx, endIdx, peakIdx };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [days, visiblePoints, viewMode]);

  // Overall week peak index
  const globalPeakIdx = useMemo(() => {
    if (visiblePoints.length === 0) return -1;
    let best = 0;
    for (let i = 1; i < visiblePoints.length; i++) {
      if (visiblePoints[i].gustKmh > visiblePoints[best].gustKmh) best = i;
    }
    return best;
  }, [visiblePoints]);

  // Now marker index
  const nowIdx = useMemo(() => {
    if (!nowSlot) return -1;
    return visiblePoints.findIndex(p => p.date === nowSlot.date && p.hour === nowSlot.hour);
  }, [nowSlot, visiblePoints]);

  // Gradient stop offsets (bottom=0 to top=yMax)
  const stop30 = Math.min(1, 30 / yMax);
  const stop45 = Math.min(1, 45 / yMax);
  const stop60 = Math.min(1, 60 / yMax);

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
  const activePointRisk = activePoint ? RISK_STYLES[activePoint.level] : null;
  const selectedDayRisk = selectedDay ? RISK_STYLES[selectedDay.level] : RISK_STYLES.ok;

  const yTicks = [0, 30, 45, 60].concat(yMax >= 80 ? [80] : []);

  const worstDay = useMemo(() => {
    if (days.length === 0) return null;
    return days.reduce((worst, cur) => (cur.windKmh > worst.windKmh ? cur : worst), days[0]);
  }, [days]);

  const maxSustainedWeek = useMemo(() => {
    let m = 0;
    for (const d of days) {
      if (d.sustainedMaxKmh > m) m = d.sustainedMaxKmh;
    }
    return m;
  }, [days]);

  const insuranceRisk: 'high' | 'medium' | 'low' = useMemo(() => {
    if (hasStormAlert || (worstDay && worstDay.windKmh >= 60) || maxSustainedWeek >= 40) return 'high';
    if ((worstDay && worstDay.windKmh >= 45) || maxSustainedWeek >= 32) return 'medium';
    return 'low';
  }, [hasStormAlert, worstDay, maxSustainedWeek]);

  return (
    <section className="cockpit-card p-4 sm:p-5 space-y-3.5">
      {/* Header + View Switcher */}
      <div className="flex flex-col justify-between gap-2.5 sm:flex-row sm:items-center">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-wider text-accent">
            {uk ? 'Аеропорт FNC · 7 днів · по годинах' : 'Madeira Airport (FNC) · 7 Days · Hourly'}
          </div>
          <h2 className="text-base font-semibold text-ink sm:text-lg">
            {uk ? 'Графік вітру та умов для літаків (км/год)' : 'Flight Wind & Gust Forecast (km/h)'}
          </h2>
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
              {uk ? '7 днів' : '7 Days'}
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
              {uk ? '24 год · день' : '24h · Day'}
            </button>
          </div>
        </div>
      </div>

      {/* Flight Diversion & Insurance Risk Verdict */}
      {worstDay && (
        <div
          className={`flex items-start gap-2.5 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
            insuranceRisk === 'high'
              ? 'border-red-500/45 bg-red-500/12 text-red-100'
              : insuranceRisk === 'medium'
                ? 'border-orange-500/40 bg-orange-500/10 text-orange-100'
                : 'border-statusOk/35 bg-statusOk/10 text-[#d1fae5]'
          }`}
        >
          <span className="mt-0.5 shrink-0 text-sm leading-none" aria-hidden="true">
            {insuranceRisk === 'high' ? '✈️' : insuranceRisk === 'medium' ? '⚠️' : '✅'}
          </span>
          <div className="min-w-0">
            {insuranceRisk === 'high' ? (
              uk ? (
                <>
                  <strong>Високий ризик затримок або перенаправлення рейсу</strong> (пориви до{' '}
                  <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span>, середній до{' '}
                  <span className="font-mono font-semibold">{maxSustainedWeek} {unit}</span> · {formatShortDay(worstDay.date, uk).fullShort}).
                  {' '}Якщо летите в ці дні — <strong>варто розглянути страховку або гнучкий тариф</strong>.
                </>
              ) : (
                <>
                  <strong>High delay or diversion risk</strong> (gusts up to{' '}
                  <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span>, sustained{' '}
                  <span className="font-mono font-semibold">{maxSustainedWeek} {unit}</span> · {formatShortDay(worstDay.date, uk).fullShort}).
                  {' '}<strong>Consider flight delay insurance or a flexible ticket.</strong>
                </>
              )
            ) : insuranceRisk === 'medium' ? (
              uk ? (
                <>
                  <strong>Можливі затримки та кола очікування</strong> (пориви до{' '}
                  <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span> · {formatShortDay(worstDay.date, uk).fullShort}).
                  {' '}За короткої стиковки страховка або запас часу не завадять.
                </>
              ) : (
                <>
                  <strong>Possible delays or go-arounds</strong> (gusts up to{' '}
                  <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span> · {formatShortDay(worstDay.date, uk).fullShort}).
                  {' '}Allow extra buffer or consider insurance for tight connections.
                </>
              )
            ) : uk ? (
              <>
                <strong>Ризик скасування посадки низький на 7 днів</strong> (макс. пориви{' '}
                <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span>, середній{' '}
                <span className="font-mono font-semibold">{maxSustainedWeek} {unit}</span>) — додаткова страховка саме через вітер не критична.
              </>
            ) : (
              <>
                <strong>Low diversion risk over the next 7 days</strong> (max gusts{' '}
                <span className="font-mono font-semibold">{worstDay.windKmh} {unit}</span>, sustained{' '}
                <span className="font-mono font-semibold">{maxSustainedWeek} {unit}</span>) — extra wind-related flight insurance is not critical.
              </>
            )}
          </div>
        </div>
      )}

      {/* Legend with explicit km/h thresholds + Gusts vs Sustained separation */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[11px] text-inkSubtle">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-statusOk" />
            {uk ? '< 30 · Штатно' : '< 30 · Normal'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            {uk ? '30–44 · Помірно' : '30–44 · Moderate'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            {uk ? '45–59 · Затримки' : '45–59 · Delays'}
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            {uk ? '60+ · Ризик не сісти' : '60+ · Diversion risk'}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-inkMuted">
            <span className="h-0.5 w-4 rounded-full bg-gradient-to-r from-statusOk via-amber-400 to-red-500" />
            {uk ? 'Пориви (ключові)' : 'Gusts (key)'}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium text-sky-300">
            <span className="h-0.5 w-4 rounded-full bg-sky-400" />
            {uk ? 'Середній вітер' : 'Sustained wind'}
          </span>
        </div>
      </div>

      {/* IPMA / Storm Banner */}
      {warnings.length > 0 && (
        <div className="flex items-center gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          <span className="shrink-0 text-base leading-none" aria-hidden="true">🌀</span>
          <div className="min-w-0">
            <span className="font-semibold text-red-100">
              {uk ? 'Попередження IPMA:' : 'IPMA Warning:'}
            </span>
            {warnings[0]?.text ? <span className="ml-1 text-red-200/85">{warnings[0].text}</span> : null}
          </div>
        </div>
      )}

      {days.length < 7 && (
        <p className="rounded-lg border border-hairline bg-surface2 p-3 text-xs text-inkMuted" role="status">
          {days.length === 0
            ? (uk ? 'Прогноз вітру для FNC тимчасово недоступний.' : 'The FNC wind forecast is temporarily unavailable.')
            : (uk ? 'Прогноз вітру доступний не на всі 7 днів.' : 'Wind forecast data is unavailable for some of the next 7 days.')}
        </p>
      )}

      {/* Live Readout Strip (updates on hover/touch or shows selected day peak) */}
      {(activePoint || selectedDay) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-surface2 px-3 py-2 text-xs">
          {activePoint && activePointRisk ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${activePointRisk.bar}`} />
                <span className="font-semibold text-ink">
                  {formatShortDay(activePoint.date, uk).fullShort} · {pad2(activePoint.hour)}:00
                </span>
                <span className={`font-medium ${activePointRisk.text}`}>
                  {uk ? activePointRisk.uk : activePointRisk.en}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                <span className="text-ink">
                  {uk ? 'Пориви' : 'Gusts'}: <strong className={activePointRisk.text}>{activePoint.gustKmh} {unit}</strong>
                </span>
                <span className="text-inkSubtle">
                  {uk ? 'Вітер' : 'Wind'}: {activePoint.windKmh} {unit}
                </span>
              </div>
            </>
          ) : selectedDay ? (
            <>
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${selectedDayRisk.bar}`} />
                <span className="font-semibold text-ink">
                  {formatShortDay(selectedDay.date, uk).fullShort}
                </span>
                <span className={`font-medium ${selectedDayRisk.text}`}>
                  {uk ? `${selectedDayRisk.uk} · ${selectedDayRisk.noteUk}` : `${selectedDayRisk.en} · ${selectedDayRisk.noteEn}`}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 font-mono text-xs tabular-nums text-inkMuted">
                <span>
                  {uk ? 'Пік' : 'Peak'}: <strong className={selectedDayRisk.text}>{selectedDay.windKmh} {unit}</strong>{' '}
                  <span className="text-inkSubtle">({selectedDay.peakHour})</span>
                </span>
                <span className="text-inkSubtle">
                  {selectedDay.windyWindow
                    ? (uk ? `Вітряно: ${selectedDay.windyWindow}` : `Windy: ${selectedDay.windyWindow}`)
                    : (uk ? 'Спокійно весь день' : 'Calm all day')}
                </span>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Interactive SVG Hourly Wind Chart */}
      {visiblePoints.length > 0 && (
      <div className="relative overflow-hidden rounded-xl border border-hairline bg-[#0b0c0f] px-1 py-2 sm:px-2">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full select-none touch-pan-y"
          role="img"
          aria-label={uk ? 'Погодинний графік вітру в аеропорту Фуншала (FNC) на 7 днів у км/год' : '7-day hourly wind forecast chart for Madeira Airport (FNC) in km/h'}
          onPointerMove={e => handlePointer(e.clientX)}
          onPointerDown={e => handlePointer(e.clientX)}
          onPointerLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="fnc-wind-stroke" gradientUnits="userSpaceOnUse" x1="0" y1={plotBottom} x2="0" y2={padT}>
              <stop offset="0%" stopColor="#27a644" />
              <stop offset={`${(stop30 * 100).toFixed(1)}%`} stopColor="#27a644" />
              <stop offset={`${(stop30 * 100).toFixed(1)}%`} stopColor="#fbbf24" />
              <stop offset={`${(stop45 * 100).toFixed(1)}%`} stopColor="#fbbf24" />
              <stop offset={`${(stop45 * 100).toFixed(1)}%`} stopColor="#f97316" />
              <stop offset={`${(stop60 * 100).toFixed(1)}%`} stopColor="#f97316" />
              <stop offset={`${(stop60 * 100).toFixed(1)}%`} stopColor="#ef4444" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>

            <linearGradient id="fnc-wind-fill" gradientUnits="userSpaceOnUse" x1="0" y1={plotBottom} x2="0" y2={padT}>
              <stop offset="0%" stopColor="#27a644" stopOpacity="0.04" />
              <stop offset={`${(stop30 * 100).toFixed(1)}%`} stopColor="#27a644" stopOpacity="0.16" />
              <stop offset={`${(stop45 * 100).toFixed(1)}%`} stopColor="#fbbf24" stopOpacity="0.22" />
              <stop offset={`${(stop60 * 100).toFixed(1)}%`} stopColor="#f97316" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.34" />
            </linearGradient>
          </defs>

          {/* Subtle Risk Zone Bands */}
          <rect x={padL} y={yForKmh(yMax)} width={plotW} height={Math.max(0, yForKmh(60) - yForKmh(yMax))} fill="#ef4444" fillOpacity="0.055" />
          <rect x={padL} y={yForKmh(60)} width={plotW} height={Math.max(0, yForKmh(45) - yForKmh(60))} fill="#f97316" fillOpacity="0.04" />
          <rect x={padL} y={yForKmh(45)} width={plotW} height={Math.max(0, yForKmh(30) - yForKmh(45))} fill="#fbbf24" fillOpacity="0.03" />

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

          {/* Horizontal Y-Axis Threshold Gridlines */}
          {yTicks.map(val => {
            const y = yForKmh(val);
            const lineColor = val === 60 ? '#ef4444' : val === 45 ? '#f97316' : val === 30 ? '#fbbf24' : '#23252a';
            const lineOpacity = val === 0 ? 0.9 : 0.35;
            return (
              <g key={`y-${val}`}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={lineColor}
                  strokeOpacity={lineOpacity}
                  strokeWidth={val === 0 ? 1 : 0.9}
                  strokeDasharray={val === 0 ? undefined : '3 4'}
                />
                <text
                  x={padL - 6}
                  y={y + 3.5}
                  textAnchor="end"
                  fill={val >= 30 ? lineColor : '#62666d'}
                  fillOpacity={val >= 30 ? 0.85 : 1}
                  fontSize="10"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {val}
                </text>
                {val === 60 && (
                  <text
                    x={W - padR - 4}
                    y={y - 4}
                    textAnchor="end"
                    fill="#f87171"
                    fillOpacity="0.9"
                    fontSize="9"
                    fontWeight="600"
                  >
                    {uk ? '✈️ Ризик не сісти · страховка' : '✈️ Diversion risk · insurance'}
                  </text>
                )}
                {val === 45 && (
                  <text
                    x={W - padR - 4}
                    y={y - 4}
                    textAnchor="end"
                    fill="#fb923c"
                    fillOpacity="0.82"
                    fontSize="9"
                    fontWeight="500"
                  >
                    {uk ? '⚠️ Ризик затримок / кіл' : '⚠️ Delay / go-around risk'}
                  </text>
                )}
              </g>
            );
          })}

          {/* Vertical Day Dividers & Labels (Week Mode) */}
          {viewMode === 'week' &&
            daySpans.map((span, idx) => {
              const xStart = xForIndex(span.startIdx);
              const xMid = (xStart + xForIndex(span.endIdx)) / 2;
              const { weekday, dayNum } = formatShortDay(span.day.date, uk);
              const isSel = span.dayIdx === safeDayIdx;
              return (
                <g key={`div-${span.day.date}`}>
                  {idx > 0 && (
                    <line
                      x1={xStart}
                      y1={padT}
                      x2={xStart}
                      y2={plotBottom}
                      stroke="#23252a"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                    />
                  )}
                  <text
                    x={xMid}
                    y={H - 8}
                    textAnchor="middle"
                    fill={isSel ? '#f7f8f8' : '#8a8f98'}
                    fontWeight={isSel ? '600' : '400'}
                    fontSize="10.5"
                  >
                    {weekday} {dayNum}
                  </text>
                </g>
              );
            })}

          {/* Vertical Hour Dividers & Labels (24h Day Mode) */}
          {viewMode === 'day' &&
            visiblePoints.map((pt, i) => {
              if (pt.hour % 3 !== 0 && i !== visiblePoints.length - 1) return null;
              const x = xForIndex(i);
              return (
                <g key={`hr-${pt.time}`}>
                  <line
                    x1={x}
                    y1={padT}
                    x2={x}
                    y2={plotBottom}
                    stroke="#23252a"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                  <text
                    x={x}
                    y={H - 8}
                    textAnchor="middle"
                    fill="#8a8f98"
                    fontSize="10"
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
              <line
                x1={xForIndex(nowIdx)}
                y1={padT}
                x2={xForIndex(nowIdx)}
                y2={plotBottom}
                stroke="#828fff"
                strokeWidth="1.2"
                strokeDasharray="3 2"
                strokeOpacity="0.85"
              />
              <text
                x={Math.min(W - padR - 18, Math.max(padL + 16, xForIndex(nowIdx)))}
                y={padT - 6}
                textAnchor="middle"
                fill="#828fff"
                fontSize="9.5"
                fontWeight="600"
              >
                {uk ? 'Зараз' : 'Now'}
              </text>
            </g>
          )}

          {/* Area & Curves */}
          {gustAreaPath && <path d={gustAreaPath} fill="url(#fnc-wind-fill)" />}
          {sustainedLinePath && (
            <path
              d={sustainedLinePath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.75"
              strokeOpacity="0.92"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}
          {gustLinePath && (
            <path
              d={gustLinePath}
              fill="none"
              stroke="url(#fnc-wind-stroke)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          )}

          {/* Peak Markers (Week Mode: elevated day peaks + weekly max, deduplicated when close across midnight) */}
          {viewMode === 'week' && (() => {
            const candidates = daySpans
              .map(span => {
                const pt = visiblePoints[span.peakIdx];
                if (!pt) return null;
                const isGlobalMax = span.peakIdx === globalPeakIdx;
                if (!isGlobalMax && pt.gustKmh < 30) return null;
                return { span, pt, isGlobalMax, cx: xForIndex(span.peakIdx), cy: yForKmh(pt.gustKmh) };
              })
              .filter((x): x is NonNullable<typeof x> => x !== null)
              .sort((a, b) => b.pt.gustKmh - a.pt.gustKmh || a.span.peakIdx - b.span.peakIdx);

            const kept: typeof candidates = [];
            for (const c of candidates) {
              if (kept.every(k => Math.abs(k.cx - c.cx) >= 26)) {
                kept.push(c);
              }
            }

            return kept.map(({ span, pt, isGlobalMax, cx, cy }) => {
              const st = RISK_STYLES[pt.level];
              return (
                <g key={`pk-${span.day.date}`}>
                  <circle cx={cx} cy={cy} r={isGlobalMax ? 4 : 3} fill={st.hex} stroke="#0b0c0f" strokeWidth="1.5" />
                  <text
                    x={Math.min(W - padR - 14, Math.max(padL + 14, cx))}
                    y={Math.max(padT + 10, cy - 7)}
                    textAnchor="middle"
                    fill={st.hex}
                    fontSize={isGlobalMax ? '10.5' : '9.5'}
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {pt.gustKmh}
                  </text>
                </g>
              );
            });
          })()}

          {/* Peak Marker (24h Day Mode) */}
          {viewMode === 'day' && globalPeakIdx >= 0 && visiblePoints[globalPeakIdx] && (() => {
            const pt = visiblePoints[globalPeakIdx];
            const cx = xForIndex(globalPeakIdx);
            const cy = yForKmh(pt.gustKmh);
            const st = RISK_STYLES[pt.level];
            return (
              <g>
                <circle cx={cx} cy={cy} r="4.5" fill={st.hex} stroke="#0b0c0f" strokeWidth="1.5" />
                <text
                  x={Math.min(W - padR - 22, Math.max(padL + 22, cx))}
                  y={Math.max(padT + 10, cy - 8)}
                  textAnchor="middle"
                  fill={st.hex}
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {pt.gustKmh} {uk ? 'км/г' : 'km/h'}
                </text>
              </g>
            );
          })()}

          {/* Interactive Hover/Touch Crosshair */}
          {hoveredIdx !== null && activePoint && activePointRisk && (
            <g>
              <line
                x1={xForIndex(hoveredIdx)}
                y1={padT}
                x2={xForIndex(hoveredIdx)}
                y2={plotBottom}
                stroke="#d0d6e0"
                strokeWidth="1"
                strokeOpacity="0.6"
              />
              <circle
                cx={xForIndex(hoveredIdx)}
                cy={yForKmh(activePoint.windKmh)}
                r="3.5"
                fill="#38bdf8"
                stroke="#0b0c0f"
                strokeWidth="1.5"
              />
              <circle
                cx={xForIndex(hoveredIdx)}
                cy={yForKmh(activePoint.gustKmh)}
                r="4.5"
                fill={activePointRisk.hex}
                stroke="#f7f8f8"
                strokeWidth="1.5"
              />
            </g>
          )}
        </svg>
      </div>
      )}

      {/* 7-Day Compact Selector Strip (all in km/h) */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 empty:hidden">
        {days.map((day, idx) => {
          const st = RISK_STYLES[day.level];
          const { weekday, dayNum } = formatShortDay(day.date, uk);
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
              <span className={`font-mono text-[10px] font-semibold leading-none sm:text-xs ${st.text}`}>
                {day.windKmh}
                <span className="hidden sm:inline"> {uk ? 'км/г' : 'km/h'}</span>
              </span>
              <span className="hidden font-mono text-[10px] leading-none text-inkSubtle sm:inline">
                {day.peakHour}
              </span>
            </button>
          );
        })}
      </div>

      {visiblePoints.length > 0 && (
        <p className="text-[11px] text-inkSubtle">
          {uk
            ? 'Наведіть або торкніться графіка, щоб побачити швидкість вітру та поривів у конкретну годину. Натисніть «24 год · день», щоб детально роздивитися обраний день.'
            : 'Hover or tap the chart to inspect hourly wind and gusts. Switch to “24h · Day” to zoom into any selected day.'}
        </p>
      )}
    </section>
  );
}
