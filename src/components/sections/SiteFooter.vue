<template>
  <footer class="border-t border-outline-variant bg-surface">
    <div
      class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-gutter-md px-5 py-gutter-lg md:flex-row md:items-center md:px-gutter-xl"
    >
      <p class="font-label text-label-sm text-on-surface-variant">
        © {{ year }} {{ name }}
      </p>

      <div class="flex flex-wrap items-center gap-gutter-lg">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :target="link.href.startsWith('mailto:') ? undefined : '_blank'"
          :rel="link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
          class="font-label text-label-md text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  profile: {
    type: Object,
    default: null,
  },
})

const name = computed(() => props.profile?.name || 'Sunusi Almustapha')
const year = computed(() => props.profile?.year || '2026')

const links = computed(() => {
  const socials = props.profile?.socials || {}

  return [
    {
      label: 'GitHub',
      href: socials.github || 'https://github.com/mustapha0611',
    },
    {
      label: 'LinkedIn',
      href: socials.linkedin || 'https://www.linkedin.com/in/almustapha-sunusi/',
    },
    {
      label: 'X / Twitter',
      href: socials.twitter || 'https://twitter.com/mustaphams007',
    },
    {
      label: 'Email',
      href: `mailto:${props.profile?.email || 'mustaphasunusi5@gmail.com'}`,
    },
  ]
})
</script>
