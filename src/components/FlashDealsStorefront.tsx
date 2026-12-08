'use client';

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import MarketToggle from '@/components/MarketToggle';
import { getFeaturedGuides } from '@/data/guides';
import { buildAmazonSearchUrl, buildGoUrl } from '@/lib/site';
import { useMarketRegion } from '@/lib/useMarketRegion';

export default function FlashDealsStorefront() {
  const { market } = useMarketRegion();
  const featuredGuides = getFeaturedGuides();

  return (
    <section
      id="featured-deals"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 px-6 py-12 backdrop-blur-md md:px-10 md:py-14"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-indigo-300">
            Featured Picks — {market === 'IN' ? 'India Stores (₹)' : 'Global Stores ($)'}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
            Popular Verified Gear Picks
          </h2>
          <p className="mt-2 text-sm text-slate-400 md:text-base">
            Checked for regional warranty, voltage compatibility, and everyday street-price value in{' '}
            <span className="font-semibold text-slate-200">
              {market === 'IN' ? 'India (Amazon.in, Flipkart, Croma)' : 'US, UK, EU & Global Retailers'}
            </span>
            .
          </p>
        </div>

        <MarketToggle />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredGuides.map((guide) => {
          const priceLabel = market === 'IN' ? guide.indiaPriceRange : guide.globalPriceRange;
          const quickStoreUrl = buildGoUrl(
            buildAmazonSearchUrl(guide.productQuery, market),
            market
          );

          return (
            <div
              key={guide.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090d16] transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              <Link href={`/en/article/${guide.slug}`} className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={guide.image}
                  alt={guide.shortName}
                  onError={(e) => {
                    if (!e.currentTarget.src.endsWith('/images/guide-fallback.svg')) {
                      e.currentTarget.src = '/images/guide-fallback.svg';
                    }
                  }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/30 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-bold text-indigo-200 backdrop-blur-md">
                  {guide.badge}
                </span>
              </Link>

              <div className="flex flex-grow flex-col p-5">
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {guide.category}
                </p>
                <Link
                  href={`/en/article/${guide.slug}`}
                  className="mb-2 text-base font-bold leading-snug text-white transition-colors group-hover:text-indigo-300"
                >
                  {guide.shortName}
                </Link>
                <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {guide.summary}
                </p>

                <div className="mt-auto border-t border-white/10 pt-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    Typical Street Band
                  </p>
                  <p suppressHydrationWarning className="mb-3 text-lg font-extrabold text-emerald-400">
                    {priceLabel}
                  </p>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/en/article/${guide.slug}`}
                      className="flex-1 rounded-lg border border-white/15 bg-white/5 py-2 text-center text-xs font-bold text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
                    >
                      Read Guide
                    </Link>
                    <a
                      href={quickStoreUrl}
                      target="_blank"
                      rel="nofollow sponsored noopener"
                      className="flex-1 rounded-lg bg-indigo-600 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-indigo-500"
                    >
                      Check Price →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
