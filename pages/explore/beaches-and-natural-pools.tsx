import ExploreHubPage from '../../components/ExploreHubPage';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function BeachesAndNaturalPoolsPage() {
  return <ExploreHubPage hubSlug="beaches-and-natural-pools" />;
}

export const getStaticProps = translatedStaticProps('/cameras');
