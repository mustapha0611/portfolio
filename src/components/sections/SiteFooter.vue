<template>
  <footer class="border-t border-outline-variant bg-surface">
    <div
      class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-gutter-md px-5 py-gutter-xl sm:flex-row md:px-gutter-xl"
    >
      <p class="font-body text-body-sm text-outline">
        © {{ year }} {{ name }}
      </p>

      <div class="flex flex-wrap items-center justify-center gap-gutter-lg">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          :target="link.target"
          :rel="link.rel"
          :download="link.download"
          :aria-label="link.label"
          class="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          <AppIcon :name="link.icon" :size="16" />
          <span>{{ link.label }}</span>
        </a>
      </div>
    </div>
  </footer>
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
})

const name = computed(() => props.profile?.name || 'Sunusi Almustapha')
const year = computed(() => props.profile?.year || '2026')

const links = computed(() => {
  const socials = props.profile?.socials || {}
  const external = { target: '_blank', rel: 'noopener noreferrer' }

  return [
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      href: socials.linkedin || 'https://www.linkedin.com/in/almustapha-sunusi/',
      ...external,
    },
    {
      label: 'GitHub',
      icon: 'github',
      href: socials.github || 'https://github.com/mustapha0611',
      ...external,
    },
    {
      label: 'TikTok',
      icon: 'tiktok',
      href: socials.tiktok || 'https://www.tiktok.com/@musteey.dev',
      ...external,
    },
    { label: 'Instagram', icon: 'instagram', href: socials.instagram, ...external },
    {
      label: 'Email',
      icon: 'mail',
      href: `mailto:${props.profile?.email || 'mustaphasunusi5@gmail.com'}`,
    },
    { label: 'Resume', icon: 'download', ...getResumeLink(props.profile) },
  ].filter((link) => Boolean(link.href))
})
</script>
