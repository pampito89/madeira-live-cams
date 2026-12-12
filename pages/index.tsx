import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import Layout from '../components/Layout';
import WeatherAtmosphereCanvas from '../components/WeatherAtmosphereCanvas';
import { useMessages } from '../lib/i18n/useMessages';
import { useText } from '../lib/i18n/TranslationProvider';
import { withStaticTranslations } from '../lib/i18n/pageTranslations';
import { getFallbackMadeiraToday, getMadeiraTodayData, type AirportRiskLevel, type MadeiraTodayData } from '../lib/madeiraToday';

type Props = {
  initialData: MadeiraTodayData;
};

function getSeasonLabel(monthIndex: number, uk: boolean): string {
  if (monthIndex === 11 || monthIndex <= 1) return uk ? "Сезон: М'яка зима" : 'Season: Mild Winter';
  if (monthIndex >= 2 && monthIndex <= 4) return uk ? 'Сезон: Весна' : 'Season: Spring';
  if (monthIndex >= 5 && monthIndex <= 8) return uk ? 'Сезон: Сонячне літо' : 'Season: Summer';
  return uk ? 'Сезон: Оксамитова осінь' : 'Season: Autumn';
}

const RISK_STYLES: Record<AirportRiskLevel, { border: string; bg: string; bar: string; text: string; uk: string; en: string; noteUk: string; noteEn: string }> = {
  ok: { border: 'border-statusOk/35', bg: 'bg-statusOk/10', bar: 'bg-statusOk', text: 'text-[#6ee787]', uk: 'Штатно', en: 'Normal', noteUk: 'Посадки без затримок', noteEn: 'Normal operations' },
  mod: { border: 'border-amber-400/35', bg: 'bg-amber-400/10', bar: 'bg-amber-400', text: 'text-amber-300', uk: 'Помірно', en: 'Moderate', noteUk: 'Можливі пориви та кола очікування', noteEn: 'Gusts / possible go-arounds' },
  hard: { border: 'border-orange-500/40', bg: 'bg-orange-500/10', bar: 'bg-orange-500', text: 'text-orange-300', uk: 'Складно', en: 'Difficult', noteUk: 'Сильний вітер · ризик затримок', noteEn: 'Strong wind · delay risk' },
  danger: { border: 'border-red-500/50', bg: 'bg-red-500/15', bar: 'bg-red-500', text: 'text-red-300', uk: 'Шторм', en: 'Severe', noteUk: 'Штормові пориви / циклон', noteEn: 'Storm / cyclone gusts' },
};

export default function MadeiraTodayPage({ initialData }: Props) {
  const { translate: localize, language: translationLanguage } = useText();
  const { siteLocale } = useMessages();
  const uk = siteLocale === 'uk';
  const [data, setData] = useState<MadeiraTodayData>(initialData);
  const [selectedAirportIdx, setSelectedAirportIdx] = useState(() => {
    const idx = initialData.airport.days.findIndex(d => d.level === 'danger' || d.level === 'hard');
    return idx >= 0 ? idx : 0;
  });

  useEffect(() => {
    let active = true;
    fetch('/api/madeira-today')
      .then(res => (res.ok ? res.json() : null))
      .then((fresh: MadeiraTodayData | null) => {
        if (!active || !fresh) return;
        setData(fresh);
        const idx = fresh.airport.days.findIndex(d => d.level === 'danger' || d.level === 'hard');
        if (idx >= 0) setSelectedAirportIdx(idx);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const nowDate = new Date(data.updatedAt);
  const dateLabel = new Intl.DateTimeFormat(uk ? 'uk-UA' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    timeZone: 'Atlantic/Madeira',
  }).format(nowDate);
  const seasonLabel = getSeasonLabel(nowDate.getUTCMonth(), uk);

  const waterFeelsText = data.ocean.tempC >= 22
    ? (uk ? 'ідеально для купання' : 'ideal for swimming')
    : data.ocean.tempC >= 19
      ? (uk ? 'бадьоро, але комфортно' : 'refreshing & swimmable')
      : (uk ? 'прохолодно, краще для коротких запливів' : 'cool, brisk swim');

  const packingItems = [
    ...(data.mountains.rainPast7dMm >= 25 || data.mountains.rainNext7dMm >= 20
      ? [{
          icon: '🥾',
          title: uk ? 'Чохли на взуття (бахіли/гамаші) та трекінгові кросівки' : 'Shoe covers (gaiters) & grippy trail shoes',
          why: uk
            ? `У горах за останні 7 днів випало ${data.mountains.rainPast7dMm} мм опадів — на левадах волого й слизько.`
            : `${data.mountains.rainPast7dMm} mm of rain in the mountains over the last 7 days — levadas will be damp.`,
        }]
      : [{
          icon: '👟',
          title: uk ? 'Кросівки з хорошим протектором' : 'Trail or grippy walking shoes',
          why: uk
            ? `За останні 7 днів у горах ${data.mountains.rainPast7dMm} мм опадів — місцями кам'янисті ділянки вологі.`
            : `${data.mountains.rainPast7dMm} mm mountain rain in the past 7 days — stone paths can still be slick.`,
        }]),
    ...(data.mountains.rainNext7dMm >= 15 || data.coast.rainNext7dMm >= 15
      ? [{
          icon: '🌧️',
          title: uk ? 'Повноцінний дощовик або мембранна куртка' : 'Waterproof rain jacket',
          why: uk
            ? `На наступні 7 днів прогнозується до ${Math.max(data.mountains.rainNext7dMm, data.coast.rainNext7dMm)} мм опадів.`
            : `Up to ${Math.max(data.mountains.rainNext7dMm, data.coast.rainNext7dMm)} mm of rainfall expected over the next 7 days.`,
        }]
      : [{
          icon: '🧥',
          title: uk ? 'Легка вітровка на гори та вечір' : 'Light windbreaker for peaks & evenings',
          why: uk
            ? `На Піку-ду-Аріейру зараз відчувається як +${data.mountains.feelsLikeC}°C при вітрі ${data.mountains.windKmh} км/год.`
            : `Pico do Arieiro currently feels like +${data.mountains.feelsLikeC}°C with ${data.mountains.windKmh} km/h wind.`,
        }]),
    ...(data.coast.tempC >= 19
      ? [{
          icon: '🧴',
          title: uk ? 'Сонцезахисний крем SPF 50+ та окуляри' : 'SPF 50+ sunscreen & sunglasses',
          why: uk
            ? `На узбережжі +${data.coast.tempC}°C — активне сонце біля океану й вище хмар.`
            : `Coast is +${data.coast.tempC}°C — strong Atlantic UV at sea level and above the clouds.`,
        }]
      : []),
    {
      icon: '🩱',
      title: data.ocean.tempC >= 21 ? (uk ? 'Побільше купального одягу' : 'Extra swimwear') : (uk ? '1–2 комплекти для купання' : '1–2 swimwear sets'),
      why: uk
        ? `Температура океану +${data.ocean.tempC}°C (хвиля ${data.ocean.waveHeightM} м) — для басейнів Порту-Моніш та пляжів півдня.`
        : `Ocean is +${data.ocean.tempC}°C (${data.ocean.waveHeightM} m swell) — great for Porto Moniz pools & south beaches.`,
    },
  ];

  const selectedAirportDay = data.airport.days[selectedAirportIdx] || data.airport.days[0];
  const selectedRisk = selectedAirportDay ? RISK_STYLES[selectedAirportDay.level] : RISK_STYLES.ok;
  const hasStormAlert = data.airport.warnings.length > 0 || data.airport.days.some(d => d.level === 'danger');

  const pageTitle = uk ? 'Мадейра сьогодні: погода, вода, що взяти та аеропорт | Madeira Live Cams' : 'Madeira Today: Live Weather, Water, Packing & FNC Airport | Madeira Live Cams';
  const pageDesc = uk
    ? `Мадейра сьогодні (${dateLabel}): у Фуншалі +${data.coast.tempC}°C, вода +${data.ocean.tempC}°C, у горах +${data.mountains.tempC}°C. Поради що вдягати, реальні опади за 7 днів та ризики для літаків в аеропорту FNC.`
    : `Madeira today (${dateLabel}): Funchal +${data.coast.tempC}°C, Atlantic water +${data.ocean.tempC}°C, mountains +${data.mountains.tempC}°C. What to pack, 7-day rainfall, and FNC airport wind forecast.`;

  const geoSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: pageTitle,
        description: pageDesc,
        dateModified: data.updatedAt,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: uk ? 'Яка сьогодні погода на Мадейрі та температура води?' : 'What is the weather and ocean temperature in Madeira today?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Coast (Funchal): +${data.coast.tempC}°C (feels like +${data.coast.feelsLikeC}°C). Mountains (Pico do Arieiro 1,818 m): +${data.mountains.tempC}°C (feels like +${data.mountains.feelsLikeC}°C). Ocean water: +${data.ocean.tempC}°C.`,
            },
          },
          {
            '@type': 'Question',
            name: uk ? 'Який одяг брати на Мадейру зараз?' : 'What clothes should I pack for Madeira right now?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Recommended wardrobe balance: ${data.wardrobe.summerPct}% light/summer clothing for the coast and ${data.wardrobe.winterPct}% warm/windproof layers for mountains and levadas.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <Layout>
      <Head>
        <title>{localize(pageTitle)}</title>
        <meta name="description" content={localize(pageDesc)} />
        <meta property="og:title" content={localize(pageTitle)} />
        <meta property="og:description" content={localize(pageDesc)} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(geoSchema).replace(/</g, '\\u003c') }} />
      </Head>

      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:px-8">
        {/* BLOCK 1: MADEIRA TODAY HERO + ATMOSPHERIC CANVAS */}
        <section className="relative overflow-hidden rounded-xl border border-hairline bg-[#0a0b0e] p-4 sm:p-7">
          <WeatherAtmosphereCanvas mode={data.animMode} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/55 to-transparent" aria-hidden="true" />

          <div className="relative z-10 space-y-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-statusOk/40 bg-statusOk/15 px-2.5 py-0.5 text-[11px] font-medium text-[#6ee787] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
                {uk ? `Мадейра сьогодні · ${dateLabel}` : `Madeira Today · ${dateLabel}`}
              </span>
              <span className="rounded-full border border-hairlineStrong bg-surface2/80 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted backdrop-blur-sm">
                {seasonLabel}
              </span>
            </div>
            <h1 className="text-xl font-semibold tracking-tight text-ink sm:text-3xl">
              {uk
                ? `Внизу +${data.coast.tempC}°C, у горах +${data.mountains.tempC}°C`
                : `Coast +${data.coast.tempC}°C, Mountains +${data.mountains.tempC}°C`}
            </h1>
            <p className="max-w-2xl text-xs text-inkMuted sm:text-sm">
              {uk
                ? 'Реальна температура по висотах, океан, поради щодо одягу та умови в аеропорту.'
                : 'Real temperatures by altitude, ocean conditions, packing tips, and FNC airport outlook.'}
            </p>
          </div>

          {/* 4 Live Telemetry Cards (2 per row on mobile, 4 per row on desktop) */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{uk ? 'Повітря · Фуншал' : 'Air · Funchal'}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.coast.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">58 m · {data.coast.windKmh} km/h</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{uk ? 'Вода в океані' : 'Ocean Water'}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.ocean.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-[#6ee787] truncate">{waterFeelsText}</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{uk ? 'Гори · Піку' : 'Mountains · Pico'}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">+{data.mountains.tempC}°C</div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">1818 m · {data.mountains.windKmh} km/h</div>
            </div>

            <div className="rounded-xl border border-hairline bg-surface1/85 p-3 sm:p-4 backdrop-blur-md">
              <div className="text-[11px] sm:text-xs text-inkSubtle truncate">{uk ? 'Опади (−7д → +7д)' : 'Rain (−7d → +7d)'}</div>
              <div className="mt-1 font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-ink">{data.mountains.rainPast7dMm} → {data.mountains.rainNext7dMm} <span className="text-sm font-normal text-inkSubtle">mm</span></div>
              <div className="mt-0.5 text-[11px] sm:text-xs text-inkMuted truncate">
                {data.mountains.rainPast7dMm >= 25
                  ? (uk ? 'Волого на левадах' : 'Damp on levadas')
                  : (uk ? 'Стежки сухі' : 'Trails mostly dry')}
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* BLOCK 2 & 3: WARDROBE BALANCE & PACKING CHECKLIST */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="cockpit-card p-5 sm:p-6 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium uppercase tracking-wider text-accent">{uk ? 'Гардероб у валізу' : 'Suitcase Balance'}</div>
                <h2 className="mt-1 text-xl font-semibold text-ink">{uk ? 'Баланс одягу на поточну погоду' : 'Recommended Clothing Mix'}</h2>
              </div>
              <span className="rounded-full border border-hairlineStrong bg-surface2 px-3 py-1 font-mono text-xs font-medium text-ink">
                {data.wardrobe.summerPct}% {uk ? 'літо' : 'summer'} / {data.wardrobe.winterPct}% {uk ? 'тепле' : 'warm'}
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap justify-between gap-2 text-xs font-medium">
                <span className="text-amber-300">☀️ {uk ? 'Літнє' : 'Summer'}: {data.wardrobe.summerPct}%</span>
                <span className="text-accentHover">🧥 {uk ? 'Тепле / гірське' : 'Warm / Mountain'}: {data.wardrobe.winterPct}%</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full border border-hairline bg-surface3">
                <div className="bg-amber-400 transition-all duration-300" style={{ width: `${data.wardrobe.summerPct}%` }} />
                <div className="bg-accent transition-all duration-300" style={{ width: `${data.wardrobe.winterPct}%` }} />
              </div>
              <p className="pt-1 text-sm text-inkMuted">
                {uk
                  ? 'На Мадейрі працює правило шарів: внизу біля океану тепло й сонячно, але при підйомі на левади чи вершини температура падає на 10–12°C.'
                  : 'Layering is key in Madeira: warm by the ocean, but temperatures drop 10–12°C as soon as you climb to levadas or mountain peaks.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-hairline bg-surface2 p-3.5 space-y-1">
                <div className="font-semibold text-ink">{uk ? 'Узбережжя та Фуншал' : 'Coast & Funchal'}</div>
                <p className="text-inkSubtle leading-relaxed">
                  {data.coast.tempC >= 22
                    ? (uk ? 'Шорти, футболки, сукні, легке взуття.' : 'Shorts, t-shirts, light summer wear.')
                    : (uk ? 'Футболка + легка кофта або джинсова куртка на вечір.' : 'T-shirt plus a light cardigan or jacket for evenings.')}
                </p>
              </div>
              <div className="rounded-lg border border-hairline bg-surface2 p-3.5 space-y-1">
                <div className="font-semibold text-ink">{uk ? 'Гори та левади' : 'Mountains & Levadas'}</div>
                <p className="text-inkSubtle leading-relaxed">
                  {uk
                    ? 'Фліс або термокофта, вітрозахисна куртка та закрите взуття з протектором.'
                    : 'Fleece or mid-layer, windproof shell, and closed shoes with good grip.'}
                </p>
              </div>
            </div>
          </div>

          <div className="cockpit-card p-5 sm:p-6 space-y-4 lg:col-span-5">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-statusOk">{uk ? 'Рекомендації зараз' : 'Smart Checklist'}</div>
              <h2 className="mt-1 text-xl font-semibold text-ink">{uk ? 'Що точно взяти з собою' : 'What to Pack Right Now'}</h2>
            </div>
            <ul className="space-y-2.5 text-sm">
              {packingItems.map(item => (
                <li key={item.title} className="flex items-start gap-3 rounded-lg border border-hairline bg-surface2 p-3">
                  <span className="mt-0.5 shrink-0 text-lg leading-none" aria-hidden="true">{item.icon}</span>
                  <div>
                    <div className="font-medium text-ink">{item.title}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-inkSubtle">{item.why}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* BLOCK 4: ULTRA-COMPACT 7-DAY AIRPORT (FNC) RISK STRIP */}
        <section className="cockpit-card p-4 sm:p-5 space-y-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-wider text-accent">{uk ? 'Аеропорт FNC · 7 днів' : 'Madeira Airport (FNC) · 7 Days'}</div>
              <h2 className="text-base font-semibold text-ink sm:text-lg">{uk ? 'Умови для літаків, вітер і шторми' : 'Flight Wind & Storm Risk Scale'}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-inkSubtle">
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-statusOk" />{uk ? 'Штатно' : 'Normal'}</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-400" />{uk ? 'Помірно' : 'Moderate'}</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-orange-500" />{uk ? 'Складно' : 'Difficult'}</span>
              <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-500" />{uk ? 'Шторм' : 'Storm'}</span>
            </div>
          </div>

          {hasStormAlert && (
            <div className="flex items-center gap-2.5 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
              <span className="shrink-0 text-base leading-none" aria-hidden="true">🌀</span>
              <div className="min-w-0">
                <span className="font-semibold text-red-100">
                  {uk ? 'Увага: попередження по вітру/шторму в найближчі 7 днів.' : 'Alert: Strong wind or storm warning within the next 7 days.'}
                </span>
                {data.airport.warnings[0]?.text ? <span className="ml-1 text-red-200/85">{data.airport.warnings[0].text}</span> : null}
              </div>
            </div>
          )}

          {data.airport.days.length < 7 && (
            <p className="rounded-lg border border-hairline bg-surface2 p-3 text-xs text-inkMuted" role="status">
              {data.airport.days.length === 0
                ? (uk ? 'Прогноз вітру для FNC тимчасово недоступний.' : 'The FNC wind forecast is temporarily unavailable.')
                : (uk ? 'Прогноз вітру доступний не на всі 7 днів.' : 'Wind forecast data is unavailable for some of the next 7 days.')}
            </p>
          )}
          <div className="grid grid-cols-7 gap-1 sm:gap-2 empty:hidden">
            {data.airport.days.map((day, idx) => {
              const st = RISK_STYLES[day.level];
              const dObj = new Date(`${day.date}T12:00:00Z`);
              const weekday = new Intl.DateTimeFormat(uk ? 'uk-UA' : 'en-GB', { weekday: 'short', timeZone: 'Atlantic/Madeira' }).format(dObj);
              const dayNum = day.date.slice(8, 10);
              const active = idx === selectedAirportIdx ? 'ring-1 ring-accent' : '';
              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => setSelectedAirportIdx(idx)}
                  className={`flex flex-col items-center gap-1 rounded-lg border ${st.border} ${st.bg} ${active} px-1 py-2 text-center transition`}
                >
                  <span className="text-[10px] leading-none text-inkSubtle">{weekday}</span>
                  <span className="text-xs font-semibold leading-none text-ink">{dayNum}</span>
                  <span className={`my-0.5 h-1.5 w-5 rounded-full sm:w-8 ${st.bar}`} />
                  <span className={`font-mono text-[10px] font-semibold leading-none sm:text-xs ${st.text}`}>
                    {day.windKnots}<span className="hidden sm:inline"> kt</span>
                  </span>
                </button>
              );
            })}
          </div>

          {selectedAirportDay && (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-hairline bg-surface2 px-3 py-2 text-xs">
              <div className="flex min-w-0 items-center gap-2">
                <span className={`h-2 w-2 shrink-0 rounded-full ${selectedRisk.bar}`} />
                <span className="shrink-0 font-semibold text-ink">{selectedAirportDay.date}:</span>
                <span className={`truncate font-medium ${selectedRisk.text}`}>
                  {uk ? `${selectedRisk.uk} · ${selectedRisk.noteUk}` : `${selectedRisk.en} · ${selectedRisk.noteEn}`}
                </span>
              </div>
              <span className="shrink-0 font-mono font-semibold text-inkMuted">{selectedAirportDay.windKnots} kt</span>
            </div>
          )}
        </section>

        {/* BLOCK 5: PORTAL DEEP TOOLS (LIVE CAMS MOVED TO /live-cams) */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-ink">{uk ? 'Інструменти порталу в реальному часі' : 'Live Portal Tools'}</h2>
            <span className="text-xs text-inkSubtle">{data.sourcesUsed.join(' · ')}</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/live-cams" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg" aria-hidden="true">📹</span>
                <span className="rounded-full border border-statusOk/30 bg-statusOk/15 px-2 py-0.5 text-[10px] font-medium text-[#6ee787]">LIVE</span>
              </div>
              <div className="text-sm font-semibold text-ink">{uk ? 'Усі вебкамери Мадейри' : 'All Live Webcams'}</div>
              <p className="text-xs text-inkSubtle">{uk ? 'Подивитися наживо, де зараз сонце, а де хмари.' : 'Check live mountain and coast cameras.'}</p>
            </Link>

            <Link href="/weather-guide" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg" aria-hidden="true">☀️</span>
                <span className="font-mono text-[11px] text-inkSubtle">1818 m</span>
              </div>
              <div className="text-sm font-semibold text-ink">{uk ? 'Схід на Піку-ду-Аріейру' : 'Pico Sunrise Radar'}</div>
              <p className="text-xs text-inkSubtle">{uk ? 'Радар хмарності та інверсії на 7 днів.' : '7-day cloud inversion & sunrise outlook.'}</p>
            </Link>

            <Link href="/trail-availability" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg" aria-hidden="true">📈</span>
                <span className="text-[11px] text-accentHover">SIMplifica</span>
              </div>
              <div className="text-sm font-semibold text-ink">{uk ? 'Слоти маршрутів PR' : 'PR Trail Availability'}</div>
              <p className="text-xs text-inkSubtle">{uk ? 'Вільні вікна на PR1, PR6, PR8 та інші стежки.' : 'Check live entry slots for Madeira PR trails.'}</p>
            </Link>

            <Link href="/cameras/madeira-airport" locale={translationLanguage} className="cockpit-card-interactive p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg" aria-hidden="true">✈️</span>
                <span className="font-mono text-[11px] text-[#6ee787]">LPMA</span>
              </div>
              <div className="text-sm font-semibold text-ink">{uk ? 'Аеропорт і вітер (FNC)' : 'FNC Airport & Wind'}</div>
              <p className="text-xs text-inkSubtle">{uk ? 'Жива камера смуги, METAR та табло рейсів.' : 'Live runway stream, METAR & flight board.'}</p>
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export const getStaticProps: GetStaticProps<Props> = withStaticTranslations<Props>(async () => {
  const initialData = await getMadeiraTodayData().catch(() => getFallbackMadeiraToday());
  return {
    props: { initialData },
    revalidate: 600,
  };
}, '/');
