<template>
  <section
    id="experience"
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

      <div
        class="flex flex-col divide-y divide-outline-variant border-y border-outline-variant lg:col-span-8"
      >
        <article
          v-for="item in experience"
          :key="item._id"
          class="flex flex-col gap-gutter-xs py-gutter-md md:gap-gutter-sm md:py-gutter-lg"
          data-animate="fade-up"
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
            class="flex list-disc flex-col gap-gutter-xs pl-5 pt-1 font-body text-body-sm text-on-surface-variant md:hidden"
          >
            <li v-for="(highlight, index) in mobileHighlights(item)" :key="index">
              {{ highlight }}
            </li>
          </ul>

          <ul
            v-if="item.highlights?.length"
            class="hidden list-disc flex-col gap-gutter-xs pl-5 pt-1 font-body text-body-md text-on-surface-variant md:flex"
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
defineProps({
  experience: {
    type: Array,
    default: () => [],
  },
})

function companyLine(item) {
  return [item.company, item.location].filter(Boolean).join(' · ')
}

function mobileHighlights(item) {
  return item.highlightsMobile?.length ? item.highlightsMobile : item.highlights || []
}
</script>
