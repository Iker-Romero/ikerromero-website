import { buttonVariants } from '@/components/Button/Button'
import Link from '@/components/Link/Link'
import Photo from '@/components/Photo/Photo'
import { cn } from '@/lib/utils'
import { CV_PATHS, EMAIL, FULL_NAME } from 'consts'
import { getMessages } from 'i18n'
import { FileText, Mail } from 'lucide-react'
import { getLocale } from 'next-intl/server'

const Hero = async () => {
  const locale = await getLocale()
  const { hero } = await getMessages(locale)

  return (
    <section className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[1fr_17.5rem] gap-x-4 md:gap-x-12 gap-y-4 md:gap-y-6">
      <Photo className="md:col-start-2 md:row-start-1 md:row-span-4" />
      <div className="self-center">
        <h1 className="text-3xl md:text-[2.5rem]">{FULL_NAME}</h1>
        <p className="md:text-xl font-medium">{hero.role}</p>
      </div>
      <p className="col-span-2 md:col-span-1 md:text-lg">{hero.description}</p>
      <dl className="col-span-2 md:col-span-1 divide-y divide-white/10 border-y border-white/10">
        {hero.facts.map(({ label, value }, i) => (
          <div
            key={label}
            className="grid grid-cols-[6rem_1fr] md:grid-cols-[8rem_1fr] gap-x-4 py-2"
          >
            <dt className="text-text-medium">{label}</dt>
            <dd
              className={cn(
                'font-medium',
                i === 0 && 'font-bold text-accent-gold'
              )}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="col-span-2 md:col-span-1 flex flex-wrap gap-4">
        <Link href={`mailto:${EMAIL}`} variant="callToAction">
          <Mail aria-hidden className="size-5" />
          {hero.email}
        </Link>
        {/* Not a Link, which would look for the file inside /en or /es */}
        <a
          href={CV_PATHS[locale]}
          target="_blank"
          className={buttonVariants({ variant: 'callToActionSecondary' })}
        >
          <FileText aria-hidden className="size-5" />
          {hero.cv}
        </a>
      </div>
    </section>
  )
}

export default Hero
