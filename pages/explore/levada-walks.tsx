import ExploreHubPage from '../../components/ExploreHubPage';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function LevadaWalksPage() {
  return <ExploreHubPage hubSlug="levada-walks" />;
}

export const getStaticProps = translatedStaticProps('/cameras');
