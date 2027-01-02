import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Locale, Messages } from '../globals'
import { locales } from './consts'

const loadMessages = async (locale: Locale | undefined) => {
  // It comes from the address. For /cv.pdf, which the middleware lets through,
  // it's "cv.pdf".
  if (!locale || !locales.includes(locale)) notFound()

  return (await import(`../messages/${locale}.json`)).default
}

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale
  const messages = await loadMessages(locale)

  return { locale: locale!, messages }
})

export const getMessages: (locale: Locale) => Promise<Messages> = loadMessages
