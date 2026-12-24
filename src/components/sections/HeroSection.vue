<template>
  <section
    class="mx-auto max-w-6xl px-5 pb-section-sm pt-section-sm md:px-gutter-xl md:pb-section-lg md:pt-section-lg"
  >
    <div class="grid grid-cols-1 items-end gap-gutter-md md:gap-gutter-xl lg:grid-cols-12">
      <div
        class="flex flex-col items-start gap-gutter-lg lg:col-span-8"
        data-animate="hero-reveal"
      >
        <h1
          class="text-balance font-display text-display-lg-mobile text-on-surface md:text-display-lg"
        >
          {{ heroHeadline }}
        </h1>

        <p
          class="max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:text-body-lg"
        >
          I'm
          <strong class="border-b border-on-surface pb-0.5 font-semibold text-on-surface">
            {{ shortName }}
          </strong
          >, {{ heroIntro }}
        </p>

        <div class="flex w-full flex-wrap items-center gap-gutter-sm pt-gutter-xs sm:w-auto sm:gap-gutter-md">
          <a
            href="#projects"
            class="inline-flex flex-auto items-center justify-center gap-gutter-sm whitespace-nowrap rounded-full bg-primary px-gutter-lg py-3 font-body text-label-lg text-on-primary transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-none"
          >
            <span>View Work</span>
          </a>
          <a
            href="#contact"
            class="inline-flex flex-auto items-center justify-center gap-gutter-sm whitespace-nowrap rounded-full border border-on-surface bg-surface-lowest px-gutter-lg py-3 font-body text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-none"
          >
            <span>Let's Connect</span>
          </a>
          <a
            v-bind="resume"
            class="inline-flex flex-auto items-center justify-center gap-gutter-xs whitespace-nowrap rounded-full border border-outline-variant bg-surface-lowest px-gutter-lg py-3 font-body text-label-lg text-on-surface transition-colors duration-state-change ease-state-change hover:border-on-surface hover:bg-surface-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:flex-none"
          >
            <AppIcon name="download" :size="16" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      <aside
        class="flex w-full flex-col overflow-hidden rounded-md border border-outline-variant bg-surface-lowest lg:col-span-4"
        data-animate="hero-reveal"
      >
        <div class="flex flex-col gap-gutter-sm p-gutter-md md:gap-gutter-md md:p-gutter-lg">
          <div class="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
            <span class="font-label text-label-sm text-outline">{{ nameLabel }}</span>
            <span class="font-label text-label-sm text-on-surface">{{ year }}</span>
          </div>

          <div class="flex flex-col gap-gutter-xs md:gap-gutter-sm">
            <div class="flex items-baseline justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-outline">FOCUS</span>
              <span class="text-right font-body text-body-sm text-on-surface">{{ focus }}</span>
            </div>
            <div class="flex items-baseline justify-between gap-gutter-md">
              <span class="font-label text-label-sm text-outline">CREATOR</span>
              <a
                v-if="creatorUrl"
                :href="creatorUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-right font-body text-body-sm text-on-surface hover:underline"
              >
                <span>{{ creator }}</span>
                <AppIcon name="arrow-up-right" :size="14" />
              </a>
              <span v-else class="text-right font-body text-body-sm text-on-surface">
                {{ creator }}
              </span>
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
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'
import { getResumeLink } from '../../utils/resume'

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

const heroRoles = computed(() => {
  const list = Array.isArray(props.roles) ? props.roles.filter(Boolean) : []
  return list.length ? list : fallbackRoles
})

const heroHeadline = computed(
  () =>
    props.profile?.heroHeadline ||
    "I build things for the web and explore what's possible with AI.",
)

const shortName = computed(() => props.profile?.shortName || 'Mustapha')

const heroIntro = computed(
  () =>
    props.profile?.heroIntro ||
    'a Software Engineer passionate about building useful digital products, solving problems and exploring better ways to create software.',
)

const year = computed(() => props.profile?.year || '2026')
const nameLabel = computed(() =>
  (props.profile?.name || 'Sunusi Almustapha').toUpperCase(),
)
const focus = computed(() => props.profile?.focus || 'Web Apps & Applied AI')
const creator = computed(() => props.profile?.creator || 'TikTok · Tech & Workflows')
const creatorUrl = computed(() => props.profile?.creatorUrl || '')
const degree = computed(() => props.profile?.degree || 'B.Sc. Computer Science')
const resume = computed(() => getResumeLink(props.profile))

const marqueeRoles = computed(() => {
  const source = heroRoles.value.length ? heroRoles.value : fallbackRoles
  return [...source, ...source]
})
</script>
