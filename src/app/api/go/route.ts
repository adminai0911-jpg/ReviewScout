import { NextRequest, NextResponse } from 'next/server';
import { COUNTRY_AMAZON_STORE, SITE_CONFIG } from '@/lib/site';

const ALLOWED_REDIRECT_HOSTS = [
  'amazon.in',
  'amazon.com',
  'amazon.co.uk',
  'amazon.ca',
  'amazon.de',
  'amazon.fr',
  'amazon.it',
  'amazon.es',
  'amazon.co.jp',
  'amazon.com.au',
  'amazon.sg',
  'amazon.ae',
  'amzn.to',
  'flipkart.com',
  'fktr.in',
  'ekaro.in',
  'bitli.in',
  'croma.com',
  'reliancedigital.in',
  'vijaysales.com',
  'go.redirectingat.com',
  'walmart.com',
  'bestbuy.com',
  'ebay.com',
  'aliexpress.com',
  'bhphotovideo.com',
  'newegg.com',
  'apple.com',
];

function isAllowedHost(hostname: string): boolean {
  const clean = hostname.toLowerCase();
  return ALLOWED_REDIRECT_HOSTS.some(
    (allowed) => clean === allowed || clean.endsWith(`.${allowed}`)
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');
  const explicitRegion = searchParams.get('region')?.toUpperCase();

  if (!targetUrl) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Country preference: explicit query toggle (?region=IN|GLOBAL) > Vercel Geo header > India-first default
  const detectedCountry = (
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry') ||
    'IN'
  ).toUpperCase();

  let targetCountry = detectedCountry;
  if (explicitRegion === 'IN') {
    targetCountry = 'IN';
  } else if (explicitRegion === 'GLOBAL') {
    targetCountry = detectedCountry === 'IN' ? 'US' : detectedCountry;
  }

  try {
    const urlObj = new URL(targetUrl);

    if (urlObj.protocol !== 'https:' && urlObj.protocol !== 'http:') {
      return NextResponse.redirect(new URL('/', request.url));
    }

    if (!isAllowedHost(urlObj.hostname)) {
      return NextResponse.redirect(new URL('/', request.url));
    }

    if (urlObj.hostname.includes('amazon.')) {
      const storeConfig =
        COUNTRY_AMAZON_STORE[targetCountry] ||
        (targetCountry === 'IN'
          ? { host: 'www.amazon.in', tag: SITE_CONFIG.affiliates.amazonInTag }
          : { host: 'www.amazon.com', tag: SITE_CONFIG.affiliates.amazonUsTag });

      urlObj.hostname = storeConfig.host;

      if (storeConfig.tag) {
        urlObj.searchParams.set('tag', storeConfig.tag);
      } else {
        // Do not send Amazon.in tag to non-India stores where it does not credit cleanly
        urlObj.searchParams.delete('tag');
      }
    }

    return NextResponse.redirect(urlObj.toString(), {
      status: 302,
      headers: { 'Cache-Control': 'no-store, max-age=0' },
    });
  } catch {
    return NextResponse.redirect(new URL('/', request.url));
  }
}
