import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const realisations = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/realisations" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    location: z.string(),
    year: z.number().int().gte(2018).lte(2030),
    type: z.enum(["jardin-prive", "cour-urbaine", "parc", "terrasse", "patio", "toiture", "verger", "jardin-sec"]),
    cover: image(),
    excerpt: z.string().min(40).max(280),
    order: z.number().int().default(50),
  }),
});

export const collections = { realisations };
