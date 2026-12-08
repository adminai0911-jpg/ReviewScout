import { NextResponse } from 'next/server';
import { searchCuratedGuides } from '@/data/guides';
import { buildAmazonSearchUrl, buildGoUrl } from '@/lib/site';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.trim();

  if (!query) {
    return NextResponse.json({ error: 'Query parameter "q" is required' }, { status: 400 });
  }

  const matched = searchCuratedGuides(query, 1)[0];
  const searchTerm = matched ? matched.productQuery : query;

  return NextResponse.json({
    success: true,
    data: {
      productName: matched ? matched.shortName : query,
      indiaPriceRange: matched?.indiaPriceRange || 'Check live price on Amazon India / Flipkart',
      globalPriceRange: matched?.globalPriceRange || 'Check live price on regional retailer',
      indiaBuyUrl: buildGoUrl(buildAmazonSearchUrl(searchTerm, 'IN'), 'IN'),
      globalBuyUrl: buildGoUrl(buildAmazonSearchUrl(searchTerm, 'GLOBAL'), 'GLOBAL'),
    },
    meta: {
      source: matched ? 'Curated Reference Catalog' : 'Direct Retailer Search',
      timestamp: new Date().toISOString(),
    },
  });
}
