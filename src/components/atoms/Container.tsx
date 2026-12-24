import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  /** Layout classes for the content inside the page gutters. */
  className?: string
}

/** Page gutters and maximum content width. */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className="px-4 md:px-9">
      <div className={`mx-auto max-w-6xl ${className ?? ''}`}>{children}</div>
    </div>
  )
}
