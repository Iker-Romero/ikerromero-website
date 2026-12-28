import { Badge } from '@/components/Badge'
import Link from '@/components/Link/Link'
import { ProjectId, projects } from '@/components/Projects/data'
import { cn } from '@/lib/utils'
import { getMessages } from 'i18n'
import { ExternalLink } from 'lucide-react'
import { getLocale } from 'next-intl/server'
import Image from 'next/image'

type Props = {
  id: ProjectId
  /** A card inside a section, or a section of its own beside its picture */
  variant?: 'card' | 'feature'
}

const Project = async ({ id, variant = 'card' }: Props) => {
  const locale = await getLocale()
  const messages = await getMessages(locale)
  const { image, link, technologies } = projects[id]
  const { name, badge, description, linkText } = messages.projects.items[id]

  const isFeature = variant === 'feature'
  const Heading = isFeature ? 'h2' : 'h3'

  return (
    <article
      className={cn(
        'grid gap-x-8 gap-y-4',
        isFeature && 'md:grid-cols-2 md:items-center'
      )}
    >
      <Image
        className={cn('w-full h-auto rounded-xl', isFeature && 'md:order-last')}
        src={image[locale]}
        alt=""
        // The first one is on the first screen on a computer
        priority={id === 'habitsflow'}
        width={860}
        height={600}
        sizes="(max-width: 767px) calc(100vw - 2rem), 434px"
      />
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Heading>{name}</Heading>
          <Badge colorScheme="yellow">{badge}</Badge>
        </div>
        <p>{description}</p>
        <p className="text-sm text-text-medium">{technologies.join(', ')}</p>
        <Link href={link} target="_blank" variant="action">
          {linkText}
          <ExternalLink aria-hidden className="size-4" />
        </Link>
      </div>
    </article>
  )
}

export default Project
