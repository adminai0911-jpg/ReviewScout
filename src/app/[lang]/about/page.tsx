import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About ReviewScout | Editorial Standards & Dual-Market Coverage',
  description:
    'Learn how ReviewScout researches consumer electronics and home gear for buyers in India and worldwide.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/en/about`,
  },
};

export default function AboutPage() {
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
          About {SITE_CONFIG.domainName}
        </h1>

        <div className="space-y-6 text-base leading-relaxed text-slate-300">
          <p>
            ReviewScout publishes structured buying guides focused first on Indian shoppers navigating
            GST-invoiced warranty coverage, 230V appliance compatibility, and seasonal Amazon India,
            Flipkart, and Croma discounts — while supporting global buyers in the US, UK, Europe,
            Canada, and Australia in parallel.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">How We Evaluate Products</h2>
          <ul className="list-disc space-y-2 pl-5 text-slate-300">
            <li>
              <strong>Specification Audit:</strong> We check manufacturer datasheets for charger
              wattage, voltage limits, display resolution, codec support, and warranty exclusions.
            </li>
            <li>
              <strong>Realistic Price Bands:</strong> Rather than guessing fake discounts, we list
              typical India (₹ INR) and Global ($ USD) street-price ranges observed across authorized
              retailers.
            </li>
            <li>
              <strong>Clear Trade-Offs:</strong> Every recommendation lists explicit drawbacks and
              value alternatives so shoppers avoid overpaying for unneeded tiers.
            </li>
          </ul>

          <h2 className="pt-2 text-xl font-bold text-white">Editorial Independence</h2>
          <p>
            No manufacturer pays for placement on ReviewScout. Affiliate commissions and display ads
            support hosting and maintenance without altering which models make our shortlist. Read
            our{' '}
            <Link href="/en/affiliate-disclosure" className="text-indigo-400 underline">
              Affiliate Disclosure
            </Link>{' '}
            and{' '}
            <Link href="/en/privacy" className="text-indigo-400 underline">
              Privacy Policy
            </Link>{' '}
            for full details.
          </p>
        </div>
      </div>
    </div>
  );
}
