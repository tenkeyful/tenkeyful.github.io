import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { gitDates } from "astro-git-dates";

const articles = defineCollection({
  loader: gitDates(
    glob({
      pattern: "**/*.md",
      base: "./src/content/articles",
    }),
  ),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date(),
    category: z.string(),
  }),
});

const notes = defineCollection({
  loader: gitDates(
    glob({
      pattern: "**/*.md",
      base: "./src/content/notes",
    }),
  ),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = { articles, notes };
