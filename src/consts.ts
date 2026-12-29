// Routing

export const locales = ['en', 'es']
export const defaultLocale = 'en'
export const localePrefix = undefined // Use the default: `always`
export const LOCALE_NAMES: Record<string, string> = {
  en: 'English',
  es: 'Español'
}

// Personal data

export const NAME = 'Iker'
export const SURNAME = 'Romero'
export const FULL_NAME = `${NAME} ${SURNAME}`
export const LONG_FULL_NAME = `${FULL_NAME} Caramés`
export const EMAIL = 'ikersoftdev@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/ikerromerodev'
export const GITHUB_URL = 'https://github.com/Iker-Romero'
export const CV_PATHS: Record<string, string> = {
  en: '/Iker-Romero-CV.pdf',
  es: '/Iker-Romero-CV-ES.pdf'
}

// Metadata

export const PRODUCTION_HOSTNAME = 'ikerromero.com'
export const BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || `https://www.${PRODUCTION_HOSTNAME}`

// Colors (hex values for non-CSS contexts: meta tags, emails)

export const HEX_PRIMARY_MEDIUM = '#0e2a3a'
export const HEX_ACCENT_GOLD = '#daa658'
export const HEX_TEXT_LIGHT = '#e6e6e6'

// Analytics

export const GTM_ID = 'GTM-5HPFGSZR'
