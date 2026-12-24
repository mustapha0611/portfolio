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
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { projectSlug } from '../src/utils/slug.js'

const dist = resolve(process.cwd(), 'dist')
const siteUrl = 'https://dev-musteey.com.ng'
const siteRole = 'Frontend, Fullstack & AI Engineer'

const services = [
  {
    price: 'From ₦200,000',
    title: 'Web Application Development',
    description:
      'Modern, responsive web applications that help businesses streamline operations, manage information, and deliver seamless user experiences.',
    deliverables: [
      'Custom dashboards & admin portals',
      'Responsive business websites & web apps',
      'API integration & database-backed workflows',
    ],
    tags: ['React', 'Angular', 'Vue', 'TypeScript', 'Node.js', 'PostgreSQL'],
    cta: 'Request a Build',
  },
  {
    price: 'From ₦300,000',
    title: 'AI Solutions & Integration',
    description:
      'Practical AI capabilities integrated into web applications to automate repetitive work, improve customer support, and unlock smarter workflows.',
    deliverables: [
      'AI-powered chat & support assistants',
      'Workflow automation & smart document processing',
      'LLM & API integrations tailored to your product',
    ],
    tags: ['OpenAI / LLM APIs', 'TypeScript', 'Node.js', 'Supabase', 'Prompt Workflows'],
    cta: 'Explore AI Integration',
  },
  {
    price: 'From ₦60,000/month',
    title: 'Application Maintenance & Support',
    description:
      'Ongoing technical support, performance optimization, and feature updates to keep existing web applications fast, secure, and reliable.',
    deliverables: [
      'Bug fixes & UI/UX refinements',
      'Performance, security & dependency updates',
      'Ongoing feature enhancements & monitoring',
    ],
    tags: ['Angular', 'React', 'Vue', 'E2E Testing', 'Docker', 'Security & Auth'],
    cta: 'Book Monthly Support',
  },
]
const projectId = 'tnjwj65s'
const dataset = process.env.VITE_SANITY_DATASET || 'production'

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  useCdn: true,
})

const queries = {
  profile: `*[_type == "profile"][0] {
    name, shortName, title, bio, email, socials, tagline, heroHeadline, heroBlurb, heroIntro, roles,
    rolesLabel, focus, creator, creatorUrl, degree, year, contactBlurb, resumeUrl
  }`,
  projects: `*[_type == "project"] | order(order asc) {
    _id, title, "slug": slug.current, description, category, indexLabel, architecture, focus, role, outcome,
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
    shortName: 'Mustapha',
    title: 'Frontend Engineer',
    heroHeadline: "I build things for the web and explore what's possible with AI.",
    tagline: 'shipping fast, structured web products.',
    heroBlurb:
      "I'm Mustapha, a Software Engineer passionate about building useful digital products, solving problems and exploring better ways to create software.",
    heroIntro:
      'a Software Engineer passionate about building useful digital products, solving problems and exploring better ways to create software.',
    bio: "I'm a Software Engineer who enjoys building things, learning how systems work and finding practical solutions to problems. My work has taken me through enterprise software development, frontend engineering and, more recently, applied AI.\n\nAfter studying Computer Science at Ahmadu Bello University, I've spent my time shipping full-stack government platforms (NSIA PVMS, NCC) with Angular and Spring Boot, hardening applications against security issues, and crafting fast Vue and React interfaces.",
    email: 'mustaphasunusi5@gmail.com',
    roles: ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer'],
    focus: 'Web Apps & Applied AI',
    creator: 'TikTok · Tech & Workflows',
    creatorUrl: 'https://www.tiktok.com/@musteey.dev',
    degree: 'B.Sc. Computer Science',
    year: '2026',
    contactBlurb:
      'Hiring for a frontend engineering team or scoping a freelance product build? Send a note or reach out directly.',
    resumeUrl: '/resume.pdf',
    socials: {
      github: 'https://github.com/mustapha0611',
      linkedin: 'https://www.linkedin.com/in/almustapha-sunusi/',
      twitter: 'https://twitter.com/mustaphams007',
      tiktok: 'https://www.tiktok.com/@musteey.dev',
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
  const labels = {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    twitter: 'X (Twitter)',
    tiktok: 'TikTok',
    instagram: 'Instagram',
  }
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
          <h3><a href="/projects/${projectSlug(project)}">${esc(project.title)}</a></h3>
          <p>${esc(project.description)}</p>
          <p>Category: ${esc(project.category || 'Project')}</p>
          ${project.role ? `<p>Role: ${esc(project.role)}</p>` : ''}
          ${project.outcome ? `<p>Outcome: ${esc(project.outcome)}</p>` : ''}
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
  const rawResume = String(
    profile.resumeUrl || fallback.profile.resumeUrl || '/resume.pdf',
  ).trim()
  const resumeUrl = /^(https?:\/\/|\/)/i.test(rawResume) ? esc(rawResume) : '/resume.pdf'

  return `
    <header>
      <p><strong>${esc(profile.name)}</strong> — ${esc(siteRole)}</p>
      <nav aria-label="Primary">
        <a href="#projects">Projects</a> ·
        <a href="#experience">Experience</a> ·
        <a href="#about">About</a> ·
        <a href="#services">Services</a> ·
        <a href="#contact">Contact</a>
      </nav>
    </header>
    <main id="top">
      <section aria-labelledby="prerender-hero">
        <h1 id="prerender-hero">
          ${esc(profile.heroHeadline || "I build things for the web and explore what's possible with AI.")}
        </h1>
        <p>I'm <strong>${esc(profile.shortName || 'Mustapha')}</strong>, ${esc(profile.heroIntro || profile.heroBlurb)}</p>
        <p>Roles: ${esc(roles.join(', '))}</p>
        <p><a href="#projects">Explore My Work</a> · <a href="#contact">Let's Connect</a> · <a href="${resumeUrl}">Download Resume</a>${email ? ` · <a href="${email}">Email ${esc(profile.name)}</a>` : ''}</p>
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

      <section id="services">
        <p>Working Together</p>
        <h2>How I Can Help You Build Better Software.</h2>
        <p>From modern web applications to practical AI-powered solutions, I help businesses turn ideas into reliable digital products.</p>
        ${services
          .map(
            (service) => `<article>
          <h3>${esc(service.title)}</h3>
          <p>${esc(service.description)}</p>
          <p>${esc(service.price)}</p>
          <ul>${service.deliverables.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
          <p>Tech: ${esc(service.tags.join(', '))}</p>
          <p><a href="#contact">${esc(service.cta)}</a></p>
        </article>`,
          )
          .join('\n')}
        <p>Final pricing depends on scope, integrations, and delivery timeline. Reach out for a tailored estimate.</p>
      </section>

      <section id="contact">
        <h2>Let's work together</h2>
        <p>${esc(profile.contactBlurb || fallback.profile.contactBlurb)}</p>
        ${email ? `<p><a href="${email}">${esc(profile.email || fallback.profile.email)}</a></p>` : ''}
        <p><a href="${resumeUrl}">Download Resume</a></p>
        ${socials ? `<ul>${socials}</ul>` : ''}
      </section>
    </main>
    <footer>
      <p>© ${esc(profile.year || new Date().getFullYear())} ${esc(profile.name)}. Frontend &amp; fullstack engineer.</p>
    </footer>
  `.trim()
}

function truncate(value, max) {
  const text = String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

const jsonLd = (value) => JSON.stringify(value).replace(/</g, '\\u003c')

function buildCaseStudyPage(project, allProjects, { cssHref, themeScript, profile }) {
  const slug = projectSlug(project)
  const canonical = `${siteUrl}/projects/${slug}`
  const title = `${project.title} — Case study | Sunusi Almustapha`
  const description = truncate(
    project.description || `A case study of ${project.title} by Sunusi Almustapha.`,
    155,
  )
  const category = project.category || 'Project'
  const tags = Array.isArray(project.tags) ? project.tags : []
  const live = safeUrl(project.link)
  const code = safeUrl(project.github)

  const index = allProjects.findIndex((item) => projectSlug(item) === slug)
  const related = []
  for (let offset = 1; offset < allProjects.length && related.length < 3; offset += 1) {
    const item = allProjects[((index >= 0 ? index : 0) + offset) % allProjects.length]
    if (item && projectSlug(item) !== slug) related.push(item)
  }

  const actions = [
    live ? `<a class="primary" href="${live}">View live project</a>` : '',
    code ? `<a class="secondary" href="${code}">View source</a>` : '',
  ]
    .filter(Boolean)
    .join('')

  const chips = tags.length
    ? `<ul class="chips">${tags.map((tag) => `<li>${esc(tag)}</li>`).join('')}</ul>`
    : ''

  const relatedList = related
    .map(
      (item) => `<li>
        <a href="/projects/${projectSlug(item)}">
          <strong>${esc(item.title)}</strong>
          <span>${esc(truncate(item.description, 120))}</span>
        </a>
      </li>`,
    )
    .join('')

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${canonical}#work`,
        name: project.title,
        description: project.description || description,
        url: canonical,
        image: `${siteUrl}/og-image.png`,
        keywords: tags.join(', '),
        genre: category,
        creator: {
          '@type': 'Person',
          name: profile.name || 'Sunusi Almustapha',
          url: `${siteUrl}/`,
        },
        isPartOf: {
          '@type': 'WebSite',
          name: 'Sunusi Almustapha — Portfolio',
          url: `${siteUrl}/`,
        },
        ...(live ? { sameAs: project.link } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteUrl}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: canonical },
        ],
      },
    ],
  }

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="author" content="Sunusi Almustapha" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <link rel="canonical" href="${canonical}" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    ${cssHref ? `<link rel="stylesheet" href="${esc(cssHref)}" />` : ''}
    <meta name="theme-color" content="#fafafa" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />

    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="Sunusi Almustapha" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${siteUrl}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(project.title)} case study by Sunusi Almustapha" />
    <meta property="article:section" content="${esc(category)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(description)}" />
    <meta name="twitter:image" content="${siteUrl}/og-image.png" />
    <meta name="twitter:creator" content="@mustaphams007" />

    ${themeScript}
    <script type="application/ld+json">${jsonLd(data)}</script>
    <style>
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body {
        margin: 0;
        background: var(--c-surface);
        color: var(--c-on-surface);
        font-family: var(--font-body);
        -webkit-font-smoothing: antialiased;
      }
      a { color: inherit; }
      .wrap {
        width: 100%;
        max-width: 960px;
        margin: 0 auto;
        padding-left: 24px;
        padding-right: 24px;
      }
      .site-header { border-bottom: 1px solid var(--c-outline-variant); }
      .site-header .wrap {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-top: 16px;
        padding-bottom: 16px;
      }
      .brand {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        text-decoration: none;
        font-weight: 500;
      }
      .monogram {
        display: inline-flex;
        width: 34px;
        height: 34px;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        background: var(--c-primary);
        color: var(--c-on-primary);
        font-family: var(--font-label);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.06em;
      }
      .site-nav { display: flex; gap: 20px; }
      .site-nav a {
        font-family: var(--font-label);
        font-size: 11px;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        text-decoration: none;
        color: var(--c-on-surface-variant);
      }
      .site-nav a:hover { color: var(--c-on-surface); }
      main.wrap { padding-top: 48px; padding-bottom: 64px; }
      .crumbs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        font-family: var(--font-label);
        font-size: 11px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--c-outline);
      }
      .crumbs a { color: var(--c-on-surface-variant); text-decoration: none; }
      .crumbs a:hover { color: var(--c-on-surface); text-decoration: underline; }
      .kicker {
        margin-top: 40px;
        font-family: var(--font-label);
        font-size: 12px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--c-on-surface-variant);
      }
      h1 {
        margin: 12px 0 0;
        font-family: var(--font-display);
        font-size: clamp(40px, 8vw, 76px);
        line-height: 0.98;
        letter-spacing: -0.03em;
        font-weight: 700;
      }
      .lead {
        margin-top: 20px;
        max-width: 62ch;
        font-size: 18px;
        line-height: 1.6;
        color: var(--c-on-surface-variant);
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        margin-top: 28px;
      }
      .actions a {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 12px 22px;
        border-radius: 999px;
        text-decoration: none;
        font-weight: 500;
        font-size: 14px;
      }
      .actions a.primary { background: var(--c-primary); color: var(--c-on-primary); }
      .actions a.secondary { border: 1px solid var(--c-outline-variant); color: var(--c-on-surface); }
      .actions a:hover { opacity: 0.88; }
      section { margin-top: 56px; }
      h2 {
        margin: 0 0 16px;
        font-family: var(--font-headline);
        font-size: 28px;
        line-height: 1.15;
        letter-spacing: -0.02em;
        font-weight: 600;
      }
      section p {
        margin: 0 0 14px;
        max-width: 68ch;
        font-size: 16px;
        line-height: 1.7;
        color: var(--c-on-surface-variant);
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .chips li {
        padding: 6px 12px;
        border: 1px solid var(--c-outline-variant);
        border-radius: 4px;
        background: var(--c-surface-lowest);
        font-family: var(--font-label);
        font-size: 12px;
        color: var(--c-on-surface);
      }
      .cta {
        padding: 28px;
        border: 1px solid var(--c-outline-variant);
        border-radius: 8px;
        background: var(--c-surface-lowest);
      }
      .cta p { margin-bottom: 20px; }
      .cta .actions { margin-top: 0; }
      .more {
        display: grid;
        gap: 12px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .more a {
        display: block;
        padding: 20px;
        border: 1px solid var(--c-outline-variant);
        border-radius: 8px;
        background: var(--c-surface-lowest);
        text-decoration: none;
        transition: border-color 150ms ease;
      }
      .more a:hover { border-color: var(--c-on-surface); }
      .more strong {
        display: block;
        font-family: var(--font-headline);
        font-size: 20px;
        font-weight: 600;
      }
      .more span {
        display: block;
        margin-top: 6px;
        font-size: 14px;
        line-height: 1.5;
        color: var(--c-on-surface-variant);
      }
      .site-footer { border-top: 1px solid var(--c-outline-variant); }
      .site-footer .wrap {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 12px;
        padding-top: 24px;
        padding-bottom: 24px;
        font-size: 13px;
        color: var(--c-outline);
      }
      .site-footer a { color: var(--c-on-surface-variant); text-decoration: none; }
      .site-footer a:hover { text-decoration: underline; }
      .skip {
        position: absolute;
        left: -9999px;
        top: 0;
        padding: 12px 16px;
        background: var(--c-primary);
        color: var(--c-on-primary);
        z-index: 10;
      }
      .skip:focus { left: 12px; top: 12px; }
      @media (max-width: 640px) {
        .site-nav { display: none; }
        main.wrap { padding-top: 32px; }
        h1 { font-size: 40px; }
      }
    </style>
  </head>
  <body>
    <a class="skip" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap">
        <a class="brand" href="/"><span class="monogram">SA</span><span>Sunusi Almustapha</span></a>
        <nav class="site-nav" aria-label="Primary">
          <a href="/#projects">All projects</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>
      </div>
    </header>
    <main id="main" class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="/">Home</a><span>/</span><a href="/#projects">Projects</a><span>/</span><span aria-current="page">${esc(project.title)}</span>
      </nav>
      <p class="kicker">${esc(category)} · Case study</p>
      <h1>${esc(project.title)}</h1>
      <p class="lead">${esc(project.description || '')}</p>
      ${actions ? `<div class="actions">${actions}</div>` : ''}

      <section>
        <h2>Overview</h2>
        <p>${esc(project.title)} is part of my selected work. Below is a short breakdown of the problem it solves, how it is built, and the product decisions that shaped it.</p>
      </section>

      ${project.role ? `<section><h2>Role</h2><p>${esc(project.role)}</p></section>` : ''}
      ${project.architecture ? `<section><h2>Architecture</h2><p>${esc(project.architecture)}</p></section>` : ''}
      ${project.outcome ? `<section><h2>Outcome</h2><p>${esc(project.outcome)}</p></section>` : ''}
      ${!project.outcome && project.focus ? `<section><h2>Focus</h2><p>${esc(project.focus)}</p></section>` : ''}
      ${chips ? `<section><h2>Stack</h2>${chips}</section>` : ''}

      <section class="cta">
        <h2>Need a frontend engineer?</h2>
        <p>I build fast, structured web products with Vue, Angular, TypeScript, Spring Boot, and agentic AI workflows. If you are hiring or scoping a project, let's talk.</p>
        <div class="actions">
          <a class="primary" href="/#contact">Start a conversation</a>
          <a class="secondary" href="mailto:${esc(profile.email || 'mustaphasunusi5@gmail.com')}">Email me</a>
        </div>
      </section>

      ${relatedList ? `<section><h2>More case studies</h2><ul class="more">${relatedList}</ul></section>` : ''}
    </main>
    <footer class="site-footer">
      <div class="wrap">
        <p>© ${esc(profile.year || new Date().getFullYear())} Sunusi Almustapha. Frontend &amp; fullstack engineer.</p>
        <p><a href="/">Back to the portfolio</a></p>
      </div>
    </footer>
  </body>
</html>`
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

  const cssHref =
    /<link[^>]+rel="stylesheet"[^>]*href="([^"]+)"/.exec(html)?.[1] || ''
  const themeScript =
    /<script>\s*;\(function \(\) \{[\s\S]*?<\/script>/.exec(html)?.[0] ||
    `<script>try{var s=localStorage.getItem('portfolio-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}</script>`

  const shell = buildShell(content)
  await writeFile(indexPath, html.replace(marker, `<div id="app">${shell}</div>`), 'utf8')

  // Generate a static, indexable case-study page per project. Netlify serves
  // /projects/<slug> from /projects/<slug>.html via pretty URLs.
  const projectsDir = resolve(dist, 'projects')
  await mkdir(projectsDir, { recursive: true })
  const generated = []
  for (const project of content.projects) {
    const slug = projectSlug(project)
    if (!slug) continue
    const page = buildCaseStudyPage(project, content.projects, {
      cssHref,
      themeScript,
      profile: content.profile,
    })
    await writeFile(resolve(projectsDir, `${slug}.html`), page, 'utf8')
    generated.push(slug)
  }

  // Regenerate the sitemap from the same project list so it never drifts.
  const today = new Date().toISOString().slice(0, 10)
  const urls = [
    { loc: `${siteUrl}/`, priority: '1.0' },
    ...generated.map((slug) => ({ loc: `${siteUrl}/projects/${slug}`, priority: '0.8' })),
  ]
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`
  await writeFile(resolve(dist, 'sitemap.xml'), sitemap, 'utf8')

  // Machine-readable summary for AI crawlers and agents (llms.txt convention).
  const socialLines = Object.entries(content.profile.socials || {})
    .filter(([, url]) => /^https?:\/\//i.test(String(url)))
    .map(([key, url]) => `- ${key}: ${url}`)
    .join('\n')
  const llms = `# ${content.profile.name} — ${siteRole}

> ${truncate(content.profile.heroBlurb || content.profile.bio, 320)}

## Profile
- Name: ${content.profile.name}
- Roles: ${(content.profile.roles || []).join(', ')}
- Focus: frontend, fullstack, and agentic AI engineering
- Email: ${content.profile.email}
- Resume: ${/^(https?:\/\/|\/)/i.test(content.profile.resumeUrl || '') ? (/^https?:\/\//i.test(content.profile.resumeUrl) ? content.profile.resumeUrl : `${siteUrl}${content.profile.resumeUrl}`) : `${siteUrl}/resume.pdf`}
- Education: ${content.profile.degree || 'B.Sc. Computer Science'} — Ahmadu Bello University
- Location: Nigeria (open to remote roles)
${socialLines}

## Selected work
${content.projects
  .map(
    (project) =>
      `- [${project.title}](${siteUrl}/projects/${projectSlug(project)}): ${truncate(project.description, 170)}`,
  )
  .join('\n')}

## Experience
${content.experience
  .map((item) => `- ${item.role} at ${item.company} (${item.period})`)
  .join('\n')}

## Services
${services
  .map((service) => `- ${service.title} (${service.price}): ${truncate(service.description, 150)}`)
  .join('\n')}

## Pages
- [Home](${siteUrl}/): portfolio, projects, experience, about, services, and contact.
- [Sitemap](${siteUrl}/sitemap.xml): every indexable URL.
`
  await writeFile(resolve(dist, 'llms.txt'), llms, 'utf8')

  const source = profileData ? 'Sanity' : 'fallback'
  console.log(
    `[prerender] injected ${content.projects.length} projects, ${content.experience.length} roles, ${content.skills.length} skills from ${source}; generated ${generated.length} case studies; sitemap lastmod ${today}`,
  )
}

main().catch((error) => {
  console.error('[prerender] failed:', error)
  process.exitCode = 1
})
