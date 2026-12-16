import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(10).max(110),
    description: z.string().min(50).max(165),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum([
      'Pendidikan & KSSR',
      'Keibubapaan Digital',
      'Teknologi & Syarikat',
    ]),
    tags: z.array(z.string()).default([]),
    canonicalUrl: z.string().url().optional(),
    quickAnswer: z.string().min(40).max(380),
    draft: z.boolean().default(false),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { blog };
