// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';

// When the CV PDF exists, /cv/ only forwards to it, so it is left out of the sitemap.
const hasCvPdf = existsSync('./public/cv/ShreyaSajid_CV.pdf');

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
    sitemap({
      // List the CV PDF itself so search engines can index it.
      customPages: hasCvPdf ? ['https://shreyasajid.github.io/cv/ShreyaSajid_CV.pdf'] : [],
      filter: (page) => !page.includes('/404') && !(hasCvPdf && page.endsWith('/cv/')),
    }),
  ],
});
