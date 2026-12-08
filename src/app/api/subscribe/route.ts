import { NextResponse } from 'next/server';
import { getSupabaseClient } from '@/lib/articles';

export async function POST(req: Request) {
  try {
    const subscription = (await req.json()) as {
      endpoint?: string;
      keys?: { p256dh?: string; auth?: string };
    };

    if (!subscription.endpoint || !subscription.keys?.p256dh || !subscription.keys?.auth) {
      return NextResponse.json({ error: 'Invalid subscription payload' }, { status: 400 });
    }

    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ success: true, stored: false });
    }

    const { error } = await supabase.from('push_subscriptions').upsert(
      {
        endpoint: subscription.endpoint,
        p256dh: subscription.keys.p256dh,
        auth: subscription.keys.auth,
      },
      { onConflict: 'endpoint' }
    );

    if (error) {
      return NextResponse.json({ success: true, stored: false });
    }

    return NextResponse.json({ success: true, stored: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Subscription error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
