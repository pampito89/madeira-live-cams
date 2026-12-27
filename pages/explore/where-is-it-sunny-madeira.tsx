import type { GetStaticProps } from 'next';
import ExploreHubPage from '../../components/ExploreHubPage';
import { withStaticTranslations } from '../../lib/i18n/pageTranslations';
import { getSunnyHubTelemetry, type SunnyHubTelemetry } from '../../lib/sunnyHubTelemetry.server';

type Props = {
  sunnyTelemetry: SunnyHubTelemetry | null;
  generatedAt: string;
};

export default function WhereIsItSunnyMadeiraPage({ sunnyTelemetry, generatedAt }: Props) {
  return <ExploreHubPage hubSlug="where-is-it-sunny-madeira" sunnyTelemetry={sunnyTelemetry} generatedAt={generatedAt} />;
}

export const getStaticProps: GetStaticProps<Props> = withStaticTranslations<Props>(async () => {
  const sunnyTelemetry = await getSunnyHubTelemetry(3500);
  return {
    props: {
      sunnyTelemetry,
      generatedAt: new Date().toISOString(),
    },
    revalidate: 900,
  };
}, '/cameras');
