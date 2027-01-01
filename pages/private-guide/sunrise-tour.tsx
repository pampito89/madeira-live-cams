import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function SunriseTourPage() {
  return <PrivateGuideSubpageView slug="sunrise-tour" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/sunrise-tour');
