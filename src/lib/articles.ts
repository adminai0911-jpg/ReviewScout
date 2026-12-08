import { createClient } from '@supabase/supabase-js';
import {
  CATEGORY_META,
  CategorySlug,
  CURATED_GUIDES,
  CuratedGuide,
  getAllGuides,
  getGuidesByCategory,
} from '@/data/guides';
import type { ArticleCardItem } from '@/components/ArticleGrid';

export function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  if (!supabaseUrl || !supabaseKey) return null;
  return createClient(supabaseUrl, supabaseKey);
}

interface SupabaseArticleRow {
  id: string | number;
  slug: string;
  title: string;
  category?: string | null;
  language?: string | null;
  date?: string | null;
  created_at?: string | null;
  content?: string | null;
}

export function guideToCardItem(guide: CuratedGuide): ArticleCardItem {
  return {
    id: guide.id,
    slug: guide.slug,
    title: guide.title,
    shortName: guide.shortName,
    category: guide.category,
    categorySlug: guide.categorySlug,
    language: guide.language,
    date: guide.date,
    image: guide.image,
    badge: guide.badge,
    summary: guide.summary,
    indiaPriceRange: guide.indiaPriceRange,
    globalPriceRange: guide.globalPriceRange,
  };
}

export async function getCatalogCards(): Promise<ArticleCardItem[]> {
  const curatedCards = getAllGuides().map(guideToCardItem);
  const curatedSlugs = new Set(curatedCards.map((c) => c.slug));

  const supabase = getSupabaseClient();
  if (!supabase) return curatedCards;

  try {
    const queryPromise = Promise.resolve(
      supabase
        .from('articles')
        .select('id, slug, title, category, language, date, created_at')
        .order('created_at', { ascending: false })
        .limit(24)
    );

    const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
      setTimeout(() => resolve({ data: null, error: new Error('Supabase timeout') }), 1500)
    );

    const result = await Promise.race([queryPromise, timeoutPromise]);
    const rows = ((result as { data?: unknown }).data || []) as SupabaseArticleRow[];

    const extraCards: ArticleCardItem[] = rows
      .filter((row) => row.slug && !curatedSlugs.has(row.slug))
      .map((row) => ({
        id: String(row.id),
        slug: row.slug,
        title: row.title || row.slug,
        category: row.category || 'Electronics',
        language: (row.language || 'en').toLowerCase(),
        date: row.date || (row.created_at ? row.created_at.split('T')[0] : '2026-10-08'),
      }));

    return [...curatedCards, ...extraCards];
  } catch {
    return curatedCards;
  }
}

export async function getSupabaseArticleBySlug(slug: string): Promise<SupabaseArticleRow | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  try {
    const queryPromise = Promise.resolve(
      supabase.from('articles').select('*').eq('slug', slug).single()
    );
    const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
      setTimeout(() => resolve({ data: null, error: new Error('Supabase timeout') }), 1500)
    );

    const result = await Promise.race([queryPromise, timeoutPromise]);
    const typed = result as { data?: unknown; error?: unknown };
    if (!typed.error && typed.data) {
      return typed.data as SupabaseArticleRow;
    }
    return null;
  } catch {
    return null;
  }
}

export function getCategoryCards(categorySlug: string): ArticleCardItem[] {
  return getGuidesByCategory(categorySlug).map(guideToCardItem);
}

export function getNavigationCategories(): Array<{ slug: CategorySlug; label: string }> {
  return (Object.keys(CATEGORY_META) as CategorySlug[]).map((slug) => ({
    slug,
    label: CATEGORY_META[slug].badge,
  }));
}

export function getRelatedCuratedGuides(guide: CuratedGuide, count = 3): CuratedGuide[] {
  const sameCategory = CURATED_GUIDES.filter(
    (item) => item.slug !== guide.slug && item.categorySlug === guide.categorySlug
  );
  const others = CURATED_GUIDES.filter(
    (item) => item.slug !== guide.slug && item.categorySlug !== guide.categorySlug
  );
  return [...sameCategory, ...others].slice(0, count);
}
