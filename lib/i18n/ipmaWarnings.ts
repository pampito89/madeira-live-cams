import type { IpmaWarning } from '../madeiraToday';
import type { Locale } from './config';

type WarningSeverity = 'yellow' | 'orange' | 'red';
type WarningAreaKey = 'MCS' | 'MCN' | 'MRM' | 'MPS';
type WarningTypeKey =
  | 'wind'
  | 'rain'
  | 'thunderstorm'
  | 'seas'
  | 'fog'
  | 'snow'
  | 'cold'
  | 'heat'
  | 'weather';

type IpmaLocaleCopy = {
  levels: Record<WarningSeverity, string>;
  areas: Record<WarningAreaKey, string>;
  types: Record<WarningTypeKey, string>;
  rain: {
    showersHeavyThunder: string;
    showersThunder: string;
    heavyThunder: string;
    showersHeavy: string;
    persistentHeavy: string;
    heavy: string;
    default: string;
    hailSuffix: string;
  };
  wind: {
    gustsUpTo: (kmh: string) => string;
    gustsUpToHighlands: (kmh: string) => string;
    strongHighlands: string;
    default: string;
  };
  seas: {
    wavesRange: (min: string, max: string) => string;
    wavesUpTo: (max: string) => string;
    default: string;
  };
  thunderstorm: {
    frequent: string;
    default: string;
  };
  fog: {
    persistent: string;
    default: string;
  };
  snow: {
    aboveAltitude: (m: string) => string;
    default: string;
  };
  cold: string;
  heat: string;
  weather: string;
};

const IPMA_COPY: Record<Locale, IpmaLocaleCopy> = {
  en: {
    levels: { yellow: 'Yellow', orange: 'Orange', red: 'Red' },
    areas: {
      MCS: 'South coast',
      MCN: 'North coast',
      MRM: 'Mountains',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Wind',
      rain: 'Rain',
      thunderstorm: 'Thunderstorms',
      seas: 'Rough seas',
      fog: 'Fog',
      snow: 'Snow',
      cold: 'Cold weather',
      heat: 'Hot weather',
      weather: 'Weather',
    },
    rain: {
      showersHeavyThunder: 'Periods of rain or showers, at times heavy and with thunderstorms.',
      showersThunder: 'Periods of rain or showers, locally with thunderstorms.',
      heavyThunder: 'Heavy rain, locally accompanied by thunderstorms.',
      showersHeavy: 'Periods of rain or showers, at times heavy.',
      persistentHeavy: 'Persistent rain, at times heavy.',
      heavy: 'Occasionally heavy rain.',
      default: 'Periods of rain or showers expected.',
      hailSuffix: ' Possible hail.',
    },
    wind: {
      gustsUpTo: kmh => `Strong wind with gusts up to ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Strong wind with gusts up to ${kmh} km/h, especially in the mountains.`,
      strongHighlands: 'Strong wind and gusts, especially in the mountains.',
      default: 'Strong wind and gusts expected.',
    },
    seas: {
      wavesRange: (min, max) => `Rough seas with waves of ${min}–${max} m.`,
      wavesUpTo: max => `Rough seas with waves up to ${max} m.`,
      default: 'Rough seas and high waves expected.',
    },
    thunderstorm: {
      frequent: 'Frequent and scattered thunderstorms.',
      default: 'Thunderstorms expected.',
    },
    fog: {
      persistent: 'Persistent dense fog.',
      default: 'Dense fog expected.',
    },
    snow: {
      aboveAltitude: m => `Snowfall expected above ${m} m.`,
      default: 'Snowfall expected in the mountains.',
    },
    cold: 'Persistent low minimum temperatures.',
    heat: 'Persistent high maximum temperatures.',
    weather: 'Active weather warning for Madeira.',
  },
  pt: {
    levels: { yellow: 'Amarelo', orange: 'Laranja', red: 'Vermelho' },
    areas: {
      MCS: 'Costa Sul',
      MCN: 'Costa Norte',
      MRM: 'Regiões Montanhosas',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Vento',
      rain: 'Precipitação',
      thunderstorm: 'Trovoada',
      seas: 'Agitação marítima',
      fog: 'Nevoeiro',
      snow: 'Neve',
      cold: 'Tempo frio',
      heat: 'Tempo quente',
      weather: 'Meteorologia',
    },
    rain: {
      showersHeavyThunder: 'Períodos de chuva ou aguaceiros, por vezes fortes e acompanhados de trovoada.',
      showersThunder: 'Períodos de chuva ou aguaceiros, acompanhados de trovoada.',
      heavyThunder: 'Precipitação forte, acompanhada de trovoada.',
      showersHeavy: 'Períodos de chuva ou aguaceiros, por vezes fortes.',
      persistentHeavy: 'Precipitação persistente, por vezes forte.',
      heavy: 'Precipitação por vezes forte.',
      default: 'Períodos de chuva ou aguaceiros.',
      hailSuffix: ' Possibilidade de granizo.',
    },
    wind: {
      gustsUpTo: kmh => `Vento forte com rajadas até ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Vento forte com rajadas até ${kmh} km/h, em especial nas terras altas.`,
      strongHighlands: 'Vento forte com rajadas, em especial nas terras altas.',
      default: 'Vento forte com rajadas.',
    },
    seas: {
      wavesRange: (min, max) => `Agitação marítima com ondas de ${min} a ${max} m.`,
      wavesUpTo: max => `Agitação marítima com ondas até ${max} m.`,
      default: 'Agitação marítima forte.',
    },
    thunderstorm: {
      frequent: 'Trovoadas frequentes e dispersas.',
      default: 'Condições favoráveis à ocorrência de trovoada.',
    },
    fog: {
      persistent: 'Nevoeiro persistente.',
      default: 'Nevoeiro denso.',
    },
    snow: {
      aboveAltitude: m => `Queda de neve acima de ${m} m.`,
      default: 'Queda de neve nas regiões montanhosas.',
    },
    cold: 'Persistência de valores baixos da temperatura mínima.',
    heat: 'Persistência de valores elevados da temperatura máxima.',
    weather: 'Aviso meteorológico ativo para a Madeira.',
  },
  de: {
    levels: { yellow: 'Gelb', orange: 'Orange', red: 'Rot' },
    areas: {
      MCS: 'Südküste',
      MCN: 'Nordküste',
      MRM: 'Berge',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Wind',
      rain: 'Regen',
      thunderstorm: 'Gewitter',
      seas: 'Hoher Seegang',
      fog: 'Nebel',
      snow: 'Schnee',
      cold: 'Kälte',
      heat: 'Hitze',
      weather: 'Wetter',
    },
    rain: {
      showersHeavyThunder: 'Zeitweise Regen oder Schauer, örtlich stark und von Gewittern begleitet.',
      showersThunder: 'Zeitweise Regen oder Schauer, örtlich mit Gewittern.',
      heavyThunder: 'Starker Regen, örtlich begleitet von Gewittern.',
      showersHeavy: 'Zeitweise Regen oder Schauer, örtlich stark.',
      persistentHeavy: 'Anhaltender, zeitweise starker Regen.',
      heavy: 'Zeitweise starker Regen.',
      default: 'Zeitweise Regen oder Schauer erwartet.',
      hailSuffix: ' Hagel möglich.',
    },
    wind: {
      gustsUpTo: kmh => `Starker Wind mit Böen bis ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Starker Wind mit Böen bis ${kmh} km/h, besonders in den Bergen.`,
      strongHighlands: 'Starker Wind und Böen, besonders in den Bergen.',
      default: 'Starker Wind und Böen erwartet.',
    },
    seas: {
      wavesRange: (min, max) => `Hoher Seegang mit Wellen von ${min}–${max} m.`,
      wavesUpTo: max => `Hoher Seegang mit Wellen bis ${max} m.`,
      default: 'Hoher Seegang und hohe Wellen erwartet.',
    },
    thunderstorm: {
      frequent: 'Häufige und verbreitete Gewitter.',
      default: 'Gewitter erwartet.',
    },
    fog: {
      persistent: 'Anhaltender dichter Nebel.',
      default: 'Dichter Nebel erwartet.',
    },
    snow: {
      aboveAltitude: m => `Schneefall oberhalb von ${m} m erwartet.`,
      default: 'Schneefall in den Bergen erwartet.',
    },
    cold: 'Anhaltend niedrige Tiefsttemperaturen.',
    heat: 'Anhaltend hohe Höchsttemperaturen.',
    weather: 'Aktive Wetterwarnung für Madeira.',
  },
  fr: {
    levels: { yellow: 'Jaune', orange: 'Orange', red: 'Rouge' },
    areas: {
      MCS: 'Côte sud',
      MCN: 'Côte nord',
      MRM: 'Montagnes',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Vent',
      rain: 'Pluie',
      thunderstorm: 'Orages',
      seas: 'Forte houle',
      fog: 'Brouillard',
      snow: 'Neige',
      cold: 'Froid',
      heat: 'Chaleur',
      weather: 'Météo',
    },
    rain: {
      showersHeavyThunder: 'Épisodes de pluie ou d’averses, parfois forts et accompagnés d’orages.',
      showersThunder: 'Épisodes de pluie ou d’averses, localement accompagnés d’orages.',
      heavyThunder: 'Fortes pluies, localement accompagnées d’orages.',
      showersHeavy: 'Épisodes de pluie ou d’averses, parfois forts.',
      persistentHeavy: 'Pluies persistantes, parfois fortes.',
      heavy: 'Pluies parfois fortes.',
      default: 'Épisodes de pluie ou d’averses attendus.',
      hailSuffix: ' Risque de grêle.',
    },
    wind: {
      gustsUpTo: kmh => `Vent fort avec rafales jusqu’à ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Vent fort avec rafales jusqu’à ${kmh} km/h, surtout en montagne.`,
      strongHighlands: 'Vent fort et rafales, surtout en montagne.',
      default: 'Vent fort et rafales attendus.',
    },
    seas: {
      wavesRange: (min, max) => `Forte houle avec des vagues de ${min} à ${max} m.`,
      wavesUpTo: max => `Forte houle avec des vagues jusqu’à ${max} m.`,
      default: 'Forte houle et hautes vagues attendues.',
    },
    thunderstorm: {
      frequent: 'Orages fréquents et dispersés.',
      default: 'Orages attendus.',
    },
    fog: {
      persistent: 'Brouillard dense persistant.',
      default: 'Brouillard dense attendu.',
    },
    snow: {
      aboveAltitude: m => `Chutes de neige attendues au-dessus de ${m} m.`,
      default: 'Chutes de neige attendues en montagne.',
    },
    cold: 'Persistance de basses températures minimales.',
    heat: 'Persistance de hautes températures maximales.',
    weather: 'Alerte météo active pour Madère.',
  },
  es: {
    levels: { yellow: 'Amarillo', orange: 'Naranja', red: 'Rojo' },
    areas: {
      MCS: 'Costa sur',
      MCN: 'Costa norte',
      MRM: 'Montañas',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Viento',
      rain: 'Lluvia',
      thunderstorm: 'Tormentas',
      seas: 'Oleaje',
      fog: 'Niebla',
      snow: 'Nieve',
      cold: 'Frío',
      heat: 'Calor',
      weather: 'Tiempo',
    },
    rain: {
      showersHeavyThunder: 'Periodos de lluvia o chubascos, a veces fuertes y acompañados de tormentas.',
      showersThunder: 'Periodos de lluvia o chubascos, localmente con tormentas.',
      heavyThunder: 'Lluvia fuerte, localmente acompañada de tormentas.',
      showersHeavy: 'Periodos de lluvia o chubascos, a veces fuertes.',
      persistentHeavy: 'Lluvia persistente, a veces fuerte.',
      heavy: 'Lluvia ocasionalmente fuerte.',
      default: 'Se esperan periodos de lluvia o chubascos.',
      hailSuffix: ' Posible granizo.',
    },
    wind: {
      gustsUpTo: kmh => `Viento fuerte con rachas de hasta ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Viento fuerte con rachas de hasta ${kmh} km/h, especialmente en montañas.`,
      strongHighlands: 'Viento fuerte y rachas, especialmente en las montañas.',
      default: 'Se esperan viento fuerte y rachas.',
    },
    seas: {
      wavesRange: (min, max) => `Fuerte oleaje con olas de ${min}–${max} m.`,
      wavesUpTo: max => `Fuerte oleaje con olas de hasta ${max} m.`,
      default: 'Se espera fuerte oleaje.',
    },
    thunderstorm: {
      frequent: 'Tormentas frecuentes y dispersas.',
      default: 'Se esperan tormentas.',
    },
    fog: {
      persistent: 'Niebla densa persistente.',
      default: 'Se espera niebla densa.',
    },
    snow: {
      aboveAltitude: m => `Se esperan nevadas por encima de ${m} m.`,
      default: 'Se esperan nevadas en las montañas.',
    },
    cold: 'Persistencia de temperaturas mínimas bajas.',
    heat: 'Persistencia de temperaturas máximas elevadas.',
    weather: 'Aviso meteorológico activo para Madeira.',
  },
  pl: {
    levels: { yellow: 'Żółty', orange: 'Pomarańczowy', red: 'Czerwony' },
    areas: {
      MCS: 'Południowe wybrzeże',
      MCN: 'Północne wybrzeże',
      MRM: 'Góry',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Wiatr',
      rain: 'Opady',
      thunderstorm: 'Burze',
      seas: 'Wysokie fale',
      fog: 'Mgła',
      snow: 'Śnieg',
      cold: 'Zimno',
      heat: 'Upał',
      weather: 'Pogoda',
    },
    rain: {
      showersHeavyThunder: 'Okresami deszcz lub przelotne opady, miejscami silne i z burzami.',
      showersThunder: 'Okresami deszcz lub przelotne opady, lokalnie z burzami.',
      heavyThunder: 'Silny deszcz, lokalnie z burzami.',
      showersHeavy: 'Okresami deszcz lub przelotne opady, miejscami silne.',
      persistentHeavy: 'Uporczywy deszcz, miejscami silny.',
      heavy: 'Okresami silny deszcz.',
      default: 'Spodziewane okresowe opady deszczu.',
      hailSuffix: ' Możliwy grad.',
    },
    wind: {
      gustsUpTo: kmh => `Silny wiatr w porywach do ${kmh} km/h.`,
      gustsUpToHighlands: kmh => `Silny wiatr w porywach do ${kmh} km/h, szczególnie w górach.`,
      strongHighlands: 'Silny wiatr i porywy, szczególnie w górach.',
      default: 'Spodziewany silny wiatr i porywy.',
    },
    seas: {
      wavesRange: (min, max) => `Wzburzone morze z falami ${min}–${max} m.`,
      wavesUpTo: max => `Wzburzone morze z falami do ${max} m.`,
      default: 'Spodziewane wzburzone morze i wysokie fale.',
    },
    thunderstorm: {
      frequent: 'Częste i rozproszone burze.',
      default: 'Spodziewane burze.',
    },
    fog: {
      persistent: 'Utrzymująca się gęsta mgła.',
      default: 'Spodziewana gęsta mgła.',
    },
    snow: {
      aboveAltitude: m => `Opady śniegu powyżej ${m} m.`,
      default: 'Spodziewane opady śniegu w górach.',
    },
    cold: 'Utrzymujące się niskie temperatury minimalne.',
    heat: 'Utrzymujące się wysokie temperatury maksymalne.',
    weather: 'Aktywne ostrzeżenie pogodowe dla Madery.',
  },
  uk: {
    levels: { yellow: 'Жовтий', orange: 'Помаранчевий', red: 'Червоний' },
    areas: {
      MCS: 'Південне узбережжя',
      MCN: 'Північне узбережжя',
      MRM: 'Гори',
      MPS: 'Порту-Санту',
    },
    types: {
      wind: 'Вітер',
      rain: 'Опади',
      thunderstorm: 'Грози',
      seas: 'Шторм на морі',
      fog: 'Туман',
      snow: 'Сніг',
      cold: 'Холод',
      heat: 'Спека',
      weather: 'Погода',
    },
    rain: {
      showersHeavyThunder: 'Періодичні дощі або зливи, місцями сильні та з грозами.',
      showersThunder: 'Періодичні дощі або зливи, місцями з грозами.',
      heavyThunder: 'Сильний дощ, місцями з грозами.',
      showersHeavy: 'Періодичні дощі або зливи, місцями сильні.',
      persistentHeavy: 'Тривалий, місцями сильний дощ.',
      heavy: 'Місцями сильні опади.',
      default: 'Очікуються періодичні дощі або зливи.',
      hailSuffix: ' Можливий град.',
    },
    wind: {
      gustsUpTo: kmh => `Сильний вітер із поривами до ${kmh} км/год.`,
      gustsUpToHighlands: kmh => `Сильний вітер із поривами до ${kmh} км/год, особливо в горах.`,
      strongHighlands: 'Сильний вітер і пориви, особливо в горах.',
      default: 'Очікується сильний вітер і пориви.',
    },
    seas: {
      wavesRange: (min, max) => `Сильне хвилювання моря, хвилі ${min}–${max} м.`,
      wavesUpTo: max => `Сильне хвилювання моря, хвилі до ${max} м.`,
      default: 'Очікується сильне хвилювання моря та високі хвилі.',
    },
    thunderstorm: {
      frequent: 'Часті та розсіяні грози.',
      default: 'Очікуються грози.',
    },
    fog: {
      persistent: 'Стійкий густий туман.',
      default: 'Очікується густий туман.',
    },
    snow: {
      aboveAltitude: m => `Очікується снігопад вище ${m} м.`,
      default: 'Очікується снігопад у горах.',
    },
    cold: 'Стійке зниження мінімальних температур.',
    heat: 'Стійкі високі максимальні температури.',
    weather: 'Активне погодне попередження для Мадейри.',
  },
  ru: {
    levels: { yellow: 'Жёлтый', orange: 'Оранжевый', red: 'Красный' },
    areas: {
      MCS: 'Южное побережье',
      MCN: 'Северное побережье',
      MRM: 'Горы',
      MPS: 'Porto Santo',
    },
    types: {
      wind: 'Ветер',
      rain: 'Дождь',
      thunderstorm: 'Грозы',
      seas: 'Сильное волнение на море',
      fog: 'Туман',
      snow: 'Снег',
      cold: 'Холодная погода',
      heat: 'Жаркая погода',
      weather: 'Погода',
    },
    rain: {
      showersHeavyThunder: 'Периодические дожди или ливни, местами сильные и с грозами.',
      showersThunder: 'Периодические дожди или ливни, местами с грозами.',
      heavyThunder: 'Сильный дождь, местами с грозами.',
      showersHeavy: 'Периодические дожди или ливни, местами сильные.',
      persistentHeavy: 'Затяжной дождь, местами сильный.',
      heavy: 'Местами сильный дождь.',
      default: 'Ожидаются периодические дожди или ливни.',
      hailSuffix: ' Возможен град.',
    },
    wind: {
      gustsUpTo: kmh => `Сильный ветер с порывами до ${kmh} км/ч.`,
      gustsUpToHighlands: kmh => `Сильный ветер с порывами до ${kmh} км/ч, особенно в горах.`,
      strongHighlands: 'Сильный ветер и порывы, особенно в горах.',
      default: 'Ожидаются сильный ветер и порывы.',
    },
    seas: {
      wavesRange: (min, max) => `Сильное волнение на море с волнами ${min}–${max} м.`,
      wavesUpTo: max => `Сильное волнение на море с волнами до ${max} м.`,
      default: 'Ожидаются сильное волнение на море и высокие волны.',
    },
    thunderstorm: {
      frequent: 'Частые и рассеянные грозы.',
      default: 'Ожидаются грозы.',
    },
    fog: {
      persistent: 'Устойчивый густой туман.',
      default: 'Ожидается густой туман.',
    },
    snow: {
      aboveAltitude: m => `Ожидается снегопад выше ${m} м.`,
      default: 'Ожидается снегопад в горах.',
    },
    cold: 'Устойчивые низкие минимальные температуры.',
    heat: 'Устойчивые высокие максимальные температуры.',
    weather: 'Действует погодное предупреждение для Мадейры.',
  }
};

function norm(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

function classifyType(rawType: string): WarningTypeKey {
  const t = norm(rawType);
  if (t.includes('vento')) return 'wind';
  if (t.includes('precipit') || t.includes('chuva')) return 'rain';
  if (t.includes('trovoad')) return 'thunderstorm';
  if (t.includes('agitac') || t.includes('marit')) return 'seas';
  if (t.includes('nevoeir')) return 'fog';
  if (t.includes('neve')) return 'snow';
  if (t.includes('frio')) return 'cold';
  if (t.includes('quente') || t.includes('calor')) return 'heat';
  return 'weather';
}

function normalizeSeverity(level: string): WarningSeverity {
  if (level === 'red' || level === 'orange' || level === 'yellow') return level;
  return 'yellow';
}

function buildLocalizedDescription(
  typeKey: WarningTypeKey,
  rawText: string,
  locale: Locale,
  copy: IpmaLocaleCopy,
): string {
  // Keep authentic Portuguese IPMA bulletin text on Portuguese pages.
  if (locale === 'pt' && rawText.trim().length > 0) {
    return rawText.trim();
  }

  const text = norm(rawText);

  if (typeKey === 'rain') {
    const hasShowers = text.includes('aguaceir');
    const hasHeavy = text.includes('fort');
    const hasThunder = text.includes('trovoad');
    const hasPersistent = text.includes('persistent');
    const hasHail = text.includes('graniz');

    let base: string;
    if (hasShowers && hasHeavy && hasThunder) base = copy.rain.showersHeavyThunder;
    else if (hasShowers && hasThunder) base = copy.rain.showersThunder;
    else if (hasHeavy && hasThunder) base = copy.rain.heavyThunder;
    else if (hasShowers && hasHeavy) base = copy.rain.showersHeavy;
    else if (hasPersistent && hasHeavy) base = copy.rain.persistentHeavy;
    else if (hasHeavy) base = copy.rain.heavy;
    else base = copy.rain.default;

    return hasHail ? `${base}${copy.rain.hailSuffix}` : base;
  }

  if (typeKey === 'wind') {
    const gustMatch = text.match(/rajad\w*[^0-9]{0,20}(\d{2,3})\s*km\/h/) ?? text.match(/(\d{2,3})\s*km\/h/);
    const highlands = text.includes('terras altas') || text.includes('montanh');
    if (gustMatch) {
      return highlands ? copy.wind.gustsUpToHighlands(gustMatch[1]) : copy.wind.gustsUpTo(gustMatch[1]);
    }
    return highlands ? copy.wind.strongHighlands : copy.wind.default;
  }

  if (typeKey === 'seas') {
    const rangeMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:a|-)\s*(\d+(?:[.,]\d+)?)\s*m/);
    if (rangeMatch) {
      return copy.seas.wavesRange(rangeMatch[1].replace(',', '.'), rangeMatch[2].replace(',', '.'));
    }
    const upToMatch = text.match(/ate\s*(\d+(?:[.,]\d+)?)\s*m/);
    if (upToMatch) {
      return copy.seas.wavesUpTo(upToMatch[1].replace(',', '.'));
    }
    return copy.seas.default;
  }

  if (typeKey === 'thunderstorm') {
    return text.includes('frequent') || text.includes('dispers')
      ? copy.thunderstorm.frequent
      : copy.thunderstorm.default;
  }

  if (typeKey === 'fog') {
    return text.includes('persistent') ? copy.fog.persistent : copy.fog.default;
  }

  if (typeKey === 'snow') {
    const altMatch = text.match(/acima\s+(?:de|dos)\s+(\d{3,4})\s*m/);
    return altMatch ? copy.snow.aboveAltitude(altMatch[1]) : copy.snow.default;
  }

  if (typeKey === 'cold') return copy.cold;
  if (typeKey === 'heat') return copy.heat;
  return copy.weather;
}

export type LocalizedIpmaWarning = {
  severity: WarningSeverity;
  levelLabel: string;
  areaLabel: string | null;
  typeLabel: string;
  description: string;
};

const SEVERITY_RANK: Record<WarningSeverity, number> = { yellow: 1, orange: 2, red: 3 };

export function pickPrimaryIpmaWarning(warnings: IpmaWarning[]): IpmaWarning | null {
  if (!warnings.length) return null;
  return [...warnings].sort((a, b) => {
    const sevDiff = SEVERITY_RANK[normalizeSeverity(b.level)] - SEVERITY_RANK[normalizeSeverity(a.level)];
    if (sevDiff !== 0) return sevDiff;
    // Prefer South Coast (airport FNC) on equal severity
    if (a.area === 'MCS' && b.area !== 'MCS') return -1;
    if (b.area === 'MCS' && a.area !== 'MCS') return 1;
    return 0;
  })[0];
}

export function localizeIpmaWarning(warning: IpmaWarning, locale: Locale): LocalizedIpmaWarning {
  const copy = IPMA_COPY[locale] ?? IPMA_COPY.en;
  const severity = normalizeSeverity(warning.level);
  const typeKey = classifyType(warning.type);
  const areaKey = warning.area as WarningAreaKey;
  const areaLabel = copy.areas[areaKey] ?? null;

  return {
    severity,
    levelLabel: copy.levels[severity],
    areaLabel,
    typeLabel: copy.types[typeKey],
    description: buildLocalizedDescription(typeKey, warning.text, locale, copy),
  };
}
