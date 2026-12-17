import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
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
