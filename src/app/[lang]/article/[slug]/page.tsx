/* eslint-disable @next/next/no-img-element */
import React from 'react';
import ReactMarkdown from 'react-markdown';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import AdUnit from '@/components/AdUnit';
import PriceDropWidget from '@/components/PriceDropWidget';
import SaaSBanner from '@/components/SaaSBanner';
import FloatingShareBar from '@/components/FloatingShareBar';
import PriceComparisonTable from '@/components/PriceComparisonTable';
import FAQGenerator from '@/components/FAQGenerator';
import { processAutoLinks } from '@/components/AutoLinker';
import { findLegacyAliasGuide, getGuideBySlug, type CuratedGuide } from '@/data/guides';
import { getRelatedCuratedGuides, getSupabaseArticleBySlug } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const curated = getGuideBySlug(slug) || findLegacyAliasGuide(slug);

  if (curated) {
    const canonicalUrl = `${SITE_CONFIG.url}/en/article/${curated.slug}`;
    return {
      title: `${curated.shortName} Review & Buyer Guide (India ₹ / Global $) | ReviewScout`,
      description: `${curated.summary} Typical street range: ${curated.indiaPriceRange} (India) / ${curated.globalPriceRange} (Global).`,
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title: curated.title,
        description: curated.summary,
        type: 'article',
        url: canonicalUrl,
        siteName: SITE_CONFIG.name,
        images: [{ url: curated.image, width: 1000, height: 667, alt: curated.shortName }],
      },
      twitter: {
        card: 'summary_large_image',
        title: curated.title,
        description: curated.summary,
        images: [curated.image],
      },
    };
  }

  const supa = await getSupabaseArticleBySlug(slug);
  if (supa) {
    const canonicalUrl = `${SITE_CONFIG.url}/en/article/${supa.slug}`;
    const title = supa.title || supa.slug;
    return {
      title: `${title} | ReviewScout`,
      description: `Detailed buyer guide, specs breakdown, and store comparison for ${title}.`,
      alternates: {
        canonical: canonicalUrl,
      },
    };
  }

  return {
    title: 'Guide Not Found | ReviewScout',
    robots: { index: false, follow: true },
  };
}

function renderCuratedGuideView(guide: CuratedGuide) {
  const canonicalUrl = `${SITE_CONFIG.url}/en/article/${guide.slug}`;
  const related = getRelatedCuratedGuides(guide, 3);
  const midAdSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID;

  return (
    <div className="min-h-screen bg-[#03050a] font-sans text-slate-200 selection:bg-indigo-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.summary,
            image: [guide.image],
            datePublished: guide.date,
            dateModified: guide.date,
            mainEntityOfPage: canonicalUrl,
            author: {
              '@type': 'Organization',
              name: SITE_CONFIG.domainName,
            },
            publisher: {
              '@type': 'Organization',
              name: SITE_CONFIG.domainName,
            },
          }),
        }}
      />

      <SiteHeader activeCategory={guide.categorySlug} showBackHome />
      <FloatingShareBar title={guide.title} />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
        <article className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/55 shadow-2xl backdrop-blur-xl">
          {/* Hero Header */}
          <div className="relative border-b border-white/10">
            <div className="relative h-64 overflow-hidden bg-slate-900 sm:h-80">
              <img
                src={guide.image}
                alt={guide.shortName}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            </div>

            <div className="relative -mt-20 px-6 pb-8 sm:px-10">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Link
                  href={`/en/category/${guide.categorySlug}`}
                  className="rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200 hover:bg-indigo-500/30"
                >
                  {guide.category}
                </Link>
                <span className="rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-bold text-emerald-300">
                  {guide.badge}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Updated {guide.date}
                </span>
              </div>

              <h1 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                {guide.title}
              </h1>

              <p className="mb-6 text-base leading-relaxed text-slate-300 sm:text-lg">
                {guide.summary}
              </p>

              {/* Price Band Snapshot Cards + Instant Store Jump */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-amber-500/25 bg-black/50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    🇮🇳 Typical India Band
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    {guide.indiaPriceRange}
                  </p>
                  {guide.indiaMrpHint && (
                    <p className="mt-1 text-[11px] text-slate-400">{guide.indiaMrpHint}</p>
                  )}
                </div>

                <div className="rounded-2xl border border-indigo-500/25 bg-black/50 p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                    🌐 Typical Global Band
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-white">
                    {guide.globalPriceRange}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    US / UK / EU store parity
                  </p>
                </div>

                <div className="flex items-center">
                  <a
                    href="#price-comparison"
                    className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-4 text-center text-sm font-black text-white shadow-lg transition-transform hover:scale-[1.02]"
                  >
                    Compare India &amp; Global Stores ↓
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10 px-6 py-10 sm:px-10">
            {/* Key Technical Specifications */}
            <section id="specifications">
              <h2 className="mb-4 text-2xl font-bold text-white">
                Key Hardware Specifications &amp; Architecture
              </h2>
              <ul className="space-y-3 rounded-2xl border border-white/10 bg-black/35 p-6">
                {guide.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-3 text-sm leading-relaxed text-slate-200 sm:text-base">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-400" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* India vs Global Regional Buying Notes */}
            <section id="india-vs-global" className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-amber-500/25 bg-amber-950/15 p-6">
                <h2 className="mb-2 text-lg font-bold text-amber-200">
                  🇮🇳 What Matters in India
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {guide.indiaNotes}
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-500/25 bg-indigo-950/20 p-6">
                <h2 className="mb-2 text-lg font-bold text-indigo-200">
                  🌐 Global Buyer Notes
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  {guide.globalNotes}
                </p>
              </div>
            </section>

            {/* Pros & Cons */}
            <section id="pros-cons" className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/20 p-6">
                <h2 className="mb-4 text-lg font-bold text-emerald-300">What Stands Out (Pros)</h2>
                <ul className="space-y-3">
                  {guide.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                      <span className="font-bold text-emerald-400">✓</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-rose-500/25 bg-rose-950/20 p-6">
                <h2 className="mb-4 text-lg font-bold text-rose-300">Trade-Offs to Know (Cons)</h2>
                <ul className="space-y-3">
                  {guide.cons.map((con) => (
                    <li key={con} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200">
                      <span className="font-bold text-rose-400">✕</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Primary Dual-Market Retailer Comparison Table */}
            <PriceComparisonTable
              productName={guide.productQuery}
              indiaPriceRange={guide.indiaPriceRange}
              globalPriceRange={guide.globalPriceRange}
              indiaRetailers={guide.indiaRetailers}
            />

            {midAdSlot && <AdUnit slot={midAdSlot} format="auto" />}

            {/* Editorial Verdict */}
            <section
              id="verdict"
              className="rounded-2xl border border-indigo-400/25 bg-gradient-to-br from-indigo-950/40 to-slate-900/60 p-6 sm:p-8"
            >
              <p className="mb-2 text-xs font-extrabold uppercase tracking-widest text-indigo-300">
                Editorial Verdict
              </p>
              <h2 className="mb-3 text-2xl font-bold text-white">
                Should You Buy the {guide.shortName}?
              </h2>
              <p className="text-base leading-relaxed text-slate-200">{guide.verdict}</p>

              {guide.alternativeSlug && guide.alternativeName && (
                <p className="mt-4 text-sm text-indigo-200">
                  Looking for an alternative? Compare our full guide for{' '}
                  <Link
                    href={`/en/article/${guide.alternativeSlug}`}
                    className="font-bold underline hover:text-white"
                  >
                    {guide.alternativeName}
                  </Link>
                  .
                </p>
              )}
            </section>

            <PriceDropWidget articleSlug={guide.slug} productName={guide.shortName} />

            {/* Affiliate Disclosure */}
            <div className="rounded-xl border border-white/10 bg-black/30 p-5 text-xs leading-relaxed text-slate-400">
              <strong>Affiliate Disclosure:</strong> As an Amazon Associate and Skimlinks partner,
              ReviewScout earns commissions from qualifying purchases when you buy via links on this
              page. This supports free editorial guides at zero extra cost to you.
            </div>
          </div>
        </article>

        <SaaSBanner category={guide.category} />
      </main>

      <FAQGenerator productName={guide.shortName} customFaqs={guide.faqs} />

      {related.length > 0 && (
        <section className="mx-auto max-w-4xl px-6 py-10">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-grow bg-white/10" />
            <h2 className="text-2xl font-black tracking-tight text-white">
              Keep Comparing
            </h2>
            <div className="h-px flex-grow bg-white/10" />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/en/article/${item.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/50 p-6 transition-all hover:-translate-y-1 hover:border-indigo-500/40"
              >
                <div>
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                    {item.category}
                  </p>
                  <h3 className="text-lg font-bold leading-snug text-white group-hover:text-indigo-300">
                    {item.shortName}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400">{item.indiaPriceRange}</p>
                </div>
                <span className="mt-6 text-xs font-bold text-indigo-400">Read Guide →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { slug } = await params;

  const curated = getGuideBySlug(slug);
  if (curated) {
    return renderCuratedGuideView(curated);
  }

  // Permanently consolidate known older product slugs onto canonical high-quality guide pages
  const aliasMatch = findLegacyAliasGuide(slug);
  if (aliasMatch) {
    permanentRedirect(`/en/article/${aliasMatch.slug}`);
  }

  // Fallback for valid stored articles in Supabase
  const supaArticle = await getSupabaseArticleBySlug(slug);
  if (supaArticle && supaArticle.content) {
    const title = supaArticle.title || supaArticle.slug;
    const date = supaArticle.date || '2026-10-08';

    return (
      <div className="min-h-screen bg-[#03050a] font-sans text-slate-200 selection:bg-indigo-500 selection:text-white">
        <SiteHeader showBackHome />
        <FloatingShareBar title={title} />

        <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <article className="rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl sm:p-10">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-indigo-300">
              {supaArticle.category || 'Electronics'} • Updated {date}
            </p>
            <h1 className="mb-8 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {title}
            </h1>

            <div className="prose prose-invert max-w-none prose-headings:text-white prose-p:text-slate-300 prose-a:text-indigo-400">
              <ReactMarkdown
                components={{
                  a: ({ node: _node, children, ...props }) => {
                    void _node;
                    return (
                      <a
                        {...props}
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="font-semibold text-indigo-400 underline hover:text-indigo-300"
                      >
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {processAutoLinks(supaArticle.content, title)}
              </ReactMarkdown>
            </div>

            <PriceComparisonTable productName={title} />
            <PriceDropWidget articleSlug={supaArticle.slug} productName={title} />
          </article>

          <SaaSBanner category={supaArticle.category || undefined} />
        </main>

        <FAQGenerator productName={title} />
        <SiteFooter />
      </div>
    );
  }

  // Return genuine HTTP 404 for obsolete spam / non-existent slugs so GSC cleans them from index
  notFound();
}
