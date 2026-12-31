import type { Project } from '../../data/projects'
import { ProjectArt } from '../atoms/ProjectArt'
import { ProjectScreenshot } from '../atoms/ProjectScreenshot'
import { Tag } from '../atoms/Tag'
import { TextLink } from '../atoms/TextLink'

type ProjectCardProps = {
  project: Project
  featured?: boolean
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  const cardStyle = featured
    ? 'bg-card-featured md:col-span-3 md:row-span-2'
    : 'bg-card md:col-span-2'

  return (
    <article
      className={`group relative flex min-w-0 flex-col justify-between gap-4 rounded-2xl border border-line transition duration-300 ease-bounce motion-safe:has-[a]:hover:scale-102 motion-safe:has-focus-visible:scale-102 has-[a]:hover:border-accent motion-reduce:transition-none p-4 md:p-6 lg:p-8 ${cardStyle}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <Tag>{project.tag}</Tag>
        <span className="text-sm text-muted">{project.status}</span>
      </div>
      {project.image && (
        <ProjectScreenshot
          image={project.image}
          alt={`${project.title} article page`}
        />
      )}
      {project.art && (
        <div
          className="grid min-h-24 place-items-center rounded-xl bg-card-featured text-accent *:w-full *:max-w-40"
          aria-hidden="true"
        >
          <ProjectArt name={project.art} />
        </div>
      )}
      <div className="grid gap-2">
        <h3 className="text-2xl lg:text-3xl xl:text-4xl">{project.title}</h3>
        <p className="max-w-md text-muted">{project.description}</p>
        {project.links && (
          <div className="flex flex-wrap gap-x-5 font-semibold">
            {/* The first link covers the whole card, because nesting links inside a link is invalid HTML. */}
            {project.links.map(({ label, href }, index) => (
              <TextLink
                key={href}
                href={href}
                className={
                  index === 0 ? 'after:absolute after:inset-0' : 'relative'
                }
              >
                {label}
              </TextLink>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
