import Footer from '@/components/Footer/Footer'
import Navbar from '@/components/Navbar/Navbar'
import { cn } from '@/lib/utils'
import { GoogleTagManager } from '@next/third-parties/google'
import {
  BASE_URL,
  FULL_NAME,
  GTM_ID,
  HEX_PRIMARY_MEDIUM,
  locales
} from 'consts'
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server'
import { Exo_2 } from 'next/font/google'
import { ReactNode } from 'react'
import ClientLogic from 'utils/ClientLogic'
import { PHProvider } from 'utils/PostHogProvider'
import { getAlternates } from 'utils/metadata'

import { Locale } from '../../../globals'
import './globals.css'

const exo = Exo_2({ subsets: ['latin'] })

type Props = {
  children: ReactNode
  params: { locale: Locale }
}

export async function generateStaticParams() {
  return locales.map(locale => ({ locale }))
}

export const generateMetadata = async ({ params: { locale } }: Props) => {
  unstable_setRequestLocale(locale)

  const t = await getTranslations({ locale, namespace: 'home' })

  const title = FULL_NAME
  const description = t('metaDescription')

  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    alternates: getAlternates({ locale, pathname: '' }),
    openGraph: {
      type: 'website',
      url: BASE_URL,
      locale,
      title,
      description,
      images: [
        {
          url: '/images/iker/ratio2-closeupShot-v2.webp',
          width: 1200,
          height: 600
        },
        {
          url: '/images/iker/ratio1-closeupShot-v2.webp',
          width: 800,
          height: 800
        }
      ]
    }
  }
}

export default async function RootLayout({
  children,
  params: { locale }
}: Props) {
  unstable_setRequestLocale(locale)

  return (
    <html lang={locale}>
      <head>
        <meta name="msapplication-TileColor" content={HEX_PRIMARY_MEDIUM} />
      </head>

      <PHProvider>
        <body
          className={cn(
            exo.className,
            'flex flex-col min-h-screen bg-primary-medium leading-normal antialiased text-text-light'
          )}
        >
          <header className="sticky top-0 z-10 bg-primary-light supports-[backdrop-filter:blur(5px)]:bg-primary-light/25 supports-[backdrop-filter:blur(5px)]:backdrop-blur-[5px] supports-[backdrop-filter:blur(5px)]:backface-hidden supports-[backdrop-filter:blur(5px)]:border-b supports-[backdrop-filter:blur(5px)]:border-white/5">
            <Navbar />
          </header>
          <main className="grow shrink-0 max-w-225 w-full px-4 pt-page pb-24 self-center">
            {children}
          </main>
          <Footer />

          <ClientLogic />

          {process.env.NEXT_PUBLIC_ENABLE_GTM === 'true' && (
            <GoogleTagManager gtmId={GTM_ID} />
          )}
        </body>
      </PHProvider>
    </html>
  )
}
