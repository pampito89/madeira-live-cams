import type { Locale } from './config';

type WeatherCopy = {
  title: string;
  lead: string;
  fallback: string;
  layers: string[];
  controls: string[];
  forecast: string;
  error: string;
  calm: string;
  maximum: string;
  total: string;
  direction: string;
};
export const weatherCopy: Record<Locale, WeatherCopy> = {
  en: {
    title: 'Where is it sunny in Madeira today?',
    lead: 'Most sunshine forecast today among seven locations',
    fallback:
      'Compare Funchal, Calheta and Porto Moniz on the map. Check all three cloud layers and rain before choosing a beach or a hike.',
    layers: ['Low clouds', 'Mid clouds', 'High clouds', 'Wind', 'Rain'],
    controls: ['Now', 'Show island', 'Zoom out', 'Zoom in', 'Play or pause forecast', 'Forecast hour'],
    forecast: 'Forecast',
    error: 'Forecast unavailable',
    calm: 'Calm',
    maximum: 'Layer maximum',
    total: 'Total cloud cover',
    direction: 'N NE E SE S SW W NW',
  },
  uk: {
    title: 'Де сьогодні сонячно на Мадейрі?',
    lead: 'Найбільше сонячних годин за прогнозом серед семи локацій',
    fallback:
      'Порівняйте Фуншал, Кальєту й Порту-Моніш на карті. Перед поїздкою на пляж або в гори перевірте всі три шари хмар і дощ.',
    layers: ['Низькі хмари', 'Середні хмари', 'Високі хмари', 'Вітер', 'Дощ'],
    controls: [
      'Зараз',
      'Весь острів',
      'Віддалити',
      'Наблизити',
      'Відтворити або зупинити прогноз',
      'Година прогнозу',
    ],
    forecast: 'Прогноз',
    error: 'Прогноз недоступний',
    calm: 'Штиль',
    maximum: 'Максимум у шарі',
    total: 'Загальна хмарність',
    direction: 'Пн ПнСх Сх ПдСх Пд ПдЗх Зх ПнЗх',
  },
  pt: {
    title: 'Onde está sol hoje na Madeira?',
    lead: 'Locais com mais horas de sol previstas para hoje entre os sete analisados',
    fallback:
      'Compare o Funchal, a Calheta e o Porto Moniz no mapa. Consulte a nebulosidade nos três níveis e a chuva antes de escolher uma praia ou um trilho.',
    layers: ['Nuvens baixas', 'Nuvens médias', 'Nuvens altas', 'Vento', 'Chuva'],
    controls: [
      'Agora',
      'Ver ilha',
      'Afastar',
      'Aproximar',
      'Reproduzir ou pausar a previsão',
      'Hora da previsão',
    ],
    forecast: 'Previsão',
    error: 'Previsão indisponível',
    calm: 'Calmaria',
    maximum: 'Máximo na camada',
    total: 'Nebulosidade total',
    direction: 'N NE E SE S SO O NO',
  },
  de: {
    title: 'Wo ist es heute auf Madeira sonnig?',
    lead: 'Für diese Orte sind heute im Vergleich der sieben Standorte die meisten Sonnenstunden vorhergesagt',
    fallback:
      'Vergleiche Funchal, Calheta und Porto Moniz auf der Karte. Prüfe vor dem Strandbesuch oder der Wanderung alle drei Wolkenschichten und den Regen.',
    layers: ['Tiefe Wolken', 'Mittelhohe Wolken', 'Hohe Wolken', 'Wind', 'Regen'],
    controls: [
      'Jetzt',
      'Ganze Insel',
      'Verkleinern',
      'Vergrößern',
      'Vorhersage abspielen oder anhalten',
      'Vorhersagestunde',
    ],
    forecast: 'Vorhersage',
    error: 'Vorhersage nicht verfügbar',
    calm: 'Windstill',
    maximum: 'Schichtmaximum',
    total: 'Gesamtbewölkung',
    direction: 'N NO O SO S SW W NW',
  },
  fr: {
    title: 'Où fait-il soleil à Madère aujourd’hui ?',
    lead: 'Parmi les sept sites comparés, les plus ensoleillés selon les prévisions du jour',
    fallback:
      'Comparez Funchal, Calheta et Porto Moniz sur la carte. Vérifiez les trois couches de nuages et la pluie avant de choisir une plage ou une randonnée.',
    layers: ['Nuages bas', 'Nuages moyens', 'Nuages hauts', 'Vent', 'Pluie'],
    controls: [
      'Maintenant',
      'Voir l’île',
      'Zoom arrière',
      'Zoom avant',
      'Lire ou suspendre les prévisions',
      'Heure de prévision',
    ],
    forecast: 'Prévisions',
    error: 'Prévisions indisponibles',
    calm: 'Calme',
    maximum: 'Maximum par couche',
    total: 'Nébulosité totale',
    direction: 'N NE E SE S SO O NO',
  },
  es: {
    title: '¿Dónde hace sol hoy en Madeira?',
    lead: 'Lugares con más horas de sol previstas hoy entre los siete analizados',
    fallback:
      'Compara Funchal, Calheta y Porto Moniz en el mapa. Consulta las tres capas de nubes y la lluvia antes de elegir una playa o una ruta.',
    layers: ['Nubes bajas', 'Nubes medias', 'Nubes altas', 'Viento', 'Lluvia'],
    controls: [
      'Ahora',
      'Ver la isla',
      'Alejar',
      'Acercar',
      'Reproducir o pausar el pronóstico',
      'Hora del pronóstico',
    ],
    forecast: 'Pronóstico',
    error: 'Pronóstico no disponible',
    calm: 'Calma',
    maximum: 'Máximo por capa',
    total: 'Nubosidad total',
    direction: 'N NE E SE S SO O NO',
  },
  pl: {
    title: 'Gdzie dziś na Maderze jest słonecznie?',
    lead: 'Najwięcej godzin słońca w dzisiejszej prognozie dla siedmiu miejsc',
    fallback:
      'Porównaj Funchal, Calhetę i Porto Moniz na mapie. Przed wyjściem na plażę lub szlak sprawdź zachmurzenie na trzech wysokościach i opady deszczu.',
    layers: ['Chmury niskie', 'Chmury średnie', 'Chmury wysokie', 'Wiatr', 'Deszcz'],
    controls: [
      'Teraz',
      'Cała wyspa',
      'Oddal',
      'Przybliż',
      'Odtwórz lub zatrzymaj prognozę',
      'Godzina prognozy',
    ],
    forecast: 'Prognoza',
    error: 'Prognoza niedostępna',
    calm: 'Cisza',
    maximum: 'Maksimum w warstwie',
    total: 'Zachmurzenie ogólne',
    direction: 'N NE E SE S SW W NW',
  },
};
