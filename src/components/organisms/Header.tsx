import { ThemeSwitch } from '../atoms/ThemeSwitch'
import { WardMark } from '../atoms/WardMark'
import { Container } from '../atoms/Container'
import { SectionNav } from '../molecules/SectionNav'

export function Header() {
  return (
    <header className="top-0 z-10 tall:sticky border-b border-line bg-page">
      <Container className="grid grid-cols-2 items-center gap-1 py-2 xs:flex">
        <div className="flex flex-1">
          <WardMark />
        </div>
        <SectionNav />
        <div className="flex flex-1 justify-end">
          <ThemeSwitch />
        </div>
      </Container>
    </header>
  )
}
