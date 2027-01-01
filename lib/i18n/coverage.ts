import { supportedLocales, type Locale } from './config';

/** Public language editions have their own canonical URLs. */
export function indexableLocales(path: string): readonly Locale[] {
  if (isPrivateOrUtilityPath(path)) return [];
  if (path === '/explore/madeira-in-2006') return ['en', 'uk'];
  return supportedLocales;
}
export function defaultPageLocale(_path: string): Locale {
  return 'en';
}
export function isPrivateOrUtilityPath(path: string): boolean {
  return path === '/trail-booking-iphone' || /^\/(?:404|500|_error|guide|admin|stays)(?:\/|$)/.test(path);
}
