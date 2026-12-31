import type { Project } from '../../data/projects'

type ProjectScreenshotProps = {
  image: NonNullable<Project['image']>
  alt: string
}

export function ProjectScreenshot({ image, alt }: ProjectScreenshotProps) {
  // Lazy loading also stops the hidden theme's image from being downloaded.
  const shared = {
    alt,
    width: 617,
    height: 420,
    loading: 'lazy',
  } as const

  return (
    <div className="overflow-hidden rounded-xl border border-line transition duration-300 ease-bounce group-hover:shadow-xl group-has-focus-visible:shadow-xl motion-safe:group-hover:scale-102 motion-safe:group-hover:-rotate-1 motion-safe:group-has-focus-visible:scale-102 motion-safe:group-has-focus-visible:-rotate-1 motion-reduce:transition-none">
      <img
        className="w-full xl:object-none xl:object-left-top dark:hidden"
        src={image.light}
        srcSet={`${image.light2x} 2x`}
        {...shared}
      />
      <img
        className="hidden w-full xl:object-none xl:object-left-top dark:block"
        src={image.dark}
        srcSet={`${image.dark2x} 2x`}
        {...shared}
      />
    </div>
  )
}
