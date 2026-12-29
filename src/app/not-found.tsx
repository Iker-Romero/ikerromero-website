'use client'

import { defaultLocale } from 'consts'
import { redirect, usePathname } from 'next/navigation'

// Render the default Next.js 404 page when a route
// is requested that doesn't match the middleware and
// therefore doesn't have a locale associated with it.

export default function NotFound() {
  const pathname = usePathname()

  // From the root. Without the first slash, /foo/bar.txt went to
  // /foo/en/foo/bar.txt, which isn't found either, and so on forever.
  redirect(`/${defaultLocale}${pathname}`)
}
