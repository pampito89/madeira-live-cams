import ExploreHubPage from '../../components/ExploreHubPage';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function WhereIsItSunnyMadeiraPage() {
  return <ExploreHubPage hubSlug="where-is-it-sunny-madeira" />;
}

export const getStaticProps = translatedStaticProps('/cameras');
