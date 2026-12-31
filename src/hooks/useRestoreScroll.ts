import { useLayoutEffect, useReducer } from 'react'

const STORAGE_KEY = 'ward-scroll'

function saveScroll() {
  try {
    sessionStorage.setItem(STORAGE_KEY, String(window.scrollY))
  } catch {
    // Storage is unavailable, so leave it to the browser.
  }
}

function readSavedScroll(): number | null {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY)
    return saved === null ? null : Number(saved)
  } catch {
    return null
  }
}

function restoreScroll() {
  const [navigation] = performance.getEntriesByType(
    'navigation'
  ) as PerformanceNavigationTiming[]

  if (navigation && navigation.type !== 'navigate') {
    const top = readSavedScroll()
    if (top !== null) window.scrollTo({ top, behavior: 'instant' })
  } else if (window.location.hash) {
    // The browser looks for the target before React has rendered it.
    document
      .getElementById(window.location.hash.slice(1))
      ?.scrollIntoView({ behavior: 'instant' })
  }
}

// The page is empty until React renders, so the browser can't restore the
// scroll in time. Rendering again lets the nav read the new position before
// the first paint.
export function useRestoreScroll() {
  const [, renderAgain] = useReducer((count: number) => count + 1, 0)

  useLayoutEffect(() => {
    restoreScroll()
    renderAgain()
    window.addEventListener('pagehide', saveScroll)
    return () => window.removeEventListener('pagehide', saveScroll)
  }, [])
}
