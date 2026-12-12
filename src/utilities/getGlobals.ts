import type { Config } from 'src/payload-types'

import configPromise from '@payload-config'
import { type DataFromGlobalSlug, getPayload } from 'payload'
import { unstable_cache } from 'next/cache'

import type { Locale } from '@/i18n/config'
import { getLocale } from '@/i18n/server'

type Global = keyof Config['globals']

async function getGlobal<T extends Global>(
  slug: T,
  depth: number,
  locale: Locale,
): Promise<DataFromGlobalSlug<T>> {
  const payload = await getPayload({ config: configPromise })
  return payload.findGlobal({ slug, depth, locale })
}

/**
 * Sækir global (t.d. valmynd eða stillingar) á tungumáli beiðninnar, geymt í skyndiminni.
 */
export const getCachedGlobal = <T extends Global>(
  slug: T,
  depth = 0,
  locale: Locale = getLocale(),
) =>
  unstable_cache(async () => getGlobal<T>(slug, depth, locale), [slug, String(depth), locale], {
    tags: [`global_${slug}`],
  })
