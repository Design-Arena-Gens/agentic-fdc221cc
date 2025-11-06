import { fetchTopTopics } from '../../../lib/rss.js';
import { fetchOpenGraphMedia } from '../../../lib/content.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const topics = await fetchTopTopics(20);
    const enriched = await Promise.all(
      topics.map(async (t) => ({
        ...t,
        media: await fetchOpenGraphMedia(t.link)
      }))
    );

    return new Response(JSON.stringify({ topics: enriched }), {
      headers: { 'content-type': 'application/json' },
      status: 200
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Failed to fetch topics' }), { status: 500 });
  }
}
