import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_price_list_items_calculator_role" AS ENUM('once', 'perLesson', 'none');
  CREATE TYPE "public"."enum__pages_v_blocks_price_list_items_calculator_role" AS ENUM('once', 'perLesson', 'none');
  ALTER TABLE "pages_blocks_price_list_items" ADD COLUMN "calculator_role" "enum_pages_blocks_price_list_items_calculator_role" DEFAULT 'once';
  ALTER TABLE "pages_blocks_price_list" ADD COLUMN "show_calculator" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_price_list" ADD COLUMN "calculator_min_lessons" numeric DEFAULT 15;
  ALTER TABLE "pages_blocks_price_list" ADD COLUMN "calculator_max_lessons" numeric DEFAULT 30;
  ALTER TABLE "pages_blocks_price_list_locales" ADD COLUMN "calculator_heading" varchar;
  ALTER TABLE "_pages_v_blocks_price_list_items" ADD COLUMN "calculator_role" "enum__pages_v_blocks_price_list_items_calculator_role" DEFAULT 'once';
  ALTER TABLE "_pages_v_blocks_price_list" ADD COLUMN "show_calculator" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_price_list" ADD COLUMN "calculator_min_lessons" numeric DEFAULT 15;
  ALTER TABLE "_pages_v_blocks_price_list" ADD COLUMN "calculator_max_lessons" numeric DEFAULT 30;
  ALTER TABLE "_pages_v_blocks_price_list_locales" ADD COLUMN "calculator_heading" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_price_list_items" DROP COLUMN "calculator_role";
  ALTER TABLE "pages_blocks_price_list" DROP COLUMN "show_calculator";
  ALTER TABLE "pages_blocks_price_list" DROP COLUMN "calculator_min_lessons";
  ALTER TABLE "pages_blocks_price_list" DROP COLUMN "calculator_max_lessons";
  ALTER TABLE "pages_blocks_price_list_locales" DROP COLUMN "calculator_heading";
  ALTER TABLE "_pages_v_blocks_price_list_items" DROP COLUMN "calculator_role";
  ALTER TABLE "_pages_v_blocks_price_list" DROP COLUMN "show_calculator";
  ALTER TABLE "_pages_v_blocks_price_list" DROP COLUMN "calculator_min_lessons";
  ALTER TABLE "_pages_v_blocks_price_list" DROP COLUMN "calculator_max_lessons";
  ALTER TABLE "_pages_v_blocks_price_list_locales" DROP COLUMN "calculator_heading";
  DROP TYPE "public"."enum_pages_blocks_price_list_items_calculator_role";
  DROP TYPE "public"."enum__pages_v_blocks_price_list_items_calculator_role";`)
}
