import createMiddleware from 'next-intl/middleware'

import { defaultLocale, localePrefix, locales } from './consts'

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix,
  // Each page declares its own alternates (see getAlternates). The ones that the
  // middleware adds as a header sent x-default to an address without a language.
  alternateLinks: false,
  // The chosen language is remembered for a year. By default, only until the
  // browser closes.
  localeCookie: { maxAge: 60 * 60 * 24 * 365 }
})

export const config = {
  // Every page, so that an address without a language gets the visitor's. Not
  // Next.js's own files or anything with an extension.
  matcher: ['/((?!_next|_vercel|.*\\..*).*)']
}
