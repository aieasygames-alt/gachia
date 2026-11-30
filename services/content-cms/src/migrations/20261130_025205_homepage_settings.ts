import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_homepage_settings_featured_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TYPE "public"."enum_homepage_settings_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_settings_v_version_featured_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TYPE "public"."enum__homepage_settings_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__homepage_settings_v_published_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TABLE "homepage_settings_featured" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "content_id" varchar,
    "locale" "enum_homepage_settings_featured_locale",
    "order" numeric DEFAULT 0,
    "reason" varchar,
    "starts_at" timestamp(3) with time zone,
    "ends_at" timestamp(3) with time zone
  );

  CREATE TABLE "homepage_settings_summaries" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "game_key" varchar
  );

  CREATE TABLE "homepage_settings" (
    "id" serial PRIMARY KEY NOT NULL,
    "_status" "enum_homepage_settings_status" DEFAULT 'draft',
    "updated_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone
  );

  CREATE TABLE "homepage_settings_locales" (
    "title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "homepage_settings_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "content_records_id" integer
  );

  CREATE TABLE "_homepage_settings_v_version_featured" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "content_id" varchar,
    "locale" "enum__homepage_settings_v_version_featured_locale",
    "order" numeric DEFAULT 0,
    "reason" varchar,
    "starts_at" timestamp(3) with time zone,
    "ends_at" timestamp(3) with time zone,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_settings_v_version_summaries" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "game_key" varchar,
    "_uuid" varchar
  );

  CREATE TABLE "_homepage_settings_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "version__status" "enum__homepage_settings_v_version_status" DEFAULT 'draft',
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "snapshot" boolean,
    "published_locale" "enum__homepage_settings_v_published_locale",
    "latest" boolean
  );

  CREATE TABLE "_homepage_settings_v_locales" (
    "version_title" varchar,
    "id" serial PRIMARY KEY NOT NULL,
    "_locale" "_locales" NOT NULL,
    "_parent_id" integer NOT NULL
  );

  CREATE TABLE "_homepage_settings_v_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "content_records_id" integer
  );

  ALTER TABLE "homepage_settings_featured" ADD CONSTRAINT "homepage_settings_featured_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_summaries" ADD CONSTRAINT "homepage_settings_summaries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_locales" ADD CONSTRAINT "homepage_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_rels" ADD CONSTRAINT "homepage_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."homepage_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "homepage_settings_rels" ADD CONSTRAINT "homepage_settings_rels_content_records_fk" FOREIGN KEY ("content_records_id") REFERENCES "public"."content_records"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_settings_v_version_featured" ADD CONSTRAINT "_homepage_settings_v_version_featured_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_settings_v_version_summaries" ADD CONSTRAINT "_homepage_settings_v_version_summaries_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_settings_v_locales" ADD CONSTRAINT "_homepage_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_homepage_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_settings_v_rels" ADD CONSTRAINT "_homepage_settings_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_homepage_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homepage_settings_v_rels" ADD CONSTRAINT "_homepage_settings_v_rels_content_records_fk" FOREIGN KEY ("content_records_id") REFERENCES "public"."content_records"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "homepage_settings_featured_order_idx" ON "homepage_settings_featured" USING btree ("_order");
  CREATE INDEX "homepage_settings_featured_parent_id_idx" ON "homepage_settings_featured" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_summaries_order_idx" ON "homepage_settings_summaries" USING btree ("_order");
  CREATE INDEX "homepage_settings_summaries_parent_id_idx" ON "homepage_settings_summaries" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings__status_idx" ON "homepage_settings" USING btree ("_status");
  CREATE UNIQUE INDEX "homepage_settings_locales_locale_parent_id_unique" ON "homepage_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "homepage_settings_locales_parent_id_idx" ON "homepage_settings_locales" USING btree ("_parent_id");
  CREATE INDEX "homepage_settings_rels_order_idx" ON "homepage_settings_rels" USING btree ("order");
  CREATE INDEX "homepage_settings_rels_parent_idx" ON "homepage_settings_rels" USING btree ("parent_id");
  CREATE INDEX "homepage_settings_rels_path_idx" ON "homepage_settings_rels" USING btree ("path");
  CREATE INDEX "homepage_settings_rels_content_records_id_idx" ON "homepage_settings_rels" USING btree ("content_records_id");
  CREATE INDEX "_homepage_settings_v_version_featured_order_idx" ON "_homepage_settings_v_version_featured" USING btree ("_order");
  CREATE INDEX "_homepage_settings_v_version_featured_parent_id_idx" ON "_homepage_settings_v_version_featured" USING btree ("_parent_id");
  CREATE INDEX "_homepage_settings_v_version_summaries_order_idx" ON "_homepage_settings_v_version_summaries" USING btree ("_order");
  CREATE INDEX "_homepage_settings_v_version_summaries_parent_id_idx" ON "_homepage_settings_v_version_summaries" USING btree ("_parent_id");
  CREATE INDEX "_homepage_settings_v_version_version__status_idx" ON "_homepage_settings_v" USING btree ("version__status");
  CREATE INDEX "_homepage_settings_v_created_at_idx" ON "_homepage_settings_v" USING btree ("created_at");
  CREATE INDEX "_homepage_settings_v_updated_at_idx" ON "_homepage_settings_v" USING btree ("updated_at");
  CREATE INDEX "_homepage_settings_v_snapshot_idx" ON "_homepage_settings_v" USING btree ("snapshot");
  CREATE INDEX "_homepage_settings_v_published_locale_idx" ON "_homepage_settings_v" USING btree ("published_locale");
  CREATE INDEX "_homepage_settings_v_latest_idx" ON "_homepage_settings_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_homepage_settings_v_locales_locale_parent_id_unique" ON "_homepage_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_homepage_settings_v_locales_parent_id_idx" ON "_homepage_settings_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_homepage_settings_v_rels_order_idx" ON "_homepage_settings_v_rels" USING btree ("order");
  CREATE INDEX "_homepage_settings_v_rels_parent_idx" ON "_homepage_settings_v_rels" USING btree ("parent_id");
  CREATE INDEX "_homepage_settings_v_rels_path_idx" ON "_homepage_settings_v_rels" USING btree ("path");
  CREATE INDEX "_homepage_settings_v_rels_content_records_id_idx" ON "_homepage_settings_v_rels" USING btree ("content_records_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "homepage_settings_featured" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_settings_summaries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_settings" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_settings_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "homepage_settings_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_settings_v_version_featured" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_settings_v_version_summaries" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_settings_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_settings_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_homepage_settings_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "homepage_settings_featured" CASCADE;
  DROP TABLE "homepage_settings_summaries" CASCADE;
  DROP TABLE "homepage_settings" CASCADE;
  DROP TABLE "homepage_settings_locales" CASCADE;
  DROP TABLE "homepage_settings_rels" CASCADE;
  DROP TABLE "_homepage_settings_v_version_featured" CASCADE;
  DROP TABLE "_homepage_settings_v_version_summaries" CASCADE;
  DROP TABLE "_homepage_settings_v" CASCADE;
  DROP TABLE "_homepage_settings_v_locales" CASCADE;
  DROP TABLE "_homepage_settings_v_rels" CASCADE;
  DROP TYPE "public"."enum_homepage_settings_featured_locale";
  DROP TYPE "public"."enum_homepage_settings_status";
  DROP TYPE "public"."enum__homepage_settings_v_version_featured_locale";
  DROP TYPE "public"."enum__homepage_settings_v_version_status";
  DROP TYPE "public"."enum__homepage_settings_v_published_locale";`)
}
