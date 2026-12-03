import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const article = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
});

function articles(folder: string) {
  return defineCollection({
    loader: glob({ pattern: "**/*.md", base: `./src/content/${folder}` }),
    schema: article,
  });
}

export const collections = {
  notes: articles("notes"),
  work: articles("work"),
  products: articles("products"),
};
