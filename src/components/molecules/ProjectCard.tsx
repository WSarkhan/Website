import type { Project } from '../../data/projects'
import { ProjectArt } from '../atoms/ProjectArt'
import { Tag } from '../atoms/Tag'

type ProjectCardProps = {
  project: Project
  /** The large card. It spans both rows from the md breakpoint up. */
  featured?: boolean
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const cardStyle = featured
    ? 'bg-card-featured md:col-span-3 md:row-span-2'
    : 'bg-card md:col-span-2'
  const artStyle = featured
    ? 'flex-1 border border-line bg-card p-3 *:max-w-md'
    : 'bg-card-featured *:max-w-40'

  return (
    <article
      className={`flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-line p-4 md:p-6 lg:p-8 ${cardStyle}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Tag>{project.tag}</Tag>
        <span className="text-sm text-muted">{project.status}</span>
      </div>
      <div
        className={`grid min-h-24 place-items-center overflow-hidden rounded-xl text-accent *:w-full ${artStyle}`}
        aria-hidden="true"
      >
        <ProjectArt name={project.art} />
      </div>
      <div className="grid gap-2">
        <h3 className="text-2xl lg:text-3xl xl:text-4xl">{project.title}</h3>
        <p className="max-w-md text-muted">{project.description}</p>
      </div>
    </article>
  )
}
