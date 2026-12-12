import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Page } from '../../../payload-types'

// Vefurinn er lítill: þegar síða breytist eru allar síður (á báðum tungumálum) endurnýjaðar,
// svo valmyndir og tenglar á milli síðna séu alltaf réttir.
const revalidateSite = () => {
  revalidatePath('/[lang]', 'layout')
  revalidateTag('pages-sitemap', 'max')
}

export const revalidatePage: CollectionAfterChangeHook<Page> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const wasPublished = previousDoc?._status === 'published'
    if (doc._status === 'published' || wasPublished) {
      payload.logger.info(`Endurnýja vefinn eftir breytingu á „${doc.slug}“`)
      revalidateSite()
    }
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Page> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) revalidateSite()
  return doc
}
