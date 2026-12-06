#!/usr/bin/env node
/**
 * Build-time prerender for the single-page portfolio.
 *
 * Fetches the same Sanity content the app renders and injects a semantic HTML
 * shell into #app. Crawlers (and users without JS) get the real copy, while Vue
 * still mounts over it and takes over for interactive visitors.
 *
 * Runs automatically after `vite build` (see package.json).
 */
import { createClient } from '@sanity/client'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')
const projectId = process.env.VITE_SANITY_PROJECT_ID || '1yypocpy'
const dataset = process.env.VITE_SANITY_DATASET || 'production'

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: true,
})

const queries = {
  profile: `*[_type == "profile"][0] {
    name, title, bio, email, socials, tagline, heroBlurb, roles,
    rolesLabel, creator, degree, year, contactBlurb
  }`,
  projects: `*[_type == "project"] | order(order asc) {
    _id, title, description, category, indexLabel, architecture, focus,
    "tags": tags[]->name, link, github
  }`,
  experience: `*[_type == "experience"] | order(order asc) {
    _id, role, company, location, period, highlights, highlightsMobile
  }`,
  skills: `*[_type == "skill"] | order(order asc) { _id, name, category }`,
}

const fallback = {
  profile: {
    name: 'Sunusi Almustapha',
    title: 'Frontend Engineer',
    tagline: 'shipping fast, structured web products.',
    heroBlurb:
      "I'm Sunusi Almustapha — building end-to-end interfaces, fullstack systems, and agentic AI workflows while creating technical content for developers.",
    bio: 'Computer Science graduate from Ahmadu Bello University shipping full-stack government platforms and high-converting web products with Angular, Spring Boot, and Vue.js.\n\nFrom owning end-to-end procurement and licensing modules (NSIA PVMS, NCC) and leading SQLi/XSS security remediation to crafting SEO-first landing pages and admin dashboards, I pair clean UI engineering with reliable backend architecture.',
    email: 'mustaphasunusi5@gmail.com',
    roles: ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer'],
    degree: 'B.Sc. Computer Science',
    year: '2026',
    contactBlurb:
      'Hiring for a frontend engineering team or scoping a freelance product build? Send a note or reach out directly.',
    socials: {
      github: 'https://github.com/mustapha0611',
      linkedin: 'https://www.linkedin.com/in/almustapha-sunusi/',
      twitter: 'https://twitter.com/mustaphams007',
    },
  },
  projects: [
    {
      title: 'TCMP',
      category: 'Angular',
      description:
        'Centralized training and certificate management portal for course enrollment, progress monitoring, and credential verification.',
      tags: ['Angular Material', 'SCSS', 'TypeScript'],
      link: 'https://drive.google.com/file/d/144bcbM5DC8xTgZpuwYc64NzgOG4UUc_n/view',
      github: 'https://github.com/mustapha0611/',
    },
    {
      title: 'Arb Hunt',
      category: 'Vue',
      description:
        'Real-time arbitrage discovery platform scanning markets to surface profitable price spreads across exchanges.',
      tags: ['Vue.js', 'TypeScript', 'Node.js'],
      link: 'https://drive.google.com/file/d/1GSbHtZ4gHlchphN1K2QetVOkTQl5Ywaf/view',
      github: 'https://github.com/mustapha0611/',
    },
    {
      title: 'Airdrop Tracker',
      category: 'Vue',
      description:
        'Task and opportunity tracker managing crypto airdrops in real time with Supabase authentication and live syncing.',
      tags: ['Vue.js', 'TypeScript', 'Supabase'],
      link: 'https://airdrops-tracker.netlify.app/',
      github: 'https://github.com/mustapha0611/airdrop-tracker',
    },
    {
      title: 'UX Designer Portfolio',
      category: 'Vue',
      description:
        'Responsive portfolio website for a UI/UX designer built for visual clarity, smooth transitions, and fast load times.',
      tags: ['Vue.js', 'Tailwind CSS'],
      link: 'https://uxnuhuman.netlify.app/',
      github: 'https://github.com/mustapha0611/uxnuhuman',
    },
    {
      title: 'Halalend',
      category: 'Vue',
      description:
        'Zero-interest crypto lending platform focused on ethical finance, transparent loan structures, and dashboard clarity.',
      tags: ['Vue.js', 'Tailwind CSS'],
      link: 'https://halalend.netlify.app/',
      github: 'https://github.com/mustapha0611/halal-lend',
    },
    {
      title: 'Foodlie',
      category: 'Vue',
      description:
        'Food ordering web app built for quick meal discovery, real-time order tracking, and a friction-free checkout flow.',
      tags: ['Vue.js', 'Tailwind CSS'],
      link: 'https://foodliev3.netlify.app/',
      github: 'https://github.com/mustapha0611',
    },
  ],
  experience: [
    {
      role: 'Software Engineer',
      company: 'Encentral Solutions',
      location: 'Remote',
      period: 'AUG 2025 — PRESENT',
      highlights: [
        'Shipped Angular + Spring Boot features across 5 government platforms (NSIA PVMS, NSIA Procurement, NCC Procurement, NCC Licensing, Tamsy) with 220+ commits.',
        'Owned NSIA PVMS core modules end-to-end (bid security, evaluation versioning, vendor onboarding) and drove a 20-phase UAT quality campaign.',
        'Led SQLi/XSS security remediation across 3 platforms and built the TCMP frontend, cutting manual certification workflows by ~70%.',
      ],
    },
    {
      role: 'Frontend Developer',
      company: 'Qt solution services',
      location: 'Remote',
      period: 'JAN 2023 — MAR 2025',
      highlights: [
        'Delivered responsive, AOS.js-animated landing pages for WeQuickPay, goolvibes, and Cabby in close UI/UX collaboration.',
        'Built admin dashboards for WeQuickPay and Foodlify alongside backend and design teams.',
        'Implemented semantic HTML to boost search engine visibility by 70% and refined UI from performance metrics.',
      ],
    },
  ],
  skills: [
    { name: 'Angular', category: 'frameworks' },
    { name: 'Spring Boot', category: 'frameworks' },
    { name: 'Vue.js', category: 'frameworks' },
    { name: 'React', category: 'frameworks' },
    { name: 'Node.js', category: 'frameworks' },
    { name: 'RxJS', category: 'frameworks' },
    { name: 'TypeScript', category: 'languages' },
    { name: 'Java', category: 'languages' },
    { name: 'JavaScript', category: 'languages' },
    { name: 'Tailwind CSS', category: 'languages' },
    { name: 'Angular Material', category: 'languages' },
    { name: 'SCSS', category: 'languages' },
    { name: 'AOS.js', category: 'languages' },
    { name: 'PostgreSQL', category: 'infra' },
    { name: 'Supabase', category: 'infra' },
    { name: 'Security & Auth', category: 'infra' },
    { name: 'E2E Testing', category: 'infra' },
    { name: 'Pinia & Vuex', category: 'infra' },
    { name: 'Docker', category: 'infra' },
  ],
}

const escapeMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => escapeMap[char])

function safeUrl(value) {
  if (!value) return ''
  const url = String(value)
  return /^(https?:\/\/|mailto:)/i.test(url) ? esc(url) : ''
}

async function load(key) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const data = await client.fetch(queries[key])
      if (data && (!Array.isArray(data) || data.length)) return data
    } catch (error) {
      console.warn(`[prerender] ${key} attempt ${attempt} failed: ${error.message}`)
    }
    await new Promise((resolveDelay) => setTimeout(resolveDelay, 700 * attempt))
  }
  return null
}

function socialLinks(profile) {
  const labels = { github: 'GitHub', linkedin: 'LinkedIn', twitter: 'X (Twitter)' }
  return Object.entries(profile.socials || {})
    .map(([key, url]) => {
      const href = safeUrl(url)
      return href ? `<li><a href="${href}">${esc(labels[key] || key)}</a></li>` : ''
    })
    .filter(Boolean)
    .join('')
}

function projectList(projects) {
  return projects
    .map((project) => {
      const tags = Array.isArray(project.tags) && project.tags.length
        ? `<p>Tech: ${esc(project.tags.join(', '))}</p>`
        : ''
      const live = safeUrl(project.link)
      const code = safeUrl(project.github)
      const links = [live ? `<a href="${live}">Live project</a>` : '', code ? `<a href="${code}">GitHub</a>` : '']
        .filter(Boolean)
        .join(' · ')

      return `<li>
        <article>
          <h3>${esc(project.title)}</h3>
          <p>${esc(project.description)}</p>
          <p>Category: ${esc(project.category || 'Project')}</p>
          ${tags}
          ${links ? `<p>${links}</p>` : ''}
        </article>
      </li>`
    })
    .join('\n')
}

function experienceList(experience) {
  return experience
    .map((item) => {
      const place = [item.company, item.location].filter(Boolean).join(' · ')
      const highlights = (item.highlights || [])
        .map((highlight) => `<li>${esc(highlight)}</li>`)
        .join('')

      return `<article>
        <h3>${esc(item.role)}</h3>
        <p>${esc(place)}${place && item.period ? ' — ' : ''}${esc(item.period)}</p>
        ${highlights ? `<ul>${highlights}</ul>` : ''}
      </article>`
    })
    .join('\n')
}

function skillGroups(skills) {
  const labels = [
    { key: 'frameworks', label: 'Frameworks & runtime' },
    { key: 'languages', label: 'Languages & UI' },
    { key: 'infra', label: 'Data, security & infra' },
  ]
  const known = new Set(labels.map((group) => group.key))
  const groups = labels
    .map((group) => ({
      label: group.label,
      items: skills
        .filter((skill) => (skill.category || '').toLowerCase() === group.key)
        .map((skill) => skill.name),
    }))
    .filter((group) => group.items.length)

  const other = skills
    .filter((skill) => !known.has((skill.category || '').toLowerCase()))
    .map((skill) => skill.name)

  if (other.length) groups.push({ label: 'Other', items: other })

  return groups
    .map(
      (group) =>
        `<p><strong>${esc(group.label)}:</strong> ${esc(group.items.join(', '))}</p>`,
    )
    .join('')
}

function buildShell({ profile, projects, experience, skills }) {
  const roles = Array.isArray(profile.roles) && profile.roles.length
    ? profile.roles
    : fallback.profile.roles
  const bio = (profile.bio || fallback.profile.bio)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
  const email = safeUrl(`mailto:${profile.email || fallback.profile.email}`)
  const socials = socialLinks(profile)

  return `
    <header>
      <p><strong>${esc(profile.name)}</strong> — ${esc(profile.title)}</p>
      <nav aria-label="Primary">
        <a href="#projects">Projects</a> ·
        <a href="#experience">Experience</a> ·
        <a href="#about">About</a> ·
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main id="top">
      <section aria-labelledby="prerender-hero">
        <h1 id="prerender-hero">
          ${esc(roles[0])}
          <span>${esc(profile.tagline)}</span>
        </h1>
        <p>${esc(profile.heroBlurb)}</p>
        <p>Roles: ${esc(roles.join(', '))}</p>
        <p><a href="#projects">View work</a>${email ? ` · <a href="${email}">Email ${esc(profile.name)}</a>` : ''}</p>
        ${socials ? `<ul>${socials}</ul>` : ''}
      </section>

      <section id="projects">
        <h2>Selected work</h2>
        <p>Frontend, fullstack, and product engineering projects across government platforms, fintech, developer tooling, and commerce.</p>
        <ul>${projectList(projects)}</ul>
      </section>

      <section id="experience">
        <h2>Experience</h2>
        <p>Full-stack government platforms, security remediation, and high-converting frontend products.</p>
        ${experienceList(experience)}
      </section>

      <section id="about">
        <h2>About</h2>
        ${bio.map((paragraph) => `<p>${esc(paragraph)}</p>`).join('\n')}
        <p><strong>Education:</strong> ${esc(profile.degree || fallback.profile.degree)} — Ahmadu Bello University</p>
        <h3>Tech stack</h3>
        ${skillGroups(skills)}
      </section>

      <section id="contact">
        <h2>Let's work together</h2>
        <p>${esc(profile.contactBlurb || fallback.profile.contactBlurb)}</p>
        ${email ? `<p><a href="${email}">${esc(profile.email || fallback.profile.email)}</a></p>` : ''}
        ${socials ? `<ul>${socials}</ul>` : ''}
      </section>
    </main>
    <footer>
      <p>© ${esc(profile.year || new Date().getFullYear())} ${esc(profile.name)}. Frontend &amp; fullstack engineer.</p>
    </footer>
  `.trim()
}

async function main() {
  const [profileData, projectsData, experienceData, skillsData] = await Promise.all([
    load('profile'),
    load('projects'),
    load('experience'),
    load('skills'),
  ])

  const content = {
    profile: profileData || fallback.profile,
    projects: projectsData || fallback.projects,
    experience: experienceData || fallback.experience,
    skills: skillsData || fallback.skills,
  }

  const indexPath = resolve(dist, 'index.html')
  const html = await readFile(indexPath, 'utf8')
  const marker = '<div id="app"></div>'

  if (!html.includes(marker)) {
    console.warn('[prerender] #app marker not found; skipping injection')
    return
  }

  const shell = buildShell(content)
  await writeFile(indexPath, html.replace(marker, `<div id="app">${shell}</div>`), 'utf8')

  // Keep the sitemap fresh on every build.
  const today = new Date().toISOString().slice(0, 10)
  try {
    const sitemapPath = resolve(dist, 'sitemap.xml')
    const xml = await readFile(sitemapPath, 'utf8')
    await writeFile(
      sitemapPath,
      xml.replace(/<lastmod>.*?<\/lastmod>/, `<lastmod>${today}</lastmod>`),
      'utf8',
    )
  } catch (error) {
    console.warn(`[prerender] sitemap update skipped: ${error.message}`)
  }

  const source = profileData ? 'Sanity' : 'fallback'
  console.log(
    `[prerender] injected ${content.projects.length} projects, ${content.experience.length} roles, ${content.skills.length} skills from ${source}; sitemap lastmod ${today}`,
  )
}

main().catch((error) => {
  console.error('[prerender] failed:', error)
  process.exitCode = 1
})
