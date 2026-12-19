import { getCollection, type CollectionEntry } from 'astro:content';

export async function getPublishedProjects(): Promise<CollectionEntry<'projects'>[]> {
  return getCollection('projects', ({ data }) => !data.draft);
}

export async function getFeaturedProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getPublishedProjects();
  return projects.filter(({ data }) => data.featured);
}

/** Newest first; undated entries last, with stable ID ordering for equal dates. */
export function sortArticlesByDate(
  articles: readonly CollectionEntry<'writing'>[],
): CollectionEntry<'writing'>[] {
  return [...articles].sort((a, b) => {
    const aTime = a.data.publishedAt?.getTime() ?? -Infinity;
    const bTime = b.data.publishedAt?.getTime() ?? -Infinity;
    if (aTime !== bTime) return aTime > bTime ? -1 : 1;
    return a.id.localeCompare(b.id);
  });
}

/** Public URL of a my space post: /my-space/<section>/<id>/ */
export function articleHref(article: CollectionEntry<'writing'>): string {
  return `/my-space/${article.data.section}/${article.id}/`;
}

/** Writing entries visible in this build: drafts in dev for preview, never in production. */
export async function getVisibleWriting(): Promise<CollectionEntry<'writing'>[]> {
  const articles = await getCollection('writing', ({ data }) => (import.meta.env.DEV ? true : !data.draft));
  return sortArticlesByDate(articles);
}

export async function getPublishedWriting(): Promise<CollectionEntry<'writing'>[]> {
  const articles = await getCollection('writing', ({ data }) => !data.draft);
  return sortArticlesByDate(articles);
}

export const projectCategories = ['data', 'tools', 'learning'] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/** Public URL of a project page: /projects/<id>/ */
export function projectHref(project: CollectionEntry<'projects'>): string {
  return `/projects/${project.id}/`;
}

/** Public URL of a project category filter: /projects/category/<category>/ */
export function projectCategoryHref(category: ProjectCategory): string {
  return `/projects/category/${category}/`;
}

/**
 * Projects visible in this build: drafts in dev for preview, never in production.
 * The schema fixture is never listed. Featured first, then by title.
 */
export async function getVisibleProjects(): Promise<CollectionEntry<'projects'>[]> {
  const projects = await getCollection('projects', ({ id, data }) =>
    id !== 'example-project' && (import.meta.env.DEV ? true : !data.draft),
  );
  return projects.sort(
    (a, b) => Number(b.data.featured) - Number(a.data.featured) || a.data.title.localeCompare(b.data.title),
  );
}
