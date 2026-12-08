'use client';

import { useMarketRegion } from '@/lib/useMarketRegion';

interface MarketToggleProps {
  compact?: boolean;
}

export default function MarketToggle({ compact = false }: MarketToggleProps) {
  const { market, setMarket } = useMarketRegion();

  return (
    <div
      className={`inline-flex items-center rounded-full border border-white/15 bg-slate-900/90 p-1 shadow-inner ${
        compact ? 'text-xs' : 'text-xs sm:text-sm'
      }`}
      role="group"
      aria-label="Select shopping region"
    >
      <button
        type="button"
        onClick={() => setMarket('IN')}
        suppressHydrationWarning
        className={`rounded-full px-3 py-1.5 font-bold transition-all ${
          market === 'IN'
            ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-slate-950 shadow-sm'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        🇮🇳 India (₹)
      </button>
      <button
        type="button"
        onClick={() => setMarket('GLOBAL')}
        suppressHydrationWarning
        className={`rounded-full px-3 py-1.5 font-bold transition-all ${
          market === 'GLOBAL'
            ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-sm'
            : 'text-slate-300 hover:text-white'
        }`}
      >
        🌐 Global ($)
      </button>
    </div>
  );
}
