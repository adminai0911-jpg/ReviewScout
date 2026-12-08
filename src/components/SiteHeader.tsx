import Link from 'next/link';
import MarketToggle from '@/components/MarketToggle';
import HeaderSearchButton from '@/components/HeaderSearchButton';
import { getNavigationCategories } from '@/lib/articles';

interface SiteHeaderProps {
  activeCategory?: string;
  showBackHome?: boolean;
}

export default function SiteHeader({
  activeCategory,
  showBackHome = false,
}: SiteHeaderProps) {
  const categories = getNavigationCategories();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070e]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/en" className="group flex shrink-0 items-center gap-2 text-xl font-black tracking-tight">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white shadow-md shadow-indigo-500/20 transition-transform group-hover:scale-105">
            {showBackHome ? (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            ) : (
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            )}
          </div>
          <span className="text-white">
            ReviewScout<span className="text-indigo-400">.tech</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Categories">
          {categories.map((cat) => {
            const isActive =
              activeCategory?.toLowerCase() === cat.slug.toLowerCase();
            return (
              <Link
                key={cat.slug}
                href={`/en/category/${cat.slug}`}
                className={`text-sm font-semibold transition-colors ${
                  isActive ? 'text-indigo-400' : 'text-slate-300 hover:text-white'
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <HeaderSearchButton />
          <div className="hidden sm:block">
            <MarketToggle compact />
          </div>
        </div>
      </div>
    </header>
  );
}
