import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import yaml from '@rollup/plugin-yaml';
import { katexPlugin } from './src/plugins/katex.mjs';

export default defineConfig({
  site: 'https://tessera-simulations.github.io',
  integrations: [mdx()],
  markdown: {
    // $$...$$ only, as with kramdown: inline within a paragraph, display when the $$ are on lines of their own
    processor: satteri({ features: { math: { singleDollarTextMath: false } }, mdastPlugins: [katexPlugin] }),
  },
  vite: { plugins: [yaml()] },
});
