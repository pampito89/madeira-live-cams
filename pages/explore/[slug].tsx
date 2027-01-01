import type { GetStaticPaths, GetStaticProps } from 'next';
import type { LocationDetailProps } from '../../components/LocationDetailPage';
import { locations } from '../../data/plannerLocations';
import { supportedLocales } from '../../lib/i18n/config';
import { withStaticTranslations } from '../../lib/i18n/pageTranslations';
import { getLocationDetailProps } from '../../lib/locationDetailProps.server';
import { getViewpointVisibilityConfig } from '../../lib/visibilityForecast';
import { getViewpointVisibilityPreview } from '../../lib/visibilityForecast.server';

export { default } from '../../components/LocationDetailPage';

export const getStaticPaths: GetStaticPaths = async () => ({
    paths: locations.filter(location => location.slug !== 'bica-da-cana' && location.slug !== 'pico-ruivo' && !location.tags.includes('Villas'))
        .flatMap(location => supportedLocales.map(locale => ({ params: { slug: location.slug }, locale }))),
    fallback: false,
});

export const getStaticProps: GetStaticProps<LocationDetailProps> = withStaticTranslations<LocationDetailProps>(async ({ params }) => {
    const slug = typeof params?.slug === 'string' ? params.slug : '';
    const props = slug ? await getLocationDetailProps(slug) : null;
    if (!props) return { notFound: true };

    const visibilityConfig = getViewpointVisibilityConfig(slug);
    if (visibilityConfig) {
        const initialForecast = await getViewpointVisibilityPreview(visibilityConfig, 3500);
        return {
            props: {
                ...props,
                initialForecast,
                generatedAt: new Date().toISOString(),
            },
            revalidate: 900,
        };
    }

    return { props };
}, '/explore/[slug]');
