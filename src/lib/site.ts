export type MarketMode = 'IN' | 'GLOBAL';

export const SITE_CONFIG = {
  name: 'ReviewScout',
  domainName: 'ReviewScout.tech',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://review-scout-bbbc.vercel.app').replace(/\/+$/, ''),
  adsenseClient: 'ca-pub-4477459074077400',
  gaId: process.env.NEXT_PUBLIC_GA_ID || 'G-KRL5RH2H00',
  googleVerification: 'bc5hPzXstw6y8lpbiXYdEHfTSZkySuSi5XR-MD4lJZQ',
  impactVerification: 'b7f81974-6121-406a-af7d-a04020931ed0',
  indexNowKey: 'reviewscout2026indexnowkey',
  oneLinkAdInstanceId: process.env.NEXT_PUBLIC_AMAZON_ONELINK_ID || '',
  affiliates: {
    amazonInTag: process.env.NEXT_PUBLIC_AMAZON_IN_TAG || 'inamazon0f321-21',
    amazonUsTag: process.env.NEXT_PUBLIC_AMAZON_US_TAG || '',
    amazonUkTag: process.env.NEXT_PUBLIC_AMAZON_UK_TAG || '',
    amazonCaTag: process.env.NEXT_PUBLIC_AMAZON_CA_TAG || '',
    amazonDeTag: process.env.NEXT_PUBLIC_AMAZON_DE_TAG || '',
    amazonFrTag: process.env.NEXT_PUBLIC_AMAZON_FR_TAG || '',
    amazonEsTag: process.env.NEXT_PUBLIC_AMAZON_ES_TAG || '',
    amazonItTag: process.env.NEXT_PUBLIC_AMAZON_IT_TAG || '',
    amazonJpTag: process.env.NEXT_PUBLIC_AMAZON_JP_TAG || '',
    amazonAuTag: process.env.NEXT_PUBLIC_AMAZON_AU_TAG || '',
    skimlinksId: process.env.NEXT_PUBLIC_SKIMLINKS_ID || '307054X1795329',
    cuelinksChannelId: process.env.NEXT_PUBLIC_CUELINKS_CID || '305609',
    earnkaroId: process.env.NEXT_PUBLIC_EARNKARO_ID || '5476200',
  },
} as const;

export const COUNTRY_AMAZON_STORE: Record<string, { host: string; tag: string }> = {
  IN: { host: 'www.amazon.in', tag: SITE_CONFIG.affiliates.amazonInTag },
  US: { host: 'www.amazon.com', tag: SITE_CONFIG.affiliates.amazonUsTag },
  GB: { host: 'www.amazon.co.uk', tag: SITE_CONFIG.affiliates.amazonUkTag },
  UK: { host: 'www.amazon.co.uk', tag: SITE_CONFIG.affiliates.amazonUkTag },
  CA: { host: 'www.amazon.ca', tag: SITE_CONFIG.affiliates.amazonCaTag },
  DE: { host: 'www.amazon.de', tag: SITE_CONFIG.affiliates.amazonDeTag },
  FR: { host: 'www.amazon.fr', tag: SITE_CONFIG.affiliates.amazonFrTag },
  ES: { host: 'www.amazon.es', tag: SITE_CONFIG.affiliates.amazonEsTag },
  IT: { host: 'www.amazon.it', tag: SITE_CONFIG.affiliates.amazonItTag },
  JP: { host: 'www.amazon.co.jp', tag: SITE_CONFIG.affiliates.amazonJpTag },
  AU: { host: 'www.amazon.com.au', tag: SITE_CONFIG.affiliates.amazonAuTag },
  SG: { host: 'www.amazon.sg', tag: '' },
  AE: { host: 'www.amazon.ae', tag: '' },
};

export function buildSkimlinksUrl(destinationUrl: string): string {
  return `https://go.redirectingat.com/?id=${SITE_CONFIG.affiliates.skimlinksId}&url=${encodeURIComponent(destinationUrl)}`;
}

export function buildCuelinksUrl(destinationUrl: string): string {
  return `https://linksredirect.com?cid=${SITE_CONFIG.affiliates.cuelinksChannelId}&source=js&url=${encodeURIComponent(destinationUrl)}`;
}

export function buildGoUrl(targetUrl: string, market?: MarketMode): string {
  const regionSuffix = market ? `&region=${market}` : '';
  return `/api/go?url=${encodeURIComponent(targetUrl)}${regionSuffix}`;
}

export function buildAmazonSearchUrl(query: string, market: MarketMode = 'IN'): string {
  const cleanQuery = query.trim() || 'best electronics';
  if (market === 'IN') {
    const url = new URL('https://www.amazon.in/s');
    url.searchParams.set('k', cleanQuery);
    url.searchParams.set('tag', SITE_CONFIG.affiliates.amazonInTag);
    return url.toString();
  }
  const url = new URL('https://www.amazon.com/s');
  url.searchParams.set('k', cleanQuery);
  if (SITE_CONFIG.affiliates.amazonUsTag) {
    url.searchParams.set('tag', SITE_CONFIG.affiliates.amazonUsTag);
  }
  return url.toString();
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}
