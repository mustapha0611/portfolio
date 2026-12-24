<template>
  <section
    id="contact"
    class="mx-auto max-w-6xl border-t border-outline-variant px-5 py-section-sm md:px-gutter-xl md:py-section-lg"
  >
    <div class="grid grid-cols-1 items-start gap-gutter-md md:gap-gutter-xl lg:grid-cols-12">
      <div class="flex flex-col gap-gutter-md lg:col-span-5" data-animate="fade-up">
        <h2 class="font-headline text-headline-lg-mobile text-on-surface md:text-headline-lg">
          Let's work together
        </h2>
        <p class="max-w-prose text-pretty font-body text-body-md text-on-surface-variant">
          {{ contactBlurb }}
        </p>
        <div class="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
          <a
            :href="`mailto:${email}`"
            class="inline-flex items-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-low px-gutter-md py-2 font-label text-label-md text-on-surface transition-colors duration-state-change ease-state-change hover:border-on-surface"
          >
            <AppIcon name="mail" :size="18" class="text-on-surface" />
            <span>{{ email }}</span>
          </a>
          <a
            v-bind="resume"
            class="inline-flex items-center gap-gutter-xs rounded-full border border-outline-variant bg-surface-low px-gutter-md py-2 font-label text-label-md text-on-surface transition-colors duration-state-change ease-state-change hover:border-on-surface"
          >
            <AppIcon name="download" :size="18" class="text-on-surface" />
            <span>Download Resume</span>
          </a>
        </div>

        <div v-if="socialLinks.length" class="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="link.label"
            class="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant transition-colors duration-state-change ease-state-change hover:text-on-surface"
          >
            <AppIcon :name="link.icon" :size="16" />
            <span>{{ link.label }}</span>
          </a>
        </div>
      </div>

      <div
        class="rounded-md border border-outline-variant bg-surface-lowest p-gutter-md md:p-gutter-xl lg:col-span-7"
        data-animate="fade-up"
      >
        <form id="contact-form" class="flex flex-col gap-gutter-md" @submit.prevent="handleSubmit">
          <div class="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-on-surface">Name</span>
              <input
                v-model="form.name"
                type="text"
                required
                placeholder="Your name"
                class="w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface transition-colors duration-state-change ease-state-change placeholder:text-outline focus:border-on-surface focus:outline-none focus:ring-1 focus:ring-on-surface"
              />
            </label>

            <label class="flex flex-col gap-gutter-xs">
              <span class="font-label text-label-md text-on-surface">Email</span>
              <div class="relative flex items-center">
                <AppIcon
                  name="mail"
                  :size="18"
                  class="pointer-events-none absolute left-gutter-md text-outline"
                />
                <input
                  v-model="form.email"
                  type="email"
                  required
                  inputmode="email"
                  placeholder="you@company.com"
                  class="w-full rounded-sm border border-outline-variant bg-surface py-3 pl-11 pr-gutter-md font-body text-body-md text-on-surface transition-colors duration-state-change ease-state-change placeholder:text-outline focus:border-on-surface focus:outline-none focus:ring-1 focus:ring-on-surface"
                />
              </div>
            </label>
          </div>

          <label class="flex flex-col gap-gutter-xs">
            <span class="font-label text-label-md text-on-surface">Message</span>
            <textarea
              v-model="form.message"
              rows="4"
              required
              placeholder="Tell me about the role, project, or timeline..."
              class="w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface transition-colors duration-state-change ease-state-change placeholder:text-outline focus:border-on-surface focus:outline-none focus:ring-1 focus:ring-on-surface"
            ></textarea>
          </label>

          <div class="flex items-center justify-between gap-gutter-md pt-gutter-xs">
            <p
              v-if="status"
              class="font-body text-body-sm text-on-surface"
              role="status"
            >
              {{ status }}
            </p>
            <button
              type="submit"
              :disabled="isSubmitting"
              class="ml-0 inline-flex w-full items-center justify-center gap-gutter-sm rounded-full bg-primary px-gutter-lg py-3 font-body text-label-lg text-on-primary transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 sm:ml-auto sm:w-auto"
            >
              <span>{{ isSubmitting ? 'Sending...' : 'Send message' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import AppIcon from '../AppIcon.vue'
import { getResumeLink } from '../../utils/resume'

const props = defineProps({
  profile: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['toast'])

const form = ref({
  name: '',
  email: '',
  message: '',
})

const isSubmitting = ref(false)
const status = ref('')

const email = computed(() => props.profile?.email || 'mustaphasunusi5@gmail.com')
const resume = computed(() => getResumeLink(props.profile))

const contactBlurb = computed(
  () =>
    props.profile?.contactBlurb ||
    'Hiring for a frontend engineering team or scoping a freelance product build? Send a note or reach out directly.',
)

const socialLinks = computed(() => {
  const socials = props.profile?.socials || {}

  return [
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      href: socials.linkedin || 'https://www.linkedin.com/in/almustapha-sunusi/',
    },
    {
      label: 'GitHub',
      icon: 'github',
      href: socials.github || 'https://github.com/mustapha0611',
    },
    {
      label: 'TikTok',
      icon: 'tiktok',
      href: socials.tiktok || 'https://www.tiktok.com/@musteey.dev',
    },
    { label: 'Instagram', icon: 'instagram', href: socials.instagram },
  ].filter((link) => Boolean(link.href))
})

async function handleSubmit() {
  isSubmitting.value = true
  status.value = ''

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: '7de34e6b-f0d5-4e96-ad3a-b9df87cc0a33',
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
      }),
    })

    const data = await response.json()

    if (response.ok) {
      status.value = 'Message ready — thanks for reaching out.'
      form.value = { name: '', email: '', message: '' }
      emit('toast', { type: 'success', message: 'Success! Your message has been sent.' })
    } else {
      emit('toast', { type: 'error', message: data.message || 'Something went wrong.' })
    }
  } catch (error) {
    emit('toast', { type: 'error', message: 'Something went wrong. Please try again.' })
  } finally {
    isSubmitting.value = false
  }
}
</script>
