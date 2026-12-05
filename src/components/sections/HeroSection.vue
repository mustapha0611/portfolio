<template>
  <section
    class="mx-auto max-w-6xl px-5 pb-section-sm pt-section-sm md:px-gutter-xl md:pb-section-lg md:pt-section-lg"
  >
    <div class="grid grid-cols-1 items-end gap-gutter-md md:gap-gutter-xl lg:grid-cols-12">
      <div
        class="flex flex-col items-start gap-gutter-lg lg:col-span-8"
        data-animate="hero-reveal"
      >
        <h1 class="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg">
          <span
            ref="roleEl"
            class="inline-block border-b-2 border-on-surface pb-0.5"
          >
            {{ currentRole }}
          </span>
          <span class="block text-on-surface-variant">{{ tagline }}</span>
        </h1>

        <p class="max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg">
          {{ heroBlurb }}
        </p>

        <div class="flex w-full flex-wrap items-center gap-gutter-sm pt-gutter-xs sm:w-auto sm:gap-gutter-md">
          <a
            href="#projects"
            class="inline-flex flex-1 items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 font-body text-label-lg text-on-primary transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-none"
          >
            <span>View work</span>
          </a>
          <a
            href="#contact"
            class="inline-flex flex-1 items-center justify-center gap-gutter-sm rounded-full border border-on-surface bg-surface-lowest px-gutter-lg py-3 font-body text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-none"
          >
            <span>Book a call</span>
          </a>
        </div>
      </div>

      <aside
        class="flex w-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-lowest lg:col-span-4"
        data-animate="hero-reveal"
      >
        <div class="flex flex-col gap-gutter-sm p-gutter-md md:gap-gutter-md md:p-gutter-lg">
          <div class="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <span class="font-label text-label-sm text-outline">PROFILE</span>
            <span class="font-label text-label-sm text-on-surface">{{ year }}</span>
          </div>

          <div class="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <div class="flex items-baseline justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-outline">ROLES</span>
              <span class="text-right font-body text-body-sm text-on-surface">{{ rolesLabel }}</span>
            </div>
            <div class="flex items-baseline justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-outline">CREATOR</span>
              <span class="text-right font-body text-body-sm text-on-surface">{{ creator }}</span>
            </div>
            <div class="flex items-baseline justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-outline">DEGREE</span>
              <span class="text-right font-body text-body-sm text-on-surface">{{ degree }}</span>
            </div>
          </div>
        </div>

        <div
          class="overflow-hidden border-t border-outline-variant bg-surface-low py-2"
          aria-hidden="true"
        >
          <div
            id="profile-marquee"
            class="flex w-max items-center gap-gutter-lg whitespace-nowrap font-label text-label-sm text-on-surface-variant"
          >
            <template v-for="(role, index) in marqueeRoles" :key="`${role}-${index}`">
              <span>{{ role.toUpperCase() }}</span>
              <span>•</span>
            </template>
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'

const props = defineProps({
  profile: {
    type: Object,
    default: null,
  },
  roles: {
    type: Array,
    default: () => [],
  },
})

const fallbackRoles = ['Frontend Engineer', 'Tech Creator', 'AI Engineer', 'Fullstack Developer']

const roleEl = ref(null)
const currentIndex = ref(0)
let rotator = null

const heroRoles = computed(() => {
  const list = Array.isArray(props.roles) ? props.roles.filter(Boolean) : []
  return list.length ? list : fallbackRoles
})

const currentRole = computed(() => heroRoles.value[currentIndex.value] || fallbackRoles[0])

const tagline = computed(
  () => props.profile?.tagline || 'shipping fast, structured web products.',
)

const heroBlurb = computed(
  () =>
    props.profile?.heroBlurb ||
    "I'm Sunusi Almustapha — building end-to-end interfaces, fullstack systems, and agentic AI workflows while creating technical content for developers.",
)

const year = computed(() => props.profile?.year || '2026')
const creator = computed(() => props.profile?.creator || 'Tech Content & Workflows')
const degree = computed(() => props.profile?.degree || 'B.Sc. Computer Science')
const rolesLabel = computed(
  () => props.profile?.rolesLabel || 'Frontend, Fullstack, AI',
)

const marqueeRoles = computed(() => {
  const source = heroRoles.value.length ? heroRoles.value : fallbackRoles
  return [...source, ...source]
})

function advanceRole() {
  if (heroRoles.value.length < 2) return

  const nextIndex = (currentIndex.value + 1) % heroRoles.value.length
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (prefersReducedMotion || !roleEl.value) {
    currentIndex.value = nextIndex
    return
  }

  gsap.to(roleEl.value, {
    y: -10,
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
    onComplete: async () => {
      currentIndex.value = nextIndex
      await nextTick()
      gsap.fromTo(
        roleEl.value,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
      )
    },
  })
}

onMounted(() => {
  if (heroRoles.value.length > 1) {
    rotator = window.setInterval(advanceRole, 2600)
  }
})

onBeforeUnmount(() => {
  if (rotator) window.clearInterval(rotator)
  if (roleEl.value) gsap.killTweensOf(roleEl.value)
})
</script>
