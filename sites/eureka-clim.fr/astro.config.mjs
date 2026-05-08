// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://eureka-climat.fr',
  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR' } },
      serialize(item) {
        if (item.url === 'https://eureka-climat.fr/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (
          item.url.includes('/pompe-a-chaleur') ||
          item.url.includes('/climatisation') ||
          item.url.includes('/photovoltaique')
        ) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        } else if (
          item.url.includes('/plomberie') ||
          item.url.includes('/contrat-de-suivi') ||
          item.url.includes('/chantiers')
        ) {
          item.priority = 0.8;
          item.changefreq = 'monthly';
        } else if (item.url.includes('/mentions-legales')) {
          item.priority = 0.2;
          item.changefreq = 'yearly';
        }
        return item;
      },
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
