import type { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import type { PayloadRequest } from 'payload'

type Props = {
  slug: string | null | undefined
  req: PayloadRequest
}

export const generatePreviewPath = ({ slug }: Props) => {
  if (slug === undefined || slug === null) return null

  const path = slug === 'home' ? '/' : `/${encodeURIComponent(slug)}`

  const params = new URLSearchParams({
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${params.toString()}`
}
