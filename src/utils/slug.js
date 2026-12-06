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
