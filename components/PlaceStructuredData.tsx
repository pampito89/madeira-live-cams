import Head from 'next/head';
import { useText } from '../lib/i18n/TranslationProvider';

type Props = {
  name: string;
  description: string;
  url: string;
  mapUrl: string;
  image?: string;
  latitude?: number;
  longitude?: number;
  area?: string;
  dateModified?: string;
  placeType?: 'Place' | 'TouristAttraction' | 'Beach' | 'Airport';
};

export default function PlaceStructuredData({
  name,
  description,
  url,
  mapUrl,
  image,
  latitude,
  longitude,
  area,
  dateModified,
  placeType = 'TouristAttraction',
}: Props) {
  const { translate, language } = useText();
  const hasGeo = typeof latitude === 'number' && typeof longitude === 'number' && Number.isFinite(latitude) && Number.isFinite(longitude);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: translate(name),
    description: translate(description),
    url,
    inLanguage: language,
    ...(dateModified ? { dateModified } : {}),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
    mainEntity: {
      '@type': placeType,
      name: translate(name),
      description: translate(description),
      url,
      hasMap: mapUrl,
      ...(image ? { image } : {}),
      ...(hasGeo ? { geo: { '@type': 'GeoCoordinates', latitude, longitude } } : {}),
      ...(area ? { address: { '@type': 'PostalAddress', addressLocality: translate(area), addressRegion: 'Madeira', addressCountry: 'PT' } } : {}),
    },
  };
  return <Head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /></Head>;
}
