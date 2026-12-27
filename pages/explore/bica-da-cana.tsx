import type { LocationDetailProps } from '../../components/LocationDetailPage';
import { withServerTranslations } from '../../lib/i18n/pageTranslations';
import { getLocationDetailProps } from '../../lib/locationDetailProps.server';
import { getViewpointVisibilityConfig } from '../../lib/visibilityForecast';
import { getViewpointVisibilityPreview } from '../../lib/visibilityForecast.server';

export { default } from '../../components/LocationDetailPage';

export const getServerSideProps = withServerTranslations<LocationDetailProps>(async ({ res }) => {
    const slug = 'bica-da-cana';
    const config = getViewpointVisibilityConfig(slug);
    if (!config) return { notFound: true };

    // Short 5-minute edge cache keeps sunrise/visibility fresh while dramatically improving TTFB for crawlers & users.
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=600');
    res.setHeader('CDN-Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    const [props, initialForecast] = await Promise.all([
        getLocationDetailProps(slug),
        getViewpointVisibilityPreview(config),
    ]);
    if (!props) return { notFound: true };
    return { props: { ...props, initialForecast, generatedAt: new Date().toISOString() } };
}, '/explore/[slug]');
