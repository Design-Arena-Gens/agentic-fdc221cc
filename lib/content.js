import { parse } from 'node-html-parser';
import sanitizeHtml from 'sanitize-html';

const STOPWORDS = new Set(['the','a','an','and','or','but','if','then','else','on','in','at','to','for','of','by','with','from','about','this','that','it','is','are','was','were','be','as']);

function wordsFromTitle(title) {
  return (title || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w));
}

export function generateHashtags(title, max = 5) {
  const uniq = Array.from(new Set(wordsFromTitle(title)));
  return uniq.slice(0, max).map((w) => `#${w}`);
}

function truncate(str, max) {
  if (!str) return '';
  if (str.length <= max) return str;
  return str.slice(0, max - 1) + '?';
}

export function generatePlatformContent(topic) {
  const { title, link } = topic;
  const hashtags = generateHashtags(title);

  // X (Twitter)
  const xText = truncate(`${title} ${hashtags.slice(0, 3).join(' ')}\n\n${link}`, 275);

  // Instagram
  const igCaption = truncate(`${title}\n\nTap link in bio to read more. ${hashtags.join(' ')}`, 2200);

  // Facebook
  const fbText = truncate(`${title}\n\nWhat are your thoughts? ${hashtags.slice(0, 3).join(' ')}\n${link}`, 2000);

  // LinkedIn
  const liText = truncate(`${title}\n\nKey insight: ${hashtags.slice(0, 2).join(' ')}\n${link}`, 3000);

  return {
    x: { text: xText },
    instagram: { text: igCaption },
    facebook: { text: fbText },
    linkedin: { text: liText },
    hashtags
  };
}

export async function fetchOpenGraphMedia(url) {
  if (!url) return { images: [], videos: [] };
  try {
    const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' } });
    const html = await res.text();
    const root = parse(html);

    const metas = root.querySelectorAll('meta');
    const images = new Set();
    const videos = new Set();

    for (const m of metas) {
      const prop = m.getAttribute('property') || m.getAttribute('name') || '';
      const content = m.getAttribute('content') || '';
      if (!content) continue;
      if (/og:image|twitter:image/i.test(prop)) images.add(content);
      if (/og:video|twitter:player/i.test(prop)) videos.add(content);
    }

    // Fallback: find first <img>
    if (images.size === 0) {
      const img = root.querySelector('img');
      if (img) {
        const src = img.getAttribute('src');
        if (src) images.add(src);
      }
    }

    const sanitizedImages = Array.from(images)
      .map((u) => sanitizeHtml(u, { allowedTags: [], allowedAttributes: {} }))
      .filter(Boolean)
      .slice(0, 3);
    const sanitizedVideos = Array.from(videos)
      .map((u) => sanitizeHtml(u, { allowedTags: [], allowedAttributes: {} }))
      .filter(Boolean)
      .slice(0, 2);

    return { images: sanitizedImages, videos: sanitizedVideos };
  } catch (e) {
    return { images: [], videos: [] };
  }
}
