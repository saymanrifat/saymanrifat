import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  work: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/work' }),
    schema: z.object({
      title: z.string(),
      summary: z.string(),
      stack: z.array(z.string()),
      order: z.number(),
      kind: z.string(),
      note: z.string(),
    }),
  }),
  writing: defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/writing' }),
    schema: z.object({
      title: z.string(),
      excerpt: z.string(),
      date: z.iso.date(),
      updated: z.iso.date().optional(),
      tags: z.array(z.string()),
    }),
  }),
};
