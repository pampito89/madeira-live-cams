import { supportedLocales, type Locale } from './config';

const FULL_CORE_LOCALES: readonly Locale[] = ['en', 'pt', 'de', 'fr', 'es', 'pl', 'uk'];

export function isRuIndexablePath(path: string): boolean {
  return path === '/private-guide' || path.startsWith('/private-guide/');
}

/** Public language editions have their own canonical URLs. */
export function indexableLocales(path: string): readonly Locale[] {
  if (isPrivateOrUtilityPath(path)) return [];
  if (path === '/explore/madeira-in-2006') return ['en', 'uk'];
  if (isRuIndexablePath(path)) return supportedLocales;
  return FULL_CORE_LOCALES;
}
export function defaultPageLocale(_path: string): Locale {
  return 'en';
}
export function isPrivateOrUtilityPath(path: string): boolean {
  return path === '/trail-booking-iphone' || /^\/(?:404|500|_error|guide|admin|stays)(?:\/|$)/.test(path);
}
