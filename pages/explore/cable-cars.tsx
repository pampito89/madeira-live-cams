import ExploreHubPage from '../../components/ExploreHubPage';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function CableCarsPage() {
  return <ExploreHubPage hubSlug="cable-cars" />;
}

export const getStaticProps = translatedStaticProps('/cameras');
