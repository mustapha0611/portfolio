<template>
  <div ref="rootRef" class="flex min-h-screen flex-col bg-surface text-on-surface">
    <SiteHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

    <main id="top" class="flex-1">
      <HeroSection :profile="profile" :roles="roles" />
      <ProjectsSection :projects="projects" />
      <ExperienceSection :experience="experience" />
      <AboutSection :profile="profile" :skills="skills" />
      <ServicesSection />
      <ContactSection :profile="profile" @toast="showToast" />
    </main>

    <SiteFooter :profile="profile" />

    <button
      type="button"
      aria-label="Back to top"
      class="fixed bottom-5 right-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-primary text-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:bottom-6 md:right-6 md:h-11 md:w-11"
      @click="scrollToTop"
    >
      <AppIcon name="arrow-up" :size="20" />
    </button>

    <div
      class="pointer-events-none fixed bottom-20 right-5 z-50 max-w-sm rounded-md border px-gutter-lg py-gutter-md font-body text-body-sm transition-all duration-300 md:bottom-24 md:right-6"
      :class="[
        toast.show ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
        toast.type === 'success'
          ? 'border-primary bg-primary text-on-primary'
          : 'border-on-surface bg-surface-lowest text-on-surface',
      ]"
      role="status"
      aria-live="polite"
    >
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { getExperience, getProfile, getProjects, getSkills } from './sanity'
import { usePortfolioMotion } from './composables/usePortfolioMotion'
import AppIcon from './components/AppIcon.vue'
import SiteHeader from './components/sections/SiteHeader.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ServicesSection from './components/sections/ServicesSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import SiteFooter from './components/sections/SiteFooter.vue'

const rootRef = ref(null)
const isDark = ref(false)
const projects = ref([])
const skills = ref([])
const experience = ref([])
const profile = ref(null)
const toast = ref({ show: false, message: '', type: 'success' })

let toastTimer = null

usePortfolioMotion(rootRef)

const roles = computed(() => {
  const list = Array.isArray(profile.value?.roles)
    ? profile.value.roles.filter(Boolean)
    : []

  return list.length
    ? list
    : ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer']
})

// Editorial copy from the Stitch design. Sanity fields win when populated, so
// this only fills the gap until the new Studio fields are filled in.
const projectDetails = {
  tcmp: {
    indexLabel: '01 / FEATURED CASE STUDY',
    description:
      'Built to replace manual spreadsheets and fragmented certificate tracking with one centralized portal for course enrollment, progress monitoring, and instant credential verification.',
    role: 'Frontend architecture, Angular Material tables & RxJS state',
    architecture:
      'Modular Angular feature modules with reactive RxJS state streams and role-based certificate verification views.',
    outcome:
      'Streamlined admin workflows and accessible Angular Material data tables, cutting manual certification steps by ~70%.',
  },
  'arb hunt': {
    indexLabel: '02 / REAL-TIME',
    description:
      'Solves the slow manual work of comparing prices across exchanges by scanning markets in real time to surface profitable arbitrage spreads.',
    role: 'Vue 3 dashboard & Node.js spread filtering',
    architecture:
      'Vue 3 composition API dashboard paired with a Node.js market scanner and low-latency spread filtering.',
    focus: 'High-density tabular clarity so traders can evaluate spreads in seconds.',
  },
  'airdrop tracker': {
    indexLabel: '03 / SUPABASE',
    description:
      'Organizes scattered airdrop tasks and deadlines into one workspace with Supabase authentication and live syncing.',
    role: 'Typed Vue client & Supabase data model',
    architecture:
      'Typed Vue + Supabase client with row-level security, instant status filters, and persistent task checklists.',
    focus: 'Flexible enough to double as a general-purpose personal task tracker.',
  },
  'ux designer portfolio': {
    indexLabel: '04 / CLIENT',
    description:
      "Translated a UI/UX designer's Figma system into a fast, responsive portfolio built for clear case-study reading.",
    role: 'Vue SPA, responsive layouts & transitions',
    architecture:
      'Lightweight Vue SPA with responsive case study layouts and GPU-composited micro-interactions.',
    focus: "Pixel-faithful translation of the designer's Figma system across mobile and desktop.",
  },
  halalend: {
    indexLabel: '05 / FINTECH',
    description:
      'Zero-interest crypto lending interface designed to make ethical loan terms, collateral ratios, and repayment schedules easy to understand.',
    role: 'Component-driven Vue UI & loan dashboards',
    architecture:
      'Component-driven Vue interface presenting collateral ratios, repayment schedules, and lending pools clearly.',
    focus:
      'Reducing cognitive load in DeFi lending with plain-language terms and structured summaries.',
  },
  foodlie: {
    indexLabel: '06 / COMMERCE',
    description:
      'Food ordering web app focused on quick meal discovery, live order tracking, and a friction-free mobile checkout flow.',
    role: 'Responsive storefront, cart state & checkout UI',
    architecture:
      'Responsive Vue storefront with reactive cart state, category filtering, and live order status steps.',
    focus: 'Mobile-first checkout speed and clear order progress feedback.',
  },
}

function enrichProject(project) {
  const details = projectDetails[(project.title || '').toLowerCase().trim()] || {}

  return {
    ...project,
    indexLabel: project.indexLabel || details.indexLabel,
    description: project.description || details.description,
    role: project.role || details.role,
    architecture: project.architecture || details.architecture,
    focus: project.focus || details.focus,
    outcome: project.outcome || details.outcome,
  }
}

const fallbackProjects = [
  {
    _id: 'tcmp',
    title: 'TCMP',
    category: 'Angular',
    description:
      'Built to replace manual spreadsheets and fragmented certificate tracking with one centralized portal for course enrollment, progress monitoring, and instant credential verification.',
    tags: ['Angular Material', 'SCSS', 'TypeScript'],
    link: 'https://drive.google.com/file/d/144bcbM5DC8xTgZpuwYc64NzgOG4UUc_n/view',
    github: 'https://github.com/mustapha0611/',
  },
  {
    _id: 'arb-hunt',
    title: 'Arb Hunt',
    category: 'Vue',
    description:
      'Solves the slow manual work of comparing prices across exchanges by scanning markets in real time to surface profitable arbitrage spreads.',
    tags: ['Vue.js', 'TypeScript', 'Node.js'],
    link: 'https://drive.google.com/file/d/1GSbHtZ4gHlchphN1K2QetVOkTQl5Ywaf/view',
    github: 'https://github.com/mustapha0611/',
  },
  {
    _id: 'airdrop-tracker',
    title: 'Airdrop Tracker',
    category: 'Vue',
    description:
      'Organizes scattered airdrop tasks and deadlines into one workspace with Supabase authentication and live syncing.',
    tags: ['Vue.js', 'TypeScript', 'Supabase'],
    link: 'https://airdrops-tracker.netlify.app/',
    github: 'https://github.com/mustapha0611/airdrop-tracker',
  },
  {
    _id: 'ux-designer-portfolio',
    title: 'UX Designer Portfolio',
    category: 'Vue',
    description:
      "Translated a UI/UX designer's Figma system into a fast, responsive portfolio built for clear case-study reading.",
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://uxnuhuman.netlify.app/',
    github: 'https://github.com/mustapha0611/uxnuhuman',
  },
  {
    _id: 'halalend',
    title: 'Halalend',
    category: 'Vue',
    description:
      'Zero-interest crypto lending interface designed to make ethical loan terms, collateral ratios, and repayment schedules easy to understand.',
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://halalend.netlify.app/',
    github: 'https://github.com/mustapha0611/halal-lend',
  },
  {
    _id: 'foodlie',
    title: 'Foodlie',
    category: 'Vue',
    description:
      'Food ordering web app focused on quick meal discovery, live order tracking, and a friction-free mobile checkout flow.',
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://foodliev3.netlify.app/',
    github: 'https://github.com/mustapha0611',
  },
].map(enrichProject)

const fallbackExperience = [
  {
    _id: 'encentral-solutions',
    role: 'Software Engineer',
    company: 'Encentral Solutions',
    location: 'Remote',
    period: 'AUG 2025 — PRESENT',
    highlights: [
      'Shipped Angular + Spring Boot features across 5 government platforms (NSIA PVMS, NSIA Procurement, NCC Procurement, NCC Licensing, Tamsy) with 220+ commits.',
      'Owned NSIA PVMS core modules end-to-end (bid security, evaluation versioning, vendor onboarding) and drove a 20-phase UAT quality campaign.',
      'Led SQLi/XSS security remediation across 3 platforms and built the TCMP frontend, cutting manual certification workflows by ~70%.',
    ],
    highlightsMobile: [
      'Shipped Angular + Spring Boot features across 5 government platforms (NSIA PVMS, NCC, Tamsy) with 220+ commits.',
      'Owned NSIA PVMS core modules end-to-end and drove a 20-phase UAT quality campaign.',
      'Led SQLi/XSS security remediation across 3 platforms and built TCMP (~70% faster certification).',
    ],
  },
  {
    _id: 'qt-solution-services',
    role: 'Frontend Developer',
    company: 'Qt solution services',
    location: 'Remote',
    period: 'JAN 2023 — MAR 2025',
    highlights: [
      'Delivered responsive, AOS.js-animated landing pages for WeQuickPay, goolvibes, and Cabby in close UI/UX collaboration.',
      'Built admin dashboards for WeQuickPay and Foodlify alongside backend and design teams.',
      'Implemented semantic HTML to boost search engine visibility by 70% and refined UI from performance metrics.',
    ],
    highlightsMobile: [
      'Delivered AOS.js-animated landing pages for WeQuickPay, goolvibes, and Cabby with UI/UX teams.',
      'Built admin dashboards for WeQuickPay and Foodlify alongside backend developers.',
      'Boosted SEO visibility by 70% with semantic HTML and refined UI from performance metrics.',
    ],
  },
]

const fallbackProfile = {
  name: 'Sunusi Almustapha',
  shortName: 'Mustapha',
  title: 'Frontend Engineer',
  heroHeadline: "I build things for the web and explore what's possible with AI.",
  tagline: 'shipping fast, structured web products.',
  heroBlurb:
    "I'm Sunusi Almustapha — building end-to-end interfaces, fullstack systems, and agentic AI workflows while creating technical content for developers.",
  heroIntro:
    'a Software Engineer passionate about building useful digital products, solving problems and exploring better ways to create software.',
  bio: "I'm a Software Engineer who enjoys building things, learning how systems work and finding practical solutions to problems. My work has taken me through enterprise software development, frontend engineering and, more recently, applied AI.\n\nAfter studying Computer Science at Ahmadu Bello University, I've spent my time shipping full-stack government platforms (NSIA PVMS, NCC) with Angular and Spring Boot, hardening applications against security issues, and crafting fast Vue and React interfaces.",
  email: 'mustaphasunusi5@gmail.com',
  roles: ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer'],
  rolesLabel: 'Frontend, Fullstack, AI',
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
}

const fallbackSkills = [
  { _id: 'angular', name: 'Angular', category: 'frameworks' },
  { _id: 'spring', name: 'Spring Boot', category: 'frameworks' },
  { _id: 'vue', name: 'Vue.js', category: 'frameworks' },
  { _id: 'react', name: 'React', category: 'frameworks' },
  { _id: 'node', name: 'Node.js', category: 'frameworks' },
  { _id: 'rxjs', name: 'RxJS', category: 'frameworks' },
  { _id: 'ts', name: 'TypeScript', category: 'languages' },
  { _id: 'java', name: 'Java', category: 'languages' },
  { _id: 'js', name: 'JavaScript', category: 'languages' },
  { _id: 'tailwind', name: 'Tailwind CSS', category: 'languages' },
  { _id: 'material', name: 'Angular Material', category: 'languages' },
  { _id: 'scss', name: 'SCSS', category: 'languages' },
  { _id: 'aos', name: 'AOS.js', category: 'languages' },
  { _id: 'postgres', name: 'PostgreSQL', category: 'infra' },
  { _id: 'supabase', name: 'Supabase', category: 'infra' },
  { _id: 'security', name: 'Security & Auth', category: 'infra' },
  { _id: 'e2e', name: 'E2E Testing', category: 'infra' },
  { _id: 'pinia', name: 'Pinia & Vuex', category: 'infra' },
  { _id: 'docker', name: 'Docker', category: 'infra' },
]

// Render editorial fallbacks immediately, then swap in Sanity content when it
// arrives so the page never flashes empty sections on a slow connection.
projects.value = fallbackProjects
skills.value = fallbackSkills
experience.value = fallbackExperience
profile.value = fallbackProfile

function applyTheme() {
  document.documentElement.dataset.theme = isDark.value ? 'dark' : 'light'
}

function toggleTheme() {
  isDark.value = !isDark.value
  applyTheme()

  try {
    localStorage.setItem('portfolio-theme', isDark.value ? 'dark' : 'light')
  } catch (error) {
    // Storage can be unavailable in private or restricted contexts.
  }
}

function scrollToTop() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
}

function showToast({ type = 'success', message }) {
  toast.value = { show: true, type, message }

  if (toastTimer) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.value.show = false
  }, 3200)
}

async function loadData() {
  const [projectsResult, skillsResult, profileResult, experienceResult] = await Promise.allSettled([
    getProjects(),
    getSkills(),
    getProfile(),
    getExperience(),
  ])

  projects.value =
    projectsResult.status === 'fulfilled' && projectsResult.value?.length
      ? projectsResult.value.map(enrichProject)
      : fallbackProjects

  skills.value =
    skillsResult.status === 'fulfilled' && skillsResult.value?.length
      ? skillsResult.value
      : fallbackSkills

  profile.value =
    profileResult.status === 'fulfilled' && profileResult.value
      ? profileResult.value
      : fallbackProfile

  experience.value =
    experienceResult.status === 'fulfilled' && experienceResult.value?.length
      ? experienceResult.value
      : fallbackExperience
}

function runPreloader() {
  const preloader = document.getElementById('preloader')
  if (!preloader) return

  const bar = document.getElementById('preloader-bar')
  const percent = document.getElementById('preloader-percent')
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const finish = () => {
    preloader.style.display = 'none'
    preloader.remove()
  }

  if (reducedMotion || !bar || !percent) {
    finish()
    return
  }

  const counter = { value: 0 }

  gsap
    .timeline({ onComplete: finish })
    .to(bar, { scaleX: 1, duration: 0.55, ease: 'power2.out' }, 0)
    .to(
      counter,
      {
        value: 100,
        duration: 0.55,
        ease: 'power2.out',
        onUpdate: () => {
          percent.textContent = `${Math.round(counter.value)}%`
        },
      },
      0,
    )
    .to(preloader, { yPercent: -100, duration: 0.4, ease: 'power3.inOut' }, '+=0.1')
}

onMounted(() => {
  const stored = localStorage.getItem('portfolio-theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  isDark.value = stored ? stored === 'dark' : prefersDark
  applyTheme()

  runPreloader()
  loadData()
})

onBeforeUnmount(() => {
  if (toastTimer) window.clearTimeout(toastTimer)
})
</script>
