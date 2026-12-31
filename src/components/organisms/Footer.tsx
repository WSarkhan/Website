import { Container } from '../atoms/Container'
import { TextLink } from '../atoms/TextLink'
import { WardMark } from '../atoms/WardMark'

export function Footer() {
  return (
    <footer className="border-t border-line bg-bar text-muted">
      <Container className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-3">
        <div className="flex items-center gap-5">
          <WardMark />
          <div>
            <strong>Ward Sarkhan</strong>
            <p>Software developer</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-5" aria-label="Footer links">
          <TextLink href="#work">Work</TextLink>
          <TextLink href="#about">About</TextLink>
          <TextLink href="#contact">Contact</TextLink>
        </nav>
      </Container>
      <Container className="flex flex-wrap items-center justify-between gap-x-5 border-t border-line py-3 text-sm">
        <span>© {new Date().getFullYear()} Ward Sarkhan</span>
        <TextLink href="#home">Back to top</TextLink>
      </Container>
    </footer>
  )
}
