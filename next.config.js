import intlPlugin from 'next-intl/plugin'

const withNextIntl = intlPlugin()

export default withNextIntl({
  reactStrictMode: false,
  redirects: async () => [
    {
      source: '/:locale(en|es)/:page(contact|terms|privacy-policy)',
      destination: '/:locale',
      permanent: false
    }
  ],
  images: {
    formats: ['image/avif', 'image/webp']
  }
})
