import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { applyEnglishTranslation } from './data/applyEnglishTranslation'

/**
 * Fyllir út ensku útgáfuna með fyrstu þýðingu á efninu.
 * - Aðeins enskir reitir sem eru tómir fá þýðingu; enskur texti sem þegar er til helst.
 * - Texti sem er ekki í þýðingarlistanum (t.d. slóðir, verð, nöfn reita) helst óbreyttur.
 * Breytir engu á íslensku útgáfunni.
 */

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyEnglishTranslation(payload, req)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Enski textinn er látinn standa; honum má breyta eða eyða í vefstjórninni.
}
