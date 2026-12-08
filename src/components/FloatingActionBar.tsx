'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight } from 'lucide-react';
import { searchCuratedGuides } from '@/data/guides';
import { useMarketRegion } from '@/lib/useMarketRegion';

interface SearchResultItem {
  slug: string;
  title: string;
  shortName?: string;
  category: string;
  indiaPriceRange?: string;
  globalPriceRange?: string;
}

const POPULAR_CATEGORIES = [
  { label: 'Audio', href: '/en/category/audio' },
  { label: 'Computing', href: '/en/category/computing' },
  { label: 'Cameras', href: '/en/category/cameras' },
  { label: 'Wearables', href: '/en/category/wearables' },
  { label: 'Home & Kitchen', href: '/en/category/smart-home' },
];

export default function FloatingActionBar() {
  const { market } = useMarketRegion();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [apiState, setApiState] = useState<{
    query: string;
    items: SearchResultItem[];
  } | null>(null);
  const [searchingQuery, setSearchingQuery] = useState<string | null>(null);

  const trimmedQuery = query.trim();

  const localResults = useMemo<SearchResultItem[]>(
    () => searchCuratedGuides(trimmedQuery, trimmedQuery ? 6 : 5),
    [trimmedQuery]
  );

  useEffect(() => {
    const onOpen = () => setIsSearchOpen(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('reviewscout-open-search', onOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('reviewscout-open-search', onOpen);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!trimmedQuery) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setSearchingQuery(trimmedQuery);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmedQuery)}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const data = (await res.json()) as { results?: SearchResultItem[] };
          if (Array.isArray(data.results)) {
            setApiState({ query: trimmedQuery, items: data.results });
          }
        }
      } catch {
        // Keep local curated catalog results silently
      } finally {
        setSearchingQuery((prev) => (prev === trimmedQuery ? null : prev));
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmedQuery]);

  const results =
    trimmedQuery &&
    apiState &&
    apiState.query === trimmedQuery &&
    apiState.items.length > 0
      ? apiState.items
      : localResults;
  const searching = Boolean(trimmedQuery && searchingQuery === trimmedQuery);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Search ReviewScout Guides"
    >
      <button
        type="button"
        onClick={() => setIsSearchOpen(false)}
        className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20 hover:text-white"
        aria-label="Close search"
      >
        <X className="h-6 w-6" />
      </button>

      <div className="w-full max-w-2xl rounded-3xl border border-white/15 bg-slate-900/95 p-6 shadow-2xl sm:p-8">
        <h2 className="mb-4 text-2xl font-extrabold text-white">Search ReviewScout Guides</h2>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search headphones, MacBook, Dyson, air fryer, Garmin..."
            className="w-full rounded-2xl border border-white/15 bg-white/5 py-3.5 pl-12 pr-4 text-base text-white placeholder-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            autoFocus
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Browse Categories:</span>
          {POPULAR_CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              onClick={() => setIsSearchOpen(false)}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
            >
              {cat.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 max-h-80 space-y-2 overflow-y-auto pr-1">
          {searching && <p className="text-xs text-slate-400">Searching catalog...</p>}
          {results.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
              No direct match for &ldquo;{query}&rdquo;. Try browsing one of the categories above.
            </p>
          ) : (
            results.map((item) => (
              <Link
                key={item.slug}
                href={`/en/article/${item.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:border-indigo-500/50 hover:bg-white/10"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold text-white">
                    {item.shortName || item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {item.category}
                    {(market === 'IN' ? item.indiaPriceRange : item.globalPriceRange)
                      ? ` • ${market === 'IN' ? item.indiaPriceRange : item.globalPriceRange}`
                      : ''}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-indigo-400" />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
