import rss from '@astrojs/rss';
import { SITE } from '../config/site';
import { getPublishedGuides } from '../utils/guides';

export async function GET(context) {
  const guides = await getPublishedGuides();
  return rss({
    title: SITE.fullName,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: guides.map((guide) => ({
      title: guide.data.title,
      pubDate: guide.data.pubDate,
      description: guide.data.description,
      link: `/guides/${guide.slug}/`,
      categories: [guide.data.category, ...guide.data.tags],
    })),
    customData: `<language>${SITE.locale}</language>`,
  });
}
