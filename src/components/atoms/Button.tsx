const base =
  'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 py-2 font-bold transition-colors motion-reduce:transition-none'

const variants = {
  primary: 'border-accent bg-lilac text-on-lilac hover:bg-lilac-hover',
  secondary:
    'border-line-strong bg-card-featured text-main hover:bg-lilac hover:text-on-lilac',
}

type ButtonProps = {
  children: string
  variant?: keyof typeof variants
  /** Renders a link when set, otherwise a submit button. */
  href?: string
}

export function Button({ children, variant = 'primary', href }: ButtonProps) {
  const className = `${base} ${variants[variant]}`
  return href ? (
    <a className={className} href={href}>
      {children}
    </a>
  ) : (
    <button className={className} type="submit">
      {children}
    </button>
  )
}
