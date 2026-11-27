// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.alkarimjadavji.com',
  // Firebase Hosting serves /page from /page.html (cleanUrls), so build flat files.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
