import { useLayoutEffect, useState, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

// The inline script in index.html reads the same key before first paint.
const STORAGE_KEY = 'ward-theme'
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

function readSavedTheme(): Theme | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function subscribeToDevice(onChange: () => void) {
  darkQuery.addEventListener('change', onChange)
  return () => darkQuery.removeEventListener('change', onChange)
}

/** Follows the device theme until the visitor picks one, then remembers their choice. */
export function useTheme() {
  const deviceIsDark = useSyncExternalStore(
    subscribeToDevice,
    () => darkQuery.matches
  )
  const [chosen, setChosen] = useState(readSavedTheme)
  const theme: Theme = chosen ?? (deviceIsDark ? 'dark' : 'light')

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    setChosen(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage is unavailable, so the choice lasts for this visit only.
    }
  }

  return { theme, toggleTheme }
}
