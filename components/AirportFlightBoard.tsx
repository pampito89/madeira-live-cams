import { useEffect, useRef, useState } from 'react';
import type { FlightSnapshot } from '../lib/aviationstack';
import type { FlightDirection } from '../lib/airportFlights';
import { remainingToday, flightSearchKey } from '../lib/todayFlights';
import { boardNeedsRefresh, flightNeedsReview } from '../lib/flightFreshness';
import { airportFlightText } from '../lib/i18n/airportFlights';
import { flightSnapshotText } from '../lib/i18n/flightSnapshot';
import type { Locale } from '../lib/i18n/config';
export default function AirportFlightBoard({ locale }: { locale: Locale }) {
  const text = airportFlightText(locale);
  const copy = flightSnapshotText(locale);
  const [data, setData] = useState<FlightSnapshot | null>(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [now, setNow] = useState(0);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => { const controller = active.current; active.current = null; controller?.abort(); }, []);
  useEffect(() => {
    if (!data) return;
    const tick = () => setNow(Date.now());
    const timer = window.setInterval(tick, 60_000);
    document.addEventListener('visibilitychange', tick);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', tick); };
  }, [data]);
  async function load() {
    if (active.current) return;
    const controller = new AbortController();
    active.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 60_000);
    setLoading(true); setFailed(false);
    try {
      const response = await fetch('/api/airport-flights', { method: 'POST', signal: controller.signal });
      if (!response.ok) throw new Error('Unavailable');
      const result: FlightSnapshot = await response.json();
      if (!Array.isArray(result.arrivals) || !Array.isArray(result.departures) || !Number.isFinite(Date.parse(result.fetchedAt))) throw new Error('Invalid data');
      if (active.current === controller) { setData(result); setNow(Date.now()); }
    } catch { if (active.current === controller) { setFailed(true); setData(null); } }
    finally { window.clearTimeout(timeout); if (active.current === controller) { active.current = null; setLoading(false); } }
  }
  const format = (value: string | null) => value ? new Intl.DateTimeFormat(locale, { timeZone: 'Atlantic/Madeira', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date(value)) : '—';
  const search = flightSearchKey(query);
  return <section id="airport-flights" aria-labelledby="airport-flights-heading" className="mt-5 min-w-0 rounded-xl border border-hairline bg-surface1 p-3 shadow-sm sm:p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div><h2 id="airport-flights-heading" className="text-lg font-semibold text-ink">{text.heading}</h2><p className="text-xs text-inkSubtle">{copy.today}</p></div>
      <button type="button" onClick={() => void load()} disabled={loading} className="min-h-11 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accentHover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ocean disabled:opacity-60">{loading ? text.loading : data ? text.refresh : copy.show}</button>
    </div>
    <div role="status" aria-live="polite" className="mt-1 text-xs text-inkSubtle">{failed ? text.unavailable : data ? `${text.fetched}: ${format(data.fetchedAt)}${boardNeedsRefresh(data.fetchedAt, now) ? ` · ${copy.refreshNeeded}` : ''}` : ''}</div>
    {data ? <>
      <label className="mt-2 block"><span className="sr-only">{text.search}</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={text.search} className="min-h-11 w-full rounded-lg border border-hairlineStrong px-3 text-base text-ink focus:border-accent" /></label>
      <div className="mt-3 grid min-w-0 gap-3 lg:grid-cols-2">
        {(['arrivals', 'departures'] as FlightDirection[]).map(direction => {
          const flights = remainingToday(data[direction], now)
            .filter(flight => !search || flightSearchKey(flight.number).includes(search))
            .sort((a, b) => Number(flightNeedsReview(a, data.fetchedAt, now)) - Number(flightNeedsReview(b, data.fetchedAt, now)));
          return <section id={`fnc-${direction}`} key={direction} aria-labelledby={`fnc-${direction}-heading`} className="min-w-0 scroll-mt-24 overflow-hidden rounded-lg border border-hairline">
            <h3 id={`fnc-${direction}-heading`} className="bg-surface2 px-2.5 py-1.5 text-sm font-semibold text-ink">{direction === 'arrivals' ? '↘ ' : '↗ '}{text[direction]} <span className="text-xs font-normal text-inkSubtle">({flights.length})</span></h3>
            <div role="region" aria-label={text[direction]} tabIndex={0} className="max-h-80 overflow-y-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean">
              {flights.length ? <ul className="divide-y divide-slate-100">{flights.map((flight, index) => {
                const unconfirmed = flightNeedsReview(flight, data.fetchedAt, now);
                return <li key={`${flight.number}:${flight.scheduled}:${index}`} className="px-2.5 py-1.5">
                  <div className="grid grid-cols-[2.75rem,minmax(0,1fr)] items-start gap-x-2 text-xs leading-4">
                    <div className="font-semibold tabular-nums text-ink"><span aria-label={text.scheduled} className={flight.revised && flight.revised !== flight.scheduled ? 'font-normal text-inkSubtle line-through' : ''}>{format(flight.scheduled)}</span>{flight.revised && flight.revised !== flight.scheduled ? <div aria-label={text.revised}>{format(flight.revised)}</div> : null}</div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2"><strong className="text-ink">{flight.number}</strong><span className="min-w-0 break-words font-medium text-ink">{flight.airport || flight.airportCode || '—'}</span></div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-inkSubtle"><span className="min-w-0 break-words">{flight.airline}</span><span className={unconfirmed || ['Canceled', 'Delayed', 'Diverted'].includes(flight.status) ? 'text-amber-800' : 'text-inkMuted'}>{unconfirmed ? copy.unconfirmed : text.statuses[flight.status]}</span></div>
                    </div>
                  </div>
                </li>;
              })}</ul> : <p className="p-3 text-sm text-inkSubtle">{search ? text.noMatches : copy.empty}</p>}
            </div>
          </section>;
        })}
      </div>
    </> : null}
    <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-inkSubtle"><a href="https://www.madeiraairport.pt/en/fnc/flights-destinations/find-flights/real-time-arrivals" target="_blank" rel="noopener noreferrer" className="underline">{text.official} ↗</a><a href="https://aviationstack.com/" target="_blank" rel="noopener noreferrer">Aviationstack</a></div>
  </section>;
}
