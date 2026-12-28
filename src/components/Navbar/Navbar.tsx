import Link from '@/components/Link/Link'
import { LOCALE_NAMES, locales } from 'consts'
import { getLocale } from 'next-intl/server'

const Navbar = async () => {
  const locale = await getLocale()
  const otherLocales = locales.filter(l => l !== locale)

  return (
    <nav className="w-full max-w-225 mx-auto flex justify-between items-center h-14 md:h-20 px-4">
      <Link id="navbarLogo" href="/" variant="logo">
        {'< Iker />'}
      </Link>
      {otherLocales.map(l => (
        <Link key={l} href="/" locale={l} lang={l} variant="action">
          {LOCALE_NAMES[l]}
        </Link>
      ))}
    </nav>
  )
}

export default Navbar
