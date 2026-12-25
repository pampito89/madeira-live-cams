import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { type Locale } from '../lib/i18n/config';
import { useMessages } from '../lib/i18n/useMessages';
import { trackEvent } from '../lib/analytics';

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
    badge: 'Content Guide & Drone · Madeira',
    title: 'Want Madeira at the right light — plus drone footage of you?',
    description: 'Private 8-hour routes timed by live webcams with Alex (€200) or with 4K aerial drone filming (€300, raw files next day). Up to 8 guests.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Routes & pricing',
    whatsappText: "Hi Alex! I'm interested in a private content tour in Madeira.",
  },
  uk: {
    badge: 'Контент-гід і дрон · Мадейра',
    title: 'Хочете Мадейру у правильний час — ще й із відео з дрону?',
    description: 'Приватні поїздки на 8 годин за живими камерами з Алексом (€200) або зі зйомкою з дрону (€300, сирі кадри наступного дня). До 8 людей.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Маршрути й ціни',
    whatsappText: 'Привіт, Алексе! Цікавить приватна поїздка Мадейрою.',
  },
  pt: {
    badge: 'Guia & Drone · Madeira',
    title: 'Quer a Madeira na luz certa — e imagens de drone consigo?',
    description: 'Tours privados de 8 horas guiados por webcams com o Alex (€200) ou com filmagem de drone (€300, ficheiros em bruto no dia seguinte). Até 8 pessoas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Rotas e preços',
    whatsappText: 'Olá Alex! Tenho interesse num tour privado na Madeira.',
  },
  de: {
    badge: 'Content-Guide & Drohne · Madeira',
    title: 'Madeira im besten Licht — plus Drohnenaufnahmen von Ihnen?',
    description: 'Private 8-Stunden-Touren nach Live-Webcams mit Alex (€200) oder mit 4K-Drohnenaufnahmen (€300, Rohdaten am nächsten Tag). Bis 8 Personen.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Routen & Preise',
    whatsappText: 'Hi Alex! Ich interessiere mich für eine private Madeira-Tour.',
  },
  fr: {
    badge: 'Guide & Drone · Madère',
    title: 'Madère sous la bonne lumière — avec des images drone de vous ?',
    description: 'Journées privées de 8 h guidées par les webcams avec Alex (€200) ou avec film drone (€300, rushs le lendemain). Jusqu’à 8 personnes.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Itinéraires et tarifs',
    whatsappText: 'Bonjour Alex ! Je suis intéressé(e) par une journée privée à Madère.',
  },
  es: {
    badge: 'Guía y Dron · Madeira',
    title: '¿Quieres Madeira con la mejor luz — y tomas de dron contigo?',
    description: 'Rutas privadas de 8 horas según webcams en directo con Alex (€200) o con grabación de dron (€300, archivos en bruto al día siguiente). Hasta 8 personas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Rutas y precios',
    whatsappText: '¡Hola Alex! Me interesa una ruta privada por Madeira.',
  },
  pl: {
    badge: 'Przewodnik i Dron · Madera',
    title: 'Chcesz Maderę w najlepszym świetle — i ujęcia z drona z wami?',
    description: 'Prywatne 8-godzinne trasy według kamer na żywo z Alexem (€200) lub z filmowaniem dronem (€300, surowe pliki następnego dnia). Do 8 osób.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Trasy i ceny',
    whatsappText: 'Cześć Alex! Interesuje mnie prywatna wycieczka po Maderze.',
  },
};

const ENV_WHATSAPP_URL = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || '';
const TELEGRAM_URL = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';
const EXTERNAL_LANDING_URL = process.env.NEXT_PUBLIC_GUIDE_LANDING_URL || '';

export default function GuidePromoBanner() {
  const router = useRouter();
  const { siteLocale } = useMessages();
  const isContentGuidePage = router.pathname === '/content-guide';
  const copy = GUIDE_COPY[siteLocale];
  const whatsappUrl = ENV_WHATSAPP_URL || `https://wa.me/351932006352?text=${encodeURIComponent(copy.whatsappText)}`;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isContentGuidePage) return;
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
  }, [isContentGuidePage]);

  if (isContentGuidePage) {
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
                href="/content-guide"
                locale={siteLocale}
                onClick={() => trackEvent('Guide Landing Click', { locale: siteLocale })}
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
              href={TELEGRAM_URL}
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
