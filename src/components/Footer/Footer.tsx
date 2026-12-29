import GitHub from '@/components/Icons/GitHub'
import LinkedIn from '@/components/Icons/LinkedIn'
import Link from '@/components/Link/Link'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from 'consts'
import { getTranslations } from 'next-intl/server'

const profiles = [
  { name: 'LinkedIn', href: LINKEDIN_URL, Icon: LinkedIn },
  { name: 'GitHub', href: GITHUB_URL, Icon: GitHub }
]

const Footer = async () => {
  const t = await getTranslations('footer')

  return (
    <footer className="bg-primary-dark py-section">
      <div className="max-w-225 mx-auto px-4 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h2>{t('title')}</h2>
          <p>{t('text')}</p>
        </div>
        <Link
          href={`mailto:${EMAIL}`}
          variant="action"
          className="text-xl md:text-2xl"
        >
          {EMAIL}
        </Link>
        <div className="flex flex-wrap gap-x-8 gap-y-4">
          {profiles.map(({ name, href, Icon }) => (
            <Link key={name} {...{ href }} target="_blank" variant="action">
              <Icon className="h-5" />
              {name}
            </Link>
          ))}
        </div>
        <p className="text-sm text-text-dark">{t('copyright')}</p>
      </div>
    </footer>
  )
}

export default Footer
