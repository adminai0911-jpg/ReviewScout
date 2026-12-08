'use client';

import Link from 'next/link';
import { getFeaturedGuides } from '@/data/guides';
import { useMarketRegion } from '@/lib/useMarketRegion';

export default function TrendingTicker() {
  const { market } = useMarketRegion();
  const featured = getFeaturedGuides();

  const items = [
    ...featured.map((guide) => ({
      label: `${guide.shortName} (${market === 'IN' ? guide.indiaPriceRange : guide.globalPriceRange})`,
      href: `/en/article/${guide.slug}`,
    })),
    {
      label: 'India Electronics & Kitchen Guides (Amazon.in • Flipkart • Croma)',
      href: '/en/category/smart-home',
    },
    {
      label: 'Global Tech Benchmarks (Amazon • Best Buy • Walmart • eBay)',
      href: '/en/category/computing',
    },
  ];

  return (
    <div className="relative z-40 overflow-hidden whitespace-nowrap border-b border-white/5 bg-[#05070e] py-1.5 text-indigo-300">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#05070e] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#05070e] to-transparent" />

      <div className="inline-block animate-[ticker_35s_linear_infinite] hover:[animation-play-state:paused]">
        {[...items, ...items].map((item, idx) => (
          <Link
            key={`${item.href}-${idx}`}
            href={item.href}
            suppressHydrationWarning
            className="mx-6 inline-flex items-center text-xs font-semibold tracking-wide text-slate-300 transition-colors hover:text-indigo-300"
          >
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-indigo-400" />
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
