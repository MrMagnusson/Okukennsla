import type { Metadata } from 'next'

import type { Media, Page } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'

const SITE_NAME = 'Kristín Stefanía ökukennari'

const imageUrl = (image?: Media | number | string | null) => {
  if (image && typeof image === 'object') return image.sizes?.og?.url || image.url || undefined
  return undefined
}

export const generateMeta = async ({ doc }: { doc: Partial<Page> | null }): Promise<Metadata> => {
  const title =
    doc?.meta?.title ||
    (doc?.title && doc.slug !== 'home' ? `${doc.title} | ${SITE_NAME}` : SITE_NAME)
  const description = doc?.meta?.description || undefined
  const ogImage = imageUrl(doc?.meta?.image)

  return {
    title,
    description,
    openGraph: mergeOpenGraph({
      title,
      description,
      url: doc?.slug && doc.slug !== 'home' ? `/${doc.slug}` : '/',
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    }),
  }
}
