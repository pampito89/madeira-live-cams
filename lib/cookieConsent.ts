export type CookieConsentChoice = 'all' | 'essential';

const STORAGE_KEY = 'mlc_cookie_consent_v1';
const COOKIE_NAME = 'mlc_consent';
const CONSENT_EVENT = 'mlc-consent-change';
const OPEN_SETTINGS_EVENT = 'mlc-open-cookie-settings';

export function getCookieConsent(): CookieConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'all' || stored === 'essential') return stored;
  } catch {
    // Fallback to cookie if localStorage is restricted.
  }
  try {
    const match = document.cookie.match(/(?:^|;\s*)mlc_consent=(all|essential)(?:;|$)/);
    if (match && (match[1] === 'all' || match[1] === 'essential')) return match[1];
  } catch {
    // Ignore cookie read errors.
  }
  return null;
}

export function setCookieConsent(choice: CookieConsentChoice): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage may be unavailable in private browsing.
  }
  try {
    document.cookie = `${COOKIE_NAME}=${choice}; path=/; max-age=15552000; SameSite=Lax`;
  } catch {
    // Ignore cookie write errors.
  }
  window.dispatchEvent(new CustomEvent<CookieConsentChoice>(CONSENT_EVENT, { detail: choice }));
}

export function onCookieConsentChange(handler: (choice: CookieConsentChoice | null) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (event: Event) => {
    const custom = event as CustomEvent<CookieConsentChoice>;
    handler(custom.detail ?? getCookieConsent());
  };
  window.addEventListener(CONSENT_EVENT, listener);
  return () => window.removeEventListener(CONSENT_EVENT, listener);
}

export function openCookieSettings(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function onOpenCookieSettings(handler: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
}
