import { NextResponse, after } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
import { CURATED_GUIDES } from '@/data/guides';
import { slugifyText } from '@/lib/site';

export const maxDuration = 60;

const getGenAI = () => {
  const keysStr = process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || '';
  if (!keysStr) return null;
  const keys = keysStr
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
  if (keys.length === 0) return null;
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return new GoogleGenerativeAI(randomKey);
};

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');

  // Require an explicit CRON_SECRET in environment — never fall back to a hardcoded repo token
  if (!secret || authHeader !== `Bearer ${secret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
  const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

  if (!supabase) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 500 });
  }

  const seedGuide = CURATED_GUIDES[Math.floor(Math.random() * CURATED_GUIDES.length)];
  const title = `${seedGuide.shortName} vs Alternatives: Deep Comparison Guide (India & Global)`;
  const slug = slugifyText(title);

  try {
    const { data: existing } = await supabase.from('articles').select('id').eq('slug', slug).single();
    if (existing) {
      return NextResponse.json({
        success: true,
        message: 'Comparison guide already exists; skipping generation.',
      });
    }

    const genAI = getGenAI();
    if (!genAI) {
      return NextResponse.json({ error: 'GEMINI_API_KEYS missing' }, { status: 500 });
    }

    after(async () => {
      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        const prompt = `Write a concise, objective comparison buying guide in English for "${title}".
Cover real-world differences for Indian buyers (GST warranty, 230V/wattage if applicable, typical ${seedGuide.indiaPriceRange} street range) and global buyers (${seedGuide.globalPriceRange}).
Return valid JSON: { "title": string, "content": string } with Markdown headings (##) and factual pros/cons.`;

        const result = await model.generateContent(prompt);
        const rawText = result.response
          .text()
          .replace(/^```json\s*/im, '')
          .replace(/^```\s*/im, '')
          .replace(/```\s*$/im, '')
          .trim();

        let parsedTitle = title;
        let parsedContent = rawText;

        try {
          const parsed = JSON.parse(rawText) as { title?: string; content?: string };
          if (parsed.title) parsedTitle = parsed.title;
          if (parsed.content) parsedContent = parsed.content;
        } catch {
          // Use raw markdown text fallback
        }

        await supabase.from('articles').insert([
          {
            title: parsedTitle,
            slug,
            content: parsedContent,
            language: 'en',
            category: seedGuide.category,
            date: new Date().toISOString().split('T')[0],
          },
        ]);
      } catch (err) {
        console.error('Background comparison generation error:', err);
      }
    });

    return NextResponse.json({
      success: true,
      message: `Queued generation for ${title}`,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Generation error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
