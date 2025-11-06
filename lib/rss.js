import Parser from 'rss-parser';

const parser = new Parser({ timeout: 10000 });

const FEEDS = [
  { name: 'BBC', url: 'https://feeds.bbci.co.uk/news/rss.xml' },
  { name: 'CNN', url: 'http://rss.cnn.com/rss/edition.rss' },
  { name: 'NYTimes', url: 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml' },
  { name: 'Reuters', url: 'https://feeds.reuters.com/reuters/topNews' },
  { name: 'The Guardian', url: 'https://www.theguardian.com/world/rss' },
  { name: 'AP News', url: 'https://apnews.com/apf-topnews?output=rss' },
  { name: 'Hacker News', url: 'https://hnrss.org/frontpage' }
];

function normalizeItem(sourceName, item) {
  const title = item.title || '';
  const link = item.link || item.guid || '';
  const pubDateRaw = item.isoDate || item.pubDate || new Date().toISOString();
  const pubDate = new Date(pubDateRaw);
  return { title, link, pubDate: pubDate.toISOString(), source: sourceName };
}

export async function fetchTopTopics(limit = 30) {
  const results = await Promise.allSettled(
    FEEDS.map(async (f) => {
      try {
        const feed = await parser.parseURL(f.url);
        const items = (feed.items || []).slice(0, 20).map((it) => normalizeItem(f.name, it));
        return items;
      } catch (e) {
        return [];
      }
    })
  );

  const all = results.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));

  // Deduplicate by normalized title + host
  const seen = new Set();
  const deduped = [];
  for (const t of all) {
    const key = `${t.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()}|${new URL(t.link || 'https://example.com').hostname}`;
    if (!seen.has(key) && t.title && t.link) {
      seen.add(key);
      deduped.push(t);
    }
  }

  deduped.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));

  return deduped.slice(0, limit);
}
