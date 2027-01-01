import React from 'react';
import Link from 'next/link';
import { useMessages } from '../lib/i18n/useMessages';
import { useText } from '../lib/i18n/TranslationProvider';
import { footerUi } from '../lib/i18n/footerUi';
import { contentGuideCopy } from '../lib/i18n/contentGuidePage';
import { GUIDE_SUBPAGE_SLUGS, privateGuideSubpages } from '../lib/i18n/privateGuideSubpages';
import { trackEvent } from '../lib/analytics';
import { openCookieSettings } from '../lib/cookieConsent';
import { cameras, getLocalizedCamera } from './cameraData';

const EXTRA_FOOTER_CAMERA_IDS = ['eira-do-serrado', 'achada-do-teixeira'] as const;
const extraFooterCameras = EXTRA_FOOTER_CAMERA_IDS
  .map(id => cameras.find(camera => camera.id === id))
  .filter((camera): camera is NonNullable<typeof camera> => Boolean(camera));

const TELEGRAM_URL = process.env.NEXT_PUBLIC_GUIDE_TELEGRAM_URL || 'https://t.me/MadeiraLiveCams';
const WHATSAPP_URL = process.env.NEXT_PUBLIC_GUIDE_WHATSAPP_URL || 'https://wa.me/351932006352';

export default function SiteFooter() {
  const { locale, siteLocale } = useMessages();
  const { translate: localize, language: translationLanguage } = useText();
  const ui = footerUi[siteLocale];
  const linkClass = 'text-xs text-inkMuted transition hover:text-ink';

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-12">
          {/* Column 1: Brand & Contact */}
          <div className="col-span-2 space-y-3 lg:col-span-4">
            <Link
              href="/"
              locale={translationLanguage}
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-ink transition hover:text-inkMuted"
            >
              <img src="/favicon.svg" alt="" className="h-6 w-6 shrink-0 rounded-md" />
              <span>Madeira Live Cams</span>
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-inkSubtle">{ui.tagline}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('Footer WhatsApp Click', { locale: siteLocale })}
                className="inline-flex items-center rounded-md border border-hairlineStrong bg-surface2 px-2.5 py-1 text-xs font-medium text-inkMuted transition hover:border-[#25D366]/60 hover:text-ink"
              >
                WhatsApp
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('Footer Telegram Click', { locale: siteLocale })}
                className="inline-flex items-center rounded-md border border-hairlineStrong bg-surface2 px-2.5 py-1 text-xs font-medium text-inkMuted transition hover:border-[#2AABEE]/60 hover:text-ink"
              >
                Telegram
              </a>
            </div>
          </div>

          {/* Column 2: Tools */}
          <div className="space-y-2.5 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-inkSubtle">{ui.toolsHeading}</h3>
            <ul className="space-y-2">
              <li><Link href="/" locale={translationLanguage} className={linkClass}>{ui.home}</Link></li>
              <li><Link href="/live-cams" locale={translationLanguage} className={linkClass}>{ui.liveCams}</Link></li>
              <li><Link href="/cameras" locale={translationLanguage} className={linkClass}>{ui.locations}</Link></li>
              <li><Link href="/#weather-map" locale={translationLanguage} className={linkClass}>{ui.weatherMap}</Link></li>
              <li><Link href="/trail-availability" locale={translationLanguage} className={linkClass}>{ui.trails}</Link></li>
              <li><Link href="/trip-plan" locale={translationLanguage} className={linkClass}>{ui.tripPlan}</Link></li>
            </ul>
          </div>

          {/* Column 3: Explore Madeira */}
          <div className="space-y-2.5 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-inkSubtle">{ui.exploreHeading}</h3>
            <ul className="space-y-2">
              <li><Link href="/cameras/pico-do-arieiro" locale={translationLanguage} className={linkClass}>{ui.pico}</Link></li>
              <li><Link href="/cameras/madeira-airport" locale={translationLanguage} className={linkClass}>{ui.airport}</Link></li>
              <li><Link href="/cameras/funchal-pontinha" locale={translationLanguage} className={linkClass}>{ui.funchal}</Link></li>
              {extraFooterCameras.map(camera => {
                const display = getLocalizedCamera(camera, locale);
                return <li key={camera.id}><Link href={`/cameras/${camera.id}`} locale={translationLanguage} className={linkClass}>{localize(display.name)}</Link></li>;
              })}
              <li><Link href="/explore/bica-da-cana" locale={translationLanguage} className={linkClass}>Bica da Cana</Link></li>
              <li><Link href="/explore/fanal-forest" locale={translationLanguage} className={linkClass}>Fanal Forest</Link></li>
              <li><Link href="/explore/ponta-de-sao-lourenco" locale={translationLanguage} className={linkClass}>Ponta de São Lourenço</Link></li>
              <li><Link href="/explore/pr6-25-fontes" locale={translationLanguage} className={linkClass}>PR6 · 25 Fontes</Link></li>
              <li><Link href="/private-guide" locale={translationLanguage} className={linkClass}>{contentGuideCopy[siteLocale].navLabel}</Link></li>
              {GUIDE_SUBPAGE_SLUGS.map(slug => (
                <li key={slug}>
                  <Link href={`/private-guide/${slug}`} locale={translationLanguage} className={linkClass}>
                    {privateGuideSubpages[siteLocale][slug].navTitle}
                  </Link>
                </li>
              ))}
              <li><Link href="/explore/madeira-in-2006" locale={translationLanguage} className={linkClass}>{ui.madeiraIn2006}</Link></li>
              <li><Link href="/car-rental" locale={translationLanguage} className={linkClass}>{ui.carRental}</Link></li>
              <li><Link href="/parties" locale={translationLanguage} className={linkClass}>{ui.parties}</Link></li>
            </ul>
          </div>

          {/* Column 4: Info & Legal */}
          <div className="col-span-2 space-y-2.5 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-inkSubtle">{ui.infoHeading}</h3>
            <ul className="space-y-2">
              <li><Link href="/about" locale={translationLanguage} className={linkClass}>{ui.about}</Link></li>
              <li><Link href="/privacy" locale={translationLanguage} className={linkClass}>{ui.privacy}</Link></li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className={`${linkClass} text-left`}
                >
                  {ui.cookieSettings}
                </button>
              </li>
            </ul>
            <div className="pt-2 text-[11px] leading-relaxed text-inkTertiary">
              <div>{ui.sourcesLabel}:</div>
              <div>Open-Meteo · IPMA · SIMplifica</div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="mt-8 flex flex-col gap-1.5 border-t border-hairline pt-5 text-xs text-inkSubtle sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} Madeira Live Cams.</div>
          <div className="text-inkTertiary">{ui.disclaimer}</div>
        </div>
      </div>
    </footer>
  );
}
