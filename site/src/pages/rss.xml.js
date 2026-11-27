import rss from '@astrojs/rss';
import settings from '../data/settings.json';
import { getPosts } from '../lib/content';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${settings.name} — Writing`,
    description: settings.heroIntro,
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, pubDate: p.data.date, description: p.data.description, link: `/blog/${p.id}` })),
  });
}
