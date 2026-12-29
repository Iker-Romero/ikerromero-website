import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { Locale, Messages } from '../globals'
import { locales } from './consts'

const loadMessages = async (locale: Locale) => {
  // It comes from the address. For /cv.pdf, which the middleware lets through,
  // it's "cv.pdf".
  if (!locales.includes(locale)) notFound()

  return (await import(`../messages/${locale}.json`)).default
}

export default getRequestConfig(async ({ locale }) => ({
  messages: await loadMessages(locale)
}))

export const getMessages: (locale: Locale) => Promise<Messages> = loadMessages
