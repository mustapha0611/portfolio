import { createClient } from '@sanity/client'
import { createImageUrlBuilder } from '@sanity/image-url'

export const config = {
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'your-project-id',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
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
    github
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
    title,
    bio,
    email,
    socials,
    tagline,
    heroBlurb,
    roles,
    rolesLabel,
    creator,
    degree,
    year,
    contactBlurb
  }`)
}
