<template>
  <header class="sticky top-0 z-30 border-b border-outline-variant bg-surface">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-5 py-gutter-md md:px-gutter-xl"
    >
      <a
        href="#top"
        class="flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        @click="mobileOpen = false"
      >
        <span
          class="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-primary font-label text-label-md text-on-primary"
        >
          SA
        </span>
        <span class="font-headline text-title-md text-on-surface">
          <span class="sm:hidden">Sunusi A.</span>
          <span class="hidden sm:inline">Sunusi Almustapha</span>
        </span>
      </a>

      <nav aria-label="Primary navigation" class="hidden items-center gap-gutter-xl md:flex">
        <a
          href="#projects"
          class="font-body text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          Projects
        </a>
        <a
          href="#experience"
          class="font-body text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          Experience
        </a>
        <a
          href="#about"
          class="font-body text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          About
        </a>
        <a
          href="#contact"
          class="inline-flex items-center rounded-full bg-primary px-gutter-md py-2 font-body text-label-lg text-on-primary transition-colors duration-state-change ease-state-change hover:bg-primary-container"
        >
          Contact
        </a>
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="$emit('toggle-theme')"
        >
          <AppIcon :name="isDark ? 'sun' : 'moon'" :size="20" />
        </button>
      </nav>

      <div class="flex items-center gap-gutter-sm md:hidden">
        <a
          href="#contact"
          class="inline-flex items-center rounded-full bg-primary px-gutter-md py-1.5 font-body text-label-lg text-on-primary"
        >
          Contact
        </a>
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="$emit('toggle-theme')"
        >
          <AppIcon :name="isDark ? 'sun' : 'moon'" :size="20" />
        </button>
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Toggle navigation menu"
          aria-controls="mobile-nav"
          :aria-expanded="mobileOpen"
          @click="mobileOpen = !mobileOpen"
        >
          <AppIcon :name="mobileOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <nav
      v-show="mobileOpen"
      id="mobile-nav"
      aria-label="Mobile navigation"
      class="fixed inset-0 z-40 flex h-full w-full flex-col justify-between bg-surface/80 px-5 py-gutter-md text-on-surface backdrop-blur-xl md:hidden"
    >
      <div class="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
        <div class="flex items-center gap-gutter-sm">
          <span
            class="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-primary font-label text-label-md text-on-primary"
          >
            SA
          </span>
          <span class="font-headline text-title-md text-on-surface">Sunusi A.</span>
        </div>
        <button
          type="button"
          class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          aria-label="Close navigation menu"
          @click="mobileOpen = false"
        >
          <AppIcon name="close" :size="22" />
        </button>
      </div>

      <div class="flex flex-col gap-gutter-lg py-gutter-xl">
        <a
          href="#projects"
          class="font-display text-headline-lg text-on-surface hover:underline"
          @click="mobileOpen = false"
        >
          Projects
        </a>
        <a
          href="#experience"
          class="font-display text-headline-lg text-on-surface hover:underline"
          @click="mobileOpen = false"
        >
          Experience
        </a>
        <a
          href="#about"
          class="font-display text-headline-lg text-on-surface hover:underline"
          @click="mobileOpen = false"
        >
          About &amp; Stack
        </a>
        <a
          href="#contact"
          class="font-display text-headline-lg text-on-surface hover:underline"
          @click="mobileOpen = false"
        >
          Contact
        </a>
      </div>

      <div class="flex items-center justify-between border-t border-outline-variant pt-gutter-md">
        <span class="font-label text-label-sm text-on-surface-variant">
          mustaphasunusi5@gmail.com
        </span>
        <span class="font-label text-label-sm text-outline">2026</span>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from '../AppIcon.vue'

defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle-theme'])

const mobileOpen = ref(false)

function closeOnEscape(event) {
  if (event.key === 'Escape') mobileOpen.value = false
}

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', closeOnEscape)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', closeOnEscape)
  document.body.style.overflow = ''
})
</script>
