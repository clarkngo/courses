// Client-side pathway progress, computed from the existing lesson progress in
// localStorage (see progress.ts). Markup contract:
//
//   [data-pathway-lessons="a/l1 a/l2 …"]   a pathway card or hero; its required lessons
//     [data-pathway-progress]              hidden until any of those lessons is opened
//     [data-pathway-bar] / [data-pathway-label]
//
//   [data-step-lessons="a/l1 a/l2 …"]      one course step on a pathway page
//     gets data-state="not-started" | "in-progress" | "complete"
//     [data-step-bar] / [data-step-label]
//
//   #pathway-cta[data-pathway-steps]       "Start / Continue" button; JSON of required steps
import { getProgress, resumeLesson } from './progress';

type CtaStep = { course: string; title: string; lessons: { slug: string; title: string; href: string }[] };

const slugsOf = (el: HTMLElement, key: string) => (el.dataset[key] ?? '').split(' ').filter(Boolean);

export function refreshPathwayUI(root: ParentNode = document) {
  const progress = getProgress();
  const count = (slugs: string[]) => ({
    done: slugs.filter(s => progress[s] === 'complete').length,
    started: slugs.some(s => progress[s]),
    total: slugs.length,
  });

  root.querySelectorAll<HTMLElement>('[data-pathway-lessons]').forEach(el => {
    const { done, started, total } = count(slugsOf(el, 'pathwayLessons'));
    const pct = total ? Math.round((done / total) * 100) : 0;
    el.querySelectorAll<HTMLElement>('[data-pathway-progress]').forEach(p => { p.hidden = !started; });
    el.querySelectorAll<HTMLElement>('[data-pathway-bar]').forEach(b => { b.style.width = `${pct}%`; });
    el.querySelectorAll<HTMLElement>('[data-pathway-label]').forEach(l => {
      l.textContent = l.dataset.pathwayLabel === 'lessons'
        ? `${pct}% of required lessons done`
        : pct === 100 ? 'Path complete' : `${pct}% complete`;
    });
  });

  root.querySelectorAll<HTMLElement>('[data-step-lessons]').forEach(el => {
    const { done, started, total } = count(slugsOf(el, 'stepLessons'));
    const state = done === total ? 'complete' : started ? 'in-progress' : 'not-started';
    el.dataset.state = state;
    el.querySelectorAll<HTMLElement>('[data-step-bar]').forEach(b => {
      b.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
    });
    el.querySelectorAll<HTMLElement>('[data-step-label]').forEach(l => {
      l.textContent = state === 'complete' ? `Complete · ${total} lessons`
        : state === 'in-progress' ? `${done} of ${total} lessons done`
        : `${total} lessons`;
    });
  });

  // Required-course tally in a pathway hero ("2 of 4 courses complete").
  root.querySelectorAll<HTMLElement>('[data-pathway-courses-label]').forEach(l => {
    const steps = [...document.querySelectorAll<HTMLElement>('[data-step-lessons][data-required]')];
    const done = steps.filter(s => s.dataset.state === 'complete').length;
    l.textContent = `${done} of ${steps.length} courses complete`;
  });

  const cta = document.getElementById('pathway-cta') as HTMLAnchorElement | null;
  if (cta?.dataset.pathwaySteps) {
    const steps: CtaStep[] = JSON.parse(cta.dataset.pathwaySteps);
    const label = cta.querySelector('[data-cta-label]')!;
    const sub = cta.querySelector('[data-cta-sub]')!;
    const anyStarted = steps.some(s => s.lessons.some(l => progress[l.slug]));
    // The first required course that isn't finished, resumed where the learner left off.
    const step = steps.find(s => s.lessons.some(l => progress[l.slug] !== 'complete'));
    if (!step) {
      cta.href = cta.dataset.startHref!;
      label.textContent = 'Path complete: review from the start';
      sub.textContent = '';
      return;
    }
    const resumeSlug = resumeLesson(step.course, step.lessons.map(l => l.slug));
    const lesson = step.lessons.find(l => l.slug === resumeSlug) ?? step.lessons[0];
    cta.href = lesson.href;
    label.textContent = anyStarted ? `Continue: ${lesson.title}` : 'Start the path';
    sub.textContent = anyStarted ? step.title : `First up: ${step.title}`;
  }
}
