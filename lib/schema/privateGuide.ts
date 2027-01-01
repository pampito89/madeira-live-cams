import type { GuideSubpageCopy, GuideSubpageSlug } from '../i18n/privateGuideSubpages';

export const GUIDE_ORIGIN = 'https://madeiralivecams.com';
export const GUIDE_PROVIDER_ID = `${GUIDE_ORIGIN}/private-guide#alex`;
export const GUIDE_ORGANIZATION_ID = `${GUIDE_ORIGIN}/#organization`;

export const GUIDE_PROVIDER_SCHEMA = {
  '@type': 'Person',
  '@id': GUIDE_PROVIDER_ID,
  name: 'Alex',
  jobTitle: 'Private Tour Guide & 4K Drone Operator',
  url: `${GUIDE_ORIGIN}/private-guide`,
  image: `${GUIDE_ORIGIN}/images/content-guide/alex-guide.webp`,
  knowsLanguage: ['en', 'uk', 'ru'],
  sameAs: ['https://t.me/MadeiraLiveCams'],
  worksFor: {
    '@type': 'Organization',
    '@id': GUIDE_ORGANIZATION_ID,
    name: 'Madeira Live Cams',
    url: `${GUIDE_ORIGIN}/`,
  },
} as const;

export function buildMessengerUrl(base: string, message: string): string {
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}text=${encodeURIComponent(message)}`;
}

export function extractEurPrice(priceText: string): string | null {
  const match = priceText.match(/(?:€\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*€)/);
  return match ? (match[1] ?? match[2]) : null;
}

export type GuideOfferInput = {
  name: string;
  priceText: string;
  summary?: string;
};

export function buildGuideOffers(options: GuideOfferInput[], pageUrl: string) {
  return options
    .map(option => {
      const numericPrice = extractEurPrice(option.priceText);
      if (!numericPrice) return null;
      return {
        '@type': 'Offer',
        name: option.name,
        price: numericPrice,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: pageUrl,
        ...(option.summary ? { description: option.summary } : {}),
      };
    })
    .filter((offer): offer is NonNullable<typeof offer> => offer !== null);
}

const ROUTE_ITINERARY_STOPS: Partial<Record<GuideSubpageSlug, Array<{ name: string; url?: string }>>> = {
  'west-madeira': [
    { name: 'Câmara de Lobos', url: `${GUIDE_ORIGIN}/cameras/camara-de-lobos` },
    { name: 'Cabo Girão Skywalk', url: `${GUIDE_ORIGIN}/explore/cabo-girao-skywalk` },
    { name: 'Fanal Forest (Laurissilva)', url: `${GUIDE_ORIGIN}/explore/fanal-forest` },
    { name: 'Ribeira da Janela' },
    { name: 'Porto Moniz Natural Pools', url: `${GUIDE_ORIGIN}/explore/porto-moniz-natural-pools` },
    { name: 'Praia do Porto do Seixal', url: `${GUIDE_ORIGIN}/explore/praia-do-porto-do-seixal` },
  ],
  'east-madeira': [
    { name: 'Pico do Arieiro (1,818 m)', url: `${GUIDE_ORIGIN}/explore/pico-do-arieiro` },
    { name: 'Ribeiro Frio & Vereda dos Balcões', url: `${GUIDE_ORIGIN}/explore/pr11-vereda-dos-balcoes` },
    { name: 'Santana Traditional Houses', url: `${GUIDE_ORIGIN}/cameras/santana` },
    { name: 'Miradouro do Guindaste' },
    { name: 'Porto da Cruz', url: `${GUIDE_ORIGIN}/cameras/porto-da-cruz` },
    { name: 'Ponta de São Lourenço', url: `${GUIDE_ORIGIN}/explore/ponta-de-sao-lourenco` },
  ],
  'sunrise-tour': [
    { name: 'Pico do Arieiro (1,818 m)', url: `${GUIDE_ORIGIN}/explore/pico-do-arieiro` },
    { name: 'Miradouro da Bica da Cana (weather backup)', url: `${GUIDE_ORIGIN}/explore/bica-da-cana` },
    { name: 'Ribeiro Frio & Balcões', url: `${GUIDE_ORIGIN}/explore/pr11-vereda-dos-balcoes` },
    { name: 'Santana & North Coast Cliffs' },
  ],
  'cruise-excursions': [
    { name: 'Funchal Cruise Port (Pontinha Pier)', url: `${GUIDE_ORIGIN}/cameras/funchal-pontinha` },
    { name: 'Câmara de Lobos & Cabo Girão', url: `${GUIDE_ORIGIN}/explore/cabo-girao-skywalk` },
    { name: 'Fanal Forest or Pico do Arieiro', url: `${GUIDE_ORIGIN}/explore/fanal-forest` },
    { name: 'Porto Moniz Pools or Santana', url: `${GUIDE_ORIGIN}/explore/porto-moniz-natural-pools` },
  ],
  'photo-drone-tour': [
    { name: 'Fanal Laurel Forest', url: `${GUIDE_ORIGIN}/explore/fanal-forest` },
    { name: 'Seixal Black Sand Beach', url: `${GUIDE_ORIGIN}/explore/praia-do-porto-do-seixal` },
    { name: 'Pico do Arieiro Mountain Ridges', url: `${GUIDE_ORIGIN}/explore/pico-do-arieiro` },
    { name: 'Ponta de São Lourenço Cliffs', url: `${GUIDE_ORIGIN}/explore/ponta-de-sao-lourenco` },
  ],
};

export function buildTouristTripSchema(
  slug: GuideSubpageSlug,
  copy: GuideSubpageCopy,
  pageUrl: string,
  description: string,
  offers: ReturnType<typeof buildGuideOffers>,
) {
  const stops = ROUTE_ITINERARY_STOPS[slug];
  if (!stops || stops.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: copy.navTitle,
    description,
    url: pageUrl,
    image: `${GUIDE_ORIGIN}${copy.heroImage}`,
    touristType: slug === 'cruise-excursions'
      ? 'Cruise Ship Passengers'
      : slug === 'photo-drone-tour'
        ? 'Couples, Photographers & Content Creators'
        : 'Private Sightseeing Travelers',
    provider: { '@id': GUIDE_PROVIDER_ID },
    ...(offers.length > 0 ? { offers } : {}),
    itinerary: {
      '@type': 'ItemList',
      numberOfItems: stops.length,
      itemListElement: stops.map((stop, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'TouristAttraction',
          name: stop.name,
          ...(stop.url ? { url: stop.url } : {}),
        },
      })),
    },
  };
}
