import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import path from 'path'
import { fileURLToPath } from 'url'

/**
 * Kia-myndirnar skiluðu sér ekki í myndageymsluna á Vercel, því þær voru vistaðar í sömu beiðni og
 * önnur mynd. Hér eru þær sendar aftur, hvor í sinni beiðni. Lýsingar útklipptu myndanna lentu líka
 * á ensku og fara aftur á íslensku, nema eigandinn hafi breytt þeim.
 */
const dirname = path.dirname(fileURLToPath(import.meta.url))

const UPLOADS = ['kia-xceed.jpg', 'kia-xceed-utklippt.webp']

const ALTS = [
  {
    file: 'xpeng-g6-utklippt.webp',
    from: 'White Xpeng G6 electric car, rear side view',
    to: 'Hvítur Xpeng G6 rafbíll, séður aftan frá hlið',
  },
  {
    file: 'kia-xceed-utklippt.webp',
    from: 'Blue Kia XCeed, front view',
    to: 'Blár Kia XCeed, séður að framan',
  },
]

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const find = async (filename: string) =>
    (
      await payload.find({
        collection: 'media',
        where: { filename: { equals: filename } },
        depth: 0,
        limit: 1,
      })
    ).docs[0]

  for (const { file, from, to } of ALTS) {
    const doc = await find(file)
    if (doc?.alt !== from) continue
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: { alt: to },
      context: { disableRevalidate: true },
    })
  }

  for (const file of UPLOADS) {
    const doc = await find(file)
    if (!doc) continue
    await payload.update({
      collection: 'media',
      id: doc.id,
      data: {},
      filePath: path.resolve(dirname, 'data/myndir', file),
      overwriteExistingFiles: true,
      context: { disableRevalidate: true },
    })
    payload.logger.info(`Kia-mynd send aftur í myndageymsluna: ${file}`)
  }
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Efnisbreyting; ekkert til að taka til baka.
}
