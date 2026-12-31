import ncNewsDark2x from '../assets/nc-news-dark-2x.avif'
import ncNewsDark from '../assets/nc-news-dark.avif'
import ncNewsLight2x from '../assets/nc-news-light-2x.avif'
import ncNewsLight from '../assets/nc-news-light.avif'

export type ProjectArtName = 'automation' | 'dev-tool'

export type Project = {
  id: string
  tag: string
  title: string
  description: string
  status: string
  // Screenshots are 617 x 420, the card's exact size, because shrinking blurs text. The 2x ones are double that.
  image?: { light: string; light2x: string; dark: string; dark2x: string }
  art?: ProjectArtName
  links?: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    id: 'nc-news',
    tag: 'Full-stack project',
    title: 'NC News',
    description:
      'A news site where you can browse articles by topic, sort them, vote and comment. Built with React, Node.js, Express and PostgreSQL.',
    image: {
      light: ncNewsLight,
      light2x: ncNewsLight2x,
      dark: ncNewsDark,
      dark2x: ncNewsDark2x,
    },
    status: 'Live',
    links: [
      { label: 'Visit NC News', href: 'https://news.wsarkhan.com' },
      {
        label: 'Code on GitHub',
        href: 'https://github.com/WSarkhan/nc-news-fullstack',
      },
    ],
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
