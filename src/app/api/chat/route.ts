import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { searchCuratedGuides } from '@/data/guides';

interface IncomingMessage {
  role: 'user' | 'model';
  content: string;
}

function buildCuratedFallbackReply(message: string, articleContext?: string): string {
  const combinedQuery = `${message} ${articleContext || ''}`.trim();
  const matches = searchCuratedGuides(combinedQuery, 2);

  if (matches.length > 0) {
    const top = matches[0];
    return `${top.shortName} (${top.category}) typically sits around ${top.indiaPriceRange} in India and ${top.globalPriceRange} globally. ${top.verdict} Switch between the India (₹) and Global ($) buttons in the Store Comparison table on the page to compare sellers.`;
  }

  return 'Use the Store Comparison table above to compare Amazon India, Flipkart, and Croma for India (₹), or switch to Global ($) for regional Amazon, Best Buy, Walmart, and eBay links.';
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: IncomingMessage[];
      articleContext?: string;
    };

    const message = (body.message || '').trim();
    const history = Array.isArray(body.history) ? body.history : [];
    const articleContext = body.articleContext || '';

    if (!message) {
      return NextResponse.json({
        reply: 'Ask about any headphone, laptop, camera, smartwatch, or appliance on ReviewScout!',
      });
    }

    const apiKeys: string[] = [];
    if (process.env.GEMINI_API_KEYS) {
      apiKeys.push(
        ...process.env.GEMINI_API_KEYS.split(',')
          .map((k) => k.trim())
          .filter(Boolean)
      );
    } else if (process.env.GEMINI_API_KEY) {
      apiKeys.push(process.env.GEMINI_API_KEY.trim());
    }

    if (apiKeys.length === 0) {
      return NextResponse.json({
        reply: buildCuratedFallbackReply(message, articleContext),
      });
    }

    const randomKey = apiKeys[Math.floor(Math.random() * apiKeys.length)];
    const ai = new GoogleGenAI({ apiKey: randomKey });

    const matchedGuides = searchCuratedGuides(`${message} ${articleContext}`, 3);
    const catalogContext = matchedGuides
      .map(
        (g) =>
          `- ${g.shortName}: India ${g.indiaPriceRange}, Global ${g.globalPriceRange}. Verdict: ${g.verdict}`
      )
      .join('\n');

    const systemPrompt = `You are a factual, concise Buyer Assistant for ReviewScout.tech serving shoppers in India (₹ INR, Amazon.in, Flipkart, Croma, 230V compatibility, GST warranty) and globally (US/UK/EU Amazon, Best Buy, Walmart, eBay).
Answer clearly in 2-4 crisp sentences without hype or made-up prices.

Page context: ${articleContext || 'ReviewScout homepage'}
Matching catalog reference:
${catalogContext || 'General catalog of audio, computing, cameras, wearables, and smart home gear.'}`;

    const contents = history.slice(-6).map((msg) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));
    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: {
          role: 'system',
          parts: [{ text: systemPrompt }],
        },
      },
    });

    const reply = response.text?.trim() || buildCuratedFallbackReply(message, articleContext);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat API fallback triggered:', error);
    return NextResponse.json({
      reply:
        'Check the Store Comparison section on this page to switch between India (₹ Amazon.in, Flipkart, Croma) and Global ($) retailers cleanly.',
    });
  }
}
