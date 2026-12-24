export function TextLink({
  href,
  children,
}: {
  href: string
  children: string
}) {
  return (
    <a
      className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 transition-colors hover:text-accent-hover motion-reduce:transition-none"
      href={href}
    >
      {children}
    </a>
  )
}
