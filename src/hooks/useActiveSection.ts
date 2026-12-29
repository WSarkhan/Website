import { useEffect, useState } from 'react'

export type SectionId = 'home' | 'work' | 'about'

/** Which nav link each anchor belongs to. Contact deliberately keeps About selected. */
const sectionByHash: Partial<Record<string, SectionId>> = {
  '': 'home',
  '#top': 'home',
  '#work': 'work',
  '#about': 'about',
  '#contact': 'about',
}

function sectionAtScrollPosition(): SectionId {
  if (window.scrollY <= 0) return 'home'

  const root = document.documentElement
  const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 2
  if (atBottom) return 'about'

  const headerBottom =
    document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
  const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0

  for (const id of ['about', 'work'] as const) {
    const section = document.getElementById(id)
    if (!section) continue
    const landing =
      scrollPadding +
      (parseFloat(getComputedStyle(section).scrollMarginTop) || 0)
    // A third of the way down, so a section counts once it fills most of the
    // screen. On short screens, use where anchor jumps land, plus one pixel for
    // fractional scroll positions.
    const activationLine = Math.max(
      window.innerHeight / 3,
      headerBottom + 1,
      landing + 1
    )
    if (section.getBoundingClientRect().top <= activationLine) return id
  }
  return 'home'
}

export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(
    () => sectionByHash[window.location.hash] ?? 'home'
  )

  useEffect(() => {
    let frame = 0
    // A followed link wins until the page moves away from where it landed. On
    // very tall screens the target may not be able to reach the activation line.
    // landedAt stays null while the page is still scrolling to the target.
    let followed: { section: SectionId; landedAt: number | null } | null = null
    let landingTimer = 0

    function update() {
      frame = 0
      const landedAt = followed?.landedAt ?? null
      if (landedAt !== null && Math.abs(window.scrollY - landedAt) > 2)
        followed = null
      setActive(followed?.section ?? sectionAtScrollPosition())
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function follow(section: SectionId | undefined) {
      if (!section) return
      followed = { section, landedAt: null }
      waitForLanding()
      scheduleUpdate()
    }

    function waitForLanding() {
      clearTimeout(landingTimer)
      landingTimer = window.setTimeout(() => {
        if (followed) followed.landedAt = window.scrollY
      }, 150)
    }

    function handleScroll() {
      if (followed?.landedAt === null) waitForLanding()
      scheduleUpdate()
    }

    function handleManualScroll() {
      if (followed?.landedAt !== null) return
      followed = null
      scheduleUpdate()
    }

    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return
      const link =
        event.target instanceof Element && event.target.closest('a[href^="#"]')
      if (link) follow(sectionByHash[link.getAttribute('href') ?? ''])
    }

    // React renders after the browser first looks for the hash target, so do the
    // jump for fresh visits. Reload and Back/Forward restore their own position.
    const [navigation] = performance.getEntriesByType(
      'navigation'
    ) as PerformanceNavigationTiming[]
    const { hash } = window.location
    if (hash && navigation?.type === 'navigate') {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
      follow(sectionByHash[hash])
    } else {
      scheduleUpdate()
    }

    document.addEventListener('click', handleClick)
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('wheel', handleManualScroll, { passive: true })
    window.addEventListener('touchmove', handleManualScroll, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(landingTimer)
      document.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('wheel', handleManualScroll)
      window.removeEventListener('touchmove', handleManualScroll)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return active
}
