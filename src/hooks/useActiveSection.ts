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

/** The last section whose top has passed the point where anchor jumps land. */
function sectionAtScrollPosition(): SectionId {
  const root = document.documentElement
  const atBottom =
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= root.scrollHeight - 2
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
    // One extra pixel absorbs fractional scroll positions after a jump.
    const activationLine = Math.max(headerBottom, landing) + 1
    if (section.getBoundingClientRect().top <= activationLine) return id
  }
  return 'home'
}

/**
 * Tracks the section being read. Scrolling only updates this value: it never
 * rewrites the URL hash or moves keyboard focus.
 */
export function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>(
    () => sectionByHash[window.location.hash] ?? 'home'
  )

  useEffect(() => {
    let frame = 0
    // A followed link wins until the page moves away from where it landed. On
    // very tall screens the target may not be able to reach the activation line.
    let followed: { section: SectionId; scrollY: number } | null = null

    function update() {
      frame = 0
      if (followed && Math.abs(window.scrollY - followed.scrollY) > 2)
        followed = null
      setActive(followed?.section ?? sectionAtScrollPosition())
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    function follow(section: SectionId | undefined) {
      if (!section) return
      // Wait a frame so the browser has finished jumping to the anchor.
      requestAnimationFrame(() => {
        followed = { section, scrollY: window.scrollY }
        update()
      })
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
      document.getElementById(hash.slice(1))?.scrollIntoView()
      follow(sectionByHash[hash])
    } else {
      scheduleUpdate()
    }

    document.addEventListener('click', handleClick)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [])

  return active
}
