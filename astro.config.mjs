// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Served from https://shreyasajid.github.io (repo: ShreyaSajid.github.io), so no `base` is needed.
// Using a custom domain later? Change `site` to it (e.g. 'https://shreyasajid.com').
// Deploying from a project repo instead (e.g. github.com/ShreyaSajid/portfolio)? Set
// `base: '/portfolio'` as well, and every internal link will need that prefix.
export default defineConfig({
  site: 'https://shreyasajid.github.io',
  trailingSlash: 'ignore',
  // The CSS is tiny (~18 KB), so inline it: no render-blocking stylesheet request.
  build: { inlineStylesheets: 'always' },
  integrations: [
    mdx(),
    sitemap({ filter: (page) => !page.includes('/404') }),
  ],
});
