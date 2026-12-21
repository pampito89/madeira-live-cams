import type { Locale } from './config';
import type { AirportRiskLevel } from '../madeiraToday';

export type MadeiraTodayUi = {
  intlLocale: string;
  kmh: string;
  kmhShort: string;
  mm: string;
  m: string;
  seasons: {
    winter: string;
    spring: string;
    summer: string;
    autumn: string;
  };
  hero: {
    badgePrefix: string;
    heading: (coast: string, mountains: string) => string;
    subtitle: string;
    airFunchal: string;
    oceanWater: string;
    mountainsPico: string;
    rainWindow: string;
    rainRegions: Record<'north' | 'east' | 'south' | 'mountains', string>;
    levadasDamp: string;
    trailsDry: string;
    waterIdeal: string;
    waterRefreshing: string;
    waterCool: string;
  };
  wardrobe: {
    eyebrow: string;
    title: string;
    summerLabel: string;
    warmLabel: string;
  };
  packing: {
    eyebrow: string;
    title: string;
    gaitersTitle: string;
    shoesTitle: string;
    rainJacketTitle: string;
    sunscreenTitle: string;
    swimwearMoreTitle: string;
  };
  airport: {
    eyebrow: string;
    title: string;
    weekBtn: string;
    dayBtn: string;
    legendNormal: string;
    legendMod: string;
    legendDelays: string;
    legendDiversion: string;
    gustsKey: string;
    sustainedWind: string;
    runwayLimitKey: string;
    ipmaWarning: string;
    unavailableAll: string;
    unavailableSome: string;
    gustsLabel: string;
    windLabel: string;
    limitLabel: string;
    peakLabel: string;
    windyPrefix: string;
    calmAllDay: string;
    nowLabel: string;
    chartAria: string;
    diversionLineLabel: string;
    delayLineLabel: string;
    hint: string;
    risks: Record<AirportRiskLevel, { label: string; note: string }>;
  };
  flightTracker: {
    eyebrow: string;
    subtitle: string;
    camLink: string;
  };
  trailsLoad: {
    eyebrow: string;
    title: string;
    allSlotsBtn: string;
    legendFree: string;
    legendMod: string;
    legendBusy: string;
    legendFull: string;
    subtitle: string;
    unavailable: string;
    avgLabel: string;
    peakLabel: string;
    noOpenSlots: string;
    noDayData: string;
    cachedSlotsLabel: string;
    trailCol: string;
    trailNames: Record<number, string>;
  };
  tools: {
    title: string;
    camsTitle: string;
    camsDesc: string;
    picoTitle: string;
    picoDesc: string;
    slotsTitle: string;
    slotsDesc: string;
    airportTitle: string;
    airportDesc: string;
  };
  seo: {
    title: string;
    description: (dateLabel: string, coast: string, ocean: string, mountains: string) => string;
    faqWeatherQ: string;
    faqClothesQ: string;
  };
};

export const madeiraTodayUi: Record<Locale, MadeiraTodayUi> = {
  en: {
    intlLocale: 'en-GB',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Season: Mild Winter',
      spring: 'Season: Spring',
      summer: 'Season: Summer',
      autumn: 'Season: Autumn',
    },
    hero: {
      badgePrefix: 'Madeira Today',
      heading: (c, m) => `Coast ${c}, Mountains ${m}`,
      subtitle: 'Real temperatures by altitude, ocean conditions, packing tips, and FNC airport outlook.',
      airFunchal: 'Air · Funchal',
      oceanWater: 'Ocean Water',
      mountainsPico: 'Mountains · Pico',
      rainWindow: 'Rain tomorrow',
      rainRegions: { north: 'N', east: 'E', south: 'S', mountains: 'Peaks' },
      levadasDamp: 'Damp on levadas',
      trailsDry: 'Trails mostly dry',
      waterIdeal: 'ideal for swimming',
      waterRefreshing: 'refreshing & swimmable',
      waterCool: 'cool, brisk swim',
    },
    wardrobe: {
      eyebrow: 'Suitcase Balance',
      title: 'Recommended Clothing Mix',
      summerLabel: 'Summer',
      warmLabel: 'Warm / Mountain',
    },
    packing: {
      eyebrow: 'Smart Checklist',
      title: 'What to Pack Right Now',
      gaitersTitle: 'Hiking shoes and silicone shoe covers',
      shoesTitle: 'Trail or grippy walking shoes',
      rainJacketTitle: 'Waterproof rain jacket',
      sunscreenTitle: 'SPF 50+ sunscreen & sunglasses',
      swimwearMoreTitle: 'Extra swimwear',
    },
    airport: {
      eyebrow: 'Madeira Airport (FNC) · 7-Day Wind (km/h)',
      title: 'Do you need flight delay insurance?',
      weekBtn: '7 Days',
      dayBtn: '24h · Day',
      legendNormal: 'Within limits',
      legendMod: 'Gusty · approaching',
      legendDelays: 'Near AIP limit · delays',
      legendDiversion: 'Over AIP limit · diversions',
      gustsKey: 'Gusts (key)',
      sustainedWind: 'Sustained wind',
      runwayLimitKey: 'AIP runway limit',
      ipmaWarning: 'IPMA Warning:',
      unavailableAll: 'The FNC wind forecast is temporarily unavailable.',
      unavailableSome: 'Wind forecast data is unavailable for some of the next 7 days.',
      gustsLabel: 'Gusts',
      windLabel: 'Wind',
      limitLabel: 'Limit',
      peakLabel: 'Peak',
      windyPrefix: 'Windy:',
      calmAllDay: 'Calm all day',
      nowLabel: 'Now',
      chartAria: '7-day hourly wind forecast chart for Madeira Airport (FNC) in km/h with AIP runway limits',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · mountain turbulence, strictest limit',
      delayLineLabel: 'up to 65 km/h · ocean / runway-aligned, no AIP cap',
      hint: 'Hover or tap the chart to inspect hourly wind, direction, and the active AIP Portugal runway limit.',
      risks: {
        ok: { label: 'Normal', note: 'Within runway limits' },
        mod: { label: 'Moderate', note: 'Gusty · approaching limit' },
        hard: { label: 'Difficult', note: 'Near AIP limit · delay / go-around risk' },
        danger: { label: 'Over limit', note: 'Exceeds AIP landing limit · diversion risk' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · FNC Airport',
      subtitle: 'Check live flight status, delays, and approach path to Madeira.',
      camLink: 'FNC Runway Cam & Board →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 Days · Top 5 PR Trails',
      title: '7-Day Load for Top 5 PR Trails',
      allSlotsBtn: 'All trails & slots →',
      legendFree: '< 40% · Low',
      legendMod: '40–74% · Moderate',
      legendBusy: '75–94% · Busy',
      legendFull: '95%+ · Full',
      subtitle: 'Average daily slot load (visitors)',
      unavailable: 'Live SIMplifica load data is temporarily unavailable. Check individual time slots on the trail availability page.',
      avgLabel: 'Avg',
      peakLabel: 'Peak',
      noOpenSlots: "No remaining time slots",
      noDayData: "No data",
      cachedSlotsLabel: "Showing the last successful update.",
      trailCol: 'Trail',
      trailNames: {
        225: '1.2 km · Pedra Rija',
        301: '6.1 km · to Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Live Portal Tools',
      camsTitle: 'All Live Webcams',
      camsDesc: 'Check live mountain and coast cameras.',
      picoTitle: 'Pico Sunrise Radar',
      picoDesc: '10-day cloud inversion & sunrise outlook.',
      slotsTitle: 'PR Trail Availability',
      slotsDesc: 'Check live entry slots for Madeira PR trails.',
      airportTitle: 'FNC Airport & Wind',
      airportDesc: 'Live runway stream, METAR & flight board.',
    },
    seo: {
      title: 'Madeira Today: Live Weather, Water, Packing & FNC Airport | Madeira Live Cams',
      description: (d, c, o, m) => `Madeira today (${d}): Funchal ${c}, Atlantic water ${o}, mountains ${m}. What to pack, 7-day rainfall, and FNC airport wind forecast.`,
      faqWeatherQ: 'What is the weather and ocean temperature in Madeira today?',
      faqClothesQ: 'What clothes should I pack for Madeira right now?',
    },
  },
  pt: {
    intlLocale: 'pt-PT',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Estação: Inverno ameno',
      spring: 'Estação: Primavera',
      summer: 'Estação: Verão',
      autumn: 'Estação: Outono',
    },
    hero: {
      badgePrefix: 'Madeira Hoje',
      heading: (c, m) => `Costa ${c}, Montanhas ${m}`,
      subtitle: 'Temperaturas reais por altitude, oceano, dicas de vestuário e vento no aeroporto FNC.',
      airFunchal: 'Ar · Funchal',
      oceanWater: 'Água do oceano',
      mountainsPico: 'Montanha · Pico',
      rainWindow: 'Chuva amanhã',
      rainRegions: { north: 'N', east: 'E', south: 'S', mountains: 'Serra' },
      levadasDamp: 'Levadas húmidas',
      trailsDry: 'Trilhos maioritariamente secos',
      waterIdeal: 'ideal para nadar',
      waterRefreshing: 'refrescante e agradável',
      waterCool: 'fresca para banhos curtos',
    },
    wardrobe: {
      eyebrow: 'Mala de viagem',
      title: 'Roupa para os próximos 7 dias',
      summerLabel: 'Verão',
      warmLabel: 'Quente / Montanha',
    },
    packing: {
      eyebrow: 'Lista inteligente',
      title: 'O que levar agora',
      gaitersTitle: 'Calçado de caminhada e capas de silicone',
      shoesTitle: 'Ténis de trilho ou calçado aderente',
      rainJacketTitle: 'Casaco impermeável',
      sunscreenTitle: 'Protetor solar SPF 50+ e óculos de sol',
      swimwearMoreTitle: 'Mais fatos de banho',
    },
    airport: {
      eyebrow: 'Aeroporto da Madeira (FNC) · Vento 7 dias (km/h)',
      title: 'Precisa de seguro para o voo?',
      weekBtn: '7 dias',
      dayBtn: '24h · Dia',
      legendNormal: 'Dentro dos limites',
      legendMod: 'Rajadas · perto do limite',
      legendDelays: 'Limite AIP · atrasos',
      legendDiversion: 'Acima do AIP · divergências',
      gustsKey: 'Rajadas (chave)',
      sustainedWind: 'Vento médio',
      runwayLimitKey: 'Limite de pista (AIP)',
      ipmaWarning: 'Aviso IPMA:',
      unavailableAll: 'A previsão de vento para o FNC está temporariamente indisponível.',
      unavailableSome: 'A previsão de vento não está disponível para todos os 7 dias.',
      gustsLabel: 'Rajadas',
      windLabel: 'Vento',
      limitLabel: 'Limite',
      peakLabel: 'Pico',
      windyPrefix: 'Ventoso:',
      calmAllDay: 'Calmo todo o dia',
      nowLabel: 'Agora',
      chartAria: 'Gráfico horário de vento para 7 dias no Aeroporto da Madeira (FNC) em km/h com limites AIP',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · turbulência da serra, limite mais restritivo',
      delayLineLabel: 'até 65 km/h · vento do oceano alinhado com a pista, sem limite AIP',
      hint: 'Passe o cursor ou toque no gráfico para ver vento, direção e o limite AIP Portugal em vigor.',
      risks: {
        ok: { label: 'Normal', note: 'Dentro dos limites da pista' },
        mod: { label: 'Moderado', note: 'Rajadas · aproximação ao limite' },
        hard: { label: 'Difícil', note: 'Perto do limite AIP · risco de atrasos' },
        danger: { label: 'Fora do limite', note: 'Acima do limite AIP · risco de divergência' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Aeroporto FNC',
      subtitle: 'Verifique o estado do voo, atrasos e aproximação à Madeira em tempo real.',
      camLink: 'Câmara da pista e painel FNC →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 dias · Top 5 trilhos PR',
      title: 'Ocupação dos 5 trilhos mais populares',
      allSlotsBtn: 'Todos os trilhos e horários →',
      legendFree: '< 40% · Livre',
      legendMod: '40–74% · Moderado',
      legendBusy: '75–94% · Elevado',
      legendFull: '95%+ · Cheio',
      subtitle: 'Ocupação média diária (não residentes)',
      unavailable: 'Os dados do SIMplifica estão temporariamente indisponíveis. Verifique os horários na página de disponibilidade.',
      avgLabel: 'Média',
      peakLabel: 'Pico',
      noOpenSlots: "Sem horários restantes",
      noDayData: "Sem dados",
      cachedSlotsLabel: "A mostrar a última atualização disponível.",
      trailCol: 'Trilho',
      trailNames: {
        225: '1,2 km · Pedra Rija',
        301: '6,1 km · até Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Ferramentas do portal em direto',
      camsTitle: 'Todas as webcams',
      camsDesc: 'Veja em direto onde há sol e onde há nuvens.',
      picoTitle: 'Nascer do sol no Pico',
      picoDesc: 'Radar de nuvens e inversão para 10 dias.',
      slotsTitle: 'Horários dos trilhos PR',
      slotsDesc: 'Consulte vagas para PR1, PR6, PR8 e outros trilhos.',
      airportTitle: 'Aeroporto e vento (FNC)',
      airportDesc: 'Câmara da pista em direto, METAR e painel de voos.',
    },
    seo: {
      title: 'Madeira Hoje: Tempo, Água, Roupa e Aeroporto FNC | Madeira Live Cams',
      description: (d, c, o, m) => `Madeira hoje (${d}): Funchal ${c}, água ${o}, montanhas ${m}. O que vestir, previsão de chuva para 7 dias e vento no aeroporto FNC.`,
      faqWeatherQ: 'Como está o tempo e a temperatura da água na Madeira hoje?',
      faqClothesQ: 'Que roupa levar para a Madeira agora?',
    },
  },
  de: {
    intlLocale: 'de-DE',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Saison: Milder Winter',
      spring: 'Saison: Frühling',
      summer: 'Saison: Sommer',
      autumn: 'Saison: Herbst',
    },
    hero: {
      badgePrefix: 'Madeira Heute',
      heading: (c, m) => `Küste ${c}, Berge ${m}`,
      subtitle: 'Aktuelle Temperaturen nach Höhenlage, Meerwasser, Packtipps und FNC-Flughafenwind.',
      airFunchal: 'Luft · Funchal',
      oceanWater: 'Meerwasser',
      mountainsPico: 'Berge · Pico',
      rainWindow: 'Niederschlag morgen',
      rainRegions: { north: 'N', east: 'O', south: 'S', mountains: 'Berge' },
      levadasDamp: 'Feucht an Levadas',
      trailsDry: 'Wege meist trocken',
      waterIdeal: 'ideal zum Schwimmen',
      waterRefreshing: 'erfrischend & badetauglich',
      waterCool: 'kühl, für kurze Schwimmrunden',
    },
    wardrobe: {
      eyebrow: 'Koffer-Balance',
      title: 'Empfohlener Kleidermix',
      summerLabel: 'Sommerlich',
      warmLabel: 'Warm / Berge',
    },
    packing: {
      eyebrow: 'Smarte Checkliste',
      title: 'Was jetzt unbedingt mit muss',
      gaitersTitle: 'Wanderschuhe und Silikonüberzieher',
      shoesTitle: 'Wanderschuhe mit gutem Profil',
      rainJacketTitle: 'Wasserdichte Regenjacke',
      sunscreenTitle: 'Sonnencreme SPF 50+ & Sonnenbrille',
      swimwearMoreTitle: 'Mehr Badebekleidung',
    },
    airport: {
      eyebrow: 'Flughafen Madeira (FNC) · 7-Tage-Wind (km/h)',
      title: 'Brauchen Sie eine Flugversicherung?',
      weekBtn: '7 Tage',
      dayBtn: '24 Std · Tag',
      legendNormal: 'Im Limit',
      legendMod: 'Böig · nahe Limit',
      legendDelays: 'Am AIP-Limit · Verspätungen',
      legendDiversion: 'Über AIP-Limit · Umleitungen',
      gustsKey: 'Böen (entscheidend)',
      sustainedWind: 'Mittelwind',
      runwayLimitKey: 'AIP-Pistenlimit',
      ipmaWarning: 'IPMA-Warnung:',
      unavailableAll: 'Die FNC-Windvorhersage ist vorübergehend nicht verfügbar.',
      unavailableSome: 'Für einige der nächsten 7 Tage sind keine Winddaten verfügbar.',
      gustsLabel: 'Böen',
      windLabel: 'Wind',
      limitLabel: 'Limit',
      peakLabel: 'Spitze',
      windyPrefix: 'Windig:',
      calmAllDay: 'Den ganzen Tag ruhig',
      nowLabel: 'Jetzt',
      chartAria: 'Stündliche 7-Tage-Windprognose für Flughafen Madeira (FNC) in km/h mit AIP-Pistenlimits',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · Bergturbulenz, strengstes Limit',
      delayLineLabel: 'bis 65 km/h · Wind vom Ozean längs der Piste, kein AIP-Limit',
      hint: 'Fahren oder tippen Sie auf die Grafik für Wind, Richtung und das aktive AIP-Portugal-Limit.',
      risks: {
        ok: { label: 'Normal', note: 'Innerhalb der Pistenlimits' },
        mod: { label: 'Mäßig', note: 'Böig · Annäherung ans Limit' },
        hard: { label: 'Schwierig', note: 'Nahe AIP-Limit · Verspätungsrisiko' },
        danger: { label: 'Über Limit', note: 'Über AIP-Landelimit · Umleitungsgefahr' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Flughafen FNC',
      subtitle: 'Prüfen Sie Flugstatus, Verspätungen und Landeanflug auf Madeira live.',
      camLink: 'FNC-Landebahn-Kamera & Flugplan →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 Tage · Top 5 PR-Routen',
      title: 'Auslastung der 5 beliebtesten PR-Routen',
      allSlotsBtn: 'Alle Routen & Zeitfenster →',
      legendFree: '< 40% · Frei',
      legendMod: '40–74% · Mäßig',
      legendBusy: '75–94% · Stark',
      legendFull: '95%+ · Voll',
      subtitle: 'Durchschnittliche Tagesauslastung (Besucher)',
      unavailable: 'SIMplifica-Daten sind vorübergehend nicht verfügbar. Prüfen Sie die einzelnen Zeitfenster direkt.',
      avgLabel: 'Schnitt',
      peakLabel: 'Spitze',
      noOpenSlots: "Keine verbleibenden Zeitfenster",
      noDayData: "Keine Daten",
      cachedSlotsLabel: "Letzte erfolgreiche Aktualisierung.",
      trailCol: 'Route',
      trailNames: {
        225: '1,2 km · Pedra Rija',
        301: '6,1 km · zum Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Live-Werkzeuge des Portals',
      camsTitle: 'Alle Live-Webcams',
      camsDesc: 'Sehen Sie live, wo die Sonne scheint und wo Wolken hängen.',
      picoTitle: 'Pico-Sonnenaufgangsradar',
      picoDesc: '10-Tage-Wolken- & Inversionsprognose.',
      slotsTitle: 'PR-Wanderrouten-Slots',
      slotsDesc: 'Freie Zeitfenster für PR1, PR6, PR8 und mehr.',
      airportTitle: 'Flughafen & Wind (FNC)',
      airportDesc: 'Live-Landebahnkamera, METAR & Flugtafel.',
    },
    seo: {
      title: 'Madeira Heute: Wetter, Wasser, Packliste & Flughafen FNC | Madeira Live Cams',
      description: (d, c, o, m) => `Madeira heute (${d}): Funchal ${c}, Atlantik ${o}, Berge ${m}. Kleidungstipps, 7-Tage-Regen und FNC-Windprognose.`,
      faqWeatherQ: 'Wie sind Wetter und Wassertemperatur auf Madeira heute?',
      faqClothesQ: 'Welche Kleidung sollte ich jetzt für Madeira einpacken?',
    },
  },
  fr: {
    intlLocale: 'fr-FR',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Saison : Hiver doux',
      spring: 'Saison : Printemps',
      summer: 'Saison : Été',
      autumn: 'Saison : Automne',
    },
    hero: {
      badgePrefix: 'Madère Aujourd’hui',
      heading: (c, m) => `Côte ${c}, Montagnes ${m}`,
      subtitle: 'Températures réelles par altitude, océan, conseils vestimentaires et vent à l’aéroport FNC.',
      airFunchal: 'Air · Funchal',
      oceanWater: 'Eau de l’océan',
      mountainsPico: 'Montagnes · Pico',
      rainWindow: 'Pluie demain',
      rainRegions: { north: 'N', east: 'E', south: 'S', mountains: 'Monts' },
      levadasDamp: 'Levadas humides',
      trailsDry: 'Sentiers plutôt secs',
      waterIdeal: 'idéale pour nager',
      waterRefreshing: 'rafraîchissante & agréable',
      waterCool: 'fraîche pour bains courts',
    },
    wardrobe: {
      eyebrow: 'Équilibre valise',
      title: 'Vêtements pour les 7 prochains jours',
      summerLabel: 'Été',
      warmLabel: 'Chaud / Montagne',
    },
    packing: {
      eyebrow: 'Liste maline',
      title: 'Quoi emporter maintenant',
      gaitersTitle: 'Chaussures de randonnée et surchaussures en silicone',
      shoesTitle: 'Chaussures de randonnée adhérentes',
      rainJacketTitle: 'Veste imperméable',
      sunscreenTitle: 'Crème solaire SPF 50+ et lunettes',
      swimwearMoreTitle: 'Plusieurs maillots de bain',
    },
    airport: {
      eyebrow: 'Aéroport de Madère (FNC) · Vent 7 jours (km/h)',
      title: 'Faut-il une assurance vol ?',
      weekBtn: '7 jours',
      dayBtn: '24h · Jour',
      legendNormal: 'Dans les limites',
      legendMod: 'Rafales · proche limite',
      legendDelays: 'Limite AIP · retards',
      legendDiversion: 'Hors limite AIP · déroutements',
      gustsKey: 'Rafales (clé)',
      sustainedWind: 'Vent moyen',
      runwayLimitKey: 'Limite piste (AIP)',
      ipmaWarning: 'Alerte IPMA :',
      unavailableAll: 'Les prévisions de vent FNC sont temporairement indisponibles.',
      unavailableSome: 'Les données de vent manquent pour certains des 7 prochains jours.',
      gustsLabel: 'Rafales',
      windLabel: 'Vent',
      limitLabel: 'Limite',
      peakLabel: 'Pic',
      windyPrefix: 'Venteux :',
      calmAllDay: 'Calme toute la journée',
      nowLabel: 'Maint.',
      chartAria: 'Graphique horaire du vent sur 7 jours à l’aéroport de Madère (FNC) en km/h avec limites AIP',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · turbulence montagne, limite la plus stricte',
      delayLineLabel: 'jusqu’à 65 km/h · vent d’océan dans l’axe, sans plafond AIP',
      hint: 'Survolez ou touchez le graphique pour voir le vent, la direction et la limite AIP Portugal active.',
      risks: {
        ok: { label: 'Normal', note: 'Dans les limites de piste' },
        mod: { label: 'Modéré', note: 'Rafales · approche de la limite' },
        hard: { label: 'Difficile', note: 'Proche limite AIP · risque de retards' },
        danger: { label: 'Hors limite', note: 'Au-delà du seuil AIP · risque de déroutement' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Aéroport FNC',
      subtitle: 'Suivez le statut du vol, les retards et l’approche vers Madère en direct.',
      camLink: 'Caméra de piste & vols FNC →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 jours · Top 5 sentiers PR',
      title: 'Affluence des 5 sentiers PR populaires',
      allSlotsBtn: 'Tous les sentiers & créneaux →',
      legendFree: '< 40% · Libre',
      legendMod: '40–74% · Modéré',
      legendBusy: '75–94% · Élevé',
      legendFull: '95%+ · Complet',
      subtitle: 'Occupation moyenne quotidienne (visiteurs)',
      unavailable: 'Les données SIMplifica sont temporairement indisponibles. Consultez la page des créneaux.',
      avgLabel: 'Moy.',
      peakLabel: 'Pic',
      noOpenSlots: "Aucun créneau restant",
      noDayData: "Pas de données",
      cachedSlotsLabel: "Dernière mise à jour disponible.",
      trailCol: 'Sentier',
      trailNames: {
        225: '1,2 km · Pedra Rija',
        301: '6,1 km · vers Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Outils du portail en direct',
      camsTitle: 'Toutes les webcams',
      camsDesc: 'Vérifiez en direct où brille le soleil et où sont les nuages.',
      picoTitle: 'Radar lever du soleil Pico',
      picoDesc: 'Prévisions d’inversion et nuages sur 10 jours.',
      slotsTitle: 'Créneaux sentiers PR',
      slotsDesc: 'Disponibilités en direct pour PR1, PR6, PR8 et autres.',
      airportTitle: 'Aéroport et vent (FNC)',
      airportDesc: 'Caméra de piste en direct, METAR et tableau des vols.',
    },
    seo: {
      title: 'Madère Aujourd’hui : Météo, Eau, Valise & Aéroport FNC | Madeira Live Cams',
      description: (d, c, o, m) => `Madère aujourd’hui (${d}) : Funchal ${c}, océan ${o}, montagnes ${m}. Quoi emporter, pluie sur 7 jours et vent à FNC.`,
      faqWeatherQ: 'Quel temps et quelle température d’eau fait-il à Madère aujourd’hui ?',
      faqClothesQ: 'Quels vêtements emporter à Madère en ce moment ?',
    },
  },
  es: {
    intlLocale: 'es-ES',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Temporada: Invierno suave',
      spring: 'Temporada: Primavera',
      summer: 'Temporada: Verano',
      autumn: 'Temporada: Otoño',
    },
    hero: {
      badgePrefix: 'Madeira Hoy',
      heading: (c, m) => `Costa ${c}, Montañas ${m}`,
      subtitle: 'Temperaturas reales por altitud, océano, qué ropa llevar y viento en el aeropuerto FNC.',
      airFunchal: 'Aire · Funchal',
      oceanWater: 'Agua del océano',
      mountainsPico: 'Montaña · Pico',
      rainWindow: 'Lluvia mañana',
      rainRegions: { north: 'N', east: 'E', south: 'S', mountains: 'Mont.' },
      levadasDamp: 'Levadas húmedas',
      trailsDry: 'Rutas mayormente secas',
      waterIdeal: 'ideal para nadar',
      waterRefreshing: 'refrescante y agradable',
      waterCool: 'fresca para baños cortos',
    },
    wardrobe: {
      eyebrow: 'Equilibrio de maleta',
      title: 'Ropa para los próximos 7 días',
      summerLabel: 'Verano',
      warmLabel: 'Abrigo / Montaña',
    },
    packing: {
      eyebrow: 'Lista inteligente',
      title: 'Qué llevar ahora mismo',
      gaitersTitle: 'Calzado de senderismo y cubrezapatos de silicona',
      shoesTitle: 'Zapatillas de senderismo con agarre',
      rainJacketTitle: 'Chaqueta impermeable',
      sunscreenTitle: 'Protector solar SPF 50+ y gafas de sol',
      swimwearMoreTitle: 'Varios trajes de baño',
    },
    airport: {
      eyebrow: 'Aeropuerto de Madeira (FNC) · Viento 7 días (km/h)',
      title: '¿Necesitas seguro para el vuelo?',
      weekBtn: '7 días',
      dayBtn: '24h · Día',
      legendNormal: 'En límites',
      legendMod: 'Rachas · cerca límite',
      legendDelays: 'Límite AIP · retrasos',
      legendDiversion: 'Sobre AIP · desvíos',
      gustsKey: 'Rachas (clave)',
      sustainedWind: 'Viento medio',
      runwayLimitKey: 'Límite de pista (AIP)',
      ipmaWarning: 'Aviso IPMA:',
      unavailableAll: 'La previsión de viento de FNC no está disponible temporalmente.',
      unavailableSome: 'Faltan datos de viento para algunos de los próximos 7 días.',
      gustsLabel: 'Rachas',
      windLabel: 'Viento',
      limitLabel: 'Límite',
      peakLabel: 'Pico',
      windyPrefix: 'Ventoso:',
      calmAllDay: 'Tranquilo todo el día',
      nowLabel: 'Ahora',
      chartAria: 'Gráfico horario de viento de 7 días para el Aeropuerto de Madeira (FNC) en km/h con límites AIP',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · turbulencia de montaña, límite más estricto',
      delayLineLabel: 'hasta 65 km/h · viento del océano alineado con pista, sin tope AIP',
      hint: 'Pasa el cursor o toca el gráfico para ver viento, dirección y el límite AIP Portugal activo.',
      risks: {
        ok: { label: 'Normal', note: 'Dentro de los límites de pista' },
        mod: { label: 'Moderado', note: 'Rachas · acercándose al límite' },
        hard: { label: 'Difícil', note: 'Cerca del límite AIP · riesgo de retrasos' },
        danger: { label: 'Fuera de límite', note: 'Supera el límite AIP · riesgo de desvío' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Aeropuerto FNC',
      subtitle: 'Consulta el estado del vuelo, retrasos y aproximación a Madeira en directo.',
      camLink: 'Cámara de pista y vuelos FNC →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 días · Top 5 rutas PR',
      title: 'Ocupación de las 5 rutas más populares',
      allSlotsBtn: 'Todas las rutas y horarios →',
      legendFree: '< 40% · Libre',
      legendMod: '40–74% · Moderado',
      legendBusy: '75–94% · Alto',
      legendFull: '95%+ · Completo',
      subtitle: 'Ocupación media diaria (visitantes)',
      unavailable: 'Los datos de SIMplifica no están disponibles temporalmente. Revisa los horarios en la página de rutas.',
      avgLabel: 'Media',
      peakLabel: 'Pico',
      noOpenSlots: "No quedan franjas horarias",
      noDayData: "Sin datos",
      cachedSlotsLabel: "Última actualización disponible.",
      trailCol: 'Ruta',
      trailNames: {
        225: '1,2 km · Pedra Rija',
        301: '6,1 km · a Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Herramientas del portal en directo',
      camsTitle: 'Todas las webcams',
      camsDesc: 'Comprueba en directo dónde hay sol y dónde hay nubes.',
      picoTitle: 'Radar amanecer en Pico',
      picoDesc: 'Previsión de nubes e inversión para 10 días.',
      slotsTitle: 'Horarios de rutas PR',
      slotsDesc: 'Disponibilidad en directo para PR1, PR6, PR8 y más.',
      airportTitle: 'Aeropuerto y viento (FNC)',
      airportDesc: 'Cámara de pista en directo, METAR y panel de vuelos.',
    },
    seo: {
      title: 'Madeira Hoy: Tiempo, Agua, Maleta y Aeropuerto FNC | Madeira Live Cams',
      description: (d, c, o, m) => `Madeira hoy (${d}): Funchal ${c}, agua ${o}, montaña ${m}. Qué ropa llevar, lluvia en 7 días y viento en FNC.`,
      faqWeatherQ: '¿Qué tiempo y temperatura del agua hace hoy en Madeira?',
      faqClothesQ: '¿Qué ropa llevar a Madeira ahora mismo?',
    },
  },
  pl: {
    intlLocale: 'pl-PL',
    kmh: 'km/h',
    kmhShort: 'km/h',
    mm: 'mm',
    m: 'm',
    seasons: {
      winter: 'Sezon: Łagodna zima',
      spring: 'Sezon: Wiosna',
      summer: 'Sezon: Lato',
      autumn: 'Sezon: Jesień',
    },
    hero: {
      badgePrefix: 'Madera Dziś',
      heading: (c, m) => `Wybrzeże ${c}, Góry ${m}`,
      subtitle: 'Aktualne temperatury według wysokości, ocean, porady ubraniowe i wiatr na lotnisku FNC.',
      airFunchal: 'Powietrze · Funchal',
      oceanWater: 'Woda w oceanie',
      mountainsPico: 'Góry · Pico',
      rainWindow: 'Opady jutro',
      rainRegions: { north: 'Pn.', east: 'W.', south: 'Pd.', mountains: 'Góry' },
      levadasDamp: 'Wilgotno na lewadach',
      trailsDry: 'Szlaki głównie suche',
      waterIdeal: 'idealna do kąpieli',
      waterRefreshing: 'orzeźwiająca i przyjemna',
      waterCool: 'chłodna, na krótkie kąpiele',
    },
    wardrobe: {
      eyebrow: 'Balans walizki',
      title: 'Zalecany zestaw ubrań',
      summerLabel: 'Letnie',
      warmLabel: 'Ciepłe / Góry',
    },
    packing: {
      eyebrow: 'Lista na dziś',
      title: 'Co warto spakować teraz',
      gaitersTitle: 'Buty trekkingowe i silikonowe ochraniacze',
      shoesTitle: 'Buty trekkingowe z bieżnikiem',
      rainJacketTitle: 'Wodoodporna kurtka przeciwdeszczowa',
      sunscreenTitle: 'Krem SPF 50+ i okulary przeciwsłoneczne',
      swimwearMoreTitle: 'Więcej strojów kąpielowych',
    },
    airport: {
      eyebrow: 'Lotnisko Madera (FNC) · Wiatr 7 dni (km/h)',
      title: 'Czy warto wykupić ubezpieczenie lotu?',
      weekBtn: '7 dni',
      dayBtn: '24h · Dzień',
      legendNormal: 'W normie',
      legendMod: 'Porywy · blisko limitu',
      legendDelays: 'Granica AIP · opóźnienia',
      legendDiversion: 'Powyżej AIP · przekierowania',
      gustsKey: 'Porywy (kluczowe)',
      sustainedWind: 'Wiatr średni',
      runwayLimitKey: 'Limit pasa (AIP)',
      ipmaWarning: 'Ostrzeżenie IPMA:',
      unavailableAll: 'Prognoza wiatru dla FNC jest chwilowo niedostępna.',
      unavailableSome: 'Brak danych o wietrze dla części z najbliższych 7 dni.',
      gustsLabel: 'Porywy',
      windLabel: 'Wiatr',
      limitLabel: 'Limit',
      peakLabel: 'Szczyt',
      windyPrefix: 'Wietrznie:',
      calmAllDay: 'Spokojnie cały dzień',
      nowLabel: 'Teraz',
      chartAria: '7-dniowy godzinowy wykres wiatru dla lotniska Madera (FNC) w km/h z limitami AIP',
      diversionLineLabel: '28 / 46 km/h (15 / 25 kt) · turbulencje z gór, najostrzejszy limit',
      delayLineLabel: 'do 65 km/h · wiatr znad oceanu wzdłuż pasa, bez limitu AIP',
      hint: 'Najedź lub dotknij wykres, aby sprawdzić wiatr, kierunek i aktywny limit AIP Portugal.',
      risks: {
        ok: { label: 'Norma', note: 'W granicach limitów pasa' },
        mod: { label: 'Umiarkowanie', note: 'Porywy · zbliża się do limitu' },
        hard: { label: 'Trudno', note: 'Blisko limitu AIP · ryzyko opóźnień' },
        danger: { label: 'Ponad limit', note: 'Przekroczony limit AIP · ryzyko przekierowania' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Lotnisko FNC',
      subtitle: 'Sprawdź status lotu, opóźnienia i podejście do lądowania na Maderze na żywo.',
      camLink: 'Kamera pasa i tablica lotów FNC →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 dni · Top 5 szlaków PR',
      title: 'Obłożenie 5 najpopularniejszych szlaków',
      allSlotsBtn: 'Wszystkie szlaki i sloty →',
      legendFree: '< 40% · Luźno',
      legendMod: '40–74% · Średnio',
      legendBusy: '75–94% · Tłoczno',
      legendFull: '95%+ · Brak miejsc',
      subtitle: 'Średnie dzienne obłożenie slotów (turyści)',
      unavailable: 'Dane SIMplifica są chwilowo niedostępne. Sprawdź godziny na stronie dostępności szlaków.',
      avgLabel: 'Średnia',
      peakLabel: 'Szczyt',
      noOpenSlots: "Brak pozostałych terminów",
      noDayData: "Brak danych",
      cachedSlotsLabel: "Ostatnia dostępna aktualizacja.",
      trailCol: 'Szlak',
      trailNames: {
        225: '1,2 km · Pedra Rija',
        301: '6,1 km · na Pico Ruivo',
        264: 'Levada das 25 Fontes',
        188: 'Ponta de São Lourenço',
        226: 'Vereda do Pico Ruivo',
      },
    },
    tools: {
      title: 'Narzędzia portalu na żywo',
      camsTitle: 'Wszystkie kamery na żywo',
      camsDesc: 'Zobacz na żywo, gdzie świeci słońce, a gdzie są chmury.',
      picoTitle: 'Radar wschodu na Pico',
      picoDesc: 'Prognoza chmur i inwersji na 10 dni.',
      slotsTitle: 'Sloty szlaków PR',
      slotsDesc: 'Wolne wejścia na PR1, PR6, PR8 i inne trasy.',
      airportTitle: 'Lotnisko i wiatr (FNC)',
      airportDesc: 'Kamera pasa na żywo, METAR i tablica lotów.',
    },
    seo: {
      title: 'Madera Dziś: Pogoda, Woda, Pakowanie i Lotnisko FNC | Madeira Live Cams',
      description: (d, c, o, m) => `Madera dziś (${d}): Funchal ${c}, ocean ${o}, góry ${m}. Co spakować, opady 7-dniowe i wiatr na lotnisku FNC.`,
      faqWeatherQ: 'Jaka jest dziś pogoda i temperatura wody na Maderze?',
      faqClothesQ: 'Jakie ubrania spakować teraz na Maderę?',
    },
  },
  uk: {
    intlLocale: 'uk-UA',
    kmh: 'км/год',
    kmhShort: 'км/г',
    mm: 'мм',
    m: 'м',
    seasons: {
      winter: "Сезон: М'яка зима",
      spring: 'Сезон: Весна',
      summer: 'Сезон: Сонячне літо',
      autumn: 'Сезон: Оксамитова осінь',
    },
    hero: {
      badgePrefix: 'Мадейра сьогодні',
      heading: (c, m) => `Внизу ${c}, у горах ${m}`,
      subtitle: 'Реальна температура по висотах, океан, поради щодо одягу та умови в аеропорту.',
      airFunchal: 'Повітря · Фуншал',
      oceanWater: 'Вода в океані',
      mountainsPico: 'Гори · Піку',
      rainWindow: 'Опади завтра',
      rainRegions: { north: 'Пн.', east: 'Сх.', south: 'Пд.', mountains: 'Гори' },
      levadasDamp: 'Волого на левадах',
      trailsDry: 'Стежки сухі',
      waterIdeal: 'ідеально для купання',
      waterRefreshing: 'бадьоро, але комфортно',
      waterCool: 'прохолодно, краще для коротких запливів',
    },
    wardrobe: {
      eyebrow: 'Гардероб у валізу',
      title: 'Одяг на найближчі 7 днів',
      summerLabel: 'Літнє',
      warmLabel: 'Тепле / гірське',
    },
    packing: {
      eyebrow: 'Рекомендації зараз',
      title: 'Що точно взяти з собою',
      gaitersTitle: 'Трекінгове взуття й силіконові чохли',
      shoesTitle: 'Кросівки з хорошим протектором',
      rainJacketTitle: 'Дощовик або мембранна куртка',
      sunscreenTitle: 'Сонцезахисний крем SPF 50+ та окуляри',
      swimwearMoreTitle: 'Запасний купальний комплект',
    },
    airport: {
      eyebrow: 'Аеропорт FNC · Вітер на 7 днів (км/год)',
      title: 'Чи потрібна страховка на рейс?',
      weekBtn: '7 днів',
      dayBtn: '24 год · день',
      legendNormal: 'У межах норми',
      legendMod: 'Пориви · близько до ліміту',
      legendDelays: 'На межі AIP · затримки',
      legendDiversion: 'Вище AIP · ризик не сісти',
      gustsKey: 'Пориви (ключові)',
      sustainedWind: 'Середній вітер',
      runwayLimitKey: 'Ліміт смуги (AIP)',
      ipmaWarning: 'Попередження IPMA:',
      unavailableAll: 'Прогноз вітру для FNC тимчасово недоступний.',
      unavailableSome: 'Прогноз вітру доступний не на всі 7 днів.',
      gustsLabel: 'Пориви',
      windLabel: 'Вітер',
      limitLabel: 'Ліміт',
      peakLabel: 'Пік',
      windyPrefix: 'Вітряно:',
      calmAllDay: 'Спокійно весь день',
      nowLabel: 'Зараз',
      chartAria: 'Погодинний графік вітру в аеропорту Фуншала (FNC) на 7 днів у км/год з лімітами AIP',
      diversionLineLabel: '28 / 46 км/год (15 / 25 вуз.) · турбулентність з гір, найжорсткіший ліміт',
      delayLineLabel: 'до 65 км/год · вітер з океану вздовж смуги, без обмежень AIP',
      hint: 'Наведіть або торкніться графіка, щоб побачити вітер, напрямок і чинний ліміт посадки AIP Portugal.',
      risks: {
        ok: { label: 'Штатно', note: 'У межах лімітів смуги' },
        mod: { label: 'Помірно', note: 'Пориви · наближення до ліміту' },
        hard: { label: 'Складно', note: 'На межі AIP · ризик затримок і кіл' },
        danger: { label: 'Вище ліміту', note: 'Перевищення ліміту AIP · ризик відходу на запасний' },
      },
    },
    flightTracker: {
      eyebrow: 'Flightradar24 · Аеропорт FNC',
      subtitle: 'Перевірте статус рейсу, затримки та маршрут посадки в реальному часі.',
      camLink: 'Камера смуги і табло FNC →',
    },
    trailsLoad: {
      eyebrow: 'SIMplifica · 7 днів · 5 топ-маршрутів',
      title: 'Завантаженість популярних маршрутів',
      allSlotsBtn: 'Усі маршрути і слоти →',
      legendFree: '< 40% · Вільно',
      legendMod: '40–74% · Помірно',
      legendBusy: '75–94% · Високе',
      legendFull: '95%+ · Зайнято',
      subtitle: 'Середня завантаженість слотів за день (нерезиденти)',
      unavailable: 'Дані завантаженості SIMplifica тимчасово недоступні. Перевірте слоти на сторінці завантаженості маршрутів.',
      avgLabel: 'Середня',
      peakLabel: 'Пік',
      noOpenSlots: "На цей день слотів більше немає",
      noDayData: "Немає даних",
      cachedSlotsLabel: "Показано останні успішно завантажені дані.",
      trailCol: 'Маршрут',
      trailNames: {
        225: '1.2 км · Педра-Ріжа',
        301: '6.1 км · до Піку-Руйву',
        264: 'Левада 25 Фонтеш',
        188: 'Понта-де-Сан-Лоренсу',
        226: 'Вереда-ду-Піку-Руйву',
      },
    },
    tools: {
      title: 'Інструменти порталу в реальному часі',
      camsTitle: 'Усі вебкамери Мадейри',
      camsDesc: 'Подивитися наживо, де зараз сонце, а де хмари.',
      picoTitle: 'Схід на Піку-ду-Аріейру',
      picoDesc: 'Радар хмарності та інверсії на 10 днів.',
      slotsTitle: 'Слоти маршрутів PR',
      slotsDesc: 'Вільні вікна на PR1, PR6, PR8 та інші стежки.',
      airportTitle: 'Аеропорт і вітер (FNC)',
      airportDesc: 'Жива камера смуги, METAR та табло рейсів.',
    },
    seo: {
      title: 'Мадейра сьогодні: погода, вода, що взяти та аеропорт | Madeira Live Cams',
      description: (d, c, o, m) => `Мадейра сьогодні (${d}): у Фуншалі ${c}, вода ${o}, у горах ${m}. Поради що вдягати, прогноз опадів на 7 днів та ризики для літаків в аеропорту FNC.`,
      faqWeatherQ: 'Яка сьогодні погода на Мадейрі та температура води?',
      faqClothesQ: 'Який одяг брати на Мадейру зараз?',
    },
  },
};
