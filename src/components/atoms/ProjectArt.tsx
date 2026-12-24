import type { ProjectArtName } from '../../data/projects'

function WebAppArt() {
  return (
    <svg viewBox="0 0 430 245" fill="none">
      <rect
        className="fill-art"
        x="10"
        y="14"
        width="410"
        height="217"
        rx="13"
      />
      <rect
        className="fill-card stroke-art-line"
        x="34"
        y="33"
        width="362"
        height="179"
        rx="9"
      />
      <path className="stroke-art-line" d="M34 55h362M114 55v157" />
      <g fill="currentColor">
        <circle cx="48" cy="44" r="2" />
        <circle cx="57" cy="44" r="2" />
        <circle cx="66" cy="44" r="2" />
      </g>
      <g className="stroke-art-line" strokeLinecap="round">
        <path d="M49 76h39M49 93h27M49 110h36M49 127h24" />
        <path d="M140 76h116M140 88h79" />
      </g>
      <rect
        className="fill-card-featured"
        x="141"
        y="109"
        width="230"
        height="76"
        rx="6"
      />
      <path
        className="stroke-art-line"
        d="M155 167h199M155 144h199M155 124h199"
        strokeOpacity=".6"
      />
      <path
        d="m156 164 39-9 31 4 46-26 39 7 42-20"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="353" cy="120" r="4.5" fill="currentColor" />
      <g
        className="stroke-accent"
        fill="none"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M367 200q9-8 12-19m-7 14q-9 3-12-4 7-1 12 4zm4-7q1-8 9-9-1 7-9 9z" />
      </g>
    </svg>
  )
}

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
  'web-app': WebAppArt,
  automation: AutomationArt,
  'dev-tool': DevToolArt,
} satisfies Record<ProjectArtName, () => React.JSX.Element>

/** Decorative illustration for a project card. */
export function ProjectArt({ name }: { name: ProjectArtName }) {
  const Art = art[name]
  return <Art />
}
