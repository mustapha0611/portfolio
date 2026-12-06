/**
 * URL-safe slug used for the generated project case-study pages.
 * Keep this in sync with scripts/prerender.mjs (it imports this file).
 */
export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Prefer a stable, editor-managed Sanity slug (`slug.current`), and fall back
 * to the project title so builds keep working before the Studio schema change
 * is deployed.
 */
export function projectSlug(project) {
  const raw = project?.slug
  const value = typeof raw === 'string' ? raw : raw?.current
  return slugify(value) || slugify(project?.title)
}
