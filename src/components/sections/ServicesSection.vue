<template>
  <section
    id="services"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div class="flex max-w-2xl flex-col gap-gutter-sm" data-animate="fade-up">
      <span class="font-label text-label-sm uppercase tracking-wider text-outline">Working Together</span>
      <h2
        class="text-balance font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg"
      >
        How I Can Help You Build Better Software.
      </h2>
      <p class="text-pretty font-body text-body-md text-on-surface-variant">
        From modern web applications to practical AI-powered solutions, I help businesses turn
        ideas into reliable digital products.
      </p>
    </div>

    <div
      id="service-grid"
      class="mt-gutter-lg grid grid-cols-1 items-stretch gap-gutter-md md:gap-gutter-lg lg:grid-cols-3 md:mt-gutter-xl"
    >
      <article
        v-for="service in services"
        :key="service.label"
        data-animate="service-card"
        class="flex flex-col justify-between gap-gutter-lg rounded-md border border-outline-variant bg-surface-lowest p-gutter-md transition-[transform,border-color] duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-on-surface md:p-gutter-lg"
      >
        <div class="flex flex-col gap-gutter-md">
          <div class="flex items-start justify-between gap-gutter-sm">
            <span
              class="rounded-sm px-2.5 py-1 font-label text-label-sm"
              :class="
                service.featured
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container text-on-surface'
              "
            >
              {{ service.label }}
            </span>
            <span
              class="flex flex-col items-end gap-0.5 text-right font-label text-label-sm"
              :title="`Converted at ₦${rateLabel} per $1`"
            >
              <span class="text-on-surface">{{ service.price }}</span>
              <span class="text-outline">{{ usdPrice(service) }}</span>
            </span>
          </div>

          <header class="flex flex-col gap-gutter-xs">
            <h3 class="font-headline text-headline-md text-on-surface">{{ service.title }}</h3>
            <p class="text-pretty font-body text-body-sm text-on-surface-variant">
              {{ service.description }}
            </p>
          </header>

          <div class="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm">
            <span class="font-label text-label-sm text-outline">DELIVERABLES</span>
            <ul class="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
              <li
                v-for="item in service.deliverables"
                :key="item"
                class="flex items-start gap-2"
              >
                <AppIcon name="check" :size="16" class="mt-0.5 shrink-0 text-on-surface" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="flex flex-wrap gap-gutter-xs pt-1">
            <span
              v-for="tag in service.tags"
              :key="tag"
              class="rounded-sm bg-surface-container-low px-2.5 py-1 font-label text-label-sm text-on-surface-variant"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        <footer class="border-t border-outline-variant pt-gutter-md">
          <a
            href="#contact"
            class="inline-flex w-full items-center justify-center gap-gutter-xs rounded-sm px-gutter-md py-2.5 font-body text-label-lg transition-colors duration-state-change ease-state-change"
            :class="
              service.featured
                ? 'bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container'
                : 'border border-outline-variant bg-surface text-on-surface hover:border-on-surface'
            "
          >
            <span>{{ service.cta }}</span>
            <AppIcon name="arrow-right" :size="16" />
          </a>
        </footer>
      </article>
    </div>

    <p
      class="mt-gutter-lg max-w-2xl font-body text-body-sm text-outline"
      data-animate="fade-up"
    >
      {{ rateNote }} Final pricing depends on scope, integrations, and delivery timeline. Reach
      out for a tailored estimate.
    </p>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import AppIcon from '../AppIcon.vue'
import { useExchangeRate } from '../../composables/useExchangeRate'

const { ngnPerUsd, formatUsd, formatRate, isLive } = useExchangeRate()

const rateLabel = computed(() => formatRate(ngnPerUsd.value))

const rateNote = computed(() =>
  isLive.value
    ? `USD estimates update live at ₦${rateLabel.value} = $1.`
    : `USD estimates use an approximate rate of ₦${rateLabel.value} = $1.`,
)

function usdPrice(service) {
  const usd = formatUsd(service.amount / ngnPerUsd.value)
  const suffix = service.interval ? `/${service.interval}` : ''
  return `≈ ${usd}${suffix}`
}

const services = [
  {
    label: 'Web Applications',
    amount: 200000,
    price: 'From ₦200,000',
    title: 'Web Application Development',
    description:
      'I build modern, responsive web applications that help businesses streamline operations, manage information and deliver seamless user experiences.',
    deliverables: [
      'Custom dashboards & admin portals',
      'Responsive business websites & web apps',
      'API integration & database-backed workflows',
    ],
    tags: ['React', 'Angular', 'Vue', 'TypeScript', 'Node.js', 'PostgreSQL'],
    cta: 'Request a Build',
    featured: true,
  },
  {
    label: 'Applied AI',
    amount: 300000,
    price: 'From ₦300,000',
    title: 'AI Solutions & Integration',
    description:
      'I integrate practical AI capabilities into web applications to automate repetitive work, improve customer support and unlock smarter workflows.',
    deliverables: [
      'AI-powered chat & support assistants',
      'Workflow automation & smart document processing',
      'LLM & API integrations tailored to your product',
    ],
    tags: ['OpenAI / LLM APIs', 'TypeScript', 'Node.js', 'Supabase', 'Prompt Workflows'],
    cta: 'Explore AI Integration',
    featured: false,
  },
  {
    label: 'Ongoing Support',
    amount: 60000,
    interval: 'month',
    price: 'From ₦60,000/month',
    title: 'Application Maintenance & Support',
    description:
      'I provide ongoing technical support, performance optimization and feature updates to keep existing web applications fast, secure and reliable.',
    deliverables: [
      'Bug fixes & UI/UX refinements',
      'Performance, security & dependency updates',
      'Ongoing feature enhancements & monitoring',
    ],
    tags: ['Angular', 'React', 'Vue', 'E2E Testing', 'Docker', 'Security & Auth'],
    cta: 'Book Monthly Support',
    featured: false,
  },
]
</script>
