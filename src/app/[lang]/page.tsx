import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import AIWizard from '@/components/AIWizard';
import FlashDealsStorefront from '@/components/FlashDealsStorefront';
import ArticleGrid from '@/components/ArticleGrid';
import { getCatalogCards, getNavigationCategories } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'ReviewScout | Verified India (₹) & Global ($) Gear Buying Guides',
    description:
      'Independent hardware specs, GST warranty notes, and multi-retailer comparisons across Amazon India, Flipkart, Croma, Best Buy, Walmart, and Amazon Global.',
    alternates: {
      canonical: `${SITE_CONFIG.url}/en`,
    },
    openGraph: {
      title: 'ReviewScout | Verified India & Global Gear Buying Guides',
      description:
        'Skip guesswork with real hardware specs, INR & USD price bands, and trusted store comparisons.',
      url: `${SITE_CONFIG.url}/en`,
      siteName: SITE_CONFIG.name,
      type: 'website',
      images: [
        {
          url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1000&q=80',
          width: 1000,
          height: 667,
          alt: 'ReviewScout Buyer Guides',
        },
      ],
    },
  };
}

export default async function Home() {
  const articles = await getCatalogCards();
  const categories = getNavigationCategories();

  return (
    <div className="min-h-screen bg-[#03050a] font-sans text-slate-200 selection:bg-indigo-500 selection:text-white">
      <SiteHeader />

      <main className="relative overflow-hidden">
        {/* Ambient Accent Glows */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-indigo-600/15 blur-[120px]" />
        <div className="pointer-events-none absolute right-[-10%] top-[15%] h-[420px] w-[420px] rounded-full bg-fuchsia-600/10 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-24">
          {/* Hero */}
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              India-First &amp; Global Parallel Buyer Engine
            </div>

            <h1 className="mb-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              Buy Smarter with{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                Verified Specs
              </span>{' '}
              &amp; Fair Price Bands.
            </h1>

            <p className="mx-auto max-w-2xl text-base font-normal leading-relaxed text-slate-400 sm:text-xl">
              Compare electronics, creator gear, and home appliances built around{' '}
              <span className="font-semibold text-slate-200">India (₹ INR, 230V, GST warranty)</span>{' '}
              with parallel global coverage across US, UK, and European stores.
            </p>
          </div>

          <AIWizard />

          {/* Editorial Transparency Pillars (Replaces fake press logos) */}
          <div className="my-16 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-md">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                🇮🇳 India Market Fit
              </p>
              <h2 className="mb-2 text-lg font-bold text-white">230V, GST &amp; Bank Offers</h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Every guide flags Indian voltage compatibility, official brand service centers, and
                festive sale street prices on Amazon India, Flipkart, and Croma.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-md">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-indigo-400">
                🌐 Global Auto-Routing
              </p>
              <h2 className="mb-2 text-lg font-bold text-white">Local Store Redirects</h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Visitors outside India switch seamlessly to regional Amazon stores plus Best Buy,
                Walmart, eBay, and AliExpress without dead India-only links.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-md">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                ✓ Zero Fake Scarcity
              </p>
              <h2 className="mb-2 text-lg font-bold text-white">Real Trade-Offs Listed</h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Instead of random discount math or clickbait glitz, we show realistic INR and USD
                street bands alongside honest cons and cheaper alternatives.
              </p>
            </div>
          </div>

          {/* Curated Featured Picks */}
          <FlashDealsStorefront />

          {/* Category Quick Hubs */}
          <section className="my-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-white">
                  All Buying Guides
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Browse by category or filter all {articles.length} curated guides below.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/en/category/${cat.slug}`}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <ArticleGrid initialArticles={articles} />
          </section>

          {/* Clean Newsletter Capture */}
          <section className="mx-auto mt-16 max-w-4xl">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 p-8 text-center text-white shadow-2xl sm:p-12">
              <h2 className="mb-3 text-2xl font-bold tracking-tight sm:text-3xl">
                Sale-Season Deal Digest
              </h2>
              <p className="mx-auto mb-7 max-w-xl text-sm text-slate-400 sm:text-base">
                Get concise notes when flagship headphones, laptops, and home appliances hit fair
                festival or seasonal street prices in India and globally.
              </p>

              <form
                className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row"
                action="/api/newsletter"
                method="POST"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="flex-grow rounded-xl border border-white/15 bg-white/10 px-5 py-3.5 text-sm text-white placeholder-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-1 focus:ring-indigo-400"
                  required
                />
                <button
                  type="submit"
                  className="whitespace-nowrap rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-indigo-500"
                >
                  Subscribe Free
                </button>
              </form>
              <p className="mt-4 text-xs text-slate-500">
                No spam lists. Unsubscribe at any time.
              </p>
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
