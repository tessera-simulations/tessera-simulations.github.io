import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts } from '../../news';
import { SITE } from '../../site';

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({ title: p.title, link: p.url, pubDate: p.date, description: p.excerpt, content: p.post.rendered?.html })),
  });
}
