import { getAllGuides } from '@/data/guides';
import { escapeXml, SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const guides = getAllGuides();

  let itemsXml = '';
  for (const guide of guides) {
    const link = `${baseUrl}/en/article/${guide.slug}`;
    const safeImageUrl = escapeXml(guide.image);
    const pubDate = new Date(guide.date).toUTCString();

    itemsXml += `
    <item>
      <title><![CDATA[${guide.title}]]></title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${guide.summary} India: ${guide.indiaPriceRange} | Global: ${guide.globalPriceRange}.]]></description>
      <category><![CDATA[${guide.category}]]></category>
      <media:content url="${safeImageUrl}" type="image/jpeg" medium="image" width="1000" height="667" />
    </item>`;
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>ReviewScout - Verified India &amp; Global Gear Guides</title>
    <link>${escapeXml(baseUrl)}/en</link>
    <description>Independent electronics specs, GST warranty notes, and street price comparisons for India and Global buyers.</description>
    <atom:link href="${escapeXml(baseUrl)}/feed.xml" rel="self" type="application/rss+xml" />
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=1800',
    },
  });
}
