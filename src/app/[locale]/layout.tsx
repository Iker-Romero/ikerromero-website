import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import { cn } from '@/lib/utils'
import { BASE_URL, FULL_NAME, HEX_PRIMARY_MEDIUM, locales } from 'consts'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Exo_2 } from 'next/font/google'
import { ReactNode } from 'react'
import { getAlternates } from 'utils/metadata'

import { Locale } from '../../../globals'
import './globals.css'

const exo = Exo_2({ subsets: ['latin'] })

type Props = {
  children: ReactNode
  params: Promise<{ locale: Locale }>
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }))
}

export const generateMetadata = async ({ params }: Props) => {
  const { locale } = await params
  setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'home' })

  const title = FULL_NAME
  const description = t('metaDescription')
  const alternates = getAlternates({ locale, pathname: '' })

  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates,
    openGraph: {
      type: 'website',
      // This language's page. Facebook takes the texts from this address, and the
      // root would send it to the English page.
      url: alternates.canonical,
      locale,
      title,
      description,
      images: [
        // LinkedIn asks for at least 1200x627, and not every app shows a WebP
        { url: '/images/iker/link-preview.jpg', width: 1200, height: 630 }
      ]
    }
  }
}

export default async function RootLayout({ children, params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <html lang={locale}>
      <head>
        <meta name="msapplication-TileColor" content={HEX_PRIMARY_MEDIUM} />
      </head>

      <body
        className={cn(
          exo.className,
          'flex flex-col min-h-screen bg-primary-medium leading-normal antialiased text-text-light'
        )}
      >
        {/* For the links, which need the language. No text goes to the browser. */}
        <NextIntlClientProvider messages={null}>
          <header>
            <Navbar />
          </header>
          <main className="grow shrink-0 max-w-225 w-full px-4 pt-intro pb-page self-center">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
