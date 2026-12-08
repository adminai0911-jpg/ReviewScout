import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ArticleGrid from '@/components/ArticleGrid';
import { CATEGORY_META, getAllGuides, type CategorySlug } from '@/data/guides';
import { getCategoryCards, guideToCardItem } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

function resolveCategorySlug(rawSlug: string): CategorySlug | 'all' | null {
  const clean = decodeURIComponent(rawSlug).trim().toLowerCase().replace(/\s+/g, '-');
  if (clean in CATEGORY_META) return clean as CategorySlug;
  if (clean === 'home-office' || clean === 'laptops' || clean === 'tech') return 'computing';
  if (clean === 'headphones') return 'audio';
  if (clean === 'home' || clean === 'kitchen' || clean === 'home-and-kitchen') return 'smart-home';
  if (clean === 'electronics') return 'all';
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveCategorySlug(slug);
  if (!resolved) {
    return { title: 'Category Not Found | ReviewScout', robots: { index: false, follow: true } };
  }

  const label = resolved === 'all' ? 'All Electronics' : CATEGORY_META[resolved].name;
  const canonicalUrl = `${SITE_CONFIG.url}/en/category/${resolved === 'all' ? 'audio' : resolved}`;

  return {
    title: `${label} Buying Guides (India ₹ & Global $) | ReviewScout`,
    description:
      resolved === 'all'
        ? 'Browse verified consumer electronics buying guides for India and worldwide.'
        : CATEGORY_META[resolved].tagline,
    alternates: { canonical: canonicalUrl },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveCategorySlug(slug);

  if (!resolved) {
    notFound();
  }

  const isAll = resolved === 'all';
  const meta = isAll
    ? {
        name: 'All Electronics & Gear',
        tagline: 'Hardware specs, local warranty guidance, and multi-retailer links.',
        badge: 'Electronics',
      }
    : CATEGORY_META[resolved];

  const cards = isAll
    ? getAllGuides().map(guideToCardItem)
    : getCategoryCards(resolved);

  return (
    <div className="min-h-screen bg-[#03050a] font-sans text-slate-200">
      <SiteHeader activeCategory={isAll ? undefined : resolved} showBackHome />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-12 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/80 via-slate-900 to-violet-950/60 p-8 text-center shadow-2xl md:p-14">
          <div className="mb-3 inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-200">
            {meta.badge} Category Hub
          </div>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            {meta.name}
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-300 md:text-lg">
            {meta.tagline}
          </p>
          <div className="mt-6">
            <Link
              href="/en"
              className="text-xs font-bold uppercase tracking-wider text-indigo-300 hover:text-white"
            >
              ← Browse All Categories
            </Link>
          </div>
        </div>

        <ArticleGrid initialArticles={cards} />
      </main>

      <SiteFooter />
    </div>
  );
}
