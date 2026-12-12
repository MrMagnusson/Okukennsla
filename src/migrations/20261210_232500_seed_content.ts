import type { MigrateDownArgs, MigrateUpArgs } from '@payloadcms/db-postgres'

import { seed } from '../seed/content'

// Setur inn upphafsefni (síður, valmynd, eyðublað) ef engar síður eru til.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await seed(payload, req)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Efni er ekki fjarlægt sjálfkrafa.
}
