import { Tag } from '../atoms/Tag'

type SectionHeadingProps = {
  id: string
  title: string
  tag?: string
}

export function SectionHeading({ id, title, tag }: SectionHeadingProps) {
  return (
    <div className="grid gap-2">
      {tag && <Tag>{tag}</Tag>}
      <h2 className="text-4xl lg:text-5xl xl:text-6xl" id={id}>
        {title}
      </h2>
    </div>
  )
}
