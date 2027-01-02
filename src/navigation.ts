import { createNavigation } from 'next-intl/navigation'

import { localePrefix, locales } from './consts'

export const { Link, redirect, usePathname, useRouter } = createNavigation({
  locales,
  localePrefix
})
