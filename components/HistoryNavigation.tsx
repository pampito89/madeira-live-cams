import { useMessages } from '../lib/i18n/useMessages';
import type { Locale } from '../lib/i18n/config';
const labels: Record<Locale, {
    navigation: string;
    back: string;
    forward: string;
}> = {
    en: { navigation: 'Page history', back: 'Back', forward: 'Forward' },
    uk: { navigation: 'Історія переходів', back: 'Назад', forward: 'Вперед' },
    pt: { navigation: 'Histórico de navegação', back: 'Voltar', forward: 'Avançar' },
    de: { navigation: 'Seitenverlauf', back: 'Zurück', forward: 'Vorwärts' },
    fr: { navigation: 'Historique de navigation', back: 'Retour', forward: 'Suivant' },
    es: { navigation: 'Historial de navegación', back: 'Atrás', forward: 'Adelante' },
    pl: { navigation: 'Historia przeglądania', back: 'Wstecz', forward: 'Dalej' },
    ru: { navigation: 'История переходов', back: 'Назад', forward: 'Вперед' },
};
export default function HistoryNavigation() {
    const { siteLocale } = useMessages();
    const text = labels[siteLocale];
    const buttonClass = 'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-hairline bg-surface1 text-inkMuted transition hover:border-hairlineStrong hover:bg-surface2 hover:text-ink active:bg-surface3 focus:outline-none focus:ring-2 focus:ring-accent/60 sm:h-9 sm:w-9';
    return <nav aria-label={text.navigation} className="flex h-11 shrink-0 items-center gap-2">
    <button type="button" aria-label={text.back} title={text.back} onClick={() => window.history.back()} className={buttonClass}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m12 5-7 7 7 7M5 12h14"/></svg>
    </button>
    <button type="button" aria-label={text.forward} title={text.forward} onClick={() => window.history.forward()} className={buttonClass}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m12 5 7 7-7 7M5 12h14"/></svg>
    </button>
  </nav>;
}
