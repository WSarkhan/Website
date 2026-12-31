import type { ProjectArtName } from '../../data/projects'

function AutomationArt() {
  return (
    <svg
      viewBox="0 0 160 79"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M49 40h16m30 0h16" strokeDasharray="3 4" />
      <rect x="17" y="25" width="32" height="30" rx="6" />
      <rect x="64" y="25" width="32" height="30" rx="6" />
      <rect x="111" y="25" width="32" height="30" rx="6" />
      <path
        d="M26 35h14m-14 5h14m-14 5h9m46-13-7 10h6l-1 7 7-10h-6zM120 40l5 5 9-10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function DevToolArt() {
  return (
    <svg
      viewBox="0 0 160 79"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <rect x="31" y="20" width="98" height="40" rx="7" />
      <path d="M31 32h98m-64 0v28" />
      <circle cx="40" cy="26" r="1.5" fill="currentColor" />
      <path d="M43 42h11m-11 7h10m22-6h41m-41 8h30" strokeLinecap="round" />
    </svg>
  )
}

const art = {
  automation: AutomationArt,
  'dev-tool': DevToolArt,
} satisfies Record<ProjectArtName, () => React.JSX.Element>

export function ProjectArt({ name }: { name: ProjectArtName }) {
  const Art = art[name]
  return <Art />
}
