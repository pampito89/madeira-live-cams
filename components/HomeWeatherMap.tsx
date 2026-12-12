import type { Locale } from '../lib/i18n/config';
import { weatherCopy } from '../lib/i18n/weatherMap';
import type { Sunshine } from '../lib/sunshine.server';
import points from '../lib/mapPoints.json';

export function sunnyAnswer(locale: Locale, forecast: Sunshine | null) {
  const copy = weatherCopy[locale];
  if (!forecast || !forecast.hours.some((h) => h >= 0.1)) return copy.fallback;
  const format = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    style: 'unit',
    unit: 'hour',
    unitDisplay: 'short',
  });
  const best = forecast.hours
    .map((hours, i) => ({ name: points[i][0], hours }))
    .sort((a, b) => b.hours - a.hours)
    .filter((p) => p.hours >= 0.1)
    .slice(0, 3);
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(
    new Date(forecast.date + 'T12:00Z'),
  );
  return [date, copy.lead, ...best.map((p) => p.name + ' (' + format.format(p.hours) + ')')].join(' · ');
}

export default function HomeWeatherMap({ locale, answer }: { locale: Locale; answer: string }) {
  const copy = weatherCopy[locale];
  return (
    <section aria-labelledby="sunny-map-title" className="space-y-3">
      <h2 id="sunny-map-title" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
        {copy.title}
      </h2>
      <p className="text-sm leading-relaxed text-inkSubtle">{answer}</p>
      <iframe
        key={locale}
        title={copy.title}
        loading="lazy"
        src="/weather/map.html"
        data-config={JSON.stringify({ locale, copy, points })}
        className="block h-[600px] w-full rounded-xl border border-hairline bg-[#233e67] sm:h-[580px] lg:h-[640px]"
      />
    </section>
  );
}
