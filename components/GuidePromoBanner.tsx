import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { type Locale } from '../lib/i18n/config';
import { privateGuideSubpages, type GuideSubpageSlug } from '../lib/i18n/privateGuideSubpages';
import { useMessages } from '../lib/i18n/useMessages';
import { trackEvent } from '../lib/analytics';
import { buildMessengerUrl } from '../lib/schema/privateGuide';

const GUIDE_COPY: Record<Locale, {
  badge: string;
  title: string;
  description: string;
  whatsapp: string;
  telegram: string;
  landingCta: string;
  whatsappText: string;
}> = {
  en: {
    badge: 'Private Guide & 4K Drone · Madeira',
    title: 'Want Madeira at the right light — plus 4K drone footage of you?',
    description: 'Private 8-hour routes across the island’s best spots with Alex (from €350) or with 4K drone filming (€450, raw files next day). Pickup from hotel, airport, or port · up to 8 guests.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Routes & pricing',
    whatsappText: "Hi Alex! I'm interested in a private tour in Madeira.",
  },
  uk: {
    badge: 'Приватний гід і 4K-дрон · Мадейра',
    title: 'Хочете Мадейру у правильний час — ще й із 4K-відео з дрону?',
    description: 'Приватні поїздки на 8 годин топовими локаціями з Алексом (від €350) або зі зйомкою на 4K-дрон (€450, сирі кадри наступного дня). Зустріч у готелі, аеропорту чи порту · до 8 гостей.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Маршрути й ціни',
    whatsappText: 'Привіт, Алексе! Цікавить приватна поїздка Мадейрою.',
  },
  pt: {
    badge: 'Guia Privado & Drone 4K · Madeira',
    title: 'Quer a Madeira na luz certa — e imagens de drone 4K consigo?',
    description: 'Tours privados de 8 horas pelos melhores locais da ilha com o Alex (desde €350) ou com filmagem de drone 4K (€450, ficheiros em bruto no dia seguinte). Até 8 pessoas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Rotas e preços',
    whatsappText: 'Olá Alex! Tenho interesse num tour privado na Madeira.',
  },
  de: {
    badge: 'Privatguide & 4K-Drohne · Madeira',
    title: 'Madeira im besten Licht — plus 4K-Drohnenaufnahmen von Ihnen?',
    description: 'Private 8-Stunden-Touren zu den schönsten Spots mit Alex (ab €350) oder mit 4K-Drohnenaufnahmen (€450, Rohdaten am nächsten Tag). Bis 8 Personen.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Routen & Preise',
    whatsappText: 'Hi Alex! Ich interessiere mich für eine private Madeira-Tour.',
  },
  fr: {
    badge: 'Guide Privé & Drone 4K · Madère',
    title: 'Madère sous la bonne lumière — avec des images drone 4K de vous ?',
    description: 'Journées privées de 8 h sur les plus beaux spots avec Alex (dès €350) ou avec film drone 4K (€450, rushs le lendemain). Jusqu’à 8 personnes.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Itinéraires et tarifs',
    whatsappText: 'Bonjour Alex ! Je suis intéressé(e) par une journée privée à Madère.',
  },
  es: {
    badge: 'Guía Privado y Dron 4K · Madeira',
    title: '¿Quieres Madeira con la mejor luz — y tomas de dron 4K contigo?',
    description: 'Rutas privadas de 8 horas por los mejores rincones con Alex (desde €350) o con grabación en dron 4K (€450, archivos en bruto al día siguiente). Hasta 8 personas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Rutas y precios',
    whatsappText: '¡Hola Alex! Me interesa una ruta privada por Madeira.',
  },
  pl: {
    badge: 'Prywatny Przewodnik i Dron 4K · Madera',
    title: 'Chcesz Maderę w najlepszym świetle — i ujęcia 4K z drona z wami?',
    description: 'Prywatne 8-godzinne trasy po najpiękniejszych miejscach z Alexem (od €350) lub z filmowaniem dronem 4K (€450, surowe pliki następnego dnia). Do 8 osób.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Trasy i ceny',
    whatsappText: 'Cześć Alex! Interesuje mnie prywatna wycieczka po Maderze.',
  },
  ru: {
    badge: 'Частный гид и 4K-дрон · Мадейра',
    title: 'Хотите Мадейру в идеальный свет — и 4K-видео с дрона с вами?',
    description: 'Индивидуальные экскурсии на 8 часов с русскоязычным гидом Алексом (от €350 за авто) или со съемкой на 4K-дрон (€450, исходники на следующий день). Встреча в отеле, аэропорту или порту · 1–8 гостей.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Маршруты и цены',
    whatsappText: 'Привет, Алекс! Интересует индивидуальная экскурсия по Мадейре.',
  },
};

const WHATSAPP_BASE = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || 'https://wa.me/351932006352';
const TELEGRAM_URL = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';
const EXTERNAL_LANDING_URL = process.env.NEXT_PUBLIC_GUIDE_LANDING_URL || '';

function detectContextualSubpage(asPath: string): GuideSubpageSlug | null {
  const cleanPath = asPath.split(/[?#]/)[0].replace(/^\/(?:en|pt|de|fr|es|pl|uk|ru)(?=\/|$)/, '') || '/';
  if (
    cleanPath === '/cameras/pico-do-arieiro' ||
    cleanPath === '/explore/pico-ruivo' ||
    cleanPath === '/explore/sunrise-viewpoints' ||
    cleanPath === '/explore/bica-da-cana'
  ) {
    return 'sunrise-tour';
  }
  if (cleanPath === '/cameras/funchal-pontinha') {
    return 'cruise-excursions';
  }
  if (cleanPath === '/car-rental' || cleanPath === '/trip-plan' || cleanPath === '/cameras/madeira-airport') {
    return 'private-driver';
  }
  if (cleanPath === '/explore/fanal-forest' || cleanPath === '/explore/pr13-vereda-do-fanal') {
    return 'photo-drone-tour';
  }
  if (
    cleanPath === '/explore/porto-moniz-natural-pools' ||
    cleanPath === '/explore/praia-do-porto-do-seixal' ||
    cleanPath === '/explore/cabo-girao-skywalk' ||
    cleanPath === '/cameras/porto-moniz' ||
    cleanPath === '/cameras/porto-moniz-panorama' ||
    cleanPath === '/cameras/seixal' ||
    cleanPath === '/cameras/seixal-beach' ||
    cleanPath === '/cameras/rabacal'
  ) {
    return 'west-madeira';
  }
  if (
    cleanPath === '/explore/ponta-de-sao-lourenco' ||
    cleanPath === '/explore/pr9-levada-do-caldeirao-verde' ||
    cleanPath === '/cameras/boaventura' ||
    cleanPath === '/cameras/santana' ||
    cleanPath === '/cameras/porto-da-cruz'
  ) {
    return 'east-madeira';
  }
  return null;
}

export default function GuidePromoBanner() {
  const router = useRouter();
  const { siteLocale } = useMessages();
  const isGuidePage = router.pathname === '/private-guide' || router.pathname.startsWith('/private-guide/');
  const baseCopy = GUIDE_COPY[siteLocale];
  const contextSlug = detectContextualSubpage(router.asPath || router.pathname);
  const contextSubpage = contextSlug ? privateGuideSubpages[siteLocale][contextSlug] : null;
  const copy = contextSubpage
    ? {
        ...baseCopy,
        badge: contextSubpage.heroEyebrow,
        title: contextSubpage.navTitle,
        description: contextSubpage.cardSummary,
        whatsappText: contextSubpage.whatsappText,
      }
    : baseCopy;
  const landingHref = contextSlug ? `/private-guide/${contextSlug}` : '/private-guide';
  const whatsappUrl = buildMessengerUrl(WHATSAPP_BASE, copy.whatsappText);
  const telegramUrl = buildMessengerUrl(TELEGRAM_URL, copy.whatsappText);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isGuidePage) return;
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = !('IntersectionObserver' in window);

    function syncPlayback() {
      if (!video) return;
      if (reducedMotion.matches || !visible || document.hidden) {
        video.pause();
        return;
      }
      if (!video.hasAttribute('src')) video.src = '/guide-banner/bg.mp4';
      video.muted = true;
      video.play().catch(() => {});
    }

    const observer = visible ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { rootMargin: '120px' });
    observer?.observe(video);
    reducedMotion.addEventListener('change', syncPlayback);
    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      observer?.disconnect();
      reducedMotion.removeEventListener('change', syncPlayback);
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [isGuidePage]);

  if (isGuidePage) {
    return null;
  }

  return (
    <aside
      id="private-guide"
      tabIndex={-1}
      aria-label={copy.title}
      className="relative scroll-mt-24 overflow-hidden border-t border-hairline bg-canvas px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <video
          ref={videoRef}
          muted
          playsInline
          loop
          preload="none"
          poster="/guide-banner/poster.webp"
          className="h-full w-full object-cover object-center opacity-80 motion-reduce:hidden"
        />
        <div
          className="hidden h-full w-full bg-cover bg-center opacity-75 motion-reduce:block"
          style={{ backgroundImage: "url('/guide-banner/poster.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/65 via-canvas/45 to-canvas/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-2">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-inkMuted">
              {copy.badge}
            </p>
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {copy.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-inkMuted">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {EXTERNAL_LANDING_URL ? (
              <a
                href={EXTERNAL_LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('Guide Landing Click', { locale: siteLocale })}
                className="cockpit-btn-primary h-10 px-4"
              >
                {copy.landingCta} →
              </a>
            ) : (
              <Link
                href={landingHref}
                locale={siteLocale}
                onClick={() => trackEvent('Guide Landing Click', { locale: siteLocale, target: landingHref })}
                className="cockpit-btn-primary h-10 px-4"
              >
                {copy.landingCta} →
              </Link>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('Guide WhatsApp Click', { locale: siteLocale })}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-medium text-[#04140a] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
            >
              <span>{copy.whatsapp}</span>
            </a>
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('Guide Telegram Click', { locale: siteLocale })}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#229ED9] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#229ED9]/50"
            >
              <span>{copy.telegram}</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
