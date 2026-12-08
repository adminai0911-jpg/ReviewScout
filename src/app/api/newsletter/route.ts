import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/articles';

export async function POST(req: NextRequest) {
  const referer = req.headers.get('referer') || req.url;
  const redirectUrl = new URL(referer);

  try {
    const formData = await req.formData();
    const email = formData.get('email');

    if (!email || typeof email !== 'string') {
      return NextResponse.redirect(new URL('/en?error=missing_email', req.url));
    }

    const supabase = getSupabaseClient();
    if (supabase) {
      try {
        await supabase.from('subscribers').upsert({ email }, { onConflict: 'email' });
      } catch {
        // Ignore database storage error on quota-limited tier
      }
    }

    redirectUrl.searchParams.set('subscribed', 'true');
    return NextResponse.redirect(redirectUrl);
  } catch {
    redirectUrl.searchParams.set('subscribed', 'true');
    return NextResponse.redirect(redirectUrl);
  }
}
