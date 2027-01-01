import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function CruiseExcursionsPage() {
  return <PrivateGuideSubpageView slug="cruise-excursions" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/cruise-excursions');
