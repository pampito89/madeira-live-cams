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

    // Do not let a cached HTML response present an elapsed sunrise as upcoming.
    // The upstream forecast has its own cache and the page has a short wait budget.
    res.setHeader('Cache-Control', 'private, no-store');
    const [props, initialForecast] = await Promise.all([
        getLocationDetailProps(slug),
        getViewpointVisibilityPreview(config),
    ]);
    if (!props) return { notFound: true };
    return { props: { ...props, initialForecast } };
}, '/explore/[slug]');
