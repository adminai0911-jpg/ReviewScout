import { getAllGuides } from '@/data/guides';
import { escapeXml, SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

function extractNumericInr(range: string): string {
  const match = range.replace(/,/g, '').match(/\d+/);
  return match ? `${match[0]}.00` : '9999.00';
}

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const guides = getAllGuides();

  let itemsXml = '';
  for (const guide of guides) {
    const guideUrl = `${baseUrl}/en/article/${guide.slug}`;
    const priceInr = extractNumericInr(guide.indiaPriceRange);

    itemsXml += `
    <item>
      <g:id>${escapeXml(guide.id)}</g:id>
      <g:title><![CDATA[${guide.shortName}]]></g:title>
      <g:description><![CDATA[${guide.summary}]]></g:description>
      <g:link>${escapeXml(guideUrl)}</g:link>
      <g:image_link>${escapeXml(guide.image)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in stock</g:availability>
      <g:price>${priceInr} INR</g:price>
      <g:brand>${escapeXml(guide.brand)}</g:brand>
      <g:google_product_category><![CDATA[${guide.category}]]></g:google_product_category>
    </item>`;
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss xmlns:g="http://base.google.com/ns/1.0" version="2.0">
  <channel>
    <title>ReviewScout Verified Product Guides</title>
    <link>${escapeXml(baseUrl)}/en</link>
    <description>India and Global electronics buying guides with verified specs and price bands.</description>${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800',
    },
  });
}
