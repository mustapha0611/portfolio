<template>
  <section
    id="experience"
    ref="sectionRef"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div class="grid grid-cols-1 items-start gap-gutter-md md:gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-sm lg:col-span-4" data-animate="fade-up">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
          Experience
        </h2>
        <p
          class="hidden max-w-prose text-pretty font-body text-body-md text-on-surface-variant md:block"
        >
          Full-stack government platforms, security remediation, and high-converting frontend
          products.
        </p>
      </div>

      <div class="flex flex-col gap-gutter-md lg:col-span-8">
        <article
          v-for="item in experience"
          :key="item._id"
          class="experience-card flex flex-col gap-gutter-xs rounded-md border border-outline-variant bg-surface-lowest p-gutter-md transition-colors duration-state-change ease-state-change hover:border-on-surface md:gap-gutter-sm md:p-gutter-lg"
          data-animate="experience-card"
        >
          <div class="flex flex-wrap items-baseline justify-between gap-gutter-sm">
            <h3 class="font-headline text-title-md text-on-surface md:text-title-lg">
              {{ item.role }}
            </h3>
            <span class="shrink-0 font-label text-label-sm text-on-surface-variant">
              {{ item.period }}
            </span>
          </div>

          <p class="font-label text-label-md text-on-surface-variant">
            {{ companyLine(item) }}
          </p>

          <ul
            v-if="mobileHighlights(item).length"
            class="experience-highlights flex list-disc flex-col gap-gutter-xs pl-5 pt-1 font-body text-body-sm text-on-surface-variant md:hidden"
          >
            <li v-for="(highlight, index) in mobileHighlights(item)" :key="index">
              {{ highlight }}
            </li>
          </ul>

          <ul
            v-if="item.highlights?.length"
            class="experience-highlights hidden list-disc flex-col gap-gutter-xs pl-5 pt-1 font-body text-body-md text-on-surface-variant md:flex"
          >
            <li v-for="(highlight, index) in item.highlights" :key="index">
              {{ highlight }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  experience: {
    type: Array,
    default: () => [],
  },
})

const sectionRef = ref(null)
let ctx = null

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function setupMotion() {
  if (ctx) {
    ctx.revert()
    ctx = null
  }

  if (prefersReducedMotion() || !sectionRef.value) return

  ctx = gsap.context(() => {
    // Cards glide/scale in on enter, then recede as the next card scrolls up.
    sectionRef.value.querySelectorAll('.experience-card').forEach((card) => {
      gsap.from(card, {
        y: 28,
        scale: 0.96,
        duration: 0.55,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.to(card, {
        y: -10,
        scale: 0.96,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: {
          trigger: card,
          start: 'top 22%',
          end: 'bottom 10%',
          scrub: 0.5,
        },
      })
    })

    // Only the list visible at the current breakpoint is animated.
    sectionRef.value.querySelectorAll('.experience-highlights').forEach((group) => {
      if (getComputedStyle(group).display === 'none') return

      const items = group.querySelectorAll('li')
      if (!items.length) return

      gsap.from(items, {
        x: -8,
        y: 8,
        duration: 0.4,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })
    })
  }, sectionRef.value)
}

onMounted(async () => {
  await nextTick()
  setupMotion()
})

watch(
  () => props.experience,
  async () => {
    await nextTick()
    setupMotion()
  },
)

onBeforeUnmount(() => {
  ctx?.revert()
  ctx = null
})

function companyLine(item) {
  return [item.company, item.location].filter(Boolean).join(' · ')
}

function mobileHighlights(item) {
  return item.highlightsMobile?.length ? item.highlightsMobile : item.highlights || []
}
</script>
