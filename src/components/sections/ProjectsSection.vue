<template>
  <section
    id="projects"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div
      class="mb-gutter-lg flex flex-col justify-between gap-gutter-md md:mb-gutter-xl md:flex-row md:items-end md:gap-gutter-lg"
      data-animate="fade-up"
    >
      <div class="flex flex-col gap-gutter-xs">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
          Selected work
        </h2>
        <p class="font-body text-body-sm text-on-surface-variant md:text-body-md">{{ subtitle }}</p>
      </div>

      <div
        role="group"
        aria-label="Filter projects by framework"
        class="flex flex-wrap items-center gap-gutter-sm"
      >
        <button
          v-for="filter in filterOptions"
          :key="filter.value"
          type="button"
          class="filter-btn inline-flex items-center rounded-full px-gutter-md py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change md:py-2"
          :class="
            activeFilter === filter.value
              ? 'bg-primary text-on-primary'
              : 'border border-outline-variant bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
          "
          :aria-pressed="activeFilter === filter.value"
          @click="activeFilter = filter.value"
        >
          {{ filter.value }} ({{ filter.count }})
        </button>
      </div>
    </div>

    <div
      ref="gridRef"
      class="grid grid-cols-1 items-stretch gap-gutter-md md:grid-cols-2 md:gap-gutter-lg lg:grid-cols-3"
      data-animate="stagger-grid"
    >
      <ProjectCard
        v-for="item in filteredProjects"
        :key="item.project._id"
        :project="item.project"
        :index="item.index"
      />
    </div>

    <p v-if="!filteredProjects.length" class="py-gutter-xl text-center font-body text-body-md text-on-surface-variant">
      No projects found in this category.
    </p>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectCard from '../ProjectCard.vue'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
})

const activeFilter = ref('ALL')
const gridRef = ref(null)
let initialRevealDone = false

const numberWords = {
  1: 'One',
  2: 'Two',
  3: 'Three',
  4: 'Four',
  5: 'Five',
  6: 'Six',
  7: 'Seven',
  8: 'Eight',
  9: 'Nine',
  10: 'Ten',
}

const subtitle = computed(() => {
  const count = props.projects.length
  const label = numberWords[count] || count
  return `${label} shipped applications across fintech, learning portals, and consumer commerce.`
})

const filterOptions = computed(() => {
  const counts = new Map()

  props.projects.forEach((project) => {
    const category = (project.category || 'OTHER').toUpperCase()
    counts.set(category, (counts.get(category) || 0) + 1)
  })

  const categories = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([value, count]) => ({ value, count }))

  return [{ value: 'ALL', count: props.projects.length }, ...categories]
})

const filteredProjects = computed(() => {
  const source =
    activeFilter.value === 'ALL'
      ? props.projects
      : props.projects.filter(
          (project) => (project.category || '').toUpperCase() === activeFilter.value,
        )

  return source.map((project) => ({
    project,
    index: props.projects.indexOf(project),
  }))
})

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function getCards() {
  return gridRef.value ? [...gridRef.value.querySelectorAll('.project-card')] : []
}

watch(
  () => props.projects,
  async (projects) => {
    if (!projects.length || initialRevealDone) return

    await nextTick()
    initialRevealDone = true

    if (prefersReducedMotion()) return

    const cards = getCards()
    if (!cards.length) return

    gsap.from(cards, {
      y: 22,
      scale: 0.97,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: gridRef.value,
        start: 'top 88%',
        once: true,
      },
    })
  },
  { immediate: true },
)

watch(activeFilter, async () => {
  await nextTick()

  if (prefersReducedMotion()) return

  const cards = getCards()
  if (!cards.length) return

  gsap.from(cards, {
    y: 12,
    duration: 0.35,
    stagger: 0.05,
    ease: 'power2.out',
    clearProps: 'transform',
  })
})

onBeforeUnmount(() => {
  gsap.killTweensOf(getCards())
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger.trigger === gridRef.value) trigger.kill()
  })
})
</script>
