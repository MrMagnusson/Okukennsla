import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import path from 'path'
import { fileURLToPath } from 'url'

import type { Page } from '@/payload-types'

/**
 * Myndir af kennslubílunum (frjálsar myndir af Wikimedia Commons): Xpeng G6 að framan og svartur
 * Kia XCeed. Myndunum er hlaðið upp ef þær vantar og þær settar á bílana á forsíðunni, en aðeins
 * þar sem engin mynd er fyrir eða þar sem eldri afturmyndin af Xpeng er.
 */
type Block = NonNullable<Page['layout']>[number]

const dirname = path.dirname(fileURLToPath(import.meta.url))
const OLD_XPENG = 'XPeng_G6_019.jpg'

const IMAGES = [
  {
    car: /xpeng/i,
    file: 'xpeng-g6.jpg',
    alt: 'Xpeng G6 rafbíll, séður að framan',
    credit: null,
  },
  {
    car: /xceed/i,
    file: 'kia-xceed.jpg',
    alt: 'Svartur Kia XCeed, séður að framan',
    credit: 'Mynd: Alexander Migl, CC BY-SA 4.0',
  },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }

  const mediaId = async (filename: string) =>
    (
      await payload.find({
        collection: 'media',
        where: { filename: { equals: filename } },
        limit: 1,
        depth: 0,
        req,
      })
    ).docs[0]?.id

  const ids = new Map<RegExp, number>()
  for (const img of IMAGES) {
    let id = await mediaId(img.file)
    if (!id) {
      id = (
        await payload.create({
          collection: 'media',
          data: { alt: img.alt, credit: img.credit },
          filePath: path.resolve(dirname, 'data/myndir', img.file),
          locale: 'is',
          // Án `req`: myndageymslan sleppir annars öllum myndum nema þeirri fyrstu í sömu beiðni.
          context: { ...context },
        })
      ).id
    }
    ids.set(img.car, id)
  }
  const oldXpeng = await mediaId(OLD_XPENG)

  const home = (
    await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      locale: 'is',
      depth: 0,
      limit: 1,
      draft: false,
      req,
    })
  ).docs[0]
  if (!home?.layout?.some((b) => b.blockType === 'cars')) return

  let changed = false
  const layout: Block[] = home.layout.map((b) => {
    if (b.blockType !== 'cars') return b
    return {
      ...b,
      cars: (b.cars || []).map((c) => {
        const current = typeof c.media === 'object' ? c.media?.id : c.media
        const match = IMAGES.find((img) => img.car.test(c.name || ''))
        if (!match || (current && current !== oldXpeng)) return c
        changed = true
        return { ...c, media: ids.get(match.car) }
      }),
    }
  })
  if (!changed) return

  await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'is',
    depth: 0,
    context,
    req,
    data: { layout },
  })
  payload.logger.info('Forsíða: myndir komnar á kennslubílana')
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
