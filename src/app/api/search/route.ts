import { NextRequest, NextResponse } from 'next/server';
import { searchCuratedGuides } from '@/data/guides';
import { getSupabaseClient } from '@/lib/articles';

interface SearchResultEntry {
  slug: string;
  title: string;
  shortName: string;
  category: string;
  language: string;
  indiaPriceRange: string;
  globalPriceRange: string;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get('q') || '').trim();

  const curatedMatches: SearchResultEntry[] = searchCuratedGuides(query, 6).map((guide) => ({
    slug: guide.slug,
    title: guide.title,
    shortName: guide.shortName,
    category: guide.category,
    language: guide.language,
    indiaPriceRange: guide.indiaPriceRange,
    globalPriceRange: guide.globalPriceRange,
  }));

  // Optional Supabase lookup with short timeout when database has additional items
  const supabase = getSupabaseClient();
  if (supabase && query.length >= 2) {
    try {
      const token = query.split(/\s+/).find((t) => t.length > 2) || query;
      const queryPromise = Promise.resolve(
        supabase
          .from('articles')
          .select('slug, title, category, language')
          .ilike('title', `%${token}%`)
          .limit(4)
      );

      const timeoutPromise = new Promise<{ data: null }>((resolve) =>
        setTimeout(() => resolve({ data: null }), 1200)
      );

      const result = await Promise.race([queryPromise, timeoutPromise]);
      const rows = ((result as { data?: unknown }).data || []) as Array<{
        slug: string;
        title: string;
        category?: string;
        language?: string;
      }>;

      const existingSlugs = new Set(curatedMatches.map((m) => m.slug));
      for (const row of rows) {
        if (row.slug && !existingSlugs.has(row.slug)) {
          curatedMatches.push({
            slug: row.slug,
            title: row.title || row.slug,
            shortName: row.title || row.slug,
            category: row.category || 'Electronics',
            language: row.language || 'en',
            indiaPriceRange: '',
            globalPriceRange: '',
          });
        }
      }
    } catch {
      // Serve curated catalog matches gracefully if Supabase fails or exceeds quota
    }
  }

  return NextResponse.json({ results: curatedMatches.slice(0, 8) });
}
