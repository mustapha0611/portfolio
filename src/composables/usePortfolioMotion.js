import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Shared page-level motion: hero reveal, profile marquee, section headings,
 * fade-ups, about prose, tech-stack chips, and the contact form. Data-driven
 * blocks (project grid, experience cards) own their animations so they can be
 * replayed after Sanity content swaps in.
 */
export function usePortfolioMotion(rootRef) {
  const reducedMotion = ref(false)
  let ctx = null

  onMounted(() => {
    reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion.value || !rootRef.value) return

    ctx = gsap.context(() => {
      gsap.from('[data-animate="hero-reveal"]', {
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      })

      const marquee = rootRef.value.querySelector('#profile-marquee')
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          duration: 18,
          ease: 'none',
          repeat: -1,
        })
      }

      rootRef.value.querySelectorAll('main section h2').forEach((heading) => {
        gsap.from(heading, {
          x: -14,
          y: 8,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: heading,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      gsap.utils.toArray('[data-animate="fade-up"]').forEach((element) => {
        gsap.from(element, {
          y: 18,
          duration: 0.48,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      rootRef.value.querySelectorAll('#about .max-w-prose').forEach((group) => {
        const items = group.querySelectorAll('li, p')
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

      gsap.utils.toArray('[data-animate="chip-group"]').forEach((group) => {
        const chips = group.querySelectorAll('span')
        if (!chips.length) return

        gsap.from(chips, {
          y: 10,
          scale: 0.94,
          duration: 0.34,
          stagger: 0.025,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      const serviceGrid = rootRef.value.querySelector('#service-grid')
      if (serviceGrid) {
        const cards = serviceGrid.querySelectorAll('[data-animate="service-card"]')
        if (cards.length) {
          gsap.from(cards, {
            y: 22,
            scale: 0.97,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: serviceGrid,
              start: 'top 88%',
              once: true,
            },
          })
        }
      }

      const contactItems = rootRef.value.querySelectorAll('#contact-form label, #contact-form button')
      if (contactItems.length) {
        gsap.from(contactItems, {
          y: 14,
          duration: 0.4,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '#contact-form',
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        })
      }
    }, rootRef.value)
  })

  onBeforeUnmount(() => {
    ctx?.revert()
    ctx = null
  })

  return { reducedMotion }
}
