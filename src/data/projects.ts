export type ProjectArtName = 'web-app' | 'automation' | 'dev-tool'

export type Project = {
  id: string
  tag: string
  title: string
  description: string
  art: ProjectArtName
  status: string
}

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
