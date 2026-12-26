import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cars_cars" ADD COLUMN "cutout" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_cars_cars" ADD COLUMN "cutout" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_cars_cars" DROP COLUMN "cutout";
  ALTER TABLE "_pages_v_blocks_cars_cars" DROP COLUMN "cutout";`)
}
