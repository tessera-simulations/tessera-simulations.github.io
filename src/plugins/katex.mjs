import katex from 'katex';

// Render $$...$$ with KaTeX at build time: Sätteri parses the maths but leaves it as TeX. The HTML is
// re-parsed as Markdown, so characters Markdown would act on (in the TeX annotation) go in as entities.
const md = /[\\*_`[\]$~]/g;
const render = (displayMode) => (node, ctx) => {
  const html = katex.renderToString(node.value, { displayMode, throwOnError: false });
  ctx.replaceNode(node, { raw: html.replace(md, (c) => `&#${c.charCodeAt(0)};`), mdxExpressions: false });
};

export const katexPlugin = { name: 'katex', inlineMath: render(false), math: render(true) };
