import { NextResponse, type NextRequest } from 'next/server';
import { getEnRedirectLocation } from './lib/enRedirect';

export function middleware(request: NextRequest) {
  const redirectUrl = getEnRedirectLocation(request.url);
  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 301);
  }
  return NextResponse.next();
}

export const config = {
  // With `skipMiddlewareUrlNormalize: true` in next.config.mjs and `locale: false`
  // here, this middleware ONLY runs on explicit `/en` or `/en/...` URLs and never
  // intercepts canonical `/`, `/pt`, `/de`, etc., preventing redirect loops.
  matcher: [
    { source: '/en', locale: false },
    { source: '/en/:path*', locale: false },
  ],
};
