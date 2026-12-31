export function TextLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: string
  className?: string
}) {
  return (
    <a
      className={`inline-flex min-h-11 items-center text-accent underline underline-offset-4 transition-colors hover:text-accent-hover motion-reduce:transition-none ${className}`}
      href={href}
    >
      {children}
    </a>
  )
}
