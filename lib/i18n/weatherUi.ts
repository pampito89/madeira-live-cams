import type { Locale } from './config';

type WeatherUi = {
  intlLocale: string;
  windUnit: string;
  pressureLabel: string;
  cloudLayers: {
    low: string;
    mid: string;
    high: string;
  };
  legend: {
    title: string;
    sunrise: string;
    lowClouds: string;
    midClouds: string;
    highClouds: string;
    rain: string;
    wind: string;
    pressure: string;
    arrow: string;
    ratings: string;
  };
};

export const weatherUi: Record<Locale, WeatherUi> = {
  en: {
    intlLocale: 'en-GB',
    windUnit: 'km/h',
    pressureLabel: 'Atmospheric pressure',
    cloudLayers: { low: '0–2 km', mid: '2–6.5 km', high: '6.5+ km' },
    legend: {
      title: 'Forecast symbols',
      sunrise: 'sunrise time',
      lowClouds: 'low clouds (0–2,000 m)',
      midClouds: 'mid-level clouds (2,000–6,500 m)',
      highClouds: 'high clouds (above 6,500 m)',
      rain: 'rain probability',
      wind: 'wind speed and direction',
      pressure: 'sea-level pressure (>1020 hPa — high pressure / more stable skies)',
      arrow: 'the blue arrow shows wind direction',
      ratings: '☀️ Excellent · 🌤️ Good · ☁️ Mixed conditions · 🌧️ Rain / cloud risk',
    },
  },
  pt: {
    intlLocale: 'pt-PT',
    windUnit: 'km/h',
    pressureLabel: 'Pressão atmosférica',
    cloudLayers: { low: '0–2 km', mid: '2–6,5 km', high: '6,5+ km' },
    legend: {
      title: 'Símbolos da previsão',
      sunrise: 'hora do nascer do sol',
      lowClouds: 'nuvens baixas (0–2 000 m)',
      midClouds: 'nuvens médias (2 000–6 500 m)',
      highClouds: 'nuvens altas (acima de 6 500 m)',
      rain: 'probabilidade de chuva',
      wind: 'velocidade e direção do vento',
      pressure: 'pressão atmosférica ao nível do mar (>1020 hPa — tempo mais estável)',
      arrow: 'a seta azul mostra a direção do vento',
      ratings: '☀️ Excelente · 🌤️ Bom · ☁️ Condições variáveis · 🌧️ Risco de chuva/nuvens',
    },
  },
  de: {
    intlLocale: 'de-DE',
    windUnit: 'km/h',
    pressureLabel: 'Luftdruck',
    cloudLayers: { low: '0–2 km', mid: '2–6,5 km', high: '6,5+ km' },
    legend: {
      title: 'Symbole der Vorhersage',
      sunrise: 'Zeit des Sonnenaufgangs',
      lowClouds: 'tiefe Wolken (0–2.000 m)',
      midClouds: 'mittlere Wolken (2.000–6.500 m)',
      highClouds: 'hohe Wolken (über 6.500 m)',
      rain: 'Regenwahrscheinlichkeit',
      wind: 'Windgeschwindigkeit und -richtung',
      pressure: 'Luftdruck auf Meereshöhe (>1020 hPa — Hochdruck / stabileres Wetter)',
      arrow: 'der blaue Pfeil zeigt die Windrichtung',
      ratings: '☀️ Ausgezeichnet · 🌤️ Gut · ☁️ Wechselhaft · 🌧️ Regen-/Wolkenrisiko',
    },
  },
  fr: {
    intlLocale: 'fr-FR',
    windUnit: 'km/h',
    pressureLabel: 'Pression atmosphérique',
    cloudLayers: { low: '0–2 km', mid: '2–6,5 km', high: '6,5+ km' },
    legend: {
      title: 'Symboles des prévisions',
      sunrise: 'heure du lever du soleil',
      lowClouds: 'nuages bas (0–2 000 m)',
      midClouds: 'nuages moyens (2 000–6 500 m)',
      highClouds: 'nuages hauts (au-dessus de 6 500 m)',
      rain: 'probabilité de pluie',
      wind: 'vitesse et direction du vent',
      pressure: 'pression au niveau de la mer (>1020 hPa — anticyclone / temps plus stable)',
      arrow: 'la flèche bleue indique la direction du vent',
      ratings: '☀️ Excellent · 🌤️ Bon · ☁️ Variable · 🌧️ Risque de pluie/nuages',
    },
  },
  es: {
    intlLocale: 'es-ES',
    windUnit: 'km/h',
    pressureLabel: 'Presión atmosférica',
    cloudLayers: { low: '0–2 km', mid: '2–6,5 km', high: '6,5+ km' },
    legend: {
      title: 'Símbolos de la previsión',
      sunrise: 'hora del amanecer',
      lowClouds: 'nubes bajas (0–2 000 m)',
      midClouds: 'nubes medias (2 000–6 500 m)',
      highClouds: 'nubes altas (más de 6 500 m)',
      rain: 'probabilidad de lluvia',
      wind: 'velocidad y dirección del viento',
      pressure: 'presión atmosférica al nivel del mar (>1020 hPa — tiempo más estable)',
      arrow: 'la flecha azul muestra la dirección del viento',
      ratings: '☀️ Excelente · 🌤️ Bueno · ☁️ Variable · 🌧️ Riesgo de lluvia/nubes',
    },
  },
  pl: {
    intlLocale: 'pl-PL',
    windUnit: 'km/h',
    pressureLabel: 'Ciśnienie atmosferyczne',
    cloudLayers: { low: '0–2 km', mid: '2–6,5 km', high: '6,5+ km' },
    legend: {
      title: 'Oznaczenia prognozy',
      sunrise: 'godzina wschodu słońca',
      lowClouds: 'niskie chmury (0–2 000 m)',
      midClouds: 'średnie chmury (2 000–6 500 m)',
      highClouds: 'wysokie chmury (powyżej 6 500 m)',
      rain: 'prawdopodobieństwo deszczu',
      wind: 'prędkość i kierunek wiatru',
      pressure: 'ciśnienie na poziomie morza (>1020 hPa — wyż / stabilniejsza pogoda)',
      arrow: 'niebieska strzałka pokazuje kierunek wiatru',
      ratings: '☀️ Świetnie · 🌤️ Dobrze · ☁️ Zmiennie · 🌧️ Ryzyko deszczu/chmur',
    },
  },
  uk: {
    intlLocale: 'uk-UA',
    windUnit: 'км/год',
    pressureLabel: 'Атмосферний тиск',
    cloudLayers: { low: '0–2 км', mid: '2–6,5 км', high: '6,5+ км' },
    legend: {
      title: 'Позначення у прогнозі',
      sunrise: 'час сходу сонця',
      lowClouds: 'нижні хмари (0–2 000 м)',
      midClouds: 'середні хмари (2 000–6 500 м)',
      highClouds: 'високі хмари (вище 6 500 м)',
      rain: 'імовірність дощу',
      wind: 'швидкість і напрямок вітру',
      pressure: 'атмосферний тиск на рівні моря (>1020 hPa — антициклон, стабільніша погода)',
      arrow: 'синя стрілка показує напрямок вітру',
      ratings: '☀️ Відмінно · 🌤️ Добре · ☁️ Змінні умови · 🌧️ Ризик хмарності/дощу',
    },
  },
};
