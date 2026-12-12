import type { GetServerSideProps } from 'next';
import { defaultLocale, isSupportedLocale, localePath } from '../lib/i18n/config';

export default function WeatherGuideRedirectPage() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async ({ locale }) => {
  const targetLocale = isSupportedLocale(locale) ? locale : defaultLocale;
  return {
    redirect: {
      destination: localePath(targetLocale, '/explore/pico-do-arieiro'),
      permanent: true,
    },
  };
};
