import ExploreHubPage from '../../components/ExploreHubPage';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function SunriseViewpointsPage() {
  return <ExploreHubPage hubSlug="sunrise-viewpoints" />;
}

export const getStaticProps = translatedStaticProps('/cameras');
