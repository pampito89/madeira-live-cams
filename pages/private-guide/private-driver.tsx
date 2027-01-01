import PrivateGuideSubpageView from '../../components/PrivateGuideSubpageView';
import { translatedStaticProps } from '../../lib/i18n/pageTranslations';

export default function PrivateDriverPage() {
  return <PrivateGuideSubpageView slug="private-driver" />;
}

export const getStaticProps = translatedStaticProps('/private-guide/private-driver');
