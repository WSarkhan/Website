import { Container } from '../atoms/Container'
import { SectionHeading } from '../molecules/SectionHeading'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title">
      <Container className="grid gap-3 border-t border-line py-6 md:grid-cols-5 md:gap-5 md:py-8">
        <div className="md:col-span-2">
          <SectionHeading id="about-title" tag="Background" title="About me" />
        </div>
        <p className="max-w-xl text-muted md:col-span-3">
          I come from sports construction and quantity surveying. Working with
          estimates, forecasts and reporting got me interested in how good
          software can cut repetitive work and make the next step clearer.
        </p>
      </Container>
    </section>
  )
}
