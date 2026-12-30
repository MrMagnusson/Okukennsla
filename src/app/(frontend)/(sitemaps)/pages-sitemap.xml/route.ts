import { getServerSideSitemap } from 'next-sitemap'
import { getPayload } from 'payload'
import config from '@payload-config'
import { unstable_cache } from 'next/cache'

import { getServerSideURL } from '@/utilities/getURL'
import { englishEnabled } from '@/utilities/englishEnabled'
import { siteClosed } from '@/utilities/siteClosed'

const getPagesSitemap = unstable_cache(
  async () => {
    const payload = await getPayload({ config })
    const SITE_URL = getServerSideURL()

    const results = await payload.find({
      collection: 'pages',
      overrideAccess: false,
      draft: false,
      depth: 0,
      limit: 1000,
      pagination: false,
      where: {
        _status: {
          equals: 'published',
        },
      },
      select: {
        slug: true,
        updatedAt: true,
      },
    })

    const dateFallback = new Date().toISOString()
    const withEnglish = await englishEnabled()

    return (results.docs || [])
      .filter((page) => Boolean(page?.slug))
      .flatMap((page) => {
        const is = page.slug === 'home' ? `${SITE_URL}/` : `${SITE_URL}/${page.slug}`
        const en = page.slug === 'home' ? `${SITE_URL}/en` : `${SITE_URL}/en/${page.slug}`
        const lastmod = page.updatedAt || dateFallback
        if (!withEnglish) return [{ loc: is, lastmod }]
        // Hvor útgáfa vísar á hina (hreflang) svo leitarvélar sýni rétt tungumál.
        const alternateRefs = [
          { href: is, hreflang: 'is' },
          { href: en, hreflang: 'en' },
        ]
        return [
          { loc: is, lastmod, alternateRefs },
          { loc: en, lastmod, alternateRefs },
        ]
      })
  },
  ['pages-sitemap'],
  {
    tags: ['pages-sitemap', 'global_settings'],
  },
)

export async function GET() {
  const sitemap = (await siteClosed()) ? [] : await getPagesSitemap()

  return getServerSideSitemap(sitemap)
}
