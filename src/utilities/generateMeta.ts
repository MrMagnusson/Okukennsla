import type { Metadata } from 'next'

import type { Media, Page } from '../payload-types'

import { localizePath, ogLocale, type Locale } from '@/i18n/config'

import { mergeOpenGraph } from './mergeOpenGraph'

const SITE_NAME: Record<Locale, string> = {
  is: 'Kristín Stefanía ökukennari',
  en: 'Kristín Stefanía, driving instructor',
}

const imageUrl = (image?: Media | number | string | null) => {
  if (image && typeof image === 'object') return image.sizes?.og?.url || image.url || undefined
  return undefined
}

type Args = { doc: Partial<Page> | null; locale?: Locale; hasEnglish?: boolean }

export const generateMeta = async ({
  doc,
  locale = 'is',
  hasEnglish = false,
}: Args): Promise<Metadata> => {
  const siteName = SITE_NAME[locale]
  const title =
    doc?.meta?.title ||
    (doc?.title && doc.slug !== 'home' ? `${doc.title} | ${siteName}` : siteName)
  const description = doc?.meta?.description || undefined
  const ogImage = imageUrl(doc?.meta?.image)

  const basePath = doc?.slug && doc.slug !== 'home' ? `/${doc.slug}` : '/'
  const path = localizePath(basePath, locale)

  return {
    title,
    description,
    alternates: {
      canonical: path,
      // Segir leitarvélum að sama síða sé líka til á hinu tungumálinu.
      ...(hasEnglish
        ? {
            languages: {
              is: basePath,
              en: localizePath(basePath, 'en'),
              'x-default': basePath,
            },
          }
        : {}),
    },
    openGraph: mergeOpenGraph({
      title,
      description,
      url: path,
      locale: ogLocale[locale],
      siteName,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    }),
  }
}
