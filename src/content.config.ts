import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Die Markdown-Erklärungen liegen im Repo-Root unter docs/ und werden
// als Content Collection auf der Astro-Seite unter /docs/ gerendert.
const docs = defineCollection({
  loader: glob({ pattern: '*.md', base: './docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { docs };
