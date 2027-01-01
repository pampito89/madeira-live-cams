import type { Locale } from './i18n/config';
import type { FaqItem } from './seoOverrides';

export type AirportWindLimitRow = {
  sectorMag: string;
  runway: string;
  meanLimit: string;
  gustLimit: string;
  note: Record<Locale, string>;
};

export const LPMA_WIND_LIMIT_ROWS: AirportWindLimitRow[] = [
  {
    sectorMag: '300°–010° MAG',
    runway: '05 / 23',
    meanLimit: '15 kt (28 km/h)',
    gustLimit: '25 kt (46 km/h)',
    note: {
      en: 'Strictest sector — northerly mountain rotor & severe turbulence',
      pt: 'Setor mais restritivo — rotor de montanha a norte e turbulência forte',
      de: 'Strengster Sektor — Nord-Bergrotor und starke Turbulenzen',
      fr: 'Secteur le plus strict — rotor de montagne du nord et fortes turbulences',
      es: 'Sector más estricto — rotor de montaña del norte y turbulencia severa',
      pl: 'Najbardziej restrykcyjny sektor — północny rotor górski i silne turbulencje',
      uk: 'Найсуворіший сектор — північний гірський ротор і сильна турбулентність',
      ru: 'Самый строгий сектор — северный горный ротор и сильная турбулентность'
    },
  },
  {
    sectorMag: '020°–040° MAG',
    runway: '05',
    meanLimit: '20 kt (37 km/h)',
    gustLimit: '30 kt (56 km/h)',
    note: {
      en: 'Northeast trade winds — moderate coastal turbulence',
      pt: 'Ventos alísios de nordeste — turbulência costeira moderada',
      de: 'Nordost-Passatwind — mäßige Küstenturbulenzen',
      fr: 'Alizés de nord-est — turbulences côtières modérées',
      es: 'Alisios del noreste — turbulencia costera moderada',
      pl: 'Pasaty północno-wschodnie — umiarkowane turbulencje przybrzeżne',
      uk: 'Північно-східні пасати — помірна прибережна турбулентність',
      ru: 'Северо-восточные пассаты — умеренная прибрежная турбулентность'
    },
  },
  {
    sectorMag: '120°–140° MAG',
    runway: '05',
    meanLimit: '20 kt (37 km/h)',
    gustLimit: '30 kt (56 km/h)',
    note: {
      en: 'Southeast crosswind component on Runway 05',
      pt: 'Componente de vento cruzado de sueste na Pista 05',
      de: 'Südost-Seitenwind auf Landebahn 05',
      fr: 'Vent traversier de sud-est sur la piste 05',
      es: 'Viento lateral del sureste en la Pista 05',
      pl: 'Boczny wiatr południowo-wschodni na pasie 05',
      uk: 'Південно-східний боковий вітер на смузі 05',
      ru: 'Юго-восточный боковой ветер на полосе 05'
    },
  },
  {
    sectorMag: '141°–190° MAG',
    runway: '23',
    meanLimit: '15 kt (28 km/h)',
    gustLimit: '25 kt (46 km/h)',
    note: {
      en: 'Southerly crosswind limit on Runway 23',
      pt: 'Limite de vento cruzado de sul na Pista 23',
      de: 'Südlicher Seitenwind-Grenzwert auf Landebahn 23',
      fr: 'Limite de vent traversier du sud sur la piste 23',
      es: 'Límite de viento lateral del sur en la Pista 23',
      pl: 'Południowy limit wiatru bocznego na pasie 23',
      uk: 'Південний ліміт бокового вітру на смузі 23',
      ru: 'Южное ограничение бокового ветра на полосе 23'
    },
  },
  {
    sectorMag: '200°–230° MAG',
    runway: '23',
    meanLimit: '25 kt (46 km/h)',
    gustLimit: '25 kt incl. gusts',
    note: {
      en: 'Southwest flow — measured on MID / Rosário anemometers',
      pt: 'Fluxo de sudoeste — medido nos anemómetros MID / Rosário',
      de: 'Südwest-Strömung — gemessen an den MID-/Rosário-Anemometern',
      fr: 'Flux de sud-ouest — mesuré sur les anémomètres MID / Rosário',
      es: 'Flujo del suroeste — medido en los anemómetros MID / Rosário',
      pl: 'Wiatr południowo-zachodni — pomiar na anemometrach MID / Rosário',
      uk: 'Південно-західний потік — вимірюється на анемометрах MID / Rosário',
      ru: 'Юго-западный поток — измеряется анемометрами MID / Rosário'
    },
  },
];

export const AIRPORT_WIND_TABLE_COPY: Record<Locale, {
  heading: string;
  intro: string;
  cols: { sector: string; runway: string; mean: string; gusts: string; note: string };
  sourceNote: string;
}> = {
  en: {
    heading: 'Official Madeira Airport (LPMA / FNC) Runway 05/23 Wind Limits',
    intro: 'Mandatory landing wind limits published in AIP Portugal (LPMA AD 2.20, NAV Portugal) for magnetic wind sectors on Runway 05/23. Individual airlines may apply stricter aircraft-specific crosswind caps.',
    cols: { sector: 'Wind sector (MAG)', runway: 'Runway', mean: 'Mean limit', gusts: 'Gust limit', note: 'Operational note' },
    sourceNote: 'Reference: AIP Portugal LPMA AD 2.20 (NAV Portugal) & NOAA AviationWeather METAR.',
  },
  pt: {
    heading: 'Limites Oficiais de Vento — Pista 05/23 (LPMA / FNC)',
    intro: 'Limites obrigatórios de vento para aterragem publicados no AIP Portugal (LPMA AD 2.20, NAV Portugal) por setor magnético na Pista 05/23. As companhias aéreas podem aplicar limites ainda mais restritivos.',
    cols: { sector: 'Setor (MAG)', runway: 'Pista', mean: 'Vento médio', gusts: 'Rajadas', note: 'Nota operacional' },
    sourceNote: 'Referência: AIP Portugal LPMA AD 2.20 (NAV Portugal) e NOAA AviationWeather METAR.',
  },
  de: {
    heading: 'Offizielle Windlimits Flughafen Madeira (LPMA / FNC) Piste 05/23',
    intro: 'Verbindliche Landewind-Grenzwerte laut AIP Portugal (LPMA AD 2.20, NAV Portugal) nach magnetischen Windsektoren auf Piste 05/23. Airlines können strengere Flugzeuglimits anwenden.',
    cols: { sector: 'Windsektor (MAG)', runway: 'Piste', mean: 'Mittelwind', gusts: 'Böenlimit', note: 'Hinweis' },
    sourceNote: 'Quelle: AIP Portugal LPMA AD 2.20 (NAV Portugal) & NOAA AviationWeather METAR.',
  },
  fr: {
    heading: 'Limites Officielles de Vent — Piste 05/23 (LPMA / FNC)',
    intro: 'Limites obligatoires de vent à l’atterrissage publiées dans l’AIP Portugal (LPMA AD 2.20, NAV Portugal) par secteur magnétique sur la piste 05/23. Les compagnies peuvent appliquer des seuils plus stricts.',
    cols: { sector: 'Secteur (MAG)', runway: 'Piste', mean: 'Vent moyen', gusts: 'Rafales', note: 'Remarque' },
    sourceNote: 'Source : AIP Portugal LPMA AD 2.20 (NAV Portugal) & NOAA AviationWeather METAR.',
  },
  es: {
    heading: 'Límites Oficiales de Viento — Pista 05/23 (LPMA / FNC)',
    intro: 'Límites obligatorios de viento para aterrizaje publicados en AIP Portugal (LPMA AD 2.20, NAV Portugal) por sector magnético en la Pista 05/23. Las aerolíneas pueden aplicar límites más estrictos.',
    cols: { sector: 'Sector (MAG)', runway: 'Pista', mean: 'Viento medio', gusts: 'Rachas', note: 'Nota operativa' },
    sourceNote: 'Referencia: AIP Portugal LPMA AD 2.20 (NAV Portugal) y NOAA AviationWeather METAR.',
  },
  pl: {
    heading: 'Oficjalne Limity Wiatru — Pas 05/23 Lotnisko Madera (LPMA / FNC)',
    intro: 'Obowiązkowe limity wiatru do lądowania opublikowane w AIP Portugal (LPMA AD 2.20, NAV Portugal) dla sektorów magnetycznych na pasie 05/23. Linie lotnicze mogą stosować ostrzejsze ograniczenia.',
    cols: { sector: 'Sektor (MAG)', runway: 'Pas', mean: 'Wiatr średni', gusts: 'Porywy', note: 'Uwaga operacyjna' },
    sourceNote: 'Źródło: AIP Portugal LPMA AD 2.20 (NAV Portugal) oraz NOAA AviationWeather METAR.',
  },
  uk: {
    heading: 'Офіційні ліміти вітру смуги 05/23 аеропорту Мадейри (LPMA / FNC)',
    intro: 'Обов’язкові ліміти вітру для посадки згідно з AIP Portugal (LPMA AD 2.20, NAV Portugal) за магнітними секторами на смузі 05/23. Окремі авіакомпанії можуть застосовувати ще суворіші обмеження.',
    cols: { sector: 'Сектор (MAG)', runway: 'Смуга', mean: 'Середній вітер', gusts: 'Пориви', note: 'Особливість' },
    sourceNote: 'Джерело: AIP Portugal LPMA AD 2.20 (NAV Portugal) та NOAA AviationWeather METAR.',
  },
  ru: {
    heading: 'Официальные ограничения ветра в аэропорту Мадейры (LPMA / FNC) — полоса 05/23',
    intro: 'Обязательные ограничения ветра при посадке, опубликованные в AIP Portugal (LPMA AD 2.20, NAV Portugal) для магнитных секторов на полосе 05/23. Отдельные авиакомпании могут применять более строгие ограничения по боковому ветру для конкретного типа самолёта.',
    cols: { sector: 'Сектор ветра (MAG)', runway: 'Полоса', mean: 'Средний предел', gusts: 'Предел порывов', note: 'Примечание' },
    sourceNote: 'Источник: AIP Portugal LPMA AD 2.20 (NAV Portugal) и NOAA AviationWeather METAR.',
  }
};

export const AIRPORT_FAQS: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: 'Why are flights diverted at Madeira Airport (FNC)?',
      answer: 'Madeira Airport sits between steep northern mountains and the Atlantic Ocean. When winds blow from 300°–010° magnetic across the peaks, mountain rotor turbulence and windshear form over Runway 05/23. If gusts exceed mandatory AIP Portugal limits, pilots hold offshore or divert to Porto Santo (PXO), Lisbon, Faro, or Tenerife.',
    },
    {
      question: 'What are the official wind limits for landing at Madeira Airport (LPMA)?',
      answer: 'Under AIP Portugal LPMA AD 2.20, the strictest mandatory limit is 15 kt mean / 25 kt gusts (28 / 46 km/h) for winds from 300°–010° MAG and 141°–190° MAG (RWY 23). For 020°–040° MAG and 120°–140° MAG (RWY 05) the limit is 20 kt mean / 30 kt gusts (37 / 56 km/h).',
    },
    {
      question: 'How do I read the live LPMA METAR on this page?',
      answer: 'METAR LPMA reports official weather every 30 minutes from NOAA AviationWeather. The wind group (for example 02018G28KT) means wind from 020° true at 18 knots with gusts to 28 knots; 9999 or CAVOK means at least 10 km visibility, and Q followed by four digits is barometric pressure in hPa.',
    },
    {
      question: 'Does a yellow or red wind status mean Madeira Airport is closed?',
      answer: 'No. Our weather indicator compares observed METAR wind and Open-Meteo gusts against AIP sector limits to flag delay or diversion risk. Actual landing decisions belong to air traffic control, airlines, and flight crews — always confirm your flight on ANA Madeira Airport real-time arrivals.',
    },
  ],
  pt: [
    {
      question: 'Porque é que os voos são desviados no Aeroporto da Madeira (FNC)?',
      answer: 'O Aeroporto da Madeira fica entre montanhas íngremes a norte e o Atlântico. Quando o vento sopra do setor 300°–010° magnético, cria turbulência de rotor e windshear sobre a Pista 05/23. Se as rajadas ultrapassarem os limites obrigatórios do AIP Portugal, os aviões entram em espera ou divergem para o Porto Santo (PXO), Lisboa ou Canárias.',
    },
    {
      question: 'Quais são os limites oficiais de vento para aterrar na Madeira (LPMA)?',
      answer: 'Segundo o AIP Portugal LPMA AD 2.20, o limite mais restritivo é de 15 nós médios / 25 nós de rajada (28 / 46 km/h) entre 300°–010° MAG e 141°–190° MAG (Pista 23). Entre 020°–040° MAG e 120°–140° MAG (Pista 05), o limite é de 20 nós médios / 30 nós de rajada (37 / 56 km/h).',
    },
    {
      question: 'Como interpretar o METAR LPMA em tempo real?',
      answer: 'O METAR LPMA é atualizado de 30 em 30 minutos via NOAA AviationWeather. Um grupo como 02018G28KT indica vento de 020° a 18 nós com rajadas de 28 nós; 9999 ou CAVOK significa visibilidade mínima de 10 km.',
    },
    {
      question: 'Um aviso amarelo ou vermelho significa que o aeroporto está encerrado?',
      answer: 'Não. O indicador compara o METAR observado e as rajadas previstas com os limites de setor AIP para sinalizar risco de atrasos ou desvios. Confirme sempre o estado do seu voo no quadro oficial da ANA Aeroportos.',
    },
  ],
  de: [
    {
      question: 'Warum werden Flüge am Flughafen Madeira (FNC) umgeleitet?',
      answer: 'Der Flughafen Madeira liegt zwischen steilen Bergen und dem Atlantik. Bei Nordwind (300°–010° magnetisch) entstehen Leewirbel und Windscherungen über Piste 05/23. Überschreiten Böen die verbindlichen AIP-Portugal-Limits, drehen Flugzeuge Warteschleifen oder weichen nach Porto Santo (PXO), Lissabon oder Teneriffa aus.',
    },
    {
      question: 'Welche offiziellen Windlimits gelten am Flughafen Madeira (LPMA)?',
      answer: 'Laut AIP Portugal LPMA AD 2.20 liegt das strengste Limit bei 15 kt Mittelwind / 25 kt Böen (28 / 46 km/h) für 300°–010° MAG sowie 141°–190° MAG (Piste 23). Für 020°–040° MAG und 120°–140° MAG (Piste 05) gelten 20 kt Mittelwind / 30 kt Böen (37 / 56 km/h).',
    },
    {
      question: 'Wie liest man das aktuelle LPMA-METAR?',
      answer: 'Das LPMA-METAR von NOAA AviationWeather erscheint alle 30 Minuten. 02018G28KT steht für Wind aus 020° mit 18 Knoten und Böen bis 28 Knoten; 9999 oder CAVOK bedeutet mindestens 10 km Sicht.',
    },
    {
      question: 'Bedeutet eine gelbe oder rote Windwarnung, dass der Flughafen gesperrt ist?',
      answer: 'Nein. Die Anzeige vergleicht METAR- und Prognosewerte mit den AIP-Sektorlimits als Risiko-Orientierung. Die Entscheidung treffen Flugsicherung und Crew — prüfen Sie Ihren Flug immer auf der offiziellen ANA-Ankunftstafel.',
    },
  ],
  fr: [
    {
      question: 'Pourquoi les vols sont-ils déroutés à l’aéroport de Madère (FNC) ?',
      answer: 'L’aéroport de Madère est encadré par des montagnes abruptes et l’Atlantique. Par vent du nord (300°–010° magnétique), des turbulences de rotor se forment sur la piste 05/23. Au-delà des limites obligatoires de l’AIP Portugal, les avions attendent ou se déroutent vers Porto Santo (PXO), Lisbonne ou Tenerife.',
    },
    {
      question: 'Quelles sont les limites officielles de vent à l’aéroport de Madère (LPMA) ?',
      answer: 'Selon l’AIP Portugal LPMA AD 2.20, la limite la plus stricte est de 15 kt moyens / 25 kt rafales (28 / 46 km/h) pour 300°–010° MAG et 141°–190° MAG (piste 23), et 20 kt / 30 kt (37 / 56 km/h) pour 020°–040° MAG et 120°–140° MAG (piste 05).',
    },
    {
      question: 'Comment lire le METAR LPMA en direct ?',
      answer: 'Le METAR LPMA est publié toutes les 30 minutes via NOAA AviationWeather. Par exemple 02018G28KT indique un vent du 020° à 18 nœuds avec rafales à 28 nœuds ; 9999 ou CAVOK signifie une visibilité d’au moins 10 km.',
    },
    {
      question: 'Un indicateur jaune ou rouge signifie-t-il que l’aéroport est fermé ?',
      answer: 'Non. Il s’agit d’un indicateur de risque basé sur le METAR et les limites AIP. Vérifiez toujours le statut officiel de votre vol sur le tableau des arrivées ANA Madeira Airport.',
    },
  ],
  es: [
    {
      question: '¿Por qué se desvían vuelos en el Aeropuerto de Madeira (FNC)?',
      answer: 'El aeropuerto está entre montañas escarpadas y el Atlántico. Con viento del norte (300°–010° magnético) se generan turbulencias y cizalladura sobre la Pista 05/23. Si las rachas superan los límites del AIP Portugal, los aviones esperan o se desvían a Porto Santo (PXO), Lisboa o Tenerife.',
    },
    {
      question: '¿Cuáles son los límites oficiales de viento en Madeira (LPMA)?',
      answer: 'Según AIP Portugal LPMA AD 2.20, el límite más estricto es de 15 kt medios / 25 kt rachas (28 / 46 km/h) en 300°–010° MAG y 141°–190° MAG (Pista 23), y 20 kt / 30 kt (37 / 56 km/h) en 020°–040° MAG y 120°–140° MAG (Pista 05).',
    },
    {
      question: '¿Cómo interpretar el METAR LPMA en directo?',
      answer: 'El METAR LPMA se actualiza cada 30 minutos desde NOAA AviationWeather. Un grupo como 02018G28KT indica viento del 020° a 18 nudos con rachas de 28 nudos; 9999 o CAVOK equivale a 10 km o más de visibilidad.',
    },
    {
      question: '¿Un aviso amarillo o rojo significa que el aeropuerto está cerrado?',
      answer: 'No. Nuestro indicador compara el METAR y las rachas con los límites AIP para estimar el riesgo de retrasos o desvíos. Confirma siempre tu vuelo en las llegadas oficiales de ANA.',
    },
  ],
  pl: [
    {
      question: 'Dlaczego samoloty na Maderze (FNC) są przekierowywane?',
      answer: 'Lotnisko leży między stromymi górami a Atlantykiem. Przy wietrze północnym (300°–010° magnetycznie) nad pasem 05/23 tworzą się rotory i uskoki wiatru. Gdy porywy przekraczają limity AIP Portugal, załogi krążą lub lądują na Porto Santo (PXO), w Lizbonie albo na Teneryfie.',
    },
    {
      question: 'Jakie są oficjalne limity wiatru na lotnisku Madera (LPMA)?',
      answer: 'Według AIP Portugal LPMA AD 2.20 najostrzejszy limit wynosi 15 kt średnio / 25 kt w porywach (28 / 46 km/h) dla sektorów 300°–010° MAG i 141°–190° MAG (pas 23), oraz 20 kt / 30 kt (37 / 56 km/h) dla 020°–040° MAG i 120°–140° MAG (pas 05).',
    },
    {
      question: 'Jak czytać depeszę METAR LPMA na żywo?',
      answer: 'METAR LPMA z NOAA AviationWeather aktualizuje się co 30 minut. Zapis 02018G28KT oznacza wiatr z kierunku 020° o prędkości 18 węzłów w porywach do 28 węzłów; 9999 lub CAVOK oznacza widoczność co najmniej 10 km.',
    },
    {
      question: 'Czy żółty lub czerwony status oznacza zamknięcie lotniska?',
      answer: 'Nie. To wskaźnik ryzyka opóźnień lub przekierowań względem limitów AIP. Ostateczny status lotu zawsze sprawdzaj na oficjalnej tablicy przylotów ANA.',
    },
  ],
  uk: [
    {
      question: 'Чому рейси в аеропорту Мадейри (FNC) перенаправляють?',
      answer: 'Аеропорт розташований між стрімкими горами та океаном. Коли вітер дме з півночі (300°–010° магнітних), над смугою 05/23 виникають гірський ротор і зсув вітру. Якщо пориви перевищують обов’язкові ліміти AIP Portugal, літаки йдуть у зону очікування або на запасні аеродроми (Порту-Санту PXO, Лісабон, Тенерифе).',
    },
    {
      question: 'Які офіційні ліміти вітру діють в аеропорту Мадейри (LPMA)?',
      answer: 'Згідно з AIP Portugal LPMA AD 2.20, найсуворіший ліміт — 15 вузлів середній / 25 вузлів пориви (28 / 46 км/год) для секторів 300°–010° MAG та 141°–190° MAG (смуга 23). Для 020°–040° MAG і 120°–140° MAG (смуга 05) діє ліміт 20 / 30 вузлів (37 / 56 км/год).',
    },
    {
      question: 'Як читати живий METAR LPMA на цій сторінці?',
      answer: 'METAR LPMA від NOAA AviationWeather оновлюється кожні 30 хвилин. Група 02018G28KT означає вітер із напрямку 020° швидкістю 18 вузлів із поривами до 28 вузлів; 9999 або CAVOK — видимість щонайменше 10 км.',
    },
    {
      question: 'Чи означає жовтий або червоний статус, що аеропорт закритий?',
      answer: 'Ні. Індикатор порівнює спостереження METAR і пориви з лімітами AIP, щоб показати ризик затримок або диверсій. Рішення про посадку ухвалюють диспетчери й екіпаж — перевіряйте статус рейсу на офіційному табло ANA.',
    },
  ],
  ru: [
    {
      question: 'Почему рейсы в аэропорту Мадейры (FNC) уходят на запасной аэродром?',
      answer: 'Аэропорт Мадейры расположен между крутыми северными горами и Атлантическим океаном. При ветре с магнитного направления 300°–010° через вершины над полосой 05/23 образуются горный ротор и сдвиг ветра. Если порывы превышают обязательные ограничения AIP Portugal, экипажи уходят в зону ожидания над океаном или перенаправляются в Порту-Санту (PXO), Лиссабон, Фару или на Тенерифе.',
    },
    {
      question: 'Каковы официальные ограничения ветра для посадки в аэропорту Мадейры (LPMA)?',
      answer: 'Согласно AIP Portugal LPMA AD 2.20, самое строгое обязательное ограничение — 15 kt среднего ветра / 25 kt в порывах (28 / 46 km/h) для секторов 300°–010° MAG и 141°–190° MAG (RWY 23). Для 020°–040° MAG и 120°–140° MAG (RWY 05) действует лимит 20 kt среднего ветра / 30 kt в порывах (37 / 56 km/h).',
    },
    {
      question: 'Как читать сводку METAR LPMA в реальном времени на этой странице?',
      answer: 'METAR LPMA передаёт официальную погоду каждые 30 минут от NOAA AviationWeather. Группа ветра (например, 02018G28KT) означает ветер с направления 020° скоростью 18 узлов с порывами до 28 узлов; 9999 или CAVOK означает видимость не менее 10 км, а Q с четырьмя цифрами — атмосферное давление в гПа.',
    },
    {
      question: 'Означает ли жёлтый или красный статус ветра, что аэропорт Мадейры закрыт?',
      answer: 'Нет. Наш индикатор сравнивает фактический ветер из METAR и порывы из Open-Meteo с секторальными ограничениями AIP, чтобы оценить риск задержек или ухода на запасной аэродром. Окончательные решения о посадке принимают диспетчеры, авиакомпании и экипажи — всегда проверяйте статус рейса на официальном онлайн-табло прилётов ANA Madeira Airport.',
    },
  ]
};
