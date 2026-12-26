import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_price_list_calculator_volume_discounts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"from_lessons" numeric,
  	"percent" numeric
  );
  
  CREATE TABLE "_pages_v_blocks_price_list_calculator_volume_discounts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"from_lessons" numeric,
  	"percent" numeric,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pages_blocks_price_list" ADD COLUMN "calculator_prepay_percent" numeric;
  ALTER TABLE "pages_blocks_price_list" ADD COLUMN "calculator_combine_discounts" boolean DEFAULT false;
  ALTER TABLE "pages_blocks_price_list_locales" ADD COLUMN "calculator_prepay_terms" varchar;
  ALTER TABLE "_pages_v_blocks_price_list" ADD COLUMN "calculator_prepay_percent" numeric;
  ALTER TABLE "_pages_v_blocks_price_list" ADD COLUMN "calculator_combine_discounts" boolean DEFAULT false;
  ALTER TABLE "_pages_v_blocks_price_list_locales" ADD COLUMN "calculator_prepay_terms" varchar;
  ALTER TABLE "pages_blocks_price_list_calculator_volume_discounts" ADD CONSTRAINT "pages_blocks_price_list_calculator_volume_discounts_1512742d_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_price_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_price_list_calculator_volume_discounts" ADD CONSTRAINT "_pages_v_blocks_price_list_calculator_volume_discou_28506d31_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_price_list"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_price_list_calculator_volume_discounts_order_idx" ON "pages_blocks_price_list_calculator_volume_discounts" USING btree ("_order");
  CREATE INDEX "pages_blocks_price_list_calculator_volume_discount_b17dfc5d_idx" ON "pages_blocks_price_list_calculator_volume_discounts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_price_list_calculator_volume_disco_48f18b3d_idx" ON "_pages_v_blocks_price_list_calculator_volume_discounts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_price_list_calculator_volume_disco_24fb45f9_idx" ON "_pages_v_blocks_price_list_calculator_volume_discounts" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_price_list_calculator_volume_discounts" CASCADE;
  DROP TABLE "_pages_v_blocks_price_list_calculator_volume_discounts" CASCADE;
  ALTER TABLE "pages_blocks_price_list" DROP COLUMN "calculator_prepay_percent";
  ALTER TABLE "pages_blocks_price_list" DROP COLUMN "calculator_combine_discounts";
  ALTER TABLE "pages_blocks_price_list_locales" DROP COLUMN "calculator_prepay_terms";
  ALTER TABLE "_pages_v_blocks_price_list" DROP COLUMN "calculator_prepay_percent";
  ALTER TABLE "_pages_v_blocks_price_list" DROP COLUMN "calculator_combine_discounts";
  ALTER TABLE "_pages_v_blocks_price_list_locales" DROP COLUMN "calculator_prepay_terms";`)
}
