import { projects } from '../../data/projects'
import { Container } from '../atoms/Container'
import { ProjectCard } from '../molecules/ProjectCard'
import { SectionHeading } from '../molecules/SectionHeading'

export function WorkGrid() {
  return (
    <section id="work" aria-labelledby="work-title">
      <Container className="grid gap-5 border-t border-line pt-5 pb-12 md:pb-16 lg:pb-20">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <SectionHeading id="work-title" title="Selected work" />
          <p className="text-muted">Project placeholders for this preview.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-5 md:grid-rows-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              featured={index === 0}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
