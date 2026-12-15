import type { Locale } from '../lib/i18n/config';
import { weatherCopy } from '../lib/i18n/weatherMap';
import Link from 'next/link';
import points from '../lib/mapPoints.json';

export default function HomeWeatherMap({ locale }: { locale: Locale }) {
  const copy = weatherCopy[locale];
  return (
    <section id="weather-map" aria-labelledby="sunny-map-title" className="scroll-mt-20 space-y-3">
      <h2 id="sunny-map-title" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
        {copy.title}
      </h2>
      <p className="text-sm leading-relaxed text-inkSubtle">
        {copy.intro}{' '}
        <Link href="/live-cams" locale={locale} className="text-ink underline underline-offset-2 hover:text-accentHover">
          {copy.camerasLink}
        </Link>
        {' '}{copy.or}{' '}
        <a href="#private-guide" className="text-ink underline underline-offset-2 hover:text-accentHover">
          {copy.guideLink}
        </a>
        {copy.outro}
      </p>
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
