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
          I&rsquo;m a full-stack developer with a background in economics,
          estimating and quantity surveying. I&rsquo;ve built web and mobile
          apps professionally with TypeScript, React, Node.js and PostgreSQL. I
          now work in sports construction, where I also automate the slow,
          manual parts of commercial reporting. I like building useful systems
          for problems I&rsquo;ve seen first-hand.
        </p>
      </Container>
    </section>
  )
}
