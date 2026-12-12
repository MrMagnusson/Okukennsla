import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { applyEnglishTranslation } from './data/applyEnglishTranslation'

/**
 * Lagfæring á fyrstu þýðingunni: sjálfgefin gildi reita (t.d. „Verðskrá“) voru tekin sem
 * enskur texti. Nú eru enskir reitir sem enn eru á íslensku þýddir. Annar enskur texti helst.
 */
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await applyEnglishTranslation(payload, req)
}

export async function down(_args: MigrateDownArgs): Promise<void> {}
