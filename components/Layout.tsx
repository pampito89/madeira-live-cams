import { useText } from '../lib/i18n/TranslationProvider';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useMessages } from '../lib/i18n/useMessages';
import { layoutText } from '../lib/i18n/layoutText';
import LanguageSwitcher from './LanguageSwitcher';
import HistoryNavigation from './HistoryNavigation';
import GuidePromoBanner from './GuidePromoBanner';
import SiteFooter from './SiteFooter';
import { contentGuideCopy } from '../lib/i18n/contentGuidePage';

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>;
    userChoice: Promise<{
        outcome: 'accepted' | 'dismissed';
        platform: string;
    }>;
};
const eventLabels = { en: 'Events & parties', pt: 'Festas e eventos', de: 'Partys & Veranstaltungen', fr: 'Soirées et événements', es: 'Fiestas y eventos', pl: 'Imprezy i wydarzenia', uk: 'Події та вечірки', ru: 'События и вечеринки' };
const skipLabels = { en: 'Skip to content', pt: 'Saltar para o conteúdo', de: 'Zum Inhalt springen', fr: 'Aller au contenu', es: 'Saltar al contenido', pl: 'Przejdź do treści', uk: 'Перейти до вмісту', ru: 'Перейти к содержимому' };
function hasMainElement(node: React.ReactNode): boolean {
    let found = false;
    React.Children.forEach(node, child => {
        if (found || !React.isValidElement(child))
            return;
        if (child.type === 'main') {
            found = true;
            return;
        }
        if (child.type === React.Fragment && child.props && 'children' in child.props) {
            found = hasMainElement((child.props as { children?: React.ReactNode }).children);
        }
    });
    return found;
}
const Layout: React.FC<{
    children: React.ReactNode;
}> = ({ children }) => {
    const { translate: localize, language: translationLanguage } = useText();
    const router = useRouter();
    const { siteLocale, messages } = useMessages();
    const text = layoutText[siteLocale];
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isIosDevice, setIsIosDevice] = useState(false);
    const [isAndroidDevice, setIsAndroidDevice] = useState(false);
    const [isPwaInstalled, setIsPwaInstalled] = useState(false);
    const [isInstallGuideOpen, setIsInstallGuideOpen] = useState(false);
    const [deferredInstallPrompt, setDeferredInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    useEffect(() => {
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
                setIsInstallGuideOpen(false);
            }
        };
        window.addEventListener('keydown', closeOnEscape);
        return () => window.removeEventListener('keydown', closeOnEscape);
    }, []);
    useEffect(() => { setIsMenuOpen(false); setIsInstallGuideOpen(false); }, [router.asPath]);
    useEffect(() => {
        const userAgent = window.navigator.userAgent || '';
        const ios = /iPad|iPhone|iPod/.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        const android = /Android/i.test(userAgent);
        const navigatorWithStandalone = navigator as Navigator & {
            standalone?: boolean;
        };
        const standalone = window.matchMedia('(display-mode: standalone)').matches || navigatorWithStandalone.standalone === true;
        setIsIosDevice(ios);
        setIsAndroidDevice(android);
        setIsPwaInstalled(standalone);
        const handleBeforeInstallPrompt = (event: Event) => { event.preventDefault(); setDeferredInstallPrompt(event as BeforeInstallPromptEvent); };
        const handleAppInstalled = () => { setDeferredInstallPrompt(null); setIsPwaInstalled(true); setIsInstallGuideOpen(false); };
        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
        window.addEventListener('appinstalled', handleAppInstalled);
        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);
    const handlePwaInstall = async () => {
        if (isIosDevice) {
            setIsInstallGuideOpen(true);
            return;
        }
        if (deferredInstallPrompt) {
            await deferredInstallPrompt.prompt();
            const choice = await deferredInstallPrompt.userChoice;
            if (choice.outcome === 'accepted') {
                setIsPwaInstalled(true);
                setIsInstallGuideOpen(false);
            }
            setDeferredInstallPrompt(null);
            return;
        }
        if (isAndroidDevice)
            setIsInstallGuideOpen(true);
    };
    const liveCamLabels = { en: 'Live Webcams', pt: 'Webcams em direto', de: 'Live-Webcams', fr: 'Webcams en direct', es: 'Webcams en directo', pl: 'Kamery na żywo', uk: 'Живі вебкамери', ru: 'Живые вебкамеры' };
    const airportNavLabels = { en: 'Airport FNC', pt: 'Aeroporto FNC', de: 'Flughafen FNC', fr: 'Aéroport FNC', es: 'Aeropuerto FNC', pl: 'Lotnisko FNC', uk: 'Аеропорт FNC', ru: 'Аэропорт FNC' };
    const carRentalLabel = {
        en: 'Car Rental',
        pt: 'Aluguer de Carros',
        de: 'Mietwagen',
        fr: 'Location de Voiture',
        es: 'Alquiler de Coches',
        pl: 'Wynajem Aut',
        uk: 'Оренда авто',
        ru: 'Аренда авто',
    }[siteLocale];
    const navItems = [
        { href: '/', label: text.home, icon: '⌂' },
        { href: '/live-cams', label: liveCamLabels[siteLocale], icon: '📹' },
        { href: '/cameras/madeira-airport', label: airportNavLabels[siteLocale], icon: '✈️' },
        { href: '/cameras', label: text.locations, icon: '⌖' },
        { href: '/trip-plan', label: text.tripPlan, icon: '🗺️' },
        { href: '/trail-availability', label: text.trails, icon: '📈' },
        { href: '/parties', label: eventLabels[siteLocale], icon: '♫' },
        { href: '/private-guide', label: contentGuideCopy[siteLocale].navLabel, icon: '🎬' },
        { href: '/car-rental', label: carRentalLabel, icon: '🚘' },
        { href: '/about', label: messages.nav.about, icon: 'ⓘ' },
    ];
    const isAirportPage = router.pathname === '/cameras/[id]' && router.query.id === 'madeira-airport';
    const isActivePage = (href: string) => {
        if (href === '/')
            return router.pathname === '/';
        if (href === '/cameras/madeira-airport')
            return isAirportPage;
        if (href === '/cameras')
            return router.pathname === '/cameras' || (router.pathname.startsWith('/cameras/') && !isAirportPage);
        return router.pathname === href || router.pathname.startsWith(`${href}/`);
    };
    const desktopNavItems = [
        { href: '/live-cams', label: liveCamLabels[siteLocale] },
        { href: '/cameras/madeira-airport', label: airportNavLabels[siteLocale] },
        { href: '/cameras', label: text.locations },
        { href: '/trip-plan', label: text.tripPlan },
        { href: '/trail-availability', label: text.trails },
        { href: '/parties', label: eventLabels[siteLocale] },
        { href: '/private-guide', label: contentGuideCopy[siteLocale].navLabel },
        { href: '/car-rental', label: carRentalLabel },
    ];
    const installButtonLabel = isIosDevice ? text.addIphone : text.installApp;
    const showInstallButton = !isPwaInstalled && (isIosDevice || isAndroidDevice || deferredInstallPrompt);
    const hasInnerMain = hasMainElement(children);
    return <div className="flex min-h-screen w-full min-w-0 flex-col bg-canvas text-ink">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none">{skipLabels[siteLocale]}</a>
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas/90 backdrop-blur">
      <div className="mx-auto max-w-6xl px-2 py-2 sm:px-6 sm:py-3 lg:px-8 xl:max-w-7xl"><div className="flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:shrink-0 sm:gap-3">
          <button type="button" onClick={() => setIsMenuOpen(true)} aria-label={localize(text.openMenu)} aria-expanded={isMenuOpen} className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface1 text-xl font-semibold text-ink transition hover:border-hairlineStrong hover:bg-surface2 focus:outline-none focus:ring-2 focus:ring-accent/60">☰</button>
          <Link href="/" locale={translationLanguage} className="flex min-w-0 items-center gap-2 truncate text-sm font-semibold tracking-tight text-ink transition hover:text-inkMuted sm:shrink-0 sm:text-base">
            <img src="/favicon.svg" alt="" className="h-6 w-6 shrink-0 rounded-md" />
            <span className="truncate sm:overflow-visible">Madeira Live Cams</span>
          </Link>
          <HistoryNavigation />
        </div>
        <nav aria-label="Main navigation" className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden xl:flex">
          {desktopNavItems.map(item => {
            const active = isActivePage(item.href);
            return <Link key={item.href} href={item.href} locale={translationLanguage} className={`shrink-0 whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-medium transition ${active ? 'border border-hairlineStrong bg-surface2 text-ink' : 'text-inkMuted hover:bg-surface2 hover:text-ink'}`}>{localize(item.label)}</Link>;
          })}
        </nav>
        <div className="shrink-0">
          <LanguageSwitcher />
        </div>
      </div></div>
    </header>
    <div className={`fixed inset-0 z-50 transition ${isMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} aria-hidden={!isMenuOpen}>
      <button type="button" onClick={() => setIsMenuOpen(false)} aria-label={localize(text.closeMenu)} className={`absolute inset-0 bg-black/70 transition-opacity ${isMenuOpen ? 'opacity-100' : 'opacity-0'}`}/>
      <aside className={`relative flex h-full w-[280px] max-w-[85vw] flex-col border-r border-hairline bg-surface1 shadow-2xl transition-transform duration-300 ease-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-hairline px-4 py-3"><p className="text-sm font-semibold text-ink">Madeira Live Cams</p><button type="button" onClick={() => setIsMenuOpen(false)} aria-label={localize(text.closeMenu)} className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-xl text-inkSubtle transition hover:bg-surface2 hover:text-ink focus:outline-none focus:ring-2 focus:ring-accent/60">×</button></div>
        <nav className="flex flex-col gap-1 overflow-y-auto p-3">{navItems.map(item => {
            const active = isActivePage(item.href);
            return <Link key={item.href} href={item.href} locale={translationLanguage} onClick={() => setIsMenuOpen(false)} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${active ? 'bg-accent text-white' : 'text-inkMuted hover:bg-surface2 hover:text-ink'}`}><span className={`flex h-6 w-6 items-center justify-center text-base ${active ? 'text-white' : 'text-inkSubtle'}`} aria-hidden="true">{item.icon}</span><span>{localize(item.label)}</span></Link>;
        })}</nav>
        <div className="mt-auto">
          {showInstallButton ? <div className="px-4 pb-4"><button type="button" onClick={handlePwaInstall} className="cockpit-btn-secondary flex w-full items-center justify-center gap-2 py-2.5"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M12 3v12"/><path d="m7 10 5 5-5"/><path d="M5 21h14"/></svg><span>{localize(installButtonLabel)}</span></button></div> : null}
          <div className="border-t border-hairline p-4"><p className="mb-2 text-xs font-medium text-inkSubtle">{localize(text.language)}</p><LanguageSwitcher fullWidth placement="top" onSelect={() => setIsMenuOpen(false)}/></div>
        </div>
      </aside>
    </div>
    {isInstallGuideOpen ? <div className="fixed inset-0 z-[60] flex items-end bg-black/75 p-4 sm:items-center sm:justify-center" role="dialog" aria-modal="true" aria-labelledby="install-guide-title">
      <button type="button" aria-label={localize(text.closeMenu)} onClick={() => setIsInstallGuideOpen(false)} className="absolute inset-0 cursor-default"/>
      <div className="relative w-full max-w-md rounded-2xl border border-hairlineStrong bg-surface1 p-6 text-ink shadow-2xl">
        <button type="button" onClick={() => setIsInstallGuideOpen(false)} aria-label={localize(text.closeMenu)} className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface2 text-xl text-inkSubtle transition hover:text-ink">×</button>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-hairline bg-surface2 text-accent"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6"><path d="M12 3v12"/><path d="m7 10 5 5-5"/><path d="M5 21h14"/></svg></div>
        <h2 id="install-guide-title" className="mb-2 pr-8 text-xl font-semibold text-ink">{localize(text.installTitle)}</h2>
        {isIosDevice ? <><p className="mb-5 text-sm leading-6 text-inkSubtle">{localize(text.iosIntro)}</p><ol className="mb-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-inkMuted">{text.iosSteps.map(step => <li key={step}>{localize(step)}</li>)}</ol></> : <><p className="mb-5 text-sm leading-6 text-inkSubtle">{localize(text.androidIntro)}</p><ol className="mb-6 list-decimal space-y-2 pl-5 text-sm leading-6 text-inkMuted">{text.androidSteps.map(step => <li key={step}>{localize(step)}</li>)}</ol></>}
        <button type="button" onClick={() => setIsInstallGuideOpen(false)} className="cockpit-btn-primary w-full py-3">{localize(text.gotIt)}</button>
      </div>
    </div> : null}
    {hasInnerMain
        ? <div id="main-content" className="min-w-0 w-full flex-1 bg-canvas">{localize(children)}</div>
        : <main id="main-content" className="min-w-0 w-full flex-1 bg-canvas">{localize(children)}</main>}
    <GuidePromoBanner />
    <SiteFooter />
  </div>;
};
export default Layout;
