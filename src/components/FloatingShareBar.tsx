'use client';

import { useSyncExternalStore } from 'react';
import { SITE_CONFIG } from '@/lib/site';

function emptySubscribe() {
  return () => {};
}

export default function FloatingShareBar({ title }: { title?: string }) {
  const url = useSyncExternalStore(
    emptySubscribe,
    () => window.location.href,
    () => SITE_CONFIG.url
  );

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || 'ReviewScout Buying Guide');

  return (
    <div
      suppressHydrationWarning
      className="fixed left-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 2xl:flex"
    >
      <div
        className="mb-1 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        Share Guide
      </div>

      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-[#25D366] shadow-lg transition-all hover:scale-110 hover:bg-[#25D366] hover:text-white"
        title="Share on WhatsApp"
        aria-label="Share on WhatsApp"
      >
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654z" />
        </svg>
      </a>

      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-slate-200 shadow-lg transition-all hover:scale-110 hover:bg-slate-800 hover:text-white"
        title="Share on X"
        aria-label="Share on X"
      >
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-[#0A66C2] shadow-lg transition-all hover:scale-110 hover:bg-[#0A66C2] hover:text-white"
        title="Share on LinkedIn"
        aria-label="Share on LinkedIn"
      >
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      </a>
    </div>
  );
}
