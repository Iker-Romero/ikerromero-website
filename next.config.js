import intlPlugin from 'next-intl/plugin'

const withNextIntl = intlPlugin()

export default withNextIntl({
  reactStrictMode: false,
  redirects: async () => [
    // The pages of the freelance site
    {
      source: '/:locale(en|es)/:page(contact|terms|privacy-policy)',
      destination: '/:locale',
      permanent: true
    }
  ],
  images: {
    formats: ['image/avif', 'image/webp']
  }
})
