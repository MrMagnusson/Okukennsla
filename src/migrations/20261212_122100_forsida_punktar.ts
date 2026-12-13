import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_version_hero_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_hero_highlights_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_hero_highlights" ADD CONSTRAINT "pages_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_hero_highlights_locales" ADD CONSTRAINT "pages_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_highlights" ADD CONSTRAINT "_pages_v_version_hero_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_hero_highlights_locales" ADD CONSTRAINT "_pages_v_version_hero_highlights_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_hero_highlights"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_hero_highlights_order_idx" ON "pages_hero_highlights" USING btree ("_order");
  CREATE INDEX "pages_hero_highlights_parent_id_idx" ON "pages_hero_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_hero_highlights_locales_locale_parent_id_unique" ON "pages_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_hero_highlights_locales_parent_id_idx" ON "pages_hero_highlights_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_hero_highlights_order_idx" ON "_pages_v_version_hero_highlights" USING btree ("_order");
  CREATE INDEX "_pages_v_version_hero_highlights_parent_id_idx" ON "_pages_v_version_hero_highlights" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_hero_highlights_locales_locale_parent_id_un" ON "_pages_v_version_hero_highlights_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_hero_highlights_locales_parent_id_idx" ON "_pages_v_version_hero_highlights_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_hero_highlights" CASCADE;
  DROP TABLE "pages_hero_highlights_locales" CASCADE;
  DROP TABLE "_pages_v_version_hero_highlights" CASCADE;
  DROP TABLE "_pages_v_version_hero_highlights_locales" CASCADE;`)
}
