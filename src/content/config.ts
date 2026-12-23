import { defineCollection, reference, z } from 'astro:content';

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

// A pathway is a curated, ordered run of existing courses toward a goal.
// Progress comes from the courses' own lesson progress; nothing extra is stored.
const pathways = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
    color: z.string(),
    audience: z.string(),
    // Same meaning as on courses; coming-soon and unlisted pathways get no page.
    status: z.enum(['available', 'coming-soon', 'unlisted']).default('available'),
    order: z.number(),
    steps: z.array(z.object({
      // A slug that doesn't match a course fails the build.
      course: reference('courses'),
      // Shown in the path, but not counted toward finishing it.
      optional: z.boolean().default(false),
      // One line on why this step is here.
      note: z.string().optional(),
    })).min(2),
  }),
});

export const collections = { courses, lessons, pathways };
