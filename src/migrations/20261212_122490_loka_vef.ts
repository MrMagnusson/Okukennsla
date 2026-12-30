import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" ADD COLUMN "site_closed" boolean DEFAULT false;
  ALTER TABLE "settings_locales" ADD COLUMN "closed_heading" varchar;
  ALTER TABLE "settings_locales" ADD COLUMN "closed_text" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "settings" DROP COLUMN "site_closed";
  ALTER TABLE "settings_locales" DROP COLUMN "closed_heading";
  ALTER TABLE "settings_locales" DROP COLUMN "closed_text";`)
}
