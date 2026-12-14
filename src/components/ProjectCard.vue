<template>
  <article
    class="project-card group flex flex-col justify-between gap-gutter-md rounded-md border border-outline-variant bg-surface-lowest p-gutter-md transition-[transform,border-color] duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-on-surface md:p-gutter-lg"
    :class="cardSpan"
  >
    <div
      class="flex flex-col gap-gutter-sm"
      :class="sideBySide ? 'grid grid-cols-1 items-center gap-gutter-lg md:grid-cols-12' : ''"
    >
      <div v-if="imageUrl" :class="imageSpan">
        <div
          class="aspect-video w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low"
          :class="{ 'mb-1': !sideBySide }"
        >
          <img
            :src="imageUrl"
            :alt="`${project.title} project preview`"
            loading="lazy"
            class="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.015]"
          />
        </div>
      </div>

      <div class="flex flex-col gap-gutter-sm" :class="contentSpan">
        <div class="flex items-center justify-between gap-gutter-sm">
          <span
            class="rounded-sm px-2.5 py-1 font-label text-label-sm"
            :class="
              featured
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container text-on-surface'
            "
          >
            {{ category }}
          </span>
          <span class="font-label text-label-sm text-outline">{{ indexLabel }}</span>
        </div>

        <header>
          <h3
            class="font-headline text-on-surface"
            :class="featured ? 'text-headline-lg' : 'text-headline-md'"
          >
            <a :href="caseStudyHref" class="hover:underline">{{ project.title }}</a>
          </h3>
        </header>

        <p class="text-pretty font-body text-body-md text-on-surface-variant">
          {{ project.description }}
        </p>

        <p v-if="role" class="font-body text-body-sm text-on-surface">
          <span class="mr-1.5 font-label text-label-sm text-outline">ROLE</span>{{ role }}
        </p>

        <div v-if="tags.length" class="flex flex-wrap gap-gutter-xs pt-1">
          <span
            v-for="tag in tags"
            :key="tag"
            class="rounded-sm bg-surface-low px-2.5 py-1 font-label text-label-sm uppercase text-on-surface-variant"
          >
            {{ tag }}
          </span>
        </div>
      </div>
    </div>

    <div
      v-if="hasDetails"
      :id="panelId"
      ref="panel"
      class="accordion-panel hidden overflow-hidden border-t border-outline-variant"
    >
      <div class="flex flex-col gap-gutter-sm pt-gutter-sm md:pt-gutter-md">
        <div v-if="project.architecture">
          <p class="mb-1 font-label text-label-sm text-outline">ARCHITECTURE</p>
          <p class="font-body text-body-sm text-on-surface-variant">{{ project.architecture }}</p>
        </div>
        <div v-if="detailPanel">
          <p class="mb-1 font-label text-label-sm text-outline">{{ detailPanel.label }}</p>
          <p class="font-body text-body-sm text-on-surface-variant">{{ detailPanel.value }}</p>
        </div>
      </div>
    </div>

    <footer class="flex items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-sm md:pt-gutter-md">
      <button
        v-if="hasDetails"
        type="button"
        class="accordion-trigger inline-flex items-center gap-1 rounded-sm font-body text-label-lg text-on-surface hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="toggleDetails"
      >
        <span>Project details</span>
        <AppIcon
          name="chevron-down"
          :size="18"
          class="transition-transform duration-accordion-expand ease-accordion-expand"
          :class="{ 'rotate-180': open }"
        />
      </button>

      <div class="ml-auto flex items-center gap-gutter-md">
        <a
          v-if="project.link"
          :href="project.link"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1 font-body text-label-lg text-on-surface hover:underline"
        >
          <span>Live</span>
          <AppIcon name="arrow-up-right" :size="16" />
        </a>
        <a
          v-if="project.github"
          :href="project.github"
          target="_blank"
          rel="noopener noreferrer"
          class="font-body text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          GitHub
        </a>
      </div>
    </footer>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'
import AppIcon from './AppIcon.vue'
import { projectSlug } from '../utils/slug'

const props = defineProps({
  project: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
})

const open = ref(false)
const panel = ref(null)

const featured = computed(() => props.index === 0)
const wide = computed(() => props.index === 1)
const sideBySide = computed(() => featured.value || wide.value)

const cardSpan = computed(() => {
  if (featured.value) return 'md:col-span-2 lg:col-span-3'
  if (wide.value) return 'md:col-span-2 lg:col-span-2'
  return ''
})

const imageSpan = computed(() => {
  if (featured.value) return 'lg:col-span-7'
  if (wide.value) return 'md:col-span-6'
  return ''
})

const contentSpan = computed(() => {
  if (featured.value) return 'lg:col-span-5'
  if (wide.value) return 'md:col-span-6'
  return ''
})

const imageUrl = computed(() => props.project.imageUrl || '')

const category = computed(() => (props.project.category || 'PROJECT').toUpperCase())

const indexLabel = computed(
  () =>
    props.project.indexLabel ||
    `${String(props.index + 1).padStart(2, '0')} / ${category.value}`,
)

const tags = computed(() => (Array.isArray(props.project.tags) ? props.project.tags : []))

const role = computed(() => props.project.role || '')

const detailPanel = computed(() => {
  if (props.project.outcome) return { label: 'OUTCOME', value: props.project.outcome }
  if (props.project.focus) return { label: 'FOCUS', value: props.project.focus }
  return null
})

const hasDetails = computed(
  () => Boolean(props.project.architecture || detailPanel.value),
)

const panelId = computed(
  () => `project-details-${props.project._id || props.index}`,
)

const caseStudyHref = computed(() => `/projects/${projectSlug(props.project)}`)

function toggleDetails() {
  const el = panel.value
  if (!el) return

  open.value = !open.value

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion) {
    el.classList.toggle('hidden', !open.value)
    return
  }

  gsap.killTweensOf(el)

  if (open.value) {
    el.classList.remove('hidden')
    gsap.fromTo(
      el,
      { height: 0, opacity: 0 },
      {
        height: 'auto',
        opacity: 1,
        duration: 0.24,
        ease: 'power2.out',
        onComplete: () => {
          el.style.height = ''
        },
      },
    )
  } else {
    gsap.to(el, {
      height: 0,
      opacity: 0,
      duration: 0.22,
      ease: 'power2.in',
      onComplete: () => {
        el.classList.add('hidden')
        el.style.height = ''
      },
    })
  }
}

onBeforeUnmount(() => {
  if (panel.value) gsap.killTweensOf(panel.value)
})
</script>
