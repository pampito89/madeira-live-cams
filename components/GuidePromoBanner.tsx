import React from 'react';
import { type Locale } from '../lib/i18n/config';
import { useMessages } from '../lib/i18n/useMessages';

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
    description: 'Custom routes built around live webcam weather & clear mountain windows — Pico do Arieiro sunrise, levadas, Fanal, and hidden viewpoints without crowds.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Private tours',
    whatsappText: "Hi! I'm interested in a private guide in Madeira.",
  },
  uk: {
    badge: 'Приватний гід · Мадейра',
    title: 'Потрібен гід на Мадейрі?',
    description: 'Індивідуальні маршрути під живу погоду з камер: схід сонця на Піку-ду-Аріейру, левади, Фанал та оглядові точки без натовпів і туману.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Умови турів',
    whatsappText: 'Вітаю! Цікавить приватний гід на Мадейрі.',
  },
  pt: {
    badge: 'Guia Privado · Madeira',
    title: 'Precisa de um guia privado na Madeira?',
    description: 'Roteiros personalizados com base nas câmaras e meteorologia em direto — nascer do sol no Pico do Arieiro, levadas, Fanal e miradouros sem multidões.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Tours privados',
    whatsappText: 'Olá! Tenho interesse num guia privado na Madeira.',
  },
  de: {
    badge: 'Privater Guide · Madeira',
    title: 'Privaten Guide auf Madeira gesucht?',
    description: 'Individuelle Touren nach aktuellem Webcam-Wetter — Sonnenaufgang am Pico do Arieiro, Levadas, Fanal und Aussichtspunkte ohne Menschenmassen.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Private Touren',
    whatsappText: 'Hallo! Ich interessiere mich für einen privaten Guide auf Madeira.',
  },
  fr: {
    badge: 'Guide Privé · Madère',
    title: 'Besoin d’un guide privé à Madère ?',
    description: 'Itinéraires sur mesure selon la météo des webcams en direct — lever du soleil au Pico do Arieiro, levadas, Fanal et points de vue hors des foules.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Visites privées',
    whatsappText: 'Bonjour ! Je suis intéressé(e) par un guide privé à Madère.',
  },
  es: {
    badge: 'Guía Privado · Madeira',
    title: '¿Necesitas un guía privado en Madeira?',
    description: 'Rutas a medida según el clima real de las cámaras — amanecer en Pico do Arieiro, levadas, Fanal y miradores sin multitudes.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Tours privados',
    whatsappText: '¡Hola! Me interesa un guía privado en Madeira.',
  },
  pl: {
    badge: 'Prywatny Przewodnik · Madera',
    title: 'Szukasz prywatnego przewodnika na Maderze?',
    description: 'Indywidualne trasy dopasowane do pogody z kamer na żywo — wschód słońca na Pico do Arieiro, lewady, Fanal i punkty widokowe bez tłumów.',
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

  return (
    <aside
      aria-label={copy.title}
      className="border-t border-hairline bg-canvas px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl rounded-xl border border-hairline bg-surface1 p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0 space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-hairlineStrong bg-surface2 px-2.5 py-0.5 text-[11px] font-medium text-inkMuted">
              <span className="h-1.5 w-1.5 rounded-full bg-statusOk" aria-hidden="true" />
              {copy.badge}
            </span>
            <h2 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
              {copy.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-inkSubtle">
              {copy.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 text-sm font-medium text-[#04140a] transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#25D366]/50"
            >
              <span>{copy.whatsapp}</span>
            </a>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#229ED9] px-4 text-sm font-medium text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[#229ED9]/50"
            >
              <span>{copy.telegram}</span>
            </a>
            {LANDING_URL ? (
              <a
                href={LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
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
