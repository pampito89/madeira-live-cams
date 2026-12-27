/**
 * Computes a 301 redirect target URL when the raw incoming request explicitly
 * contains the default-locale `/en` prefix (`/en`, `/en/`, or `/en/...`).
 *
 * Uses raw `req.url` rather than Next.js `nextUrl.pathname` (which strips the
 * locale) to avoid infinite redirect loops with `i18n.defaultLocale = 'en'`.
 */
export function getEnRedirectLocation(rawUrl: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }

  const pathname = parsed.pathname;

  // Never touch internal Next.js routes or API endpoints.
  if (pathname.startsWith('/_next/') || pathname.startsWith('/api/')) {
    return null;
  }

  if (pathname === '/en' || pathname === '/en/') {
    const target = new URL(parsed.toString());
    target.pathname = '/';
    return target.toString();
  }

  if (pathname.startsWith('/en/')) {
    const target = new URL(parsed.toString());
    const stripped = pathname.slice(3); // keeps leading '/'
    target.pathname = stripped || '/';
    return target.toString();
  }

  return null;
}
