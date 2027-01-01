import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function EastMadeiraTourPage() {
  return <PrivateGuideSubpageView slug="east-madeira" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/east-madeira');
