import { projects, writing, visuals } from "#site/content";

const byOrder = (
  a: { order: number; title: string },
  b: { order: number; title: string },
) => a.order - b.order || a.title.localeCompare(b.title, "pt-BR");

const byDateDesc = (
  a: { date: string; title: string },
  b: { date: string; title: string },
) =>
  new Date(b.date).getTime() - new Date(a.date).getTime() ||
  a.title.localeCompare(b.title, "pt-BR");

export const orderedProjects = [...projects].sort(byOrder);

export const orderedWriting = [...writing].sort(byDateDesc);

export const orderedVisuals = [...visuals].sort(byOrder);

export const featuredProjects = orderedProjects.filter((project) => project.featured);

export const featuredWriting = orderedWriting.filter((article) => article.featured);

export const featuredVisuals = orderedVisuals.filter((visual) => visual.featured);
