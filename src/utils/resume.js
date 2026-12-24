export const DEFAULT_RESUME_URL = '/resume.pdf'

/**
 * Build the resume download link attributes from the Sanity profile.
 *
 * Local files under /public ship with a download attribute so visitors save
 * the PDF instead of opening it inline. Remote URLs (e.g. Google Drive) open
 * in a new tab because browsers ignore `download` across origins.
 */
export function getResumeLink(profile) {
  const name = (profile?.name || 'Sunusi Almustapha').trim()
  const fileName = `${name.replace(/\s+/g, '-')}-Resume.pdf`
  const href = profile?.resumeUrl || DEFAULT_RESUME_URL
  const external = /^https?:\/\//i.test(href)

  return {
    href,
    download: external ? undefined : fileName,
    target: external ? '_blank' : undefined,
    rel: external ? 'noopener noreferrer' : undefined,
  }
}
