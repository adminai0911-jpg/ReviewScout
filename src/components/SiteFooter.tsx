import Link from 'next/link';
import AdUnit from '@/components/AdUnit';
import { getNavigationCategories } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export default function SiteFooter({ extraBottomPadding = false }: { extraBottomPadding?: boolean }) {
  const categories = getNavigationCategories();
  const footerAdSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER;

  return (
    <footer
      className={`border-t border-white/10 bg-[#04060c] py-14 text-slate-400 ${
        extraBottomPadding ? 'pb-36' : 'pb-20'
      }`}
    >
      <div className="mx-auto max-w-6xl px-6">
        {footerAdSlot && (
          <div className="mb-10">
            <AdUnit slot={footerAdSlot} format="horizontal" />
          </div>
        )}

        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/en" className="mb-3 inline-flex items-center gap-2 text-xl font-black text-white">
              <span className="flex h-6 w-6 items-center justify-center rounded bg-indigo-600 text-white">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              {SITE_CONFIG.domainName}
            </Link>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Independent hardware and consumer electronics guides highlighting verified specs, GST
              warranty notes, and street prices for India (₹) and Global ($) shoppers.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-300">
              Categories
            </h4>
            <ul className="space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/en/category/${cat.slug}`}
                    className="transition-colors hover:text-indigo-400"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-300">
              Transparency &amp; Policy
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/en/about" className="transition-colors hover:text-indigo-400">
                  About &amp; Testing Standards
                </Link>
              </li>
              <li>
                <Link
                  href="/en/affiliate-disclosure"
                  className="transition-colors hover:text-indigo-400"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/en/privacy" className="transition-colors hover:text-indigo-400">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-slate-500 md:flex md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.domainName}. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            As an Amazon Associate and Skimlinks partner, ReviewScout earns from qualifying purchases.
          </p>
        </div>
      </div>
    </footer>
  );
}
