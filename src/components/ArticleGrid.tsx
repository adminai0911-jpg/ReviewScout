'use client';

/* eslint-disable @next/next/no-img-element */
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { useMarketRegion } from '@/lib/useMarketRegion';

export interface ArticleCardItem {
  id: string;
  slug: string;
  title: string;
  shortName?: string;
  category: string;
  categorySlug?: string;
  language: string;
  date: string;
  image?: string;
  badge?: string;
  summary?: string;
  indiaPriceRange?: string;
  globalPriceRange?: string;
}

const DEFAULT_FALLBACK_IMG =
  'https://images.unsplash.com/photo-1550009158-9effb66236b2?w=1000&q=80';

export default function ArticleGrid({
  initialArticles,
}: {
  initialArticles: ArticleCardItem[];
}) {
  const { market } = useMarketRegion();
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [displayCount, setDisplayCount] = useState(12);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    initialArticles.forEach((item) => {
      if (item.category) seen.add(item.category);
    });
    return ['ALL', ...Array.from(seen)];
  }, [initialArticles]);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'ALL') return initialArticles;
    return initialArticles.filter(
      (item) => item.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [initialArticles, activeCategory]);

  if (initialArticles.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#0a0a0a]/80 py-20 text-center">
        <h3 className="mb-2 text-xl font-bold text-white">Guides Coming Soon</h3>
        <p className="text-sm text-slate-400">
          Browse our featured categories above for active buying guides.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Clean Interactive Category Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2.5">
        {categories.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setDisplayCount(12);
              }}
              className={`rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                isSelected
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? `All Guides (${initialArticles.length})` : cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.slice(0, displayCount).map((article) => {
          const priceBand =
            market === 'IN' ? article.indiaPriceRange : article.globalPriceRange;
          const imgSrc = article.image || DEFAULT_FALLBACK_IMG;

          return (
            <Link
              href={`/en/article/${article.slug}`}
              key={article.slug}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0d14] shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/15"
            >
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img
                  src={imgSrc}
                  alt={article.shortName || article.title}
                  onError={(e) => {
                    if (e.currentTarget.src !== DEFAULT_FALLBACK_IMG) {
                      e.currentTarget.src = DEFAULT_FALLBACK_IMG;
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14] via-[#0a0d14]/40 to-transparent" />

                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                    {article.category}
                  </span>
                  {article.badge && (
                    <span className="rounded-full border border-indigo-400/30 bg-indigo-500/25 px-3 py-1 text-[10px] font-bold text-indigo-200 backdrop-blur-md">
                      {article.badge}
                    </span>
                  )}
                </div>

                {priceBand && (
                  <div
                    suppressHydrationWarning
                    className="absolute bottom-3 left-4 rounded-lg border border-emerald-400/30 bg-black/70 px-2.5 py-1 text-xs font-extrabold text-emerald-300 backdrop-blur-md"
                  >
                    {priceBand}
                  </div>
                )}
              </div>

              <div className="flex flex-grow flex-col p-6">
                <h3 className="mb-3 text-lg font-bold leading-snug text-white transition-colors group-hover:text-indigo-300">
                  {article.title}
                </h3>

                {article.summary && (
                  <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {article.summary}
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="font-medium text-slate-400">Updated {article.date}</span>
                  <span className="font-extrabold uppercase tracking-wider text-indigo-400 transition-colors group-hover:text-indigo-300">
                    Read Guide →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {displayCount < filteredArticles.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setDisplayCount((prev) => prev + 9)}
            className="rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-all hover:border-indigo-400/40 hover:bg-indigo-600/20"
          >
            Load More Guides ({filteredArticles.length - displayCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
