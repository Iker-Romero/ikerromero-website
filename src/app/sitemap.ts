import { BASE_URL, locales } from 'consts'
import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map(locale => ({
    url: `${BASE_URL}/${locale}`,
    lastModified: new Date()
  }))
}
