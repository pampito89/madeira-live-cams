import type { AirportWeather } from './airportWeather';
import { assessAirportWeather } from './airportWeather';
import type { AirportDayForecast, MadeiraTodayData } from './madeiraToday';
import { assessLpmaWind, formatCompass } from './lpmaWindLimits';
import type { Locale } from './i18n/config';
import type { ViewpointVisibilityConfig, ViewpointVisibilityForecast } from './visibilityForecast';
import { formatVisibilityDistance } from './visibilityForecast';
import { viewpointVisibilityCopy } from './i18n/viewpointVisibility';
import type { SunnyHubTelemetry, SunnySpotCondition } from './sunnyHubTelemetry.server';

const KT_TO_KMH = 1.852;

export function formatUtcTime(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return '—';
  const d = new Date(ms);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm} UTC`;
}

export type RunwayCrosswind = {
  crosswindKt: number;
  crosswindKmh: number;
  headwindKt: number;
  runway: '05' | '23';
};

/**
 * Computes Runway 05/23 crosswind & headwind components from observed wind direction
 * (Runway 05 magnetic heading ≈ 050°, Runway 23 ≈ 230°).
 */
export function computeRunway0523Crosswind(
  windKnots: number | null,
  direction: number | 'VRB' | null,
): RunwayCrosswind | null {
  if (windKnots === null || direction === null || direction === 'VRB') return null;
  const rad05 = ((direction - 50) * Math.PI) / 180;
  const cross = Math.abs(Math.sin(rad05)) * windKnots;
  const head05 = Math.cos(rad05) * windKnots;
  const runway: '05' | '23' = head05 >= 0 ? '05' : '23';
  const crosswindKt = Math.round(cross);
  return {
    crosswindKt,
    crosswindKmh: Math.round(cross * KT_TO_KMH),
    headwindKt: Math.round(Math.abs(head05)),
    runway,
  };
}

const AS_OF: Record<Locale, (utc: string) => string> = {
  en: u => `As of ${u}`,
  pt: u => `Às ${u}`,
  de: u => `Stand ${u}`,
  fr: u => `À ${u}`,
  es: u => `A las ${u}`,
  pl: u => `Stan na ${u}`,
  uk: u => `Станом на ${u}`,
  ru: u => `По состоянию на ${u}`
};

const AIRPORT_STATUS_PHRASE: Record<Locale, Record<'green' | 'yellow' | 'red' | 'unknown', string>> = {
  en: {
    green: 'landings within normal range',
    yellow: 'moderate wind/visibility — delays possible',
    red: 'severe wind or low visibility — diversion risk',
    unknown: 'status unconfirmed from partial report',
  },
  pt: {
    green: 'aterragens dentro do normal',
    yellow: 'vento ou visibilidade moderados — atrasos possíveis',
    red: 'vento forte ou visibilidade reduzida — risco de desvios',
    unknown: 'estado não confirmado por dados incompletos',
  },
  de: {
    green: 'Landungen im Normalbereich',
    yellow: 'mäßiger Wind/Sicht — Verspätungen möglich',
    red: 'starker Wind oder geringe Sicht — Umleitungsrisiko',
    unknown: 'Status wegen unvollständiger Daten unbestätigt',
  },
  fr: {
    green: 'atterrissages dans la normale',
    yellow: 'vent ou visibilité modérés — retards possibles',
    red: 'vent fort ou faible visibilité — risque de déroutement',
    unknown: 'statut non confirmé par un rapport partiel',
  },
  es: {
    green: 'aterrizajes dentro de lo normal',
    yellow: 'viento o visibilidad moderados — posibles retrasos',
    red: 'viento fuerte o baja visibilidad — riesgo de desvíos',
    unknown: 'estado no confirmado por datos incompletos',
  },
  pl: {
    green: 'lądowania w normie',
    yellow: 'umiarkowany wiatr/widoczność — możliwe opóźnienia',
    red: 'silny wiatr lub niska widoczność — ryzyko przekierowań',
    unknown: 'status niepotwierdzony przez niepełny raport',
  },
  uk: {
    green: 'посадки в межах норми',
    yellow: 'помірний вітер або видимість — можливі затримки',
    red: 'сильний вітер або низька видимість — ризик диверсій',
    unknown: 'статус не підтверджено через неповний звіт',
  },
  ru: {
    green: 'посадки в пределах нормы',
    yellow: 'умеренный ветер или видимость — возможны задержки',
    red: 'сильный ветер или низкая видимость — риск ухода на запасной',
    unknown: 'статус не подтверждён из-за неполного отчёта',
  }
};

const AIRPORT_FALLBACK: Record<Locale, (utc: string) => string> = {
  en: u => `As of ${u}: live LPMA METAR from NOAA AviationWeather is temporarily unavailable; check the live Runway 05/23 stream and ANA Madeira Airport arrivals board for current conditions.`,
  pt: u => `Às ${u}: o METAR LPMA da NOAA AviationWeather está temporariamente indisponível; consulte a câmara em direto da Pista 05/23 e o quadro oficial da ANA.`,
  de: u => `Stand ${u}: das aktuelle LPMA-METAR von NOAA AviationWeather ist vorübergehend nicht erreichbar; prüfen Sie den Live-Stream der Piste 05/23 und den ANA-Flugplan.`,
  fr: u => `À ${u} : le METAR LPMA de NOAA AviationWeather est temporairement indisponible ; vérifiez le flux en direct de la piste 05/23 et le tableau officiel ANA.`,
  es: u => `A las ${u}: el METAR LPMA de NOAA AviationWeather no está disponible temporalmente; consulta la cámara en directo de la Pista 05/23 y las llegadas oficiales de ANA.`,
  pl: u => `Stan na ${u}: aktualny METAR LPMA z NOAA AviationWeather jest chwilowo niedostępny; sprawdź kamerę pasa 05/23 i oficjalną tablicę przylotów ANA.`,
  uk: u => `Станом на ${u}: живий METAR LPMA від NOAA AviationWeather тимчасово недоступний; перевірте пряму трансляцію смуги 05/23 та офіційне табло прильотів ANA.`,
  ru: u => `По состоянию на ${u}: данные LPMA METAR от NOAA AviationWeather в реальном времени временно недоступны; проверьте прямую трансляцию полосы 05/23 и табло прилётов аэропорта Мадейры ANA.`
};

export function buildAirportSsrSummary(
  weather: AirportWeather | null,
  todayForecast: AirportDayForecast | null,
  locale: Locale,
  generatedAt: string,
): string {
  if (!weather) {
    if (todayForecast) {
      const utc = formatUtcTime(generatedAt);
      const compass = formatCompass(todayForecast.peakWindDirMagDeg);
      const pct = Math.round(todayForecast.peakLimitRatio * 100);
      return `${AS_OF[locale](utc)}: Runway 05/23 peak gusts ${todayForecast.windKmh} km/h (${todayForecast.windKnots} kt${compass ? ` ${compass}` : ''}), Landing limit ${pct}% (${todayForecast.peakLimitGustKmh} km/h sector cap) — NOAA LPMA METAR temporarily unavailable (Sources: Open-Meteo / AIP Portugal LPMA AD 2.20).`;
    }
    return AIRPORT_FALLBACK[locale](formatUtcTime(generatedAt));
  }

  const utc = formatUtcTime(weather.observedAt);
  const assessment = assessAirportWeather(weather, Date.parse(weather.fetchedAt));
  const windDirText =
    weather.direction === null
      ? '—'
      : weather.direction === 'VRB'
        ? 'VRB'
        : `${String(Math.round(weather.direction)).padStart(3, '0')}°`;
  const windKt = weather.windKnots !== null ? `${Math.round(weather.windKnots)} kt (${Math.round(weather.windKnots * KT_TO_KMH)} km/h)` : '—';
  const gustPart =
    weather.gustKnots !== null
      ? `, gusts ${Math.round(weather.gustKnots)} kt (${Math.round(weather.gustKnots * KT_TO_KMH)} km/h)`
      : '';
  const cross = computeRunway0523Crosswind(weather.windKnots, weather.direction);
  const crossPart = cross ? `, Runway 05/23 crosswind ${cross.crosswindKt} kt (${cross.crosswindKmh} km/h)` : '';
  const visPart =
    weather.visibilityKm !== null
      ? `${weather.visibilityAtLeast ? '≥' : ''}${weather.visibilityKm >= 10 ? Math.round(weather.visibilityKm) : weather.visibilityKm.toFixed(1)} km`
      : '—';
  const catPart = weather.category ?? '—';
  const windKmh = weather.windKnots !== null ? Math.round(weather.windKnots * KT_TO_KMH) : null;
  const gustKmh = weather.gustKnots !== null ? Math.round(weather.gustKnots * KT_TO_KMH) : (windKmh ?? 0);
  const lpma = assessLpmaWind({
    windKmh,
    gustKmh,
    windDirTrueDeg: typeof weather.direction === 'number' ? weather.direction : null,
  });
  const limitPct = Math.round(lpma.limitRatio * 100);

  return `${AS_OF[locale](utc)}: LPMA METAR ${windDirText}/${windKt}${gustPart}${crossPart}, visibility ${visPart}, ${catPart}, Landing limit ${limitPct}% (RWY ${lpma.runway} cap ${lpma.limitGustKt} kt) — ${AIRPORT_STATUS_PHRASE[locale][assessment.level]} (Source: NOAA AviationWeather / AIP Portugal LPMA AD 2.20).`;
}

const VIEWPOINT_FALLBACK: Record<Locale, (name: string, utc: string) => string> = {
  en: (n, u) => `As of ${u}: live Open-Meteo visibility telemetry for ${n} is temporarily unavailable — check the nearby webcams below before driving.`,
  pt: (n, u) => `Às ${u}: a telemetria Open-Meteo de visibilidade para ${n} está temporariamente indisponível — verifique as webcams próximas abaixo antes de ir.`,
  de: (n, u) => `Stand ${u}: die Open-Meteo-Sichtprognose für ${n} ist vorübergehend nicht verfügbar — prüfen Sie vor der Fahrt die nahen Webcams unten.`,
  fr: (n, u) => `À ${u} : la télémétrie de visibilité Open-Meteo pour ${n} est temporairement indisponible — vérifiez les webcams voisines ci-dessous avant de partir.`,
  es: (n, u) => `A las ${u}: la telemetría de visibilidad de Open-Meteo para ${n} no está disponible temporalmente — revisa las webcams cercanas abajo antes de ir.`,
  pl: (n, u) => `Stan na ${u}: telemetria widoczności Open-Meteo dla ${n} jest chwilowo niedostępna — sprawdź pobliskie kamery poniżej przed wyjazdem.`,
  uk: (n, u) => `Станом на ${u}: прогноз видимості Open-Meteo для ${n} тимчасово недоступний — перевірте найближчі вебкамери нижче перед поїздкою.`,
  ru: (n, u) => `По состоянию на ${u}: данные видимости Open-Meteo для ${n} временно недоступны — перед поездкой проверьте соседние вебкамеры ниже.`
};

export function buildViewpointSsrSummary(
  config: ViewpointVisibilityConfig,
  forecast: ViewpointVisibilityForecast | null,
  locale: Locale,
  generatedAt: string,
): string {
  const copy = viewpointVisibilityCopy[locale];
  if (!forecast || forecast.stale || forecast.nextHours.hours.length === 0) {
    return VIEWPOINT_FALLBACK[locale](config.shortName, formatUtcTime(generatedAt));
  }

  const utc = formatUtcTime(forecast.fetchedAt);
  const firstHour = forecast.nextHours.hours[0];
  const verdict = copy.verdicts[forecast.nextHours.verdict];
  const cloudNote = forecast.nextHours.cloudLayer ? ` (${copy.cloudLayers[forecast.nextHours.cloudLayer]})` : '';
  const vis = formatVisibilityDistance(firstHour.visibilityMeters, copy.units.km, copy.units.m);
  const metrics: string[] = [];
  if (vis) metrics.push(`${copy.columns.visibility.toLowerCase()} ${vis}`);
  if (firstHour.lowCloudPct !== null) metrics.push(`${copy.columns.lowClouds.toLowerCase()} ${Math.round(firstHour.lowCloudPct)}%`);
  if (firstHour.windSpeedKmh !== null) metrics.push(`${copy.columns.wind.toLowerCase()} ${Math.round(firstHour.windSpeedKmh)} ${copy.units.kmh}`);
  if (firstHour.precipitationMm !== null) {
    const rain = Math.round(firstHour.precipitationMm * 10) / 10;
    metrics.push(`${copy.columns.precipitation.toLowerCase()} ${rain} ${copy.units.mm}`);
  }

  const metricsPart = metrics.length > 0 ? `: ${metrics.join(', ')}` : '';
  return `${AS_OF[locale](utc)}: ${config.shortName} (${config.elevationMeters} m) — ${verdict}${cloudNote}${metricsPart} (${copy.sourceLabel}: Open-Meteo).`;
}

export const SUNNY_CONDITION_LABELS: Record<Locale, Record<SunnySpotCondition, string>> = {
  en: { sunny: 'Sunny', partly_cloudy: 'Partly cloudy', cloudy: 'Cloudy', rainy: 'Rain / showers', unknown: 'Unavailable' },
  pt: { sunny: 'Sol', partly_cloudy: 'Parcialmente nublado', cloudy: 'Nublado', rainy: 'Chuva / aguaceiros', unknown: 'Indisponível' },
  de: { sunny: 'Sonnig', partly_cloudy: 'Teilweise bewölkt', cloudy: 'Bewölkt', rainy: 'Regen / Schauer', unknown: 'Nicht verfügbar' },
  fr: { sunny: 'Ensoleillé', partly_cloudy: 'Partiellement nuageux', cloudy: 'Nuageux', rainy: 'Pluie / averses', unknown: 'Indisponible' },
  es: { sunny: 'Soleado', partly_cloudy: 'Parcialmente nublado', cloudy: 'Nublado', rainy: 'Lluvia / chubascos', unknown: 'No disponible' },
  pl: { sunny: 'Słonecznie', partly_cloudy: 'Częściowo pochmurno', cloudy: 'Pochmurno', rainy: 'Deszcz / przelotne opady', unknown: 'Niedostępne' },
  uk: { sunny: 'Сонячно', partly_cloudy: 'Мінлива хмарність', cloudy: 'Хмарно', rainy: 'Дощ / зливи', unknown: 'Недоступно' },
  ru: { sunny: 'Солнечно', partly_cloudy: 'Переменная облачность', cloudy: 'Облачно', rainy: 'Дождь / ливни', unknown: 'Недоступно' }
};

const SUNNY_SPOT_SHORT_NAMES: Record<string, string> = {
  'calheta-beach': 'Calheta',
  'anjos-waterfall': 'Ponta do Sol',
  funchal: 'Funchal',
  'machico-beach': 'Machico',
  'ponta-de-sao-lourenco': 'Ponta de São Lourenço',
  'porto-moniz-natural-pools': 'Porto Moniz',
  'praia-do-porto-do-seixal': 'Seixal',
  'pico-do-arieiro': 'Pico do Arieiro',
};

const SUNNY_HUB_FALLBACK: Record<Locale, (utc: string) => string> = {
  en: u => `As of ${u}: live Open-Meteo microclimate telemetry across Madeira is temporarily unavailable — use the 25 live webcams below to check sunshine in real time.`,
  pt: u => `Às ${u}: a telemetria Open-Meteo dos microclimas da Madeira está temporariamente indisponível — utilize as webcams em direto abaixo para ver onde há sol.`,
  de: u => `Stand ${u}: die Open-Meteo-Mikroklimadaten für Madeira sind vorübergehend nicht verfügbar — prüfen Sie die Live-Webcams unten für aktuelle Sonne.`,
  fr: u => `À ${u} : les données microclimatiques Open-Meteo pour Madère sont temporairement indisponibles — vérifiez le soleil en direct sur les webcams ci-dessous.`,
  es: u => `A las ${u}: la telemetría de microclimas de Open-Meteo para Madeira no está disponible temporalmente — revisa las webcams en directo abajo.`,
  pl: u => `Stan na ${u}: dane mikroklimatyczne Open-Meteo dla Madery są chwilowo niedostępne — sprawdź słońce na żywo na kamerach poniżej.`,
  uk: u => `Станом на ${u}: живі дані мікроклімату Open-Meteo для Мадейри тимчасово недоступні — перевіряйте сонце наживо на вебкамерах нижче.`,
  ru: u => `По состоянию на ${u}: данные микроклимата Open-Meteo по Мадейре временно недоступны — проверьте солнце в реальном времени на 25 вебкамерах ниже.`
};

export function buildSunnyHubSsrSummary(
  telemetry: SunnyHubTelemetry | null,
  locale: Locale,
  generatedAt: string,
): string {
  if (!telemetry || telemetry.spots.length === 0) {
    return SUNNY_HUB_FALLBACK[locale](formatUtcTime(generatedAt));
  }
  const ranked = telemetry.spots
    .filter(s => s.cloudCoverPct !== null && s.tempC !== null)
    .slice()
    .sort((a, b) => (a.cloudCoverPct ?? 100) - (b.cloudCoverPct ?? 100));

  if (ranked.length === 0) {
    return SUNNY_HUB_FALLBACK[locale](formatUtcTime(telemetry.fetchedAt));
  }

  const utc = formatUtcTime(telemetry.fetchedAt);
  const top = ranked.slice(0, 3).map(s => `${SUNNY_SPOT_SHORT_NAMES[s.slug] ?? s.slug} (${Math.round(s.tempC!)}°C, ${s.cloudCoverPct}% clouds)`);
  const cloudiest = ranked[ranked.length - 1];
  const contrast =
    cloudiest && ranked.length > 3
      ? `; cloudiest: ${SUNNY_SPOT_SHORT_NAMES[cloudiest.slug] ?? cloudiest.slug} (${cloudiest.cloudCoverPct}% clouds)`
      : '';
  return `${AS_OF[locale](utc)}: sunniest Madeira spots right now — ${top.join(', ')}${contrast} (Source: Open-Meteo).`;
}

const HOME_FALLBACK: Record<Locale, (utc: string) => string> = {
  en: u => `As of ${u}: live IPMA / Open-Meteo station readings for Madeira are temporarily refreshing — check our 25 live webcams and FNC airport runway stream for real-time conditions.`,
  pt: u => `Às ${u}: as leituras em direto IPMA / Open-Meteo da Madeira estão a atualizar — consulte as 25 webcams em direto e a pista do aeroporto FNC.`,
  de: u => `Stand ${u}: aktuelle IPMA-/Open-Meteo-Messwerte für Madeira werden gerade aktualisiert — nutzen Sie unsere 25 Live-Webcams und den FNC-Flughafenstream.`,
  fr: u => `À ${u} : les relevés en direct IPMA / Open-Meteo pour Madère sont en cours d’actualisation — consultez nos 25 webcams en direct et le flux de l’aéroport FNC.`,
  es: u => `A las ${u}: las lecturas en directo de IPMA / Open-Meteo para Madeira se están actualizando — consulta nuestras 25 webcams en directo y la pista del aeropuerto FNC.`,
  pl: u => `Stan na ${u}: bieżące odczyty IPMA / Open-Meteo dla Madery są aktualizowane — sprawdź 25 kamer na żywo oraz kamerę lotniska FNC.`,
  uk: u => `Станом на ${u}: живі показники станцій IPMA / Open-Meteo для Мадейри тимчасово оновлюються — перевірте 25 вебкамер наживо та камеру аеропорту FNC.`,
  ru: u => `По состоянию на ${u}: данные станций IPMA / Open-Meteo по Мадейре временно обновляются — проверьте актуальные условия на 25 онлайн-вебкамерах и трансляции полосы аэропорта FNC.`
};

export function buildHomeSsrSummary(data: MadeiraTodayData, locale: Locale): string {
  const utc = formatUtcTime(data.updatedAt);
  const parts: string[] = [];
  if (data.coast.tempC !== null) {
    parts.push(`Funchal ${Math.round(data.coast.tempC)}°C${data.coast.windKmh !== null ? ` (wind ${Math.round(data.coast.windKmh)} km/h)` : ''}`);
  }
  if (data.mountains.tempC !== null) {
    parts.push(`Pico do Arieiro ${Math.round(data.mountains.tempC)}°C`);
  }
  if (data.ocean.tempC !== null) {
    parts.push(`Ocean ${Math.round(data.ocean.tempC)}°C${data.ocean.waveHeightM !== null ? ` (${data.ocean.waveHeightM} m waves)` : ''}`);
  }
  const todayFnc = data.airport.days[0];
  if (todayFnc) {
    const pct = Math.round(todayFnc.peakLimitRatio * 100);
    const compass = formatCompass(todayFnc.peakWindDirMagDeg);
    parts.push(`FNC Runway 05/23 peak gusts ${todayFnc.windKmh} km/h${compass ? ` ${compass}` : ''} — Landing limit ${pct}%`);
  }
  if (parts.length === 0) {
    return HOME_FALLBACK[locale](utc);
  }
  const sources = data.sourcesUsed.length > 0 ? data.sourcesUsed.join(' / ') : 'IPMA / Open-Meteo';
  return `${AS_OF[locale](utc)}: ${parts.join(' · ')} (Sources: ${sources}).`;
}
