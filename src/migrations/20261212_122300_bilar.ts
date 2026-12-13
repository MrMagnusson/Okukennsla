import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_cars_cars_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cars_cars_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cars_cars" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "pages_blocks_cars_cars_locales" (
  	"label" varchar,
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_cars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cars_locales" (
  	"kicker" varchar DEFAULT 'Kennslubílarnir',
  	"heading" varchar DEFAULT 'Bílarnir sem þú lærir á',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cars_cars_points" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cars_cars_points_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cars_cars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"media_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cars_cars_locales" (
  	"label" varchar,
  	"name" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_cars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cars_locales" (
  	"kicker" varchar DEFAULT 'Kennslubílarnir',
  	"heading" varchar DEFAULT 'Bílarnir sem þú lærir á',
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_cars_cars_points" ADD CONSTRAINT "pages_blocks_cars_cars_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cars_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars_cars_points_locales" ADD CONSTRAINT "pages_blocks_cars_cars_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cars_cars_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars_cars" ADD CONSTRAINT "pages_blocks_cars_cars_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars_cars" ADD CONSTRAINT "pages_blocks_cars_cars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars_cars_locales" ADD CONSTRAINT "pages_blocks_cars_cars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cars_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars" ADD CONSTRAINT "pages_blocks_cars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cars_locales" ADD CONSTRAINT "pages_blocks_cars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_cars_points" ADD CONSTRAINT "_pages_v_blocks_cars_cars_points_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cars_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_cars_points_locales" ADD CONSTRAINT "_pages_v_blocks_cars_cars_points_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cars_cars_points"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_cars" ADD CONSTRAINT "_pages_v_blocks_cars_cars_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_cars" ADD CONSTRAINT "_pages_v_blocks_cars_cars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_cars_locales" ADD CONSTRAINT "_pages_v_blocks_cars_cars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cars_cars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars" ADD CONSTRAINT "_pages_v_blocks_cars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cars_locales" ADD CONSTRAINT "_pages_v_blocks_cars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_cars"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_cars_cars_points_order_idx" ON "pages_blocks_cars_cars_points" USING btree ("_order");
  CREATE INDEX "pages_blocks_cars_cars_points_parent_id_idx" ON "pages_blocks_cars_cars_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_cars_cars_points_locales_locale_parent_id_uniqu" ON "pages_blocks_cars_cars_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cars_cars_points_locales_parent_id_idx" ON "pages_blocks_cars_cars_points_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cars_cars_order_idx" ON "pages_blocks_cars_cars" USING btree ("_order");
  CREATE INDEX "pages_blocks_cars_cars_parent_id_idx" ON "pages_blocks_cars_cars" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cars_cars_media_idx" ON "pages_blocks_cars_cars" USING btree ("media_id");
  CREATE UNIQUE INDEX "pages_blocks_cars_cars_locales_locale_parent_id_unique" ON "pages_blocks_cars_cars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cars_cars_locales_parent_id_idx" ON "pages_blocks_cars_cars_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cars_order_idx" ON "pages_blocks_cars" USING btree ("_order");
  CREATE INDEX "pages_blocks_cars_parent_id_idx" ON "pages_blocks_cars" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cars_path_idx" ON "pages_blocks_cars" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_cars_locales_locale_parent_id_unique" ON "pages_blocks_cars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_cars_locales_parent_id_idx" ON "pages_blocks_cars_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_cars_points_order_idx" ON "_pages_v_blocks_cars_cars_points" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cars_cars_points_parent_id_idx" ON "_pages_v_blocks_cars_cars_points" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cars_cars_points_locales_locale_parent_id_un" ON "_pages_v_blocks_cars_cars_points_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_cars_points_locales_parent_id_idx" ON "_pages_v_blocks_cars_cars_points_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_cars_order_idx" ON "_pages_v_blocks_cars_cars" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cars_cars_parent_id_idx" ON "_pages_v_blocks_cars_cars" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_cars_media_idx" ON "_pages_v_blocks_cars_cars" USING btree ("media_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_cars_cars_locales_locale_parent_id_unique" ON "_pages_v_blocks_cars_cars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_cars_locales_parent_id_idx" ON "_pages_v_blocks_cars_cars_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_order_idx" ON "_pages_v_blocks_cars" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cars_parent_id_idx" ON "_pages_v_blocks_cars" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_path_idx" ON "_pages_v_blocks_cars" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_cars_locales_locale_parent_id_unique" ON "_pages_v_blocks_cars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_cars_locales_parent_id_idx" ON "_pages_v_blocks_cars_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_cars_cars_points" CASCADE;
  DROP TABLE "pages_blocks_cars_cars_points_locales" CASCADE;
  DROP TABLE "pages_blocks_cars_cars" CASCADE;
  DROP TABLE "pages_blocks_cars_cars_locales" CASCADE;
  DROP TABLE "pages_blocks_cars" CASCADE;
  DROP TABLE "pages_blocks_cars_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cars_cars_points" CASCADE;
  DROP TABLE "_pages_v_blocks_cars_cars_points_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cars_cars" CASCADE;
  DROP TABLE "_pages_v_blocks_cars_cars_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_cars" CASCADE;
  DROP TABLE "_pages_v_blocks_cars_locales" CASCADE;`)
}
