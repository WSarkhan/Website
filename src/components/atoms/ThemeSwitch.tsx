import { useTheme } from '../../hooks/useTheme'

export function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="group grid min-h-11 min-w-14 cursor-pointer place-items-center rounded-lg"
      role="switch"
      aria-label="Dark mode"
      aria-checked={isDark}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
    >
      <span
        className="flex h-7 w-13 items-center rounded-full border border-line-strong bg-bar px-0.5"
        aria-hidden="true"
      >
        <span className="grid size-5 place-items-center rounded-full border border-accent bg-lilac text-on-lilac transition-transform group-aria-checked:translate-x-6.5 motion-reduce:transition-none">
          {isDark ? (
            <svg
              className="size-3"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19" />
            </svg>
          ) : (
            <svg
              className="size-3"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            >
              <path d="M20.5 14.2a8.7 8.7 0 0 1-10.7-10.7 8.8 8.8 0 1 0 10.7 10.7Z" />
            </svg>
          )}
        </span>
      </span>
    </button>
  )
}
