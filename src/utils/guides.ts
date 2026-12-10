import { getCollection, type CollectionEntry } from 'astro:content';
import { GUIDE_CATEGORIES, type GuideCategory } from '../config/site';

export type GuideEntry = CollectionEntry<'guides'>;

export async function getPublishedGuides(): Promise<GuideEntry[]> {
  const entries = await getCollection('guides', ({ data }) => !data.draft);
  return entries.sort((a, b) => {
    if (a.data.pinned !== b.data.pinned) {
      return a.data.pinned ? -1 : 1;
    }
    return b.data.pubDate.valueOf() - a.data.pubDate.valueOf();
  });
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

export function estimateReadingMinutes(markdownBody: string): number {
  const clean = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/[#>*_\-\[\]()]/g, ' ');
  const cjkChars = (clean.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = clean
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil((cjkChars + latinWords) / 320));
}

export interface CategorySummary {
  name: GuideCategory;
  count: number;
}

export function getCategorySummaries(guides: GuideEntry[]): CategorySummary[] {
  const counts = new Map<GuideCategory, number>();
  for (const cat of GUIDE_CATEGORIES) {
    counts.set(cat, 0);
  }
  for (const guide of guides) {
    counts.set(guide.data.category, (counts.get(guide.data.category) ?? 0) + 1);
  }
  return GUIDE_CATEGORIES.map((name) => ({
    name,
    count: counts.get(name) ?? 0,
  }));
}

export function parseEmbedUrl(rawUrl: string): {
  platform: 'YouTube' | 'Bilibili' | '视频教程';
  embedUrl: string | null;
} {
  try {
    const u = new URL(rawUrl);
    if (u.hostname.includes('youtube.com') || u.hostname === 'youtu.be') {
      let id = '';
      if (u.hostname === 'youtu.be') {
        id = u.pathname.replace(/^\//, '').split('/')[0] ?? '';
      } else if (u.pathname.startsWith('/shorts/')) {
        id = u.pathname.split('/')[2] ?? '';
      } else {
        id = u.searchParams.get('v') ?? '';
      }
      return {
        platform: 'YouTube',
        embedUrl: id ? `https://www.youtube-nocookie.com/embed/${id}` : null,
      };
    }

    if (u.hostname.includes('bilibili.com')) {
      const match = u.pathname.match(/\/video\/(BV[0-9A-Za-z]+)/i);
      const bvid = match?.[1];
      return {
        platform: 'Bilibili',
        embedUrl: bvid
          ? `https://player.bilibili.com/player.html?bvid=${bvid}&high_quality=1&autoplay=0`
          : null,
      };
    }
  } catch {
    // Ignore invalid URL
  }
  return { platform: '视频教程', embedUrl: null };
}
