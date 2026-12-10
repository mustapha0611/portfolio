<template>
  <header class="sticky top-0 z-30 border-b border-outline-variant bg-surface">
    <div
      class="mx-auto flex max-w-6xl items-center justify-between px-5 py-gutter-md md:px-gutter-xl"
    >
      <a
        href="#top"
        class="flex items-center gap-gutter-sm rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        @click="closeMenu"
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
          href="#services"
          class="font-body text-label-lg text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
        >
          Services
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
          @click="toggleMenu"
        >
          <AppIcon :name="mobileOpen ? 'close' : 'menu'" :size="22" />
        </button>
      </div>
    </div>

    <Teleport to="body">
      <nav
        ref="mobileNav"
        id="mobile-nav"
        aria-label="Mobile navigation"
        :aria-hidden="!mobileOpen"
        :inert="!mobileOpen"
        class="fixed inset-0 z-40 flex h-full w-full flex-col justify-between bg-surface/60 px-5 py-gutter-md text-on-surface backdrop-blur-lg transition-transform duration-300 ease-out md:hidden"
        :class="mobileOpen ? 'translate-x-0 pointer-events-auto' : '-translate-x-full pointer-events-none'"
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
            @click="closeMenu"
          >
            <AppIcon name="close" :size="22" />
          </button>
        </div>

        <div class="flex flex-col gap-gutter-lg py-gutter-xl">
          <a
            href="#projects"
            class="mobile-nav-link font-display text-headline-lg text-on-surface hover:underline"
            @click="closeMenu"
          >
            Projects
          </a>
          <a
            href="#experience"
            class="mobile-nav-link font-display text-headline-lg text-on-surface hover:underline"
            @click="closeMenu"
          >
            Experience
          </a>
          <a
            href="#about"
            class="mobile-nav-link font-display text-headline-lg text-on-surface hover:underline"
            @click="closeMenu"
          >
            About &amp; Stack
          </a>
          <a
            href="#services"
            class="mobile-nav-link font-display text-headline-lg text-on-surface hover:underline"
            @click="closeMenu"
          >
            Services
          </a>
          <a
            href="#contact"
            class="mobile-nav-link font-display text-headline-lg text-on-surface hover:underline"
            @click="closeMenu"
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
    </Teleport>
  </header>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import AppIcon from '../AppIcon.vue'

defineProps({
  isDark: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['toggle-theme'])

const mobileOpen = ref(false)
const mobileNav = ref(null)
let desktopQuery = null

function menuLinks() {
  return mobileNav.value?.querySelectorAll('.mobile-nav-link') || []
}

function openMenu() {
  mobileOpen.value = true

  nextTick(() => {
    const links = menuLinks()
    if (!links.length) return

    gsap.killTweensOf(links)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(links, { clearProps: 'transform,opacity' })
      return
    }

    gsap.fromTo(
      links,
      { x: -28, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.35,
        stagger: 0.07,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      },
    )
  })
}

function closeMenu() {
  gsap.killTweensOf(menuLinks())
  mobileOpen.value = false
}

function toggleMenu() {
  if (mobileOpen.value) closeMenu()
  else openMenu()
}

function closeOnEscape(event) {
  if (event.key === 'Escape') closeMenu()
}

function closeOnDesktop(event) {
  if (event.matches) closeMenu()
}

watch(mobileOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('keydown', closeOnEscape)
  desktopQuery = window.matchMedia('(min-width: 768px)')
  desktopQuery.addEventListener('change', closeOnDesktop)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', closeOnEscape)
  desktopQuery?.removeEventListener('change', closeOnDesktop)
  document.body.style.overflow = ''
})
</script>
