import { Container } from '../atoms/Container'
import { TextLink } from '../atoms/TextLink'
import { SectionHeading } from '../molecules/SectionHeading'

const contactLinks = [
  {
    name: 'GitHub',
    label: 'github.com/WSarkhan',
    href: 'https://github.com/WSarkhan',
  },
  {
    name: 'LinkedIn',
    label: 'linkedin.com/in/wsarkhan',
    href: 'https://www.linkedin.com/in/wsarkhan/',
  },
]

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Container className="grid gap-5 border-t border-line pt-8 pb-12 md:grid-cols-5 md:items-start md:pb-16 lg:pb-20">
        <div className="grid gap-3 md:col-span-2">
          <SectionHeading
            id="contact-title"
            tag="Contact"
            title="Let&rsquo;s talk."
          />
          <p className="max-w-sm text-muted">
            Have a project in mind, or a process you&rsquo;d like to make
            easier? Message me on LinkedIn and tell me a bit about it.
          </p>
        </div>
        <dl className="grid min-w-0 gap-3 rounded-2xl border border-line bg-surface p-4 md:col-span-3 md:p-6">
          {contactLinks.map(({ name, label, href }) => (
            <div key={name}>
              <dt className="text-sm text-muted">{name}</dt>
              <dd className="font-semibold">
                <TextLink href={href}>{label}</TextLink>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
