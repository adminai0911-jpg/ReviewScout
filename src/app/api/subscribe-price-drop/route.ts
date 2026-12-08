import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/articles';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      email?: string;
      article_slug?: string;
      product_name?: string;
    };
    const { email, article_slug, product_name } = body;

    if (!email || !article_slug || !product_name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase
          .from('price_drop_alerts')
          .insert([{ email, article_slug, product_name }]);
      } catch {
        // Ignore database storage error on quota-limited tier
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: true });
  }
}
