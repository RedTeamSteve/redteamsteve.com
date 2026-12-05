// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://redteamsteve.com',
  trailingSlash: 'ignore',
  integrations: [mdx(), sitemap()],
  build: {
    // Keep CSS in external files so the Content-Security-Policy can stay strict (no 'unsafe-inline').
    inlineStylesheets: 'never',
  },
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed', wrap: false },
  },
});
