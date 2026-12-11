import { NextRequest, NextResponse } from 'next/server';
import { buildCuelinksUrl, COUNTRY_AMAZON_STORE, SITE_CONFIG } from '@/lib/site';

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
  'linksredirect.com',
  'go.redirectingat.com',
  'walmart.com',
  'bestbuy.com',
  'ebay.com',
  'aliexpress.com',
  'bhphotovideo.com',
  'newegg.com',
  'apple.com',
];

const CUELINKS_INDIA_MERCHANTS = [
  'flipkart.com',
  'croma.com',
  'reliancedigital.in',
  'vijaysales.com',
];

let cuelinksHealthCache: { ok: boolean; checkedAt: number } | null = null;
const CUELINKS_TTL_MS = 10 * 60 * 1000;

async function isCuelinksChannelLive(): Promise<boolean> {
  if (!SITE_CONFIG.affiliates.cuelinksChannelId) return false;

  const now = Date.now();
  if (cuelinksHealthCache && now - cuelinksHealthCache.checkedAt < CUELINKS_TTL_MS) {
    return cuelinksHealthCache.ok;
  }

  try {
    const probeUrl = buildCuelinksUrl('https://www.flipkart.com');
    const res = await fetch(probeUrl, {
      method: 'GET',
      redirect: 'manual',
      headers: {
        Referer: `${SITE_CONFIG.url}/en`,
      },
      signal: AbortSignal.timeout(1200),
    });

    const location = (res.headers.get('location') || '').toLowerCase();
    const ok =
      res.status >= 300 &&
      res.status < 400 &&
      Boolean(location) &&
      !location.includes('cuelinks.com/broken-links');

    cuelinksHealthCache = { ok, checkedAt: now };
    return ok;
  } catch {
    cuelinksHealthCache = { ok: false, checkedAt: now };
    return false;
  }
}

function isAllowedHost(hostname: string): boolean {
  const clean = hostname.toLowerCase();
  return ALLOWED_REDIRECT_HOSTS.some(
    (allowed) => clean === allowed || clean.endsWith(`.${allowed}`)
  );
}

function isCuelinksEligibleHost(hostname: string): boolean {
  const clean = hostname.toLowerCase();
  return CUELINKS_INDIA_MERCHANTS.some(
    (merchant) => clean === merchant || clean.endsWith(`.${merchant}`)
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url');
  const explicitRegion = searchParams.get('region')?.toUpperCase();

  if (!targetUrl) {
    return NextResponse.redirect(new URL('/', request.url));
  }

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

    // 1. Direct Amazon routing (keeps inamazon0f321-21 intact and prevents aggregator interception)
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
        urlObj.searchParams.delete('tag');
      }

      return NextResponse.redirect(urlObj.toString(), {
        status: 302,
        headers: { 'Cache-Control': 'no-store, max-age=0' },
      });
    }

    // 2. India non-Amazon stores: route through Cuelinks (305609) once channel is verified active,
    // otherwise safely forward straight to Flipkart/Croma/Reliance instead of cuelinks.com/broken-links
    if (isCuelinksEligibleHost(urlObj.hostname)) {
      if (await isCuelinksChannelLive()) {
        return NextResponse.redirect(buildCuelinksUrl(urlObj.toString()), {
          status: 302,
          headers: { 'Cache-Control': 'no-store, max-age=0' },
        });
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
