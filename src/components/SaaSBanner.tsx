'use client';

import { buildGoUrl, SITE_CONFIG } from '@/lib/site';
import { useMarketRegion } from '@/lib/useMarketRegion';

export default function SaaSBanner({ category }: { category?: string }) {
  const { market } = useMarketRegion();

  const targetPrimeUrl =
    market === 'IN'
      ? `https://www.amazon.in/prime?tag=${SITE_CONFIG.affiliates.amazonInTag}`
      : SITE_CONFIG.affiliates.amazonUsTag
      ? `https://www.amazon.com/amazonprime?tag=${SITE_CONFIG.affiliates.amazonUsTag}`
      : 'https://www.amazon.com/amazonprime';

  return (
    <div className="not-prose group relative my-12 overflow-hidden rounded-3xl border border-sky-500/30 shadow-2xl">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-950 via-slate-900 to-sky-950" />
      <div className="absolute left-1/2 top-0 z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[80px] transition-all duration-700 group-hover:bg-sky-500/25" />

      <div className="relative z-10 flex flex-col items-center justify-between gap-8 p-8 md:flex-row md:p-10">
        <div className="flex-1 text-center md:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
            <span className="h-2 w-2 rounded-full bg-sky-400" />
            {market === 'IN' ? 'India Prime Perks' : 'Global Prime Perks'}
            {category ? ` • ${category}` : ''}
          </div>

          <h3 className="mb-3 text-2xl font-black tracking-tight text-white md:text-3xl">
            Skip Shipping Fees &amp; Unlock{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Early Sale Access
            </span>
          </h3>

          <p className="mx-auto max-w-xl text-sm leading-relaxed text-slate-300 md:mx-0 md:text-base">
            {market === 'IN'
              ? 'Prime India members get free 1-day/same-day delivery across metro pin codes, early access to Great Indian Festival electronics drops, plus Prime Video.'
              : 'Get fast free shipping, Prime Video streaming, and early access to seasonal hardware lightning deals across supported regional Amazon stores.'}
          </p>
        </div>

        <div className="w-full shrink-0 md:w-auto">
          <a
            href={buildGoUrl(targetPrimeUrl, market)}
            target="_blank"
            rel="nofollow sponsored noopener"
            className="block w-full rounded-xl border border-white bg-white px-8 py-4 text-center text-base font-black text-slate-900 shadow-lg transition-all hover:scale-[1.02] hover:bg-sky-50"
          >
            Check Prime {market === 'IN' ? 'India' : 'Offers'} →
          </a>
          <p className="mt-2.5 text-center text-xs font-medium text-slate-400">
            Official Amazon affiliate link • Cancel anytime
          </p>
        </div>
      </div>
    </div>
  );
}
