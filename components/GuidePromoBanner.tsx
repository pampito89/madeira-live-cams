import React, { useEffect, useRef } from 'react';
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
    badge: 'Private Guide · Madeira',
    title: 'Need a private guide in Madeira?',
    description: 'Custom Madeira tours tailored to your pace and the day’s weather — taking you where the island is clearest, sunniest, and most comfortable.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Private tours',
    whatsappText: "Hi! I'm interested in a private guide in Madeira.",
  },
  uk: {
    badge: 'Приватний гід · Мадейра',
    title: 'Потрібен гід на Мадейрі?',
    description: 'Персональні поїздки Мадейрою під ваш темп і погоду дня — поїдемо туди, де зараз сонячно, комфортно й найкраща видимість.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Умови турів',
    whatsappText: 'Вітаю! Цікавить приватний гід на Мадейрі.',
  },
  pt: {
    badge: 'Guia Privado · Madeira',
    title: 'Precisa de um guia privado na Madeira?',
    description: 'Passeios personalizados pela Madeira ao seu ritmo e conforme o tempo do dia — levamo-lo onde a ilha está mais soalheira e agradável.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Tours privados',
    whatsappText: 'Olá! Tenho interesse num guia privado na Madeira.',
  },
  de: {
    badge: 'Privater Guide · Madeira',
    title: 'Privaten Guide auf Madeira gesucht?',
    description: 'Persönliche Touren auf Madeira in Ihrem Tempo und passend zum Tageswetter — dorthin, wo die Insel gerade am sonnigsten und klarsten ist.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Private Touren',
    whatsappText: 'Hallo! Ich interessiere mich für einen privaten Guide auf Madeira.',
  },
  fr: {
    badge: 'Guide Privé · Madère',
    title: 'Besoin d’un guide privé à Madère ?',
    description: 'Excursions sur mesure à Madère selon votre rythme et la météo du jour — là où l’île est la plus ensoleillée et dégagée.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Visites privées',
    whatsappText: 'Bonjour ! Je suis intéressé(e) par un guide privé à Madère.',
  },
  es: {
    badge: 'Guía Privado · Madeira',
    title: '¿Necesitas un guía privado en Madeira?',
    description: 'Rutas personalizadas por Madeira a tu ritmo y según el tiempo del día — vamos donde la isla está más soleada, cómoda y despejada.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Tours privados',
    whatsappText: '¡Hola! Me interesa un guía privado en Madeira.',
  },
  pl: {
    badge: 'Prywatny Przewodnik · Madera',
    title: 'Szukasz prywatnego przewodnika na Maderze?',
    description: 'Indywidualne wycieczki po Maderze dopasowane do Twojego tempa i pogody dnia — jedziemy tam, gdzie wyspa jest najbardziej słoneczna i przejrzysta.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Wycieczki prywatne',
    whatsappText: 'Cześć! Interesuje mnie prywatny przewodnik na Maderze.',
  },
};

const ENV_WHATSAPP_URL = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || '';
const TELEGRAM_URL = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';
const LANDING_URL = process.env.NEXT_PUBLIC_GUIDE_LANDING_URL || '';

export default function GuidePromoBanner() {
  const { siteLocale } = useMessages();
  const copy = GUIDE_COPY[siteLocale];
  const whatsappUrl = ENV_WHATSAPP_URL || `https://wa.me/351932006352?text=${encodeURIComponent(copy.whatsappText)}`;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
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
  }, []);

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
          className="h-full w-full object-cover object-center opacity-55 motion-reduce:hidden"
        />
        <div
          className="hidden h-full w-full bg-cover bg-center opacity-45 motion-reduce:block"
          style={{ backgroundImage: "url('/guide-banner/poster.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-canvas/90 via-canvas/75 to-canvas/85" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-hairlineStrong bg-surface2/85 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
              {copy.badge}
            </span>
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {copy.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-inkMuted">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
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
            {LANDING_URL ? (
              <a
                href={LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('Guide Landing Click', { locale: siteLocale })}
                className="cockpit-btn-primary h-10 px-4"
              >
                {copy.landingCta} →
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </aside>
  );
}
