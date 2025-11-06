import { fetchTopTopics } from '../../../lib/rss.js';
import { buildSchedule } from '../../../lib/schedule.js';
import { fetchOpenGraphMedia } from '../../../lib/content.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const topics = await fetchTopTopics(30);
    const schedule = buildSchedule(topics, 14, 9);

    // Enrich each schedule item with media (first image/video only to keep payload small)
    const enriched = await Promise.all(
      schedule.map(async (item) => {
        const media = await fetchOpenGraphMedia(item.topic.link);
        return {
          ...item,
          media: {
            image: media.images?.[0] || null,
            video: media.videos?.[0] || null
          }
        };
      })
    );

    return new Response(JSON.stringify({ schedule: enriched }), {
      headers: { 'content-type': 'application/json' },
      status: 200
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Failed to build schedule' }), { status: 500 });
  }
}
