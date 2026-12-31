type ButtonProps = {
  href: string
  children: string
}

export function Button({ href, children }: ButtonProps) {
  return (
    <a
      className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-accent bg-lilac px-4 py-2 font-bold text-on-lilac transition-colors hover:bg-lilac-hover motion-reduce:transition-none"
      href={href}
    >
      {children}
    </a>
  )
}
