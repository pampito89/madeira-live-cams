import type { Locale } from '../lib/i18n/config';
import { madeiraGreeting } from '../lib/i18n/madeiraGreeting';

export default function MadeiraGreeting({ locale }: { locale: Locale }) {
  const { slogan } = madeiraGreeting[locale];

  return (
    <p className="pb-1 text-xl font-extrabold uppercase leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
      {slogan}
    </p>
  );
}
