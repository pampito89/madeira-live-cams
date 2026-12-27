// Lightweight cookie-free analytics helper (supports Plausible & Umami when configured via env vars).
declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number | boolean> }) => void;
    umami?: { track: (event: string, data?: Record<string, string | number | boolean>) => void };
  }
}

import { getCookieConsent } from './cookieConsent';

export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || '';
export const PLAUSIBLE_SCRIPT_URL = process.env.NEXT_PUBLIC_PLAUSIBLE_SCRIPT_URL || 'https://plausible.io/js/script.js';
export const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID || '';
export const UMAMI_SCRIPT_URL = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js';

export function trackEvent(name: string, props?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return;
  if (getCookieConsent() !== 'all') return;
  try {
    if (typeof window.plausible === 'function') {
      window.plausible(name, props ? { props } : undefined);
    }
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, props);
    }
  } catch {
    // Analytics should never interrupt user navigation.
  }
}
