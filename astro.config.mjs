import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Canonical URLs, the sitemap, robots.txt and share-image links are built from this.
  site: 'https://faisi.org',
  integrations: [sitemap()],
});
