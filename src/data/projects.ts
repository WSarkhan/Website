export type ProjectArtName = 'web-app' | 'automation' | 'dev-tool'

export type Project = {
  id: string
  tag: string
  title: string
  description: string
  art: ProjectArtName
  /** Shown top right on the card. */
  status: string
}

/**
 * Placeholders until real case studies exist. The first entry is the featured
 * card. Cards stay non-interactive until there is a real page to link to.
 */
export const projects: Project[] = [
  {
    id: 'web-application',
    tag: 'Featured project',
    title: 'Web application',
    description: 'Reserved for a software case study. Illustration only.',
    art: 'web-app',
    status: 'Placeholder',
  },
  {
    id: 'workflow-automation',
    tag: 'Automation',
    title: 'Workflow automation',
    description: 'Reserved for an example of a manual process made simpler.',
    art: 'automation',
    status: 'Placeholder',
  },
  {
    id: 'developer-tool',
    tag: 'Side project',
    title: 'Developer tool',
    description: 'Reserved for a small build or experiment.',
    art: 'dev-tool',
    status: 'Placeholder',
  },
]
