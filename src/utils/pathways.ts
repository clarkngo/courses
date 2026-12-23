import { getCollection, type CollectionEntry } from 'astro:content';

// Build-time helpers that resolve each pathway's steps to real courses and
// their ordered lessons. Pathway progress is read client-side from the same
// lesson slugs the course pages use, so nothing extra is ever stored.

export type PathwayLesson = { slug: string; title: string; href: string };
export type PathwayStep = {
  course: CollectionEntry<'courses'>;
  optional: boolean;
  note?: string;
  href: string;
  lessons: PathwayLesson[];
};
export type ResolvedPathway = {
  entry: CollectionEntry<'pathways'>;
  href: string;
  steps: PathwayStep[];
  required: PathwayStep[];
  optional: PathwayStep[];
  /** Lesson slugs of the required steps: what "finishing the path" means. */
  requiredLessonSlugs: string[];
};

let cache: Promise<ResolvedPathway[]> | null = null;

/** Available pathways in display order, with steps resolved. Steps whose course
 *  isn't available (or has no lessons yet) are left out rather than linking to a 404. */
export function getPathways(): Promise<ResolvedPathway[]> {
  cache ??= load();
  return cache;
}

async function load(): Promise<ResolvedPathway[]> {
  const base = import.meta.env.BASE_URL;
  const [pathways, courses, lessons] = await Promise.all([
    getCollection('pathways'),
    getCollection('courses'),
    getCollection('lessons'),
  ]);
  const courseBySlug = new Map(courses.map(c => [c.slug, c]));

  const lessonsFor = (courseSlug: string): PathwayLesson[] => lessons
    .filter(l => l.slug.startsWith(courseSlug + '/'))
    .sort((a, b) => a.data.module - b.data.module || a.data.lesson - b.data.lesson)
    .map(l => ({
      slug: l.slug,
      title: l.data.title,
      href: `${base}${courseSlug}/lessons/${l.slug.slice(courseSlug.length + 1)}`,
    }));

  return pathways
    .filter(p => p.data.status === 'available')
    .sort((a, b) => a.data.order - b.data.order)
    .map(entry => {
      const steps = entry.data.steps.flatMap(step => {
        // Astro hands back the reference as { slug } or { id } depending on how
        // the collection was loaded; both hold the course slug here.
        const ref = step.course as { slug?: string; id?: string };
        const courseSlug = (ref.slug ?? ref.id ?? '').replace(/\.mdx?$/, '');
        const course = courseBySlug.get(courseSlug);
        // reference() doesn't always check legacy collections, so fail the build here.
        if (!course) throw new Error(`Pathway "${entry.slug}" lists unknown course "${courseSlug}".`);
        if (course.data.status !== 'available') return [];
        const courseLessons = lessonsFor(course.slug);
        if (courseLessons.length === 0) return [];
        return [{
          course,
          optional: step.optional,
          note: step.note,
          href: `${base}${course.slug}/`,
          lessons: courseLessons,
        }];
      });
      const required = steps.filter(s => !s.optional);
      return {
        entry,
        href: `${base}pathways/${entry.slug}/`,
        steps,
        required,
        optional: steps.filter(s => s.optional),
        requiredLessonSlugs: required.flatMap(s => s.lessons.map(l => l.slug)),
      };
    })
    .filter(p => p.required.length > 0);
}

/** Every pathway a course appears in, with its 1-based position and the step after it. */
export async function pathwaysForCourse(courseSlug: string) {
  return (await getPathways()).flatMap(pathway => {
    const index = pathway.steps.findIndex(s => s.course.slug === courseSlug);
    if (index === -1) return [];
    return [{
      pathway,
      position: index + 1,
      total: pathway.steps.length,
      step: pathway.steps[index],
      next: pathway.steps[index + 1] as PathwayStep | undefined,
    }];
  });
}
