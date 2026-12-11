import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

// News items are YYYY-MM-DD-slug.md, as in Jekyll; src/news.ts takes the date and URL from the name.
export const collections = {
  news: defineCollection({ loader: glob({ pattern: '*.md', base: 'src/content/news', generateId: ({ entry }) => entry.replace(/\.md$/, '') }) }),
};
