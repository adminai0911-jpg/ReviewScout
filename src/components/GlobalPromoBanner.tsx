'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useMarketRegion } from '@/lib/useMarketRegion';

const INDIA_HIGHLIGHTS = [
  'India Buying Guides: Checked for 230V compatibility, GST invoice & local warranty',
  'Compare prices across Amazon India, Flipkart, Croma & Reliance Digital',
  'Top Audio, Laptop, Creator Camera & Kitchen picks updated with street prices (₹ / $)',
];

const GLOBAL_HIGHLIGHTS = [
  'Global Guides: Auto-routed for US, UK, EU, Canada & Australia storefronts',
  'Compare availability across Amazon Global, Best Buy, Walmart, eBay & AliExpress',
  'Dual India (₹) & Global ($) benchmarks built into every product guide',
];

export default function GlobalPromoBanner() {
  const { market } = useMarketRegion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % INDIA_HIGHLIGHTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  const messages = market === 'IN' ? INDIA_HIGHLIGHTS : GLOBAL_HIGHLIGHTS;

  return (
    <div className="relative z-50 border-b border-white/10 bg-gradient-to-r from-indigo-950 via-slate-900 to-violet-950 text-white">
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="hidden w-6 sm:block" />

        <div className="flex min-w-0 flex-1 items-center justify-center gap-3 overflow-hidden">
          <p
            suppressHydrationWarning
            className="truncate text-xs font-semibold tracking-wide text-indigo-100 sm:text-sm"
          >
            {messages[currentIndex]}
          </p>
          <Link
            href="/en#featured-deals"
            className="hidden shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-900 transition-colors hover:bg-indigo-100 sm:inline-flex"
          >
            View Picks
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close announcement banner"
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
}
