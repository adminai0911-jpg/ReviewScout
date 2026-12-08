import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import Script from 'next/script';
import '@/app/globals.css';
import { SITE_CONFIG } from '@/lib/site';
import GlobalPromoBanner from '@/components/GlobalPromoBanner';
import TrendingTicker from '@/components/TrendingTicker';
import FloatingActionBar from '@/components/FloatingActionBar';
import AIChatAgent from '@/components/AIChatAgent';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: 'ReviewScout | Verified India & Global Tech Buying Guides',
  description:
    'Honest spec checks, India (₹) and Global ($) street price comparisons, and multi-retailer buying guides across audio, computing, cameras, wearables, and smart home.',
  other: {
    'google-adsense-account': SITE_CONFIG.adsenseClient,
  },
  verification: {
    google: SITE_CONFIG.googleVerification,
  },
  alternates: {
    canonical: `${SITE_CONFIG.url}/en`,
  },
  openGraph: {
    title: 'ReviewScout | Verified India & Global Tech Buying Guides',
    description:
      'Independent buyer guides with INR (₹) & USD ($) pricing context and trusted store comparisons.',
    siteName: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/en`,
    type: 'website',
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'en';

  return (
    <html lang={lang} className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="impact-site-verification" content={SITE_CONFIG.impactVerification} />
        {SITE_CONFIG.gaId && (
          <>
            <Script
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaId}`}
            />
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${SITE_CONFIG.gaId}', {
                    page_path: window.location.pathname,
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="flex min-h-full flex-col overflow-x-hidden bg-slate-950 font-sans text-slate-100">
        {SITE_CONFIG.oneLinkAdInstanceId && (
          <>
            <div id="amzn-assoc-ad-script-injection" />
            <Script
              src={`https://z-na.amazon-adsystem.com/widgets/onejs?MarketPlace=US&adInstanceId=${SITE_CONFIG.oneLinkAdInstanceId}`}
              strategy="afterInteractive"
            />
          </>
        )}

        <GlobalPromoBanner />
        <TrendingTicker />

        <script
          id="global-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'WebSite',
                  '@id': `${SITE_CONFIG.url}/#website`,
                  url: `${SITE_CONFIG.url}/en`,
                  name: SITE_CONFIG.domainName,
                  description:
                    'Buyer guides comparing India and global tech, audio, camera, and home products.',
                },
                {
                  '@type': 'Organization',
                  '@id': `${SITE_CONFIG.url}/#organization`,
                  name: SITE_CONFIG.domainName,
                  url: `${SITE_CONFIG.url}/en`,
                },
              ],
            }),
          }}
        />

        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE_CONFIG.adsenseClient}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />

        {children}

        <FloatingActionBar />
        <AIChatAgent />

        <Script
          strategy="afterInteractive"
          src={`https://s.skimresources.com/js/${SITE_CONFIG.affiliates.skimlinksId}.skimlinks.js`}
        />

        {SITE_CONFIG.affiliates.cuelinksChannelId && (
          <Script
            id="cuelinks-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.cId = '${SITE_CONFIG.affiliates.cuelinksChannelId}';
                var cId = '${SITE_CONFIG.affiliates.cuelinksChannelId}';
                (function(d, t) {
                  var s = d.createElement(t);
                  s.type = 'text/javascript';
                  s.async = true;
                  s.src = 'https://cdn0.cuelinks.com/js/cuelinksv2.js';
                  d.getElementsByTagName('body')[0].appendChild(s);
                }(document, 'script'));
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
