import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | ReviewScout',
  description:
    'ReviewScout privacy policy covering analytics, Google AdSense advertising cookies, and outbound merchant redirects.',
  alternates: {
    canonical: `${SITE_CONFIG.url}/en/privacy`,
  },
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>

        <div className="space-y-6 text-base leading-relaxed text-slate-300">
          <p>
            Last updated: October 2026. This Privacy Policy describes how {SITE_CONFIG.domainName}{' '}
            handles analytics, advertising cookies, and optional email alerts when you browse our
            guides.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">1. Cookies, Analytics &amp; Advertising</h2>
          <p>
            We use Google Analytics to measure aggregated traffic patterns (such as popular product
            categories and page load speed) and Google AdSense to serve display advertisements. Third
            party vendors, including Google, use cookies to serve ads based on a user&apos;s prior
            visits to this website or other websites. You can manage personalized advertising settings
            through Google Ad Settings.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">2. Regional Storefront Detection</h2>
          <p>
            Our region toggle stores your selected preference (India ₹ or Global $) locally in your
            browser&apos;s localStorage, and our outbound redirect endpoint inspects standard request
            country headers solely to route you to the appropriate regional store.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">3. Email Price Alerts</h2>
          <p>
            If you voluntarily submit an email address via our newsletter or price-drop alert form,
            your email is used only for requested deal notifications. We do not sell email addresses
            to third-party brokers.
          </p>

          <h2 className="pt-2 text-xl font-bold text-white">4. Outbound Merchant Links</h2>
          <p>
            When you click a merchant link (such as Amazon India, Flipkart, Croma, Walmart, or Best
            Buy), affiliate networks may place a referral cookie to attribute qualifying purchases.
            Your interaction on third-party stores is governed by those retailers&apos; own privacy
            policies.
          </p>
        </div>
      </div>
    </div>
  );
}
