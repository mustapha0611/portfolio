import { onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Shared page-level motion: hero reveal, profile marquee, and scroll-triggered
 * fade-ups. Project grids and accordions own their animations because they are
 * created/filtered after this runs.
 */
export function usePortfolioMotion(rootRef) {
  const reducedMotion = ref(false)
  let ctx = null

  onMounted(() => {
    reducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion.value || !rootRef.value) return

    ctx = gsap.context(() => {
      gsap.from('[data-animate="hero-reveal"]', {
        y: 14,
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

      gsap.utils.toArray('[data-animate="fade-up"]').forEach((element) => {
        gsap.from(element, {
          y: 16,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            once: true,
          },
        })
      })

      gsap.utils.toArray('[data-animate="chip-group"]').forEach((group) => {
        const chips = group.querySelectorAll('span')
        if (!chips.length) return

        gsap.from(chips, {
          y: 8,
          duration: 0.32,
          stagger: 0.025,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: group,
            start: 'top 92%',
            once: true,
          },
        })
      })
    }, rootRef.value)
  })

  onBeforeUnmount(() => {
    ctx?.revert()
    ctx = null
  })

  return { reducedMotion }
}
