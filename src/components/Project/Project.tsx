import { Badge } from '@/components/Badge'
import Link from '@/components/Link/Link'
import { ProjectId, projects } from '@/components/Projects/data'
import { getMessages } from 'i18n'
import { ExternalLink } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import Image from 'next/image'

type Props = {
  id: ProjectId
}

const Project = async ({ id }: Props) => {
  const locale = await getLocale()
  const messages = await getMessages(locale)
  const { image, link, technologies } = projects[id]
  const { name, badge, description, linkText } = messages.projects.items[id]

  return (
    <article className="flex flex-col gap-4">
      <Image
        className="w-full h-auto rounded-xl"
        src={image[locale]}
        alt=""
        // The first one is on the first screen on a computer
        priority={id === 'habitsflow'}
        width={860}
        height={600}
        sizes="(max-width: 767px) calc(100vw - 2rem), 434px"
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3>{name}</h3>
        <Badge colorScheme="yellow">{badge}</Badge>
      </div>
      <p>{description}</p>
      <p className="text-sm text-text-medium">{technologies.join(', ')}</p>
      <Link href={link} target="_blank" variant="action" className="mt-auto">
        {linkText}
        <ExternalLink aria-hidden className="size-4" />
      </Link>
    </article>
  )
}

export default Project
