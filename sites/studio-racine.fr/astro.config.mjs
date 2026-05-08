// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://studio-racine.fr",
  integrations: [sitemap()],
  image: {
    domains: ["images.unsplash.com"],
  },
  build: {
    format: "directory",
  },
});
