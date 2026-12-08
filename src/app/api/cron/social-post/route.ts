import { NextResponse } from 'next/server';
import { getAllGuides } from '@/data/guides';
import { getSupabaseClient } from '@/lib/articles';
import { SITE_CONFIG } from '@/lib/site';

export const maxDuration = 60;

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('authorization');

  if (cronSecret && authHeader !== `Bearer ${cronSecret}`) {
    return new Response('Unauthorized', { status: 401 });
  }

  try {
    const guides = getAllGuides();
    const article = guides[Math.floor(Math.random() * guides.length)];
    const url = `${SITE_CONFIG.url}/en/article/${article.slug}`;
    const imageUrl = article.image;

    let shortTitle = article.shortName;
    if (shortTitle.length > 80) {
      shortTitle = `${shortTitle.substring(0, 77)}...`;
    }

    const postBody = `${shortTitle} Guide (${article.category})\nIndia: ${article.indiaPriceRange} | Global: ${article.globalPriceRange}\n\nCompare specs & trusted stores:\n${url}\n\n#TechDeals #BuyingGuide`;

    const key1 = process.env.BUFFER_API_KEY_1 || process.env.BUFFER_API_KEY;
    const key2 = process.env.BUFFER_VIDEO_API_KEY;

    const channels: Array<{ id: string; name: string; apiKey: string }> = [];
    if (key1) {
      if (process.env.BUFFER_TWITTER_CHANNEL_ID) {
        channels.push({ id: process.env.BUFFER_TWITTER_CHANNEL_ID, name: 'Twitter', apiKey: key1 });
      }
      if (process.env.BUFFER_FACEBOOK_CHANNEL_ID) {
        channels.push({ id: process.env.BUFFER_FACEBOOK_CHANNEL_ID, name: 'Facebook', apiKey: key1 });
      }
      if (process.env.BUFFER_PINTEREST_CHANNEL_ID) {
        channels.push({
          id: process.env.BUFFER_PINTEREST_CHANNEL_ID,
          name: 'Pinterest',
          apiKey: key1,
        });
      }
    }
    if (key2) {
      if (process.env.BUFFER_INSTAGRAM_ID) {
        channels.push({ id: process.env.BUFFER_INSTAGRAM_ID, name: 'Instagram', apiKey: key2 });
      }
      if (process.env.BUFFER_LINKEDIN_ID) {
        channels.push({ id: process.env.BUFFER_LINKEDIN_ID, name: 'LinkedIn', apiKey: key2 });
      }
    }

    const bufferQuery = `
      mutation CreatePost($input: CreatePostInput!) {
        createPost(input: $input) {
          ... on PostActionSuccess {
            post { id }
          }
          ... on MutationError {
            message
          }
        }
      }
    `;

    const socialEngines: Record<string, string> = {};

    for (const channel of channels) {
      const bufferInput: Record<string, unknown> = {
        channelId: channel.id,
        text: postBody,
        mode: 'shareNow',
        schedulingType: 'automatic',
      };

      if (['Pinterest', 'Instagram', 'Facebook', 'LinkedIn'].includes(channel.name)) {
        bufferInput.assets = [{ image: { url: imageUrl } }];
      }
      if (channel.name === 'Pinterest') {
        bufferInput.metadata = { pinterest: { boardServiceId: '1089449034799967202' } };
      } else if (channel.name === 'Facebook') {
        bufferInput.metadata = { facebook: { type: 'post' } };
      } else if (channel.name === 'Instagram') {
        bufferInput.metadata = { instagram: { type: 'post', shouldShareToFeed: true } };
      }

      try {
        const bufferResponse = await fetch('https://api.buffer.com', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${channel.apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ query: bufferQuery, variables: { input: bufferInput } }),
        });

        if (bufferResponse.ok) {
          const bData = (await bufferResponse.json()) as {
            errors?: unknown;
            data?: { createPost?: { message?: string } };
          };
          if (bData.errors) {
            socialEngines[channel.name] = `Error: ${JSON.stringify(bData.errors)}`;
          } else if (bData.data?.createPost?.message) {
            socialEngines[channel.name] = `API Error: ${bData.data.createPost.message}`;
          } else {
            socialEngines[channel.name] = 'Posted Successfully';
          }
        } else {
          socialEngines[channel.name] = `HTTP Error: ${bufferResponse.status}`;
        }
      } catch (err: unknown) {
        socialEngines[channel.name] =
          err instanceof Error ? `Failed: ${err.message}` : 'Failed: Unknown error';
      }
    }

    return NextResponse.json({
      success: true,
      message:
        channels.length > 0
          ? 'Social distribution completed'
          : 'No Buffer channels configured; preview prepared safely',
      payload: {
        article: article.title,
        url,
        imageAsset: imageUrl,
        networkStatus: socialEngines,
        supabaseConfigured: Boolean(getSupabaseClient()),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Cron execution error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
