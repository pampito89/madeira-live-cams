import { useEffect, useState } from 'react';
import { localeDetails, type Locale } from '../lib/i18n/config';
import type { CarRentalCalendarCopy } from '../lib/i18n/carRentalPage';

export type RentalPeriod = { start: string; end: string };

export function madeiraToday() {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Atlantic/Madeira', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  return ['year', 'month', 'day'].map(type => parts.find(part => part.type === type)?.value).join('-');
}

export function displayRentalDate(value: string, notSetLabel = 'not decided yet') {
  return value ? value.split('-').reverse().join('.') : notSetLabel;
}

const dateKey = (date: Date) => date.toISOString().slice(0, 10);

export default function RentalDateRange({
  value,
  onChange,
  locale,
  copy,
}: {
  value: RentalPeriod;
  onChange: (value: RentalPeriod) => void;
  locale: Locale;
  copy: CarRentalCalendarCopy;
}) {
  const [today, setToday] = useState('');
  const [month, setMonth] = useState('');
  const intlLocale = localeDetails[locale].htmlLang;

  useEffect(() => {
    const current = madeiraToday();
    setToday(current);
    setMonth(current.slice(0, 7));
  }, []);

  const dateLabel = (dayValue: string) =>
    new Intl.DateTimeFormat(intlLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${dayValue}T12:00:00Z`),
    );

  const select = (day: string) => {
    if (!value.start || value.end || day <= value.start) onChange({ start: day, end: '' });
    else onChange({ start: value.start, end: day });
  };

  const moveMonth = (amount: number) => {
    const [year, index] = month.split('-').map(Number);
    setMonth(dateKey(new Date(Date.UTC(year, index - 1 + amount, 1))).slice(0, 7));
  };

  const first = month ? new Date(`${month}-01T12:00:00Z`) : null;
  const days = first ? new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate() : 0;
  const offset = first ? (first.getUTCDay() + 6) % 7 : 0;
  const nights = value.start && value.end ? Math.round((Date.parse(value.end) - Date.parse(value.start)) / 86400000) : 0;
  const selection = value.start
    ? value.end
      ? `${displayRentalDate(value.start, copy.notSet)} — ${displayRentalDate(value.end, copy.notSet)} · ${nights} ${copy.daysLabel}`
      : `${copy.pickupPrefix} ${displayRentalDate(value.start, copy.notSet)}. ${copy.selectReturn}`
    : copy.chooseDates;

  return (
    <fieldset className="min-w-0 sm:col-span-2">
      <legend className="text-sm font-semibold text-ink">{copy.legend}</legend>
      <details className="group mt-3 max-w-md rounded-2xl border border-hairline bg-surface1">
        <summary className="cursor-pointer rounded-2xl px-4 py-4 text-sm font-semibold text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean">
          <span aria-live="polite">{selection}</span>
          <span className="mt-1 block pl-4 text-xs font-normal text-inkSubtle group-open:hidden">{copy.expand}</span>
          <span className="mt-1 hidden pl-4 text-xs font-normal text-inkSubtle group-open:block">{copy.collapse}</span>
        </summary>
        <div className="border-t border-hairline p-3 sm:p-4" aria-describedby="rental-calendar-help">
          <p id="rental-calendar-help" className="mb-3 text-sm leading-6 text-inkMuted">{copy.help}</p>
          {first ? (
            <>
              <div className="mb-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  aria-label={copy.prevMonth}
                  disabled={month <= today.slice(0, 7)}
                  onClick={() => moveMonth(-1)}
                  className="h-11 w-11 rounded-xl border border-hairline text-xl text-ink hover:bg-surface2 disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean"
                >
                  ‹
                </button>
                <p aria-live="polite" className="text-center font-semibold capitalize text-ink">
                  {new Intl.DateTimeFormat(intlLocale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(first)}
                </p>
                <button
                  type="button"
                  aria-label={copy.nextMonth}
                  onClick={() => moveMonth(1)}
                  className="h-11 w-11 rounded-xl border border-hairline text-xl text-ink hover:bg-surface2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean"
                >
                  ›
                </button>
              </div>
              <div className="grid grid-cols-7 text-center text-xs font-semibold text-inkSubtle" aria-hidden="true">
                {copy.weekdays.map(day => (
                  <span className="py-2" key={day}>{day}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-y-1">
                {Array.from({ length: offset }, (_, index) => (
                  <span key={`empty-${index}`} aria-hidden="true" />
                ))}
                {Array.from({ length: days }, (_, index) => {
                  const day = `${month}-${String(index + 1).padStart(2, '0')}`;
                  const endpoint = day === value.start || day === value.end;
                  const between = Boolean(value.start && value.end && day > value.start && day < value.end);
                  const selected = endpoint || between;
                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={day < today}
                      aria-label={`${dateLabel(day)}${day === value.start ? `, ${copy.pickupAria}` : day === value.end ? `, ${copy.returnAria}` : ''}`}
                      aria-pressed={selected}
                      aria-current={day === today ? 'date' : undefined}
                      onClick={() => select(day)}
                      className={`min-h-11 rounded-lg text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:text-inkTertiary ${endpoint ? 'bg-accent text-white' : between ? 'bg-accent/25 text-ink' : 'text-ink enabled:hover:bg-surface2'} ${day === today && !selected ? 'ring-1 ring-inset ring-accent' : ''}`}
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <p className="py-8 text-center text-sm text-inkSubtle">{copy.loading}</p>
          )}
          {value.start && (
            <button
              type="button"
              onClick={() => onChange({ start: '', end: '' })}
              className="mt-3 min-h-11 text-sm font-semibold text-accent underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-ocean"
            >
              {copy.clearDates}
            </button>
          )}
        </div>
      </details>
    </fieldset>
  );
}
