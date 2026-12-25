import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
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
    badge: 'Content Guide & Drone · Madeira',
    title: 'Want Madeira at the right light — plus drone footage of you?',
    description: 'Private 8-hour routes timed by live webcams with Alex (€200) or with 4K aerial drone filming (€300, raw files next day). Up to 8 guests.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Tour & drone details',
    whatsappText: "Hi Alex! I'm interested in a private content tour in Madeira.",
  },
  uk: {
    badge: 'Контент-гід і дрон · Мадейра',
    title: 'Хочете Мадейру у правильний час — ще й із відео з дрону?',
    description: 'Приватні поїздки на 8 годин за живими камерами з Алексом (€200) або зі зйомкою з дрону (€300, сирі кадри наступного дня). До 8 людей.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Формати та ціни',
    whatsappText: 'Привіт, Алексе! Цікавить приватний контент-тур на Мадейрі.',
  },
  pt: {
    badge: 'Guia & Drone · Madeira',
    title: 'Quer a Madeira na luz certa — e imagens de drone consigo?',
    description: 'Tours privados de 8 horas guiados por webcams com o Alex (€200) ou com filmagem de drone (€300, ficheiros em bruto no dia seguinte). Até 8 pessoas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Formatos e preços',
    whatsappText: 'Olá Alex! Tenho interesse num tour privado de conteúdo na Madeira.',
  },
  de: {
    badge: 'Content-Guide & Drohne · Madeira',
    title: 'Madeira im besten Licht — plus Drohnenaufnahmen von Ihnen?',
    description: 'Private 8-Stunden-Touren nach Live-Webcams mit Alex (€200) oder mit 4K-Drohnenaufnahmen (€300, Rohdaten am nächsten Tag). Bis 8 Personen.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Formate & Preise',
    whatsappText: 'Hi Alex! Ich interessiere mich für eine private Content-Tour auf Madeira.',
  },
  fr: {
    badge: 'Guide & Drone · Madère',
    title: 'Madère sous la bonne lumière — avec des images drone de vous ?',
    description: 'Journées privées de 8 h guidées par les webcams avec Alex (€200) ou avec film drone (€300, rushs le lendemain). Jusqu’à 8 personnes.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Formules et tarifs',
    whatsappText: 'Bonjour Alex ! Je suis intéressé(e) par une journée guide & contenu à Madère.',
  },
  es: {
    badge: 'Guía y Dron · Madeira',
    title: '¿Quieres Madeira con la mejor luz — y tomas de dron contigo?',
    description: 'Rutas privadas de 8 horas según webcams en directo con Alex (€200) o con grabación de dron (€300, archivos en bruto al día siguiente). Hasta 8 personas.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Formatos y precios',
    whatsappText: '¡Hola Alex! Me interesa un tour privado de contenido en Madeira.',
  },
  pl: {
    badge: 'Przewodnik i Dron · Madera',
    title: 'Chcesz Maderę w najlepszym świetle — i ujęcia z drona z wami?',
    description: 'Prywatne 8-godzinne trasy według kamer na żywo z Alexem (€200) lub z filmowaniem dronem (€300, surowe pliki następnego dnia). Do 8 osób.',
    whatsapp: 'WhatsApp',
    telegram: 'Telegram',
    landingCta: 'Pakiety i ceny',
    whatsappText: 'Cześć Alex! Interesuje mnie prywatny content-tour na Maderze.',
  },
};

const ENV_WHATSAPP_URL = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || '';
const TELEGRAM_URL = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';
const EXTERNAL_LANDING_URL = process.env.NEXT_PUBLIC_GUIDE_LANDING_URL || '';

export default function GuidePromoBanner() {
  const router = useRouter();
  const { siteLocale } = useMessages();

  if (router.pathname === '/content-guide') {
    return null;
  }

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
            {EXTERNAL_LANDING_URL ? (
              <a
                href={EXTERNAL_LANDING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cockpit-btn-primary h-10 px-4"
              >
                {copy.landingCta} →
              </a>
            ) : (
              <Link
                href="/content-guide"
                locale={siteLocale}
                className="cockpit-btn-primary h-10 px-4"
              >
                {copy.landingCta} →
              </Link>
            )}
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
          </div>
        </div>
      </div>
    </aside>
  );
}
