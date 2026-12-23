import { defineCollection, z } from 'astro:content';

const courses = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    color: z.string().optional(),
    category: z.string(),
    // available: listed and open. coming-soon: listed as a locked card, no course page.
    // unlisted: open to anyone with the link (for testers), but kept out of the
    // catalog, search, and the continue-learning index, and marked noindex.
    status: z.enum(['available', 'coming-soon', 'unlisted']).default('coming-soon'),
    order: z.number(),
    audience: z.string().optional(),
  }),
});

const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    module: z.number(),
    moduleTitle: z.string(),
    lesson: z.number(),
    duration: z.string().optional(),
    youtubeId: z.string().optional(),
  }),
});

export const collections = { courses, lessons };
