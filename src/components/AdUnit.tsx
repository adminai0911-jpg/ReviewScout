'use client';

import { useEffect, useRef } from 'react';
import { SITE_CONFIG } from '@/lib/site';

interface AdUnitProps {
  slot?: string;
  format?: 'auto' | 'rectangle' | 'horizontal';
  className?: string;
  label?: string;
}

export default function AdUnit({
  slot,
  format = 'auto',
  className = '',
  label = 'Advertisement',
}: AdUnitProps) {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!slot || pushedRef.current) return;
    try {
      const win = window as unknown as { adsbygoogle?: unknown[] };
      win.adsbygoogle = win.adsbygoogle || [];
      win.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // AdSense script blocked or not yet initialized; ignore gracefully
    }
  }, [slot]);

  // Only render explicit ad container when a numeric AdSense unit slot is configured.
  // Otherwise Google AdSense Auto Ads places ads automatically via layout script without dead boxes.
  if (!slot) {
    return null;
  }

  return (
    <div
      className={`my-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/40 p-3 text-center ${className}`}
    >
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        {label}
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight: '90px' }}
        data-ad-client={SITE_CONFIG.adsenseClient}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
