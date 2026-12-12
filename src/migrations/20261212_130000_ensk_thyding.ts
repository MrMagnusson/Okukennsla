import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { enskThyding } from './data/enskThyding'

/**
 * Fyllir út ensku útgáfuna með fyrstu þýðingu á efninu.
 * - Aðeins enskir reitir sem eru tómir fá þýðingu; enskur texti sem þegar er til helst.
 * - Texti sem er ekki í þýðingarlistanum (t.d. slóðir, verð, nöfn reita) helst óbreyttur.
 * Breytir engu á íslensku útgáfunni.
 */

type Json = unknown

const isRichText = (v: Json): v is { root: Json } =>
  typeof v === 'object' && v !== null && 'root' in v

const translate = (is: Json, en: Json): Json => {
  if (typeof is === 'string') {
    if (typeof en === 'string' && en.trim() && en !== is) return en
    return enskThyding[is] ?? is
  }
  if (Array.isArray(is)) {
    const enRows = Array.isArray(en) ? en : []
    return is.map((row, i) => {
      const id = typeof row === 'object' && row !== null && 'id' in row ? row.id : undefined
      const match = id !== undefined ? enRows.find((r) => r && r.id === id) : enRows[i]
      return translate(row, match)
    })
  }
  if (typeof is === 'object' && is !== null) {
    if (isRichText(is) && isRichText(en)) return en // Enskur texti þegar til
    const enObj = (typeof en === 'object' && en !== null ? en : {}) as Record<string, Json>
    return Object.fromEntries(
      Object.entries(is).map(([key, value]) =>
        key === 'id' || key === 'blockType' ? [key, value] : [key, translate(value, enObj[key])],
      ),
    )
  }
  return is
}

const strip = (doc: Record<string, Json>) => {
  const { id: _id, createdAt: _c, updatedAt: _u, globalType: _g, ...rest } = doc
  return rest
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const context = { disableRevalidate: true }

  for (const collection of ['pages', 'forms'] as const) {
    const { docs } = await payload.find({
      collection,
      locale: 'is',
      depth: 0,
      limit: 1000,
      pagination: false,
      draft: false,
      req,
    })
    for (const doc of docs) {
      const en = await payload.findByID({
        collection,
        id: doc.id,
        locale: 'en',
        fallbackLocale: false,
        depth: 0,
        draft: false,
        req,
      })
      const data = translate(strip(doc as unknown as Record<string, Json>), en) as Record<
        string,
        Json
      >
      await payload.update({
        collection,
        id: doc.id,
        locale: 'en',
        data: data as never,
        depth: 0,
        context,
        req,
      })
      payload.logger.info(`Ensk þýðing: ${collection} ${doc.id}`)
    }
  }

  for (const slug of ['settings', 'header', 'footer'] as const) {
    const is = await payload.findGlobal({ slug, locale: 'is', depth: 0, req })
    const en = await payload.findGlobal({
      slug,
      locale: 'en',
      fallbackLocale: false,
      depth: 0,
      req,
    })
    const data = translate(strip(is as unknown as Record<string, Json>), en) as Record<string, Json>
    await payload.updateGlobal({ slug, locale: 'en', data: data as never, depth: 0, context, req })
    payload.logger.info(`Ensk þýðing: ${slug}`)
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Enski textinn er látinn standa; honum má breyta eða eyða í vefstjórninni.
}
