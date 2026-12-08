import { NextResponse } from 'next/server';
import { getAllGuides } from '@/data/guides';
import { escapeXml, SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function GET() {
  const baseUrl = SITE_CONFIG.url;
  const guides = getAllGuides();

  let rssItemsXml = '';
  for (const guide of guides) {
    const link = `${baseUrl}/en/article/${guide.slug}`;
    rssItemsXml += `
    <item>
      <title><![CDATA[${guide.title}]]></title>
      <link>${escapeXml(link)}</link>
      <pubDate>${new Date(guide.date).toUTCString()}</pubDate>
      <description><![CDATA[${guide.summary}]]></description>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
    </item>`;
  }

  const rssFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>ReviewScout RSS Feed</title>
    <link>${escapeXml(baseUrl)}/en</link>
    <description>Hardware specifications and buyer guides for India and global markets.</description>
    <language>en</language>${rssItemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssFeed, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=3600',
    },
  });
}
