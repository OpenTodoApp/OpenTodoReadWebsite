// The blog (as OpenTodo's website): one folder per post, src/content/blog/<slug>/index.md, images beside it.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { AUTHORS } from './lib/site';

const blog = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/blog', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1).max(300),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.enum(Object.keys(AUTHORS) as [string, ...string[]]),
    category: z.enum(['news', 'releases', 'development', 'ideas']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
