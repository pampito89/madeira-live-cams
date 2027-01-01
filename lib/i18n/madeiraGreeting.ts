import type { Locale } from './config';

export const madeiraGreeting: Record<Locale, {
  h1: string;
  cams: string;
  map: string;
  packing: string;
  airport: string;
  trails: string;
}> = {
  en: { h1: 'Madeira Live: Webcams & Weather', cams: 'Live Webcams', map: '7-day Sun Map', packing: 'Packing', airport: 'FNC Wind', trails: 'Trails' },
  pt: { h1: 'Madeira ao Vivo: Webcams e Tempo', cams: 'Webcams ao Vivo', map: 'Mapa de Sol 7d', packing: 'O que levar', airport: 'Vento FNC', trails: 'Trilhos' },
  de: { h1: 'Madeira Live: Webcams & Wetter', cams: 'Live-Webcams', map: '7-Tage-Karte', packing: 'Packliste', airport: 'FNC-Wind', trails: 'Wanderwege' },
  fr: { h1: 'Madère en Direct : Webcams & Météo', cams: 'Webcams en Direct', map: 'Carte Soleil 7j', packing: 'Valise', airport: 'Vent FNC', trails: 'Sentiers' },
  es: { h1: 'Madeira en Vivo: Webcams y Tiempo', cams: 'Webcams en Vivo', map: 'Mapa de Sol 7d', packing: 'Maleta', airport: 'Viento FNC', trails: 'Senderos' },
  pl: { h1: 'Madera na Żywo: Kamery i Pogoda', cams: 'Kamery na Żywo', map: 'Mapa Słońca 7d', packing: 'Pakowanie', airport: 'Wiatr FNC', trails: 'Szlaki' },
  uk: { h1: 'Мадейра наживо: камери й погода', cams: 'Живі вебкамери', map: 'Карта сонця 7д', packing: 'Що взяти', airport: 'Вітер FNC', trails: 'Стежки' },
  ru: { h1: 'Мадейра онлайн: вебкамеры и погода', cams: 'Живые вебкамеры', map: 'Карта солнца 7д', packing: 'Что взять', airport: 'Ветер FNC', trails: 'Тропы' }
};
