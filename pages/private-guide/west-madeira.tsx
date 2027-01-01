import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function WestMadeiraTourPage() {
  return <PrivateGuideSubpageView slug="west-madeira" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/west-madeira');
