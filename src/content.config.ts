import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The app's guide, <language>/<page>.md, copied by npm run guide:sync: never edited here.
const guide = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/guide' }),
  schema: z.object({ title: z.string().min(1), order: z.number() }),
});

// Learn: one real case per file, told in steps with a picture of the app each. Its video, if there is one, is found by
// the file's name (src/lib/media.ts). The body is "Good to know".
const learn = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/learn' }),
  schema: z.object({
    order: z.number(),
    title: z.string().min(1).max(60),
    /** What the reader would say, in their words. */
    need: z.string().min(1),
    summary: z.string().min(1).max(200),
    /** Ids of src/lib/features.ts. */
    features: z.array(z.string()).min(1),
    /** The step whose picture stands for the case on /learn/, counted from 0. */
    card: z.number().int().min(0).default(0),
    /** `focus`: where the picture is cropped around when small, from its left (0) to its right (100). */
    steps: z.array(z.object({ title: z.string(), text: z.string(), shot: z.string(), alt: z.string(), focus: z.number().min(0).max(100) })).min(2),
  }),
});

export const collections = { guide, learn };
