import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_options_items_icon" AS ENUM('none', 'manual', 'automatic');
  CREATE TYPE "public"."enum_pages_blocks_feature_image_side" AS ENUM('right', 'left');
  CREATE TYPE "public"."enum__pages_v_blocks_options_items_icon" AS ENUM('none', 'manual', 'automatic');
  CREATE TYPE "public"."enum__pages_v_blocks_feature_image_side" AS ENUM('right', 'left');
  CREATE TABLE "pages_blocks_feature_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"image_side" "enum_pages_blocks_feature_image_side" DEFAULT 'right',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_feature_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials_items_locales" (
  	"text" varchar,
  	"author" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_testimonials_locales" (
  	"heading" varchar DEFAULT 'Það sem nemendur segja',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_feature" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"image_side" "enum__pages_v_blocks_feature_image_side" DEFAULT 'right',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_feature_locales" (
  	"kicker" varchar,
  	"heading" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_facts_locales" (
  	"value" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_items_locales" (
  	"text" varchar,
  	"author" varchar,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_testimonials_locales" (
  	"heading" varchar DEFAULT 'Það sem nemendur segja',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_steps_locales" ADD COLUMN "finish" varchar DEFAULT 'Ökuskírteinið í höfn';
  ALTER TABLE "pages_blocks_options_items" ADD COLUMN "icon" "enum_pages_blocks_options_items_icon" DEFAULT 'none';
  ALTER TABLE "pages_blocks_options_items_locales" ADD COLUMN "fit" varchar;
  ALTER TABLE "_pages_v_blocks_steps_locales" ADD COLUMN "finish" varchar DEFAULT 'Ökuskírteinið í höfn';
  ALTER TABLE "_pages_v_blocks_options_items" ADD COLUMN "icon" "enum__pages_v_blocks_options_items_icon" DEFAULT 'none';
  ALTER TABLE "_pages_v_blocks_options_items_locales" ADD COLUMN "fit" varchar;
  ALTER TABLE "pages_blocks_feature_points" ADD CONSTRAINT "pages_blocks_feature_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_points_locales" ADD CONSTRAINT "pages_blocks_feature_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature" ADD CONSTRAINT "pages_blocks_feature_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature" ADD CONSTRAINT "pages_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_feature_locales" ADD CONSTRAINT "pages_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_facts" ADD CONSTRAINT "pages_blocks_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_facts_locales" ADD CONSTRAINT "pages_blocks_about_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_items" ADD CONSTRAINT "pages_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_items_locales" ADD CONSTRAINT "pages_blocks_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials" ADD CONSTRAINT "pages_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_testimonials_locales" ADD CONSTRAINT "pages_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_points" ADD CONSTRAINT "_pages_v_blocks_feature_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_points_locales" ADD CONSTRAINT "_pages_v_blocks_feature_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature" ADD CONSTRAINT "_pages_v_blocks_feature_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature" ADD CONSTRAINT "_pages_v_blocks_feature_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_feature_locales" ADD CONSTRAINT "_pages_v_blocks_feature_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_feature"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_facts" ADD CONSTRAINT "_pages_v_blocks_about_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_facts_locales" ADD CONSTRAINT "_pages_v_blocks_about_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_items" ADD CONSTRAINT "_pages_v_blocks_testimonials_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_items_locales" ADD CONSTRAINT "_pages_v_blocks_testimonials_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonials_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials" ADD CONSTRAINT "_pages_v_blocks_testimonials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_testimonials_locales" ADD CONSTRAINT "_pages_v_blocks_testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_testimonials"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_feature_points_order_idx" ON "pages_blocks_feature_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_points_parent_id_idx" ON "pages_blocks_feature_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_points_locales_locale_parent_id_unique" ON "pages_blocks_feature_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_feature_points_locales_parent_id_idx" ON "pages_blocks_feature_points_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_order_idx" ON "pages_blocks_feature" USING btree ("_order");
  CREATE INDEX "pages_blocks_feature_parent_id_idx" ON "pages_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_feature_path_idx" ON "pages_blocks_feature" USING btree ("_path");
  CREATE INDEX "pages_blocks_feature_media_idx" ON "pages_blocks_feature" USING btree ("media_id");
  CREATE UNIQUE INDEX "pages_blocks_feature_locales_locale_parent_id_unique" ON "pages_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_feature_locales_parent_id_idx" ON "pages_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_facts_order_idx" ON "pages_blocks_about_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_facts_parent_id_idx" ON "pages_blocks_about_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_facts_locales_locale_parent_id_unique" ON "pages_blocks_about_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_facts_locales_parent_id_idx" ON "pages_blocks_about_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_items_order_idx" ON "pages_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_items_parent_id_idx" ON "pages_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_testimonials_items_locales_locale_parent_id_uni" ON "pages_blocks_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_testimonials_items_locales_parent_id_idx" ON "pages_blocks_testimonials_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_order_idx" ON "pages_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "pages_blocks_testimonials_parent_id_idx" ON "pages_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_testimonials_path_idx" ON "pages_blocks_testimonials" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_testimonials_locales_locale_parent_id_unique" ON "pages_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_testimonials_locales_parent_id_idx" ON "pages_blocks_testimonials_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_points_order_idx" ON "_pages_v_blocks_feature_points" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_points_parent_id_idx" ON "_pages_v_blocks_feature_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_points_locales_locale_parent_id_uniq" ON "_pages_v_blocks_feature_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_points_locales_parent_id_idx" ON "_pages_v_blocks_feature_points_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_order_idx" ON "_pages_v_blocks_feature" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_feature_parent_id_idx" ON "_pages_v_blocks_feature" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_path_idx" ON "_pages_v_blocks_feature" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_feature_media_idx" ON "_pages_v_blocks_feature" USING btree ("media_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_feature_locales_locale_parent_id_unique" ON "_pages_v_blocks_feature_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_feature_locales_parent_id_idx" ON "_pages_v_blocks_feature_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_facts_order_idx" ON "_pages_v_blocks_about_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_facts_parent_id_idx" ON "_pages_v_blocks_about_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_facts_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_facts_locales_parent_id_idx" ON "_pages_v_blocks_about_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_items_order_idx" ON "_pages_v_blocks_testimonials_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_items_parent_id_idx" ON "_pages_v_blocks_testimonials_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_testimonials_items_locales_locale_parent_id_" ON "_pages_v_blocks_testimonials_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_items_locales_parent_id_idx" ON "_pages_v_blocks_testimonials_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_order_idx" ON "_pages_v_blocks_testimonials" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_testimonials_parent_id_idx" ON "_pages_v_blocks_testimonials" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_path_idx" ON "_pages_v_blocks_testimonials" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_testimonials_locales_locale_parent_id_unique" ON "_pages_v_blocks_testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_testimonials_locales_parent_id_idx" ON "_pages_v_blocks_testimonials_locales" USING btree ("_parent_id");
  ALTER TABLE "pages_blocks_about_locales" DROP COLUMN "quote_text";
  ALTER TABLE "pages_blocks_about_locales" DROP COLUMN "quote_author";
  ALTER TABLE "_pages_v_blocks_about_locales" DROP COLUMN "quote_text";
  ALTER TABLE "_pages_v_blocks_about_locales" DROP COLUMN "quote_author";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_feature_points" CASCADE;
  DROP TABLE "pages_blocks_feature_points_locales" CASCADE;
  DROP TABLE "pages_blocks_feature" CASCADE;
  DROP TABLE "pages_blocks_feature_locales" CASCADE;
  DROP TABLE "pages_blocks_about_facts" CASCADE;
  DROP TABLE "pages_blocks_about_facts_locales" CASCADE;
  DROP TABLE "pages_blocks_testimonials_items" CASCADE;
  DROP TABLE "pages_blocks_testimonials_items_locales" CASCADE;
  DROP TABLE "pages_blocks_testimonials" CASCADE;
  DROP TABLE "pages_blocks_testimonials_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_points" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_points_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_feature" CASCADE;
  DROP TABLE "_pages_v_blocks_feature_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_about_facts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials_items" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials" CASCADE;
  DROP TABLE "_pages_v_blocks_testimonials_locales" CASCADE;
  ALTER TABLE "pages_blocks_about_locales" ADD COLUMN "quote_text" varchar;
  ALTER TABLE "pages_blocks_about_locales" ADD COLUMN "quote_author" varchar;
  ALTER TABLE "_pages_v_blocks_about_locales" ADD COLUMN "quote_text" varchar;
  ALTER TABLE "_pages_v_blocks_about_locales" ADD COLUMN "quote_author" varchar;
  ALTER TABLE "pages_blocks_steps_locales" DROP COLUMN "finish";
  ALTER TABLE "pages_blocks_options_items" DROP COLUMN "icon";
  ALTER TABLE "pages_blocks_options_items_locales" DROP COLUMN "fit";
  ALTER TABLE "_pages_v_blocks_steps_locales" DROP COLUMN "finish";
  ALTER TABLE "_pages_v_blocks_options_items" DROP COLUMN "icon";
  ALTER TABLE "_pages_v_blocks_options_items_locales" DROP COLUMN "fit";
  DROP TYPE "public"."enum_pages_blocks_options_items_icon";
  DROP TYPE "public"."enum_pages_blocks_feature_image_side";
  DROP TYPE "public"."enum__pages_v_blocks_options_items_icon";
  DROP TYPE "public"."enum__pages_v_blocks_feature_image_side";`)
}
