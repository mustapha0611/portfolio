import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

// Sanity project is pinned (not env-driven) so Netlify builds always read the
// account-owned project. Dataset stays env-overridable for local experiments.
export const config = {
  projectId: 'tnjwj65s',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: true
}

export const client = createClient(config)

const builder = createImageUrlBuilder(client)

export function urlFor(source) {
  return builder.image(source)
}

export async function getProjects() {
  return await client.fetch(`*[_type == "project"] | order(order asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    category,
    indexLabel,
    architecture,
    focus,
    "tags": tags[]->name,
    "imageUrl": mainImage.asset->url,
    link,
    github,
    role,
    outcome
  }`)
}

export async function getSkills() {
  return await client.fetch(`*[_type == "skill"] | order(order asc) {
    _id,
    name,
    category
  }`)
}

export async function getExperience() {
  return await client.fetch(`*[_type == "experience"] | order(order asc) {
    _id,
    role,
    company,
    location,
    period,
    highlights,
    highlightsMobile
  }`)
}

export async function getProfile() {
  return await client.fetch(`*[_type == "profile"][0] {
    name,
    shortName,
    title,
    bio,
    email,
    socials,
    tagline,
    heroHeadline,
    heroBlurb,
    heroIntro,
    roles,
    rolesLabel,
    focus,
    creator,
    creatorUrl,
    degree,
    year,
    contactBlurb,
    resumeUrl
  }`)
}
