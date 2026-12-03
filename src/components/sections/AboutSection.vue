<template>
  <section
    id="about"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div class="grid grid-cols-1 items-start gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-lg lg:col-span-7" data-animate="fade-up">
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
          class="flex max-w-prose flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-low p-gutter-lg"
        >
          <header class="flex items-center gap-gutter-sm">
            <AppIcon name="bot" :size="22" class="text-on-surface" />
            <h3 class="font-title text-title-lg text-on-surface">Agentic AI Coding Workflows</h3>
          </header>
          <p class="text-pretty font-body text-body-md text-on-surface-variant">
            I structure repositories, specs, and component boundaries so AI coding agents can plan,
            implement, and verify tasks reliably—enabling faster iteration and cleaner production
            builds.
          </p>
        </article>
      </div>

      <div
        class="flex flex-col gap-gutter-lg rounded-md border border-outline-variant bg-surface-lowest p-gutter-lg lg:col-span-5"
        data-animate="fade-up"
      >
        <h3 class="font-headline text-headline-md text-on-surface">Tech stack</h3>

        <div class="flex flex-col gap-gutter-md">
          <div v-for="group in skillGroups" :key="group.label" class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-sm text-outline">{{ group.label }}</span>
            <div class="flex flex-wrap gap-gutter-xs">
              <span
                v-for="skill in group.items"
                :key="skill"
                class="rounded-sm bg-surface-low px-2.5 py-1 font-label text-label-md text-on-surface"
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
  'Computer Science graduate from Ahmadu Bello University building fast, scalable interfaces with Vue and Angular.',
  'I pair Tailwind CSS, Angular Material, and Supabase to ship real-time, data-heavy applications that simplify complex systems for everyday users.',
]

const fallbackSkills = [
  { name: 'Vue.js', category: 'frontend' },
  { name: 'Angular', category: 'frontend' },
  { name: 'React', category: 'frontend' },
  { name: 'Node.js', category: 'backend' },
  { name: 'RxJS', category: 'frontend' },
  { name: 'TypeScript', category: 'frontend' },
  { name: 'JavaScript', category: 'frontend' },
  { name: 'Tailwind CSS', category: 'frontend' },
  { name: 'Angular Material', category: 'frontend' },
  { name: 'SCSS', category: 'frontend' },
  { name: 'Supabase', category: 'database' },
  { name: 'PostgreSQL', category: 'database' },
  { name: 'Pinia & Vuex', category: 'frontend' },
  { name: 'Docker', category: 'devops' },
]

const groupLabels = [
  { key: 'frontend', label: 'FRAMEWORKS & UI' },
  { key: 'backend', label: 'BACKEND & APIS' },
  { key: 'database', label: 'DATA, STATE & INFRA' },
  { key: 'devops', label: 'INFRASTRUCTURE' },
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
