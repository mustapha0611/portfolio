<template>
  <div ref="rootRef" class="flex min-h-screen flex-col bg-surface text-on-surface">
    <SiteHeader :is-dark="isDark" @toggle-theme="toggleTheme" />

    <main id="top" class="flex-1">
      <HeroSection :profile="profile" :roles="roles" />
      <ProjectsSection :projects="projects" />
      <AboutSection :profile="profile" :skills="skills" />
      <ContactSection :profile="profile" @toast="showToast" />
    </main>

    <SiteFooter :profile="profile" />

    <div
      class="pointer-events-none fixed bottom-6 right-6 z-50 max-w-sm rounded-md border px-gutter-lg py-gutter-md font-body text-body-sm transition-all duration-300"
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
import { getProfile, getProjects, getSkills } from './sanity'
import { usePortfolioMotion } from './composables/usePortfolioMotion'
import SiteHeader from './components/sections/SiteHeader.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ContactSection from './components/sections/ContactSection.vue'
import SiteFooter from './components/sections/SiteFooter.vue'

const rootRef = ref(null)
const isDark = ref(false)
const projects = ref([])
const skills = ref([])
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
    indexLabel: '01 / ENTERPRISE',
    architecture:
      'Modular Angular feature modules with reactive RxJS state streams and role-based certificate verification views.',
    focus: 'Streamlined admin workflows and accessible Angular Material data tables.',
  },
  'arb hunt': {
    indexLabel: '02 / REAL-TIME',
    architecture:
      'Vue 3 composition API dashboard paired with a Node.js market scanner and low-latency spread filtering.',
    focus: 'High-density tabular clarity so traders can evaluate spreads in seconds.',
  },
  'airdrop tracker': {
    indexLabel: '03 / SUPABASE',
    architecture:
      'Typed Vue + Supabase client with row-level security, instant status filters, and persistent task checklists.',
    focus: 'Flexible enough to double as a general-purpose personal task tracker.',
  },
  'ux designer portfolio': {
    indexLabel: '04 / CLIENT',
    architecture:
      'Lightweight Vue SPA with responsive case study layouts and GPU-composited micro-interactions.',
    focus: "Pixel-faithful translation of the designer's Figma system across mobile and desktop.",
  },
  halalend: {
    indexLabel: '05 / FINTECH',
    architecture:
      'Component-driven Vue interface presenting collateral ratios, repayment schedules, and lending pools clearly.',
    focus:
      'Reducing cognitive load in DeFi lending with plain-language terms and structured summaries.',
  },
  foodlie: {
    indexLabel: '06 / COMMERCE',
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
    architecture: project.architecture || details.architecture,
    focus: project.focus || details.focus,
  }
}

const fallbackProjects = [
  {
    _id: 'tcmp',
    title: 'TCMP',
    category: 'Angular',
    description:
      'Centralized training and certificate management portal for course enrollment, progress monitoring, and credential verification.',
    tags: ['Angular Material', 'SCSS', 'TypeScript'],
    link: 'https://drive.google.com/file/d/144bcbM5DC8xTgZpuwYc64NzgOG4UUc_n/view',
    github: 'https://github.com/mustapha0611/',
  },
  {
    _id: 'arb-hunt',
    title: 'Arb Hunt',
    category: 'Vue',
    description:
      'Real-time arbitrage discovery platform scanning markets to surface profitable price spreads across exchanges.',
    tags: ['Vue.js', 'TypeScript', 'Node.js'],
    link: 'https://drive.google.com/file/d/1GSbHtZ4gHlchphN1K2QetVOkTQl5Ywaf/view',
    github: 'https://github.com/mustapha0611/',
  },
  {
    _id: 'airdrop-tracker',
    title: 'Airdrop Tracker',
    category: 'Vue',
    description:
      'Task and opportunity tracker managing crypto airdrops in real time with Supabase authentication and live syncing.',
    tags: ['Vue.js', 'TypeScript', 'Supabase'],
    link: 'https://airdrops-tracker.netlify.app/',
    github: 'https://github.com/mustapha0611/airdrop-tracker',
  },
  {
    _id: 'ux-designer-portfolio',
    title: 'UX Designer Portfolio',
    category: 'Vue',
    description:
      'Responsive portfolio website for a UI/UX designer built for visual clarity, smooth transitions, and fast load times.',
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://uxnuhuman.netlify.app/',
    github: 'https://github.com/mustapha0611/uxnuhuman',
  },
  {
    _id: 'halalend',
    title: 'Halalend',
    category: 'Vue',
    description:
      'Zero-interest crypto lending platform focused on ethical finance, transparent loan structures, and dashboard clarity.',
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://halalend.netlify.app/',
    github: 'https://github.com/mustapha0611/halal-lend',
  },
  {
    _id: 'foodlie',
    title: 'Foodlie',
    category: 'Vue',
    description:
      'Food ordering web app built for quick meal discovery, real-time order tracking, and a friction-free checkout flow.',
    tags: ['Vue.js', 'Tailwind CSS'],
    link: 'https://foodliev3.netlify.app/',
    github: 'https://github.com/mustapha0611',
  },
].map(enrichProject)

const fallbackProfile = {
  name: 'Sunusi Almustapha',
  title: 'Frontend Engineer',
  tagline: 'shipping fast, structured web products.',
  heroBlurb:
    "I'm Sunusi Almustapha — building end-to-end interfaces, fullstack systems, and agentic AI workflows while creating technical content for developers.",
  bio: 'Computer Science graduate from Ahmadu Bello University building fast, scalable interfaces with Vue and Angular.\n\nI pair Tailwind CSS, Angular Material, and Supabase to ship real-time, data-heavy applications that simplify complex systems for everyday users.',
  email: 'mustaphasunusi5@gmail.com',
  roles: ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer'],
  creator: 'Tech Content & Workflows',
  degree: 'B.Sc. Computer Science',
  year: '2026',
  socials: {
    github: 'https://github.com/mustapha0611',
    linkedin: 'https://www.linkedin.com/in/almustapha-sunusi/',
    twitter: 'https://twitter.com/mustaphams007',
  },
}

const fallbackSkills = [
  { _id: 'vue', name: 'Vue.js', category: 'frontend' },
  { _id: 'angular', name: 'Angular', category: 'frontend' },
  { _id: 'react', name: 'React', category: 'frontend' },
  { _id: 'node', name: 'Node.js', category: 'backend' },
  { _id: 'rxjs', name: 'RxJS', category: 'frontend' },
  { _id: 'ts', name: 'TypeScript', category: 'frontend' },
  { _id: 'js', name: 'JavaScript', category: 'frontend' },
  { _id: 'tailwind', name: 'Tailwind CSS', category: 'frontend' },
  { _id: 'material', name: 'Angular Material', category: 'frontend' },
  { _id: 'scss', name: 'SCSS', category: 'frontend' },
  { _id: 'supabase', name: 'Supabase', category: 'database' },
  { _id: 'postgres', name: 'PostgreSQL', category: 'database' },
  { _id: 'pinia', name: 'Pinia & Vuex', category: 'frontend' },
  { _id: 'docker', name: 'Docker', category: 'devops' },
]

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

function showToast({ type = 'success', message }) {
  toast.value = { show: true, type, message }

  if (toastTimer) window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => {
    toast.value.show = false
  }, 3200)
}

async function loadData() {
  const [projectsResult, skillsResult, profileResult] = await Promise.allSettled([
    getProjects(),
    getSkills(),
    getProfile(),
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
}

onMounted(() => {
  const stored = localStorage.getItem('portfolio-theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches

  isDark.value = stored ? stored === 'dark' : prefersDark
  applyTheme()

  loadData()
})

onBeforeUnmount(() => {
  if (toastTimer) window.clearTimeout(toastTimer)
})
</script>
