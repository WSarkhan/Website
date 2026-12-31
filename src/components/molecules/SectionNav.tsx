import { useEffect, useLayoutEffect, useRef } from 'react'
import { useActiveSection, type SectionId } from '../../hooks/useActiveSection'
import { useRestoreScroll } from '../../hooks/useRestoreScroll'

const links: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
]

function placePill(nav: HTMLElement, pill: HTMLElement) {
  const link = nav.querySelector<HTMLElement>('[aria-current]')
  if (!link) return
  const linkBox = link.getBoundingClientRect()
  const x = linkBox.left - nav.getBoundingClientRect().left - nav.clientLeft
  pill.style.width = `${linkBox.width}px`
  pill.style.transform = `translateX(${x}px)`
}

export function SectionNav() {
  useRestoreScroll()
  const activeSection = useActiveSection()
  const navRef = useRef<HTMLElement>(null)
  const pillRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    if (navRef.current && pillRef.current)
      placePill(navRef.current, pillRef.current)
  }, [activeSection])

  useEffect(() => {
    const nav = navRef.current
    const pill = pillRef.current
    if (!nav || !pill) return

    // The pill should only slide between links, not on load or resize.
    const observer = new ResizeObserver(() => {
      pill.style.transition = 'none'
      placePill(nav, pill)
      // Makes the browser apply the move before the slide is switched back on.
      void pill.offsetWidth
      pill.style.transition = ''
    })
    observer.observe(nav)
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      className="relative order-last col-span-2 flex gap-0.5 justify-self-center rounded-full border border-line-strong bg-bar p-1 xs:order-none"
      aria-label="Main"
      ref={navRef}
    >
      <span
        className="absolute inset-y-1 left-0 rounded-full border border-accent bg-lilac transition-all duration-200 ease-out motion-reduce:transition-none"
        aria-hidden="true"
        ref={pillRef}
      />
      {links.map(({ id, label }) => {
        const isActive = id === activeSection
        return (
          <a
            key={id}
            className={`relative grid min-h-11 place-items-center rounded-full px-2.5 text-sm font-bold focus-visible:-outline-offset-4 md:px-5 ${
              isActive
                ? 'text-on-lilac focus-visible:outline-on-lilac forced-colors:underline'
                : 'text-main hover:bg-lilac/25 focus-visible:outline-main'
            }`}
            href={`#${id}`}
            aria-current={isActive ? 'location' : undefined}
          >
            {label}
          </a>
        )
      })}
    </nav>
  )
}
