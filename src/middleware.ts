import createMiddleware from 'next-intl/middleware'

import { defaultLocale, localePrefix, locales } from './consts'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix,
  // Each page declares its own alternates (see getAlternates). The ones that the
  // middleware adds as a header sent x-default to an address without a language.
  alternateLinks: false
})

export const config = {
  // Every page, so that an address without a language gets the visitor's. Not the
  // API, Next.js's own files or anything with an extension.
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
}
