<template>
  <section
    id="about"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div class="grid grid-cols-1 items-start gap-gutter-lg md:gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-md lg:col-span-7 md:gap-gutter-lg" data-animate="fade-up">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
          About
        </h2>

        <div class="flex max-w-prose flex-col gap-gutter-md">
          <p
            v-for="(paragraph, index) in bioParagraphs"
            :key="index"
            class="text-pretty font-body text-on-surface-variant"
            :class="index === 0 ? 'text-body-lg text-on-surface' : 'text-body-md'"
          >
            {{ paragraph }}
          </p>
        </div>

        <article
          class="flex max-w-prose flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-container-low p-gutter-md md:gap-gutter-sm md:p-gutter-lg"
        >
          <header class="flex items-center gap-gutter-sm">
            <AppIcon name="bot" :size="22" class="text-on-surface" />
            <h3 class="font-title text-title-lg text-on-surface">Agentic AI Coding Workflows</h3>
          </header>
          <p class="text-pretty font-body text-body-md text-on-surface-variant">
            I structure repositories, formal remediation specs, and component boundaries so AI
            coding agents can plan, implement, and verify tasks reliably—enabling faster iteration
            and cleaner production builds.
          </p>
        </article>
      </div>

      <div
        class="flex flex-col gap-gutter-md rounded-md border border-outline-variant bg-surface-lowest p-gutter-md lg:col-span-5 md:gap-gutter-lg md:p-gutter-lg"
        data-animate="fade-up"
      >
        <h3 class="font-headline text-headline-md text-on-surface">Tech stack</h3>

        <div class="flex flex-col gap-gutter-md">
          <div v-for="group in skillGroups" :key="group.label" class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-outline">{{ group.label }}</span>
            <div class="flex flex-wrap gap-gutter-xs" data-animate="chip-group">
              <span
                v-for="skill in group.items"
                :key="skill"
                class="rounded-sm bg-surface-container-low px-2.5 py-1 font-label text-label-md text-on-surface"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'

const props = defineProps({
  profile: {
    type: Object,
    default: null,
  },
  skills: {
    type: Array,
    default: () => [],
  },
})

const fallbackBio = [
  'Computer Science graduate from Ahmadu Bello University shipping full-stack government platforms and high-converting web products with Angular, Spring Boot, and Vue.js.',
  'From owning end-to-end procurement and licensing modules (NSIA PVMS, NCC) and leading SQLi/XSS security remediation to crafting SEO-first landing pages and admin dashboards, I pair clean UI engineering with reliable backend architecture.',
]

const fallbackSkills = [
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
]

const groupLabels = [
  { key: 'frameworks', label: 'FRAMEWORKS & RUNTIME' },
  { key: 'languages', label: 'LANGUAGES & UI' },
  { key: 'infra', label: 'DATA, SECURITY & INFRA' },
]

const bioParagraphs = computed(() => {
  const raw = props.profile?.bio?.trim()
  if (!raw) return fallbackBio

  const paragraphs = raw
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)

  return paragraphs.length ? paragraphs : fallbackBio
})

const skillGroups = computed(() => {
  const source = props.skills.length ? props.skills : fallbackSkills
  const knownKeys = new Set(groupLabels.map((group) => group.key))

  const groups = groupLabels
    .map((group) => ({
      label: group.label,
      items: source
        .filter((skill) => (skill.category || '').toLowerCase() === group.key)
        .map((skill) => skill.name),
    }))
    .filter((group) => group.items.length)

  const other = source
    .filter((skill) => !knownKeys.has((skill.category || '').toLowerCase()))
    .map((skill) => skill.name)

  if (other.length) {
    groups.push({ label: 'OTHER', items: other })
  }

  return groups
})
</script>
