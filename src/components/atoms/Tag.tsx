export function Tag({ children }: { children: string }) {
  return (
    <p className="text-sm font-bold tracking-widest text-accent uppercase">
      {children}
    </p>
  )
}
