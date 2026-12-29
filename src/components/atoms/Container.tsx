import type { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className="px-4 md:px-9">
      <div className={`mx-auto max-w-6xl ${className ?? ''}`}>{children}</div>
    </div>
  )
}
