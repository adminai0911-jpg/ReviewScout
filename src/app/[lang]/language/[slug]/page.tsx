import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ArticleGrid from '@/components/ArticleGrid';
import { getCatalogCards } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

const REGION_LABELS: Record<string, { label: string; flag: string; headline: string }> = {
  en: { label: 'English (India & Global)', flag: '🇮🇳', headline: 'India & Global Guides' },
  english: { label: 'English (India & Global)', flag: '🇮🇳', headline: 'India & Global Guides' },
  hi: { label: 'India Regional Hub', flag: '🇮🇳', headline: 'India Buyer Guides (₹ INR)' },
  hindi: { label: 'India Regional Hub', flag: '🇮🇳', headline: 'India Buyer Guides (₹ INR)' },
  es: { label: 'Español Hub', flag: '🇪🇸', headline: 'Guías y Ofertas Tecnológicas' },
  spanish: { label: 'Español Hub', flag: '🇪🇸', headline: 'Guías y Ofertas Tecnológicas' },
  fr: { label: 'Français Hub', flag: '🇫🇷', headline: 'Guides d’Achat Tech' },
  french: { label: 'Français Hub', flag: '🇫🇷', headline: 'Guides d’Achat Tech' },
  de: { label: 'Deutsch Hub', flag: '🇩🇪', headline: 'Technik-Kaufberatung' },
  german: { label: 'Deutsch Hub', flag: '🇩🇪', headline: 'Technik-Kaufberatung' },
  it: { label: 'Italiano Hub', flag: '🇮🇹', headline: 'Guide Tech & Confronti' },
  italian: { label: 'Italiano Hub', flag: '🇮🇹', headline: 'Guide Tech & Confronti' },
  pt: { label: 'Português Hub', flag: '🇧🇷', headline: 'Guias de Compra Tech' },
  portuguese: { label: 'Português Hub', flag: '🇧🇷', headline: 'Guias de Compra Tech' },
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Regional Buyer Guides | ReviewScout',
    description: 'Browse curated India & Global buying guides on ReviewScout.',
    // Avoid thin duplicate indexing on regional hub filter views
    robots: { index: false, follow: true },
    alternates: { canonical: `${SITE_CONFIG.url}/en` },
  };
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalized = slug.trim().toLowerCase();
  const info = REGION_LABELS[normalized] || REGION_LABELS.en;
  const articles = await getCatalogCards();

  return (
    <div className="min-h-screen bg-[#03050a] font-sans text-slate-200">
      <SiteHeader showBackHome />

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-12 rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-950/75 via-slate-900 to-slate-950 p-8 text-center shadow-2xl md:p-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-indigo-300">
            {info.flag} {info.label}
          </p>
          <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
            {info.headline}
          </h1>
          <p className="mx-auto max-w-2xl text-sm text-slate-300 md:text-base">
            All guides below support instant toggling between India (₹ Amazon India, Flipkart,
            Croma) and Global ($ Amazon, Best Buy, Walmart, eBay) stores.
          </p>
          <div className="mt-6">
            <Link
              href="/en"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
            >
              Return to Main Home
            </Link>
          </div>
        </div>

        <ArticleGrid initialArticles={articles} />
      </main>

      <SiteFooter />
    </div>
  );
}
