import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | ReviewScout',
  description:
    'Transparent explanation of how ReviewScout earns commissions via Amazon Associates and Skimlinks.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/en/affiliate-disclosure`,
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen bg-[#03050a] px-6 py-14 text-slate-200">
      <div className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-slate-900/50 p-8 shadow-2xl md:p-12">
        <Link
          href="/en"
          className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-indigo-400 hover:text-indigo-300"
        >
          ← Back to ReviewScout
        </Link>

        <h1 className="mb-6 text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          Affiliate Disclosure
        </h1>

        <div className="space-y-6 text-base leading-relaxed text-slate-300">
          <p>
            ReviewScout operates with reader transparency as a core rule. Many outbound retailer links
            on this website are affiliate links, meaning we may earn a small referral commission at no
            additional cost to you if you visit a merchant and complete a qualifying purchase.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">Programs We Participate In</h2>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong>Amazon Associates Program:</strong> As an Amazon Associate, we earn from
              qualifying purchases made through tracked Amazon India (Amazon.in) and regional Amazon
              storefront links.
            </li>
            <li>
              <strong>Skimlinks &amp; Retail Partner Networks:</strong> Outbound links to international
              retailers including Best Buy, Walmart, eBay, AliExpress, and partner merchants may be
              monetized through Skimlinks.
            </li>
            <li>
              <strong>India Retail Partners:</strong> Selected product links to Flipkart, Croma, or
              partner Indian retailers may earn affiliate commissions via Indian partner networks.
            </li>
            <li>
              <strong>Google AdSense:</strong> Display advertising units served through Google AdSense
              help fund free editorial guides.
            </li>
          </ul>

          <p>
            Clicking a link does not increase your checkout price. Always check final seller ratings,
            GST invoices (in India), and return windows directly on the merchant&apos;s site before
            purchasing.
          </p>
        </div>
      </div>
    </div>
  );
}
