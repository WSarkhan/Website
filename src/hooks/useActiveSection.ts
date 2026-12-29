import { useEffect, useState, useSyncExternalStore } from 'react'

export type SectionId = 'home' | 'work' | 'about'

const sectionByHash: Partial<Record<string, SectionId>> = {
  '': 'home',
  '#top': 'home',
  '#work': 'work',
  '#about': 'about',
  '#contact': 'about',
}

function getScrolledSection(): SectionId {
  if (window.scrollY <= 0) return 'home'

  const pageHeight = document.documentElement.scrollHeight
  const atBottom = window.scrollY + window.innerHeight >= pageHeight - 2
  if (atBottom) return 'about'

  // A third of the way down the screen, but never behind the sticky header.
  const activationLine = Math.max(window.innerHeight / 3, 140)
  for (const id of ['about', 'work'] as const) {
    const top = document.getElementById(id)?.getBoundingClientRect().top
    if (top !== undefined && top <= activationLine) return id
  }
  return 'home'
}

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}

export function useActiveSection(): SectionId {
  const scrolledSection = useSyncExternalStore(subscribe, getScrolledSection)
  const [clickedSection, setClickedSection] = useState<SectionId | null>(null)

  // Keep the clicked link highlighted until the smooth scroll finishes, so the
  // pill doesn't stop at the sections it passes.
  useEffect(() => {
    let following = false
    const follow = (hash: string) => {
      following = true
      setClickedSection(sectionByHash[hash] ?? null)
    }
    const release = () => {
      following = false
      setClickedSection(null)
    }
    // Scrolling by hand stops the page where it is.
    const interrupt = () => {
      if (!following) return
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      release()
    }
    const handleHashChange = () => follow(window.location.hash)
    const handleClick = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return
      const link =
        event.target instanceof Element && event.target.closest('a[href^="#"]')
      if (link) follow(link.getAttribute('href') ?? '')
    }

    document.addEventListener('click', handleClick)
    document.addEventListener('scrollend', release)
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('wheel', interrupt, { passive: true })
    window.addEventListener('touchmove', interrupt, { passive: true })
    return () => {
      document.removeEventListener('click', handleClick)
      document.removeEventListener('scrollend', release)
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('wheel', interrupt)
      window.removeEventListener('touchmove', interrupt)
    }
  }, [])

  // React renders after the browser first looks for the hash target, so do the
  // jump for fresh visits. Reload and Back/Forward restore their own position.
  useEffect(() => {
    const [navigation] = performance.getEntriesByType(
      'navigation'
    ) as PerformanceNavigationTiming[]
    const { hash } = window.location
    if (hash && navigation?.type === 'navigate') {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  return clickedSection ?? scrolledSection
}
