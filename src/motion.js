import { useLayoutEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Match the reference's wheel damping and layered hero movement.
// Lenis uses 1 - exp(-60 * lerp * seconds), independent of the refresh rate.
const wheelLerp = 0.07
const heroTravel = 0.55

function attachMotion() {
  const hero = document.querySelector('.hero')
  const sections = document.querySelectorAll('main > section:not(.hero), footer')
  const scroll = new Lenis({
    autoRaf: true,
    lerp: wheelLerp,
    smoothWheel: true,
    syncTouch: false,
    prevent: node => node.tagName === 'DIALOG'
  })

  let heroHeight = hero.offsetHeight
  let lastY = -1
  function updateHero() {
    const y = Math.min(heroHeight, Math.max(0, window.scrollY))
    if (y === lastY) return
    lastY = y
    hero.style.setProperty('--hero-offset', y * heroTravel + 'px')
    hero.classList.toggle('past-top', y > 40)
  }

  const resize = new ResizeObserver(() => {
    heroHeight = hero.offsetHeight
    updateHero()
  })
  resize.observe(hero)
  updateHero()
  window.addEventListener('scroll', updateHero, { passive: true })

  // A link should take over immediately, even in the tail of a wheel gesture.
  // Leave fragment navigation, history and keyboard focus to the browser.
  function stopGlide(event) {
    if (scroll.isScrolling === 'smooth' && event.target.closest('a[href^="#"]')) {
      scroll.scrollTo(window.scrollY, { immediate: true })
    }
  }
  document.addEventListener('click', stopGlide)

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      observer.unobserve(entry.target)
      entry.target.classList.remove('awaiting-entry')
    }
  }, { rootMargin: '0px 0px -10% 0px' })

  // Skip anything already being read, including on a history restoration.
  const belowFold = [...sections].filter(section =>
    section.getBoundingClientRect().top >= window.innerHeight * .9
  )
  for (const section of belowFold) {
    section.classList.add('awaiting-entry')
    observer.observe(section)
  }

  return () => {
    scroll.destroy()
    observer.disconnect()
    resize.disconnect()
    window.removeEventListener('scroll', updateHero)
    document.removeEventListener('click', stopGlide)
    hero.style.removeProperty('--hero-offset')
    hero.classList.remove('past-top')
    for (const section of sections) section.classList.remove('awaiting-entry')
  }
}

export function useScrollMotion() {
  useLayoutEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let detach
    function sync() {
      detach?.()
      detach = preference.matches ? undefined : attachMotion()
    }
    sync()
    preference.addEventListener('change', sync)
    return () => {
      preference.removeEventListener('change', sync)
      detach?.()
    }
  }, [])
}

