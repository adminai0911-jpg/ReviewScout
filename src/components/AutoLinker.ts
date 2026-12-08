import { buildAmazonSearchUrl, buildGoUrl, buildSkimlinksUrl } from '@/lib/site';

/**
 * Rewrites explicit Markdown external retailer URLs cleanly through /api/go
 * without corrupting prose sentences or injecting unrelated product courses.
 */
export function processAutoLinks(content: string, productName: string): string {
  if (!content) return content;

  const encodedProduct = encodeURIComponent(productName || 'best gear');

  return content.replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/gi, (match, text, url: string) => {
    const lowerUrl = url.toLowerCase();

    if (lowerUrl.includes('amazon.')) {
      return `[${text}](${buildGoUrl(buildAmazonSearchUrl(productName, 'IN'))})`;
    }
    if (lowerUrl.includes('aliexpress.com')) {
      return `[${text}](${buildGoUrl(
        buildSkimlinksUrl(`https://www.aliexpress.com/wholesale?SearchText=${encodedProduct}`),
        'GLOBAL'
      )})`;
    }
    if (lowerUrl.includes('ebay.com')) {
      return `[${text}](${buildGoUrl(
        buildSkimlinksUrl(`https://www.ebay.com/sch/i.html?_nkw=${encodedProduct}`),
        'GLOBAL'
      )})`;
    }
    if (lowerUrl.includes('walmart.com')) {
      return `[${text}](${buildGoUrl(
        buildSkimlinksUrl(`https://www.walmart.com/search?q=${encodedProduct}`),
        'GLOBAL'
      )})`;
    }
    if (lowerUrl.includes('bestbuy.com')) {
      return `[${text}](${buildGoUrl(
        buildSkimlinksUrl(`https://www.bestbuy.com/site/searchpage.jsp?st=${encodedProduct}`),
        'GLOBAL'
      )})`;
    }
    if (lowerUrl.includes('flipkart.com')) {
      return `[${text}](${buildGoUrl(`https://www.flipkart.com/search?q=${encodedProduct}`, 'IN')})`;
    }
    if (lowerUrl.includes('croma.com')) {
      return `[${text}](${buildGoUrl(`https://www.croma.com/searchB?q=${encodedProduct}`, 'IN')})`;
    }

    return match;
  });
}
