// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eureka-energie.fr',
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
});
