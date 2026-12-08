import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SUPPORTED_PREFIXES = ['en', 'de', 'es', 'fr', 'it', 'pt', 'hi', 'zh', 'ja', 'ru', 'ar', 'ko'];

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/images') ||
    pathname.includes('.') ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/feed.xml' ||
    pathname === '/products.xml'
  ) {
    return NextResponse.next();
  }

  const pathnameHasLocale = SUPPORTED_PREFIXES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Canonicalize unprefixed routes cleanly onto /en without creating thin multi-language clones
  const targetPath = pathname === '/' ? '/en' : `/en${pathname}`;
  return NextResponse.rewrite(new URL(targetPath, request.url));
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|images|favicon.ico|_vercel).*)'],
};
