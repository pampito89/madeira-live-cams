import type { Locale } from '../lib/i18n/config';
import { madeiraTodayUi } from '../lib/i18n/madeiraTodayUi';
import { packingUi } from '../lib/i18n/packingUi';
import type { Packing } from '../lib/packing';

export default function PackingGuide({ locale, packing }: { locale: Locale; packing?: Packing }) {
  const ui = madeiraTodayUi[locale];
  const copy = packingUi[locale];
  const number = new Intl.NumberFormat(ui.intlLocale, { maximumFractionDigits: 1 });
  const percent = new Intl.NumberFormat(ui.intlLocale, { style: 'percent' });
  const temp = (value: number) => `${number.format(value)} °C`;
  const mix = packing?.summerPct;
  const feelsLow = packing?.feelsLow;
  const mountainWind = packing?.windMax;
  const uv = packing?.uv;
  const water = packing?.water;
  const waves = packing?.waves;
  const regionStats = Object.values(packing?.regions ?? {}).filter((r): r is NonNullable<typeof r> => r != null);
  const maxRainMm = regionStats.length ? Math.max(...regionStats.map(r => r.mm)) : 0;
  const maxWetDays = regionStats.length ? Math.max(...regionStats.map(r => r.wetDays)) : 0;
  const rainDetails = maxRainMm > 0
    ? [
        copy.rainForecast(`${number.format(maxRainMm)} ${ui.mm}`),
        ...(maxWetDays > 0 ? [copy.rainDays(maxWetDays)] : []),
      ]
    : packing?.rainWarning
      ? [copy.rainAlert]
      : [];
  const items = [
    {
      key: 'footwear',
      icon: '🥾',
      title: packing?.gaiters ? ui.packing.gaitersTitle : ui.packing.shoesTitle,
      details: [copy.shoesWhy],
    },
    ...(packing?.jacket ? [{
      key: 'jacket',
      icon: '🌧️',
      title: ui.packing.rainJacketTitle,
      details: rainDetails,
    }] : []),
    ...(packing?.warm ? [{
      key: 'warm',
      icon: '🧥',
      title: copy.warmTitle,
      details: feelsLow != null && feelsLow <= 12
        ? [copy.feelsLow(temp(feelsLow))]
        : mountainWind != null ? [copy.windMax(number.format(mountainWind) + ' ' + ui.kmh)] : [],
    }] : []),
    ...(uv != null && uv >= 3 ? [{
      key: 'sun',
      icon: '🧴',
      title: ui.packing.sunscreenTitle,
      details: [copy.uv(number.format(uv))],
    }] : []),
    ...(water != null || waves != null ? [{
      key: 'swim',
      icon: '🩱',
      title: packing?.moreSwim ? ui.packing.swimwearMoreTitle : copy.swimwear,
      details: [
        water != null && copy.water(temp(water)),
        waves != null && copy.waves(`${number.format(waves)} ${ui.m}`),
      ].filter(Boolean),
    }] : []),
  ];

  return (
    <section id="packing" className="scroll-mt-20 space-y-3" aria-labelledby="packing-guide-title">
      <div>
        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-accent">{ui.wardrobe.eyebrow}</p>
        <h2 id="packing-guide-title" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
          {ui.packing.title}
        </h2>
      </div>
      {mix != null && (
        <div className="space-y-1.5">
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-xs font-medium">
            <span className="text-amber-300">{ui.wardrobe.summerLabel} {percent.format(mix / 100)}</span>
            <span className="text-accentHover">{ui.wardrobe.warmLabel} {percent.format((100 - mix) / 100)}</span>
          </div>
          <div className="flex h-2.5 overflow-hidden rounded-full bg-surface3" aria-hidden="true">
            <div className="bg-amber-400" style={{ width: `${mix}%` }} />
            <div className="bg-accent" style={{ width: `${100 - mix}%` }} />
          </div>
        </div>
      )}
      <p className="max-w-3xl text-sm leading-snug text-inkMuted">{copy.layering}</p>
      <ul className="grid gap-x-8 border-t border-hairline md:grid-cols-2">
        {items.map(item => (
          <li key={item.key} className="flex items-start gap-2.5 border-b border-hairline py-2">
            <span className="mt-0.5 shrink-0 text-lg leading-none" aria-hidden="true">{item.icon}</span>
            <div className="min-w-0">
              <div className="text-sm font-medium text-ink">{item.title}</div>
              {item.details.length > 0 && (
                <div className="mt-0.5 text-xs leading-snug text-inkMuted">{item.details.join(' · ')}</div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
