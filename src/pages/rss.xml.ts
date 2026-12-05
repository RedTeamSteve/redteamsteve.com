import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getLabs, getPosts } from '../lib';
import { site } from '../site.config';

export async function GET(context: APIContext) {
  const labs = (await getLabs()).map((l) => ({
    title: `Lab ${l.data.lab}: ${l.data.title}`, description: l.data.summary, pubDate: l.data.date, link: `/labs/${l.id}/`,
  }));
  const posts = (await getPosts()).map((p) => ({
    title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/research/${p.id}/`,
  }));
  return rss({
    title: 'redteamsteve',
    description: site.description,
    site: context.site!,
    items: [...labs, ...posts].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf()),
  });
}
