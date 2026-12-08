'use client';

import MarketToggle from '@/components/MarketToggle';
import { buildAmazonSearchUrl, buildGoUrl, buildSkimlinksUrl } from '@/lib/site';
import { useMarketRegion } from '@/lib/useMarketRegion';

interface IndiaRetailerOverrides {
  flipkartUrl?: string;
  cromaUrl?: string;
  relianceUrl?: string;
}

interface PriceComparisonTableProps {
  productName: string;
  indiaPriceRange?: string;
  globalPriceRange?: string;
  indiaRetailers?: IndiaRetailerOverrides;
}

interface RetailerRow {
  code: string;
  name: string;
  badgeStyle: string;
  buttonStyle: string;
  note: string;
  href: string;
  ctaLabel: string;
}

export default function PriceComparisonTable({
  productName,
  indiaPriceRange,
  globalPriceRange,
  indiaRetailers,
}: PriceComparisonTableProps) {
  const { market } = useMarketRegion();
  const encodedQuery = encodeURIComponent(productName);

  const indiaRows: RetailerRow[] = [
    {
      code: 'AMZ',
      name: 'Amazon India',
      badgeStyle: 'bg-amber-500/20 border-amber-400/30 text-amber-300',
      buttonStyle: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
      note: 'Fast Prime delivery, GST invoice & bank card offers',
      href: buildGoUrl(buildAmazonSearchUrl(productName, 'IN'), 'IN'),
      ctaLabel: 'Check on Amazon.in',
    },
    {
      code: 'FK',
      name: 'Flipkart',
      badgeStyle: 'bg-blue-500/20 border-blue-400/30 text-blue-300',
      buttonStyle: 'bg-blue-600 hover:bg-blue-500 text-white',
      note: 'Competitive Axis/HDFC card deals & exchange offers',
      href: buildGoUrl(
        indiaRetailers?.flipkartUrl ||
          `https://www.flipkart.com/search?q=${encodedQuery}`,
        'IN'
      ),
      ctaLabel: 'Check on Flipkart',
    },
    {
      code: 'CR',
      name: 'Croma (Tata)',
      badgeStyle: 'bg-teal-500/20 border-teal-400/30 text-teal-300',
      buttonStyle: 'bg-teal-600 hover:bg-teal-500 text-white',
      note: 'Authorized Tata retail & same-day store pickup',
      href: buildGoUrl(
        indiaRetailers?.cromaUrl ||
          `https://www.croma.com/searchB?q=${encodedQuery}`,
        'IN'
      ),
      ctaLabel: 'Check on Croma',
    },
    {
      code: 'RD',
      name: 'Reliance Digital',
      badgeStyle: 'bg-rose-500/20 border-rose-400/30 text-rose-300',
      buttonStyle: 'bg-rose-600 hover:bg-rose-500 text-white',
      note: 'Pan-India electronics chain & resQ warranty service',
      href: buildGoUrl(
        indiaRetailers?.relianceUrl ||
          `https://www.reliancedigital.in/search?q=${encodedQuery}`,
        'IN'
      ),
      ctaLabel: 'Check Store Price',
    },
  ];

  const globalRows: RetailerRow[] = [
    {
      code: 'AMZ',
      name: 'Amazon (Local Region)',
      badgeStyle: 'bg-amber-500/20 border-amber-400/30 text-amber-300',
      buttonStyle: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
      note: 'Auto-routed to Amazon US, UK, CA, DE, AU or EU store',
      href: buildGoUrl(buildAmazonSearchUrl(productName, 'GLOBAL'), 'GLOBAL'),
      ctaLabel: 'Check Amazon',
    },
    {
      code: 'BB',
      name: 'Best Buy',
      badgeStyle: 'bg-yellow-500/20 border-yellow-400/30 text-yellow-300',
      buttonStyle: 'bg-yellow-500 hover:bg-yellow-400 text-slate-950',
      note: 'Official North America authorized dealer & open-box deals',
      href: buildGoUrl(
        buildSkimlinksUrl(`https://www.bestbuy.com/site/searchpage.jsp?st=${encodedQuery}`),
        'GLOBAL'
      ),
      ctaLabel: 'Check Best Buy',
    },
    {
      code: 'WM',
      name: 'Walmart',
      badgeStyle: 'bg-sky-500/20 border-sky-400/30 text-sky-300',
      buttonStyle: 'bg-sky-600 hover:bg-sky-500 text-white',
      note: 'Rollback price matching & curbside pickup options',
      href: buildGoUrl(
        buildSkimlinksUrl(`https://www.walmart.com/search?q=${encodedQuery}`),
        'GLOBAL'
      ),
      ctaLabel: 'Check Walmart',
    },
    {
      code: 'EB',
      name: 'eBay',
      badgeStyle: 'bg-indigo-500/20 border-indigo-400/30 text-indigo-300',
      buttonStyle: 'bg-indigo-600 hover:bg-indigo-500 text-white',
      note: 'Certified Refurbished & global buyer-protected listings',
      href: buildGoUrl(
        buildSkimlinksUrl(`https://www.ebay.com/sch/i.html?_nkw=${encodedQuery}`),
        'GLOBAL'
      ),
      ctaLabel: 'Check eBay',
    },
    {
      code: 'ALI',
      name: 'AliExpress',
      badgeStyle: 'bg-orange-500/20 border-orange-400/30 text-orange-300',
      buttonStyle: 'bg-orange-600 hover:bg-orange-500 text-white',
      note: 'Worldwide shipping on accessories, cases & global SKUs',
      href: buildGoUrl(
        buildSkimlinksUrl(
          `https://www.aliexpress.com/wholesale?SearchText=${encodedQuery}`
        ),
        'GLOBAL'
      ),
      ctaLabel: 'Check Global Shipping',
    },
  ];

  const rows = market === 'IN' ? indiaRows : globalRows;
  const expectedRange = market === 'IN' ? indiaPriceRange : globalPriceRange;

  return (
    <section
      id="price-comparison"
      className="my-12 overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-xl backdrop-blur-md"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-black/40 px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold tracking-tight text-white">
            Where to Check Live Stock &amp; Prices
          </h3>
          {expectedRange && (
            <p suppressHydrationWarning className="mt-1 text-xs font-medium text-indigo-300">
              Typical {market === 'IN' ? 'India' : 'Global'} street band: {expectedRange}
            </p>
          )}
        </div>
        <MarketToggle compact />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 bg-white/5 text-xs uppercase tracking-wider text-slate-400">
              <th className="px-6 py-3.5 font-semibold">Retailer</th>
              <th className="px-6 py-3.5 font-semibold">Key Advantage</th>
              <th className="px-6 py-3.5 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {rows.map((row) => (
              <tr key={row.code} className="group transition-colors hover:bg-white/5">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${row.badgeStyle}`}
                    >
                      {row.code}
                    </div>
                    <span className="font-bold text-slate-100">{row.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-400">{row.note}</td>
                <td className="px-6 py-4 text-right">
                  <a
                    href={row.href}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg px-4 py-2 text-sm font-bold shadow-sm transition-all ${row.buttonStyle}`}
                  >
                    {row.ctaLabel}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-white/10 bg-black/25 px-6 py-3 text-center text-xs text-slate-400">
        Prices, card offers, and seller warranty change frequently. Verify final price on the merchant page before checkout.
      </div>
    </section>
  );
}
