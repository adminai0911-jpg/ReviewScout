'use client';

import { Search } from 'lucide-react';

export function openGlobalSearch() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('reviewscout-open-search'));
  }
}

export default function HeaderSearchButton() {
  return (
    <button
      type="button"
      onClick={openGlobalSearch}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-bold text-slate-200 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
      aria-label="Search ReviewScout guides"
      title="Search Guides (Ctrl+K)"
    >
      <Search className="h-3.5 w-3.5 text-indigo-400" />
      <span>Search Gear</span>
    </button>
  );
}
