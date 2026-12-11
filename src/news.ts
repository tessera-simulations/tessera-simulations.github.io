import { getCollection } from 'astro:content';

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// First paragraph of the rendered post, as text (Jekyll's post.excerpt | strip_html)
const excerpt = (html = '') => (html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '').replace(/<[^>]+>/g, '').trim();

// Liquid's truncate: at most n characters including the ellipsis
export const truncate = (s: string, n: number) => (s.length > n ? s.slice(0, n - 3) + '...' : s);

export async function getPosts() {
  const posts = (await getCollection('news')).map((post) => {
    const [, y, m, d, slug] = post.id.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/)!;
    const date = new Date(`${y}-${m}-${d}T00:00:00Z`);
    return { post, title: post.data.title as string, date, iso: `${y}-${m}-${d}`, display: fmt.format(date), url: `/news/${y}/${m}/${slug}/`, params: { year: y, month: m, slug }, excerpt: excerpt(post.rendered?.html) };
  });
  return posts.sort((a, b) => b.date.getTime() - a.date.getTime());
}
