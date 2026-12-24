import { Button } from '../atoms/Button'
import { Container } from '../atoms/Container'
import { Tag } from '../atoms/Tag'
import { TextLink } from '../atoms/TextLink'

export function Hero() {
  return (
    <Container className="pt-12 pb-10 md:pt-16 md:pb-12 lg:pt-24 lg:pb-16">
      <Tag>Ward Sarkhan</Tag>
      <h1 className="my-4 text-5xl md:text-6xl lg:text-7xl xl:text-8xl">
        Software developer
      </h1>
      <p className="max-w-xl text-muted md:text-lg lg:text-xl">
        I’m Ward. My background is in quantity surveying, where I learnt to spot
        the work that software could make easier.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-semibold">
        <Button href="#work">View selected work</Button>
        <TextLink href="#contact">Get in touch</TextLink>
      </div>
    </Container>
  )
}
