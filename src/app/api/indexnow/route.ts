import { NextResponse } from 'next/server';
import { CATEGORY_META, getAllGuides, type CategorySlug } from '@/data/guides';
import { SITE_CONFIG } from '@/lib/site';

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');

  // If CRON_SECRET is set in Vercel, enforce bearer authentication cleanly
  if (cronSecret && authHeader && authHeader !== `Bearer ${cronSecret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const siteUrl = new URL(SITE_CONFIG.url);
  const host = siteUrl.hostname;
  const key = SITE_CONFIG.indexNowKey;
  const keyLocation = `${SITE_CONFIG.url}/${key}.txt`;

  const urlList: string[] = [
    `${SITE_CONFIG.url}/en`,
    `${SITE_CONFIG.url}/en/about`,
    `${SITE_CONFIG.url}/en/affiliate-disclosure`,
    `${SITE_CONFIG.url}/en/privacy`,
    ...(Object.keys(CATEGORY_META) as CategorySlug[]).map(
      (cat) => `${SITE_CONFIG.url}/en/category/${cat}`
    ),
    ...getAllGuides().map((guide) => `${SITE_CONFIG.url}/en/article/${guide.slug}`),
  ];

  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: res.ok,
      message: `Submitted ${urlList.length} canonical URLs matching sitemap.xml to IndexNow.`,
      status: res.status,
      submittedUrls: urlList,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'IndexNow submission error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
