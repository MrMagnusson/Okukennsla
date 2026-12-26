import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import path from 'path'
import { fileURLToPath } from 'url'

/**
 * Bílamyndir með útklipptum bakgrunni, svo bílarnir standi á sama lita fleti. Þær koma aðeins í
 * stað frjálsu myndanna af Wikimedia Commons; mynd sem eigandinn hefur sett inn sjálfur, t.d. af
 * eigin bíl, helst óbreytt.
 */
const dirname = path.dirname(fileURLToPath(import.meta.url))

const IMAGES = [
  {
    replaces: /^xpeng[-_]g6(?!-utklippt)/i,
    car: /xpeng/i,
    file: 'xpeng-g6-utklippt.webp',
    alt: { is: 'Hvítur Xpeng G6 rafbíll, séður aftan frá hlið', en: 'White Xpeng G6 electric car, rear side view' },
    credit: null,
  },
  {
    replaces: /^kia[-_]xceed(?!-utklippt)/i,
    car: /xceed/i,
    file: 'kia-xceed-utklippt.webp',
    alt: { is: 'Blár Kia XCeed, séður að framan', en: 'Blue Kia XCeed, front view' },
    // Leyfið krefst þess að höfundar sé getið og að sagt sé frá breytingum á myndinni.
    credit: 'Mynd: Alexander Migl, CC BY-SA 4.0, klippt úr bakgrunni',
  },
]

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }
  const home = (
    await payload.find({
      collection: 'pages',
      where: { slug: { equals: 'home' } },
      locale: 'is',
      depth: 1,
      limit: 1,
      draft: false,
      req,
    })
  ).docs[0]
  if (!home) return

  // Bílar sem eru enn með frjálsu myndina
  const matches = new Map<string, (typeof IMAGES)[number]>()
  for (const b of home.layout || []) {
    if (b.blockType !== 'cars') continue
    for (const car of b.cars || []) {
      const filename = typeof car.media === 'object' ? car.media?.filename : null
      const image = IMAGES.find((i) => i.car.test(car.name || '') && i.replaces.test(filename || ''))
      if (car.id && image) matches.set(car.id, image)
    }
  }
  if (!matches.size) return

  const ids = new Map<string, number>()
  for (const image of new Set(matches.values())) {
    const created = await payload.create({
      collection: 'media',
      data: { alt: image.alt.is, credit: image.credit },
      filePath: path.resolve(dirname, 'data/myndir', image.file),
      locale: 'is',
      context,
      req,
    })
    await payload.update({
      collection: 'media',
      id: created.id,
      data: { alt: image.alt.en },
      locale: 'en',
      context,
      req,
    })
    ids.set(image.file, created.id)
  }

  const current = await payload.findByID({
    collection: 'pages',
    id: home.id,
    locale: 'is',
    depth: 0,
    draft: false,
    req,
  })
  await payload.update({
    collection: 'pages',
    id: home.id,
    locale: 'is',
    depth: 0,
    context,
    req,
    data: {
      layout: (current.layout || []).map((b) =>
        b.blockType === 'cars'
          ? {
              ...b,
              cars: (b.cars || []).map((car) => {
                const image = car.id ? matches.get(car.id) : undefined
                return image ? { ...car, media: ids.get(image.file), cutout: true } : car
              }),
            }
          : b,
      ),
    },
  })
  payload.logger.info(`Forsíða: ${matches.size} útklipptar bílamyndir komnar inn`)
}

export async function down(_: MigrateDownArgs): Promise<void> {
  // Efnisbreyting; skipta má um myndir í vefstjórninni.
}
