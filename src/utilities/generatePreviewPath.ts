import type { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import type { PayloadRequest } from 'payload'

type Props = {
  slug: string | null | undefined
  req: PayloadRequest
}

export const generatePreviewPath = ({ slug, req }: Props) => {
  if (slug === undefined || slug === null) return null

  const base = slug === 'home' ? '/' : `/${encodeURIComponent(slug)}`
  // Forskoðun sýnir það tungumál sem er valið í vefstjórninni.
  const path = req?.locale === 'en' ? (base === '/' ? '/en' : `/en${base}`) : base

  const params = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${params.toString()}`
}
