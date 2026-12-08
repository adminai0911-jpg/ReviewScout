import type { MetadataRoute } from 'next';
import { CATEGORY_META, getAllGuides, type CategorySlug } from '@/data/guides';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.url;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/en`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/en/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/en/affiliate-disclosure`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/en/privacy`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = (Object.keys(CATEGORY_META) as CategorySlug[]).map(
    (categorySlug) => ({
      url: `${baseUrl}/en/category/${categorySlug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    })
  );

  const guidePages: MetadataRoute.Sitemap = getAllGuides().map((guide) => ({
    url: `${baseUrl}/en/article/${guide.slug}`,
    lastModified: new Date(guide.date),
    changeFrequency: 'weekly',
    priority: guide.featured ? 0.95 : 0.9,
  }));

  return [...staticPages, ...categoryPages, ...guidePages];
}
