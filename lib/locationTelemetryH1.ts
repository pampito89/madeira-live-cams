import type { Locale } from './i18n/config';

/**
 * Entity + search-intent H1 headings across all 7 languages for the 11 telemetry
 * locations (plus Bica da Cana), including fixing the English H1 on
 * `achadas-da-cruz-cable-car` (previously Portuguese "Teleférico das Achadas da Cruz").
 */
export const TELEMETRY_LOCATION_H1: Record<string, Record<Locale, string>> = {
  'fanal-forest': {
    en: 'Fanal Forest: Fog Forecast & Live Visibility Today',
    pt: 'Floresta do Fanal: Previsão de Nevoeiro e Visibilidade Hoje',
    de: 'Fanal Wald: Nebel-Prognose & Aktuelle Sicht Heute',
    fr: 'Forêt de Fanal : Prévision de Brouillard & Visibilité',
    es: 'Bosque de Fanal: Previsión de Niebla y Visibilidad Hoy',
    pl: 'Las Fanal: Prognoza Mgły i Widoczność Dziś',
    uk: 'Ліс Фанал: прогноз туману та видимість сьогодні',
    ru: 'Fanal Forest: Fog Forecast & Live Visibility Today'
  },
  'cabo-girao-skywalk': {
    en: 'Cabo Girão Skywalk: Live Clouds, Visibility & Tickets',
    pt: 'Cabo Girão Skywalk: Nuvens, Visibilidade e Bilhetes Hoje',
    de: 'Cabo Girão Skywalk: Wolken, Sicht & Tickets Heute',
    fr: 'Cabo Girão Skywalk : Nuages, Visibilité & Billets',
    es: 'Cabo Girão Skywalk: Nubes, Visibilidad y Entradas Hoy',
    pl: 'Cabo Girão Skywalk: Chmury, Widoczność i Bilety',
    uk: 'Кабу-Жіран Skywalk: хмари, видимість і квитки сьогодні',
    ru: 'Cabo Girão Skywalk: Live Clouds, Visibility & Tickets'
  },
  'ponta-de-sao-lourenco': {
    en: 'Ponta de São Lourenço (PR8): Live Wind & Trail Weather',
    pt: 'Ponta de São Lourenço (PR8): Vento e Tempo no Trilho',
    de: 'Ponta de São Lourenço (PR8): Wind & Wanderwetter Heute',
    fr: 'Ponta de São Lourenço (PR8) : Vent & Météo du Sentier',
    es: 'Ponta de São Lourenço (PR8): Viento y Clima de la Ruta',
    pl: 'Ponta de São Lourenço (PR8): Wiatr i Pogoda na Szlaku',
    uk: 'Понта-де-Сан-Лоренсу (PR8): вітер і погода на маршруті',
    ru: 'Ponta de São Lourenço (PR8): Live Wind & Trail Weather'
  },
  'pr6-25-fontes': {
    en: 'PR6 Levada das 25 Fontes: Live Rain, Weather & Slots',
    pt: 'PR6 Levada das 25 Fontes: Chuva, Tempo e Vagas Hoje',
    de: 'PR6 Levada das 25 Fontes: Regen, Wetter & Zeitfenster',
    fr: 'PR6 Levada das 25 Fontes : Pluie, Météo & Créneaux',
    es: 'PR6 Levada das 25 Fontes: Lluvia, Clima y Plazas Hoy',
    pl: 'PR6 Levada das 25 Fontes: Deszcz, Pogoda i Sloty',
    uk: 'PR6 Левада 25 Фонтеш: дощ, погода і слоти сьогодні',
    ru: 'PR6 Levada das 25 Fontes: Live Rain, Weather & Slots'
  },
  'pr9-levada-do-caldeirao-verde': {
    en: 'PR9 Levada do Caldeirão Verde: Rain & Trail Visibility',
    pt: 'PR9 Levada do Caldeirão Verde: Chuva e Visibilidade Hoje',
    de: 'PR9 Levada do Caldeirão Verde: Regen & Sicht Heute',
    fr: 'PR9 Levada do Caldeirão Verde : Pluie & Visibilité',
    es: 'PR9 Levada do Caldeirão Verde: Lluvia y Visibilidad Hoy',
    pl: 'PR9 Levada do Caldeirão Verde: Deszcz i Widoczność',
    uk: 'PR9 Левада Кальдейран-Верде: дощ і видимість на маршруті',
    ru: 'PR9 Levada do Caldeirão Verde: Rain & Trail Visibility'
  },
  'anjos-waterfall': {
    en: 'Cascata dos Anjos (Anjos Waterfall): Closure Status & Weather',
    pt: 'Cascata dos Anjos: Estado de Encerramento e Tempo Hoje',
    de: 'Cascata dos Anjos: Sperrungs-Status & Wetter Heute',
    fr: 'Cascata dos Anjos : Statut de Fermeture & Météo',
    es: 'Cascata dos Anjos (Cascada de Anjos): Estado y Clima Hoy',
    pl: 'Cascata dos Anjos: Status Zamknięcia i Pogoda Dziś',
    uk: 'Водоспад Cascata dos Anjos: статус доступу та погода',
    ru: 'Cascata dos Anjos (Anjos Waterfall): Closure Status & Weather'
  },
  'achadas-da-cruz-cable-car': {
    en: 'Achadas da Cruz Cable Car: Live Wind, Hours & Visibility',
    pt: 'Teleférico das Achadas da Cruz: Vento, Horário e Visibilidade',
    de: 'Seilbahn Achadas da Cruz: Wind, Zeiten & Sicht Heute',
    fr: 'Téléphérique d’Achadas da Cruz : Vent, Horaires & Météo',
    es: 'Teleférico de Achadas da Cruz: Viento, Horarios y Clima',
    pl: 'Kolejka Achadas da Cruz: Wiatr, Godziny i Widoczność',
    uk: 'Канатна дорога Ашадаш-да-Круш: вітер, графік і видимість',
    ru: 'Achadas da Cruz Cable Car: Live Wind, Hours & Visibility'
  },
  'porto-moniz-natural-pools': {
    en: 'Porto Moniz Natural Pools: Live Webcam, Waves & Weather',
    pt: 'Piscinas Naturais de Porto Moniz: Webcam, Mar e Tempo',
    de: 'Naturpools Porto Moniz: Live-Webcam, Wellen & Wetter',
    fr: 'Piscines Naturelles de Porto Moniz : Webcam, Mer & Météo',
    es: 'Piscinas Naturales de Porto Moniz: Webcam, Mar y Clima',
    pl: 'Baseny Naturalne Porto Moniz: Kamera, Fale i Pogoda',
    uk: 'Природні басейни Порту-Моніш: вебкамера, хвилі й погода',
    ru: 'Porto Moniz Natural Pools: Live Webcam, Waves & Weather'
  },
  'praia-do-porto-do-seixal': {
    en: 'Seixal Black Sand Beach: Live Webcam, Clouds & Waves',
    pt: 'Praia do Porto do Seixal: Webcam, Nuvens e Estado do Mar',
    de: 'Strand Seixal (Praia do Porto do Seixal): Webcam & Wetter',
    fr: 'Plage de Sable Noir de Seixal : Webcam, Nuages & Mer',
    es: 'Playa de Seixal (Praia do Porto do Seixal): Webcam y Clima',
    pl: 'Czarna Plaża Seixal: Kamera na Żywo, Chmury i Fale',
    uk: 'Чорний пляж Сейшал (Seixal): вебкамера, хмари і хвилі',
    ru: 'Seixal Black Sand Beach: Live Webcam, Clouds & Waves'
  },
  'ponta-do-rosto': {
    en: 'Miradouro da Ponta do Rosto: Sunrise Clouds & Visibility',
    pt: 'Miradouro da Ponta do Rosto: Nascer do Sol e Visibilidade',
    de: 'Miradouro da Ponta do Rosto: Sonnenaufgang & Sicht Heute',
    fr: 'Miradouro da Ponta do Rosto : Lever du Soleil & Météo',
    es: 'Miradouro da Ponta do Rosto: Amanecer y Visibilidad Hoy',
    pl: 'Miradouro da Ponta do Rosto: Wschód Słońca i Widoczność',
    uk: 'Мірадоуру Понта-ду-Рошту: світанок, хмари й видимість',
    ru: 'Miradouro da Ponta do Rosto: Sunrise Clouds & Visibility'
  },
  'miradouro-do-guindaste': {
    en: 'Miradouro do Guindaste: Sunrise Clouds, Skywalk & Weather',
    pt: 'Miradouro do Guindaste: Nascer do Sol, Nuvens e Tempo',
    de: 'Miradouro do Guindaste: Sonnenaufgang, Wolken & Wetter',
    fr: 'Miradouro do Guindaste : Lever du Soleil, Nuages & Météo',
    es: 'Miradouro do Guindaste: Amanecer, Nubes y Clima Hoy',
    pl: 'Miradouro do Guindaste: Wschód Słońca, Chmury i Pogoda',
    uk: 'Мірадоуру-ду-Гіндаште: світанок, хмари і погода сьогодні',
    ru: 'Miradouro do Guindaste: Sunrise Clouds, Skywalk & Weather'
  },
  'bica-da-cana': {
    en: 'Miradouro da Bica da Cana: Sunrise Clouds & Visibility',
    pt: 'Miradouro da Bica da Cana: Nuvens, Nascer do Sol e Visibilidade',
    de: 'Miradouro da Bica da Cana: Wolken, Sonnenaufgang & Sicht',
    fr: 'Miradouro da Bica da Cana : Nuages, Lever du Soleil & Vue',
    es: 'Miradouro da Bica da Cana: Nubes, Amanecer y Visibilidad',
    pl: 'Miradouro da Bica da Cana: Chmury, Wschód Słońca i Widok',
    uk: 'Мірадоуру Біка-да-Кана: хмари, світанок і видимість',
    ru: 'Miradouro da Bica da Cana: Sunrise Clouds & Visibility'
  },
};
