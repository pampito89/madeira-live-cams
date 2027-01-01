import type { Locale } from './config';
import { airportTimelineText } from './airportTimeline';

type HomePageText = {
  title: string;
  description: string;
  heading: string;
  airportCta: string;
  showing: (visible: number, total: number) => string;
  filtersLabel: string;
  all: string;
  filters: Record<string, string>;
};

export const homePageText: Record<Locale, HomePageText> = {
  en: {
    title: 'Madeira Live Cams: Webcams, Weather & Trip Planner',
    description: 'Watch Madeira live webcams, including the FNC airport camera, compare mountain and coastal conditions, and plan your day around the island.',
    heading: 'Madeira live webcams', airportCta: airportTimelineText('en').button,
    showing: (visible, total) => `Showing ${visible} of ${total} cameras`, filtersLabel: 'Camera filters', all: 'All',
    filters: { Mountains: 'Mountains', Beaches: 'Beaches', Towns: 'Towns', 'North Coast': 'North', 'South Coast': 'South', 'East Coast': 'East', 'Sunrise spots': 'Sunrise' },
  },
  pt: {
    title: 'Madeira Live Cams: Webcams, Tempo e Viagem',
    description: 'Veja webcams em direto na Madeira, incluindo o aeroporto FNC, compare as condições na montanha e na costa e planeie o seu dia.',
    heading: 'Webcams em direto na Madeira', airportCta: airportTimelineText('pt').button,
    showing: (visible, total) => `A mostrar ${visible} de ${total} câmaras`, filtersLabel: 'Filtros de câmaras', all: 'Todas',
    filters: { Mountains: 'Montanhas', Beaches: 'Praias', Towns: 'Localidades', 'North Coast': 'Norte', 'South Coast': 'Sul', 'East Coast': 'Este', 'Sunrise spots': 'Nascer do sol' },
  },
  de: {
    title: 'Madeira Live Cams: Webcams, Wetter & Reiseplaner',
    description: 'Sehen Sie Live-Webcams auf Madeira, einschließlich Flughafen FNC, und vergleichen Sie Bedingungen in Bergen und an der Küste.',
    heading: 'Live-Webcams auf Madeira', airportCta: airportTimelineText('de').button,
    showing: (visible, total) => `${visible} von ${total} Kameras angezeigt`, filtersLabel: 'Kamerafilter', all: 'Alle',
    filters: { Mountains: 'Berge', Beaches: 'Strände', Towns: 'Orte', 'North Coast': 'Norden', 'South Coast': 'Süden', 'East Coast': 'Osten', 'Sunrise spots': 'Sonnenaufgang' },
  },
  fr: {
    title: 'Madeira Live Cams : Webcams, Météo et Voyage à Madère',
    description: 'Regardez les webcams de Madère, dont celle de l’aéroport FNC, comparez les conditions en montagne et sur la côte et planifiez votre journée.',
    heading: 'Webcams en direct à Madère', airportCta: airportTimelineText('fr').button,
    showing: (visible, total) => `${visible} caméras affichées sur ${total}`, filtersLabel: 'Filtres des caméras', all: 'Toutes',
    filters: { Mountains: 'Montagnes', Beaches: 'Plages', Towns: 'Villes', 'North Coast': 'Nord', 'South Coast': 'Sud', 'East Coast': 'Est', 'Sunrise spots': 'Lever du soleil' },
  },
  es: {
    title: 'Madeira Live Cams: Webcams, Tiempo y Viaje',
    description: 'Mira webcams en directo de Madeira, incluida la del aeropuerto FNC, compara las condiciones en montaña y costa y planifica tu día.',
    heading: 'Webcams en directo de Madeira', airportCta: airportTimelineText('es').button,
    showing: (visible, total) => `Mostrando ${visible} de ${total} cámaras`, filtersLabel: 'Filtros de cámaras', all: 'Todas',
    filters: { Mountains: 'Montañas', Beaches: 'Playas', Towns: 'Localidades', 'North Coast': 'Norte', 'South Coast': 'Sur', 'East Coast': 'Este', 'Sunrise spots': 'Amanecer' },
  },
  pl: {
    title: 'Madeira Live Cams: Kamery na żywo, Pogoda i Podróż',
    description: 'Oglądaj kamery na żywo na Maderze, w tym lotnisko FNC, porównuj warunki w górach i na wybrzeżu oraz planuj dzień.',
    heading: 'Kamery na żywo na Maderze', airportCta: airportTimelineText('pl').button,
    showing: (visible, total) => `Wyświetlono ${visible} z ${total} kamer`, filtersLabel: 'Filtry kamer', all: 'Wszystkie',
    filters: { Mountains: 'Góry', Beaches: 'Plaże', Towns: 'Miejscowości', 'North Coast': 'Północ', 'South Coast': 'Południe', 'East Coast': 'Wschód', 'Sunrise spots': 'Wschód słońca' },
  },
  uk: {
    title: 'Madeira Live Cams: Вебкамери, Погода та План Подорожі',
    description: 'Переглядайте вебкамери Мадейри, включно з камерою аеропорту FNC, порівнюйте умови в горах і на узбережжі та плануйте день.',
    heading: 'Вебкамери Мадейри наживо', airportCta: airportTimelineText('uk').button,
    showing: (visible, total) => `Показано ${visible} з ${total} камер`, filtersLabel: 'Фільтри камер', all: 'Усі',
    filters: { Mountains: 'Гори', Beaches: 'Пляжі', Towns: 'Міста', 'North Coast': 'Північ', 'South Coast': 'Південь', 'East Coast': 'Схід', 'Sunrise spots': 'Схід сонця' },
  },
  ru: {
    title: 'Madeira Live Cams: Webcams, Weather & Trip Planner',
    description: 'Watch Madeira live webcams, including the FNC airport camera, compare mountain and coastal conditions, and plan your day around the island.',
    heading: 'Madeira live webcams', airportCta: airportTimelineText('en').button,
    showing: (visible, total) => `Showing ${visible} of ${total} cameras`, filtersLabel: 'Camera filters', all: 'All',
    filters: { Mountains: 'Mountains', Beaches: 'Beaches', Towns: 'Towns', 'North Coast': 'North', 'South Coast': 'South', 'East Coast': 'East', 'Sunrise spots': 'Sunrise' },
  }
};
