import type { GetStaticPaths, GetStaticProps } from 'next';
import type { LocationDetailProps } from '../../components/LocationDetailPage';
import { locations } from '../../data/plannerLocations';
import { withStaticTranslations } from '../../lib/i18n/pageTranslations';
import { getLocationDetailProps } from '../../lib/locationDetailProps.server';

export { default } from '../../components/LocationDetailPage';

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: locations.filter(location => location.slug !== 'bica-da-cana' && location.slug !== 'pico-ruivo' && !location.tags.includes('Villas'))
        .flatMap(location => ['en', 'pt', 'de', 'fr', 'es', 'pl', 'uk'].map(locale => ({ params: { slug: location.slug }, locale }))),
    fallback: false,
});

export const getStaticProps: GetStaticProps<LocationDetailProps> = withStaticTranslations<LocationDetailProps>(async ({ params }) => {
    const props = typeof params?.slug === 'string' ? await getLocationDetailProps(params.slug) : null;
    return props ? { props } : { notFound: true };
}, '/explore/[slug]');
