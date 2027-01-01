import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { type Locale } from '../lib/i18n/config';
import {
  getCookieConsent,
  onOpenCookieSettings,
  setCookieConsent,
  type CookieConsentChoice,
} from '../lib/cookieConsent';

type BannerCopy = {
  ariaLabel: string;
  title: string;
  text: string;
  privacyLink: string;
  essentialOnly: string;
  acceptAll: string;
};

const BANNER_COPY: Record<Locale, BannerCopy> = {
  en: {
    ariaLabel: 'Cookie and privacy preferences',
    title: 'Cookies & privacy (GDPR)',
    text: 'We use strictly necessary cookies and browser storage for language selection and site tools. With your consent, we also enable privacy-friendly analytics (no ads or cross-site tracking).',
    privacyLink: 'Privacy Policy',
    essentialOnly: 'Essential only',
    acceptAll: 'Accept all',
  },
  uk: {
    ariaLabel: 'Налаштування cookies та конфіденційності',
    title: 'Cookies та конфіденційність (GDPR)',
    text: 'Ми використовуємо технічно необхідні cookies і сховище браузера для вибору мови та роботи інструментів сайту. За вашою згодою також вмикаємо анонімну аналітику (без реклами й міжсайтового відстеження).',
    privacyLink: 'Політика конфіденційності',
    essentialOnly: 'Тільки необхідні',
    acceptAll: 'Прийняти все',
  },
  pt: {
    ariaLabel: 'Preferências de cookies e privacidade',
    title: 'Cookies e privacidade (RGPD)',
    text: 'Utilizamos cookies e armazenamento estritamente necessários para o idioma e ferramentas do site. Com o seu consentimento, ativamos também estatísticas anónimas (sem anúncios nem rastreamento externo).',
    privacyLink: 'Política de Privacidade',
    essentialOnly: 'Apenas essenciais',
    acceptAll: 'Aceitar tudo',
  },
  de: {
    ariaLabel: 'Cookie- und Datenschutzeinstellungen',
    title: 'Cookies & Datenschutz (DSGVO)',
    text: 'Wir verwenden technisch notwendige Cookies und Browserspeicher für Sprache und Funktionen der Website. Mit Ihrer Einwilligung aktivieren wir zudem datenschutzfreundliche Analysen (ohne Werbung oder Tracking).',
    privacyLink: 'Datenschutz',
    essentialOnly: 'Nur notwendige',
    acceptAll: 'Alle akzeptieren',
  },
  fr: {
    ariaLabel: 'Préférences de cookies et confidentialité',
    title: 'Cookies et confidentialité (RGPD)',
    text: 'Nous utilisons des cookies et un stockage strictement nécessaires pour la langue et les outils du site. Avec votre accord, nous activons aussi une analyse respectueuse de la vie privée (sans publicité ni pistage).',
    privacyLink: 'Politique de confidentialité',
    essentialOnly: 'Essentiels uniquement',
    acceptAll: 'Tout accepter',
  },
  es: {
    ariaLabel: 'Preferencias de cookies y privacidad',
    title: 'Cookies y privacidad (RGPD)',
    text: 'Usamos cookies y almacenamiento estrictamente necesarios para el idioma y las herramientas del sitio. Con tu consentimiento, también activamos analítica respetuosa con la privacidad (sin anuncios ni rastreo).',
    privacyLink: 'Política de privacidad',
    essentialOnly: 'Solo esenciales',
    acceptAll: 'Aceptar todo',
  },
  pl: {
    ariaLabel: 'Ustawienia plików cookie i prywatności',
    title: 'Pliki cookie i prywatność (RODO)',
    text: 'Używamy wyłącznie niezbędnych plików cookie i pamięci przeglądarki do wyboru języka i działania narzędzi strony. Za Twoją zgodą włączamy też anonimową analitykę (bez reklam i śledzenia).',
    privacyLink: 'Polityka prywatności',
    essentialOnly: 'Tylko niezbędne',
    acceptAll: 'Akceptuj wszystko',
  },
  ru: {
    ariaLabel: 'Настройки cookies и конфиденциальности',
    title: 'Cookies и конфиденциальность (GDPR)',
    text: 'Мы используем технически необходимые cookies и хранилище браузера для выбора языка и работы инструментов сайта. С вашего согласия также включаем анонимную аналитику (без рекламы и стороннего отслеживания).',
    privacyLink: 'Политика конфиденциальности',
    essentialOnly: 'Только необходимые',
    acceptAll: 'Принять все',
  },
};

export default function CookieConsentBanner({ locale }: { locale: Locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!getCookieConsent()) {
      setVisible(true);
    }
    return onOpenCookieSettings(() => {
      setVisible(true);
    });
  }, []);

  if (!visible) return null;

  const copy = BANNER_COPY[locale];

  const handleChoice = (choice: CookieConsentChoice) => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label={copy.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-hairlineStrong bg-surface1/95 shadow-2xl backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
        <div className="min-w-0 space-y-1">
          <p className="text-xs font-semibold text-ink">{copy.title}</p>
          <p className="text-xs leading-relaxed text-inkMuted">
            {copy.text}{' '}
            <Link
              href="/privacy"
              locale={locale}
              className="font-medium text-ink underline underline-offset-2 hover:text-accentHover"
            >
              {copy.privacyLink}
            </Link>
            .
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="inline-flex min-h-9 items-center justify-center rounded-lg border border-hairlineStrong bg-surface2 px-3.5 py-1.5 text-xs font-semibold text-ink transition hover:border-inkSubtle hover:bg-surface3 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {copy.essentialOnly}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('all')}
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-ink px-3.5 py-1.5 text-xs font-semibold text-canvas transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent"
          >
            {copy.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
