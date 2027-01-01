import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function PhotoDroneTourPage() {
  return <PrivateGuideSubpageView slug="photo-drone-tour" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/photo-drone-tour');
