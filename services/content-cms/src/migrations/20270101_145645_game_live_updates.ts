import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_game_live_updates_game_id" AS ENUM('zzz', 'wuwa', 'endfield', 'hi3');
  CREATE TYPE "public"."enum_game_live_updates_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TYPE "public"."enum_game_live_updates_kind" AS ENUM('version', 'banner', 'event', 'redeem-code');
  CREATE TYPE "public"."enum_game_live_updates_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__game_live_updates_v_version_game_id" AS ENUM('zzz', 'wuwa', 'endfield', 'hi3');
  CREATE TYPE "public"."enum__game_live_updates_v_version_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TYPE "public"."enum__game_live_updates_v_version_kind" AS ENUM('version', 'banner', 'event', 'redeem-code');
  CREATE TYPE "public"."enum__game_live_updates_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__game_live_updates_v_published_locale" AS ENUM('zh', 'en', 'ja');
  CREATE TABLE "game_live_updates_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "game_live_updates_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "game_live_updates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"content_key" varchar,
  	"game_id" "enum_game_live_updates_game_id",
  	"locale" "enum_game_live_updates_locale" DEFAULT 'zh',
  	"slug" varchar,
  	"kind" "enum_game_live_updates_kind",
  	"title" varchar,
  	"summary" varchar,
  	"region" varchar DEFAULT '国服；其他区服请独立核验',
  	"checked_at" varchar,
  	"current_version" varchar,
  	"release_date" varchar,
  	"code_data" jsonb,
  	"window" jsonb,
  	"boundary" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_game_live_updates_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_game_live_updates_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_game_live_updates_v_version_sources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_game_live_updates_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_content_key" varchar,
  	"version_game_id" "enum__game_live_updates_v_version_game_id",
  	"version_locale" "enum__game_live_updates_v_version_locale" DEFAULT 'zh',
  	"version_slug" varchar,
  	"version_kind" "enum__game_live_updates_v_version_kind",
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_region" varchar DEFAULT '国服；其他区服请独立核验',
  	"version_checked_at" varchar,
  	"version_current_version" varchar,
  	"version_release_date" varchar,
  	"version_code_data" jsonb,
  	"version_window" jsonb,
  	"version_boundary" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__game_live_updates_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__game_live_updates_v_published_locale",
  	"latest" boolean
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "game_live_updates_id" integer;
  ALTER TABLE "game_live_updates_facts" ADD CONSTRAINT "game_live_updates_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."game_live_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "game_live_updates_sources" ADD CONSTRAINT "game_live_updates_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."game_live_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_game_live_updates_v_version_facts" ADD CONSTRAINT "_game_live_updates_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_game_live_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_game_live_updates_v_version_sources" ADD CONSTRAINT "_game_live_updates_v_version_sources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_game_live_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_game_live_updates_v" ADD CONSTRAINT "_game_live_updates_v_parent_id_game_live_updates_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."game_live_updates"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "game_live_updates_facts_order_idx" ON "game_live_updates_facts" USING btree ("_order");
  CREATE INDEX "game_live_updates_facts_parent_id_idx" ON "game_live_updates_facts" USING btree ("_parent_id");
  CREATE INDEX "game_live_updates_sources_order_idx" ON "game_live_updates_sources" USING btree ("_order");
  CREATE INDEX "game_live_updates_sources_parent_id_idx" ON "game_live_updates_sources" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "game_live_updates_content_key_idx" ON "game_live_updates" USING btree ("content_key");
  CREATE INDEX "game_live_updates_updated_at_idx" ON "game_live_updates" USING btree ("updated_at");
  CREATE INDEX "game_live_updates_created_at_idx" ON "game_live_updates" USING btree ("created_at");
  CREATE INDEX "game_live_updates__status_idx" ON "game_live_updates" USING btree ("_status");
  CREATE INDEX "_game_live_updates_v_version_facts_order_idx" ON "_game_live_updates_v_version_facts" USING btree ("_order");
  CREATE INDEX "_game_live_updates_v_version_facts_parent_id_idx" ON "_game_live_updates_v_version_facts" USING btree ("_parent_id");
  CREATE INDEX "_game_live_updates_v_version_sources_order_idx" ON "_game_live_updates_v_version_sources" USING btree ("_order");
  CREATE INDEX "_game_live_updates_v_version_sources_parent_id_idx" ON "_game_live_updates_v_version_sources" USING btree ("_parent_id");
  CREATE INDEX "_game_live_updates_v_parent_idx" ON "_game_live_updates_v" USING btree ("parent_id");
  CREATE INDEX "_game_live_updates_v_version_version_content_key_idx" ON "_game_live_updates_v" USING btree ("version_content_key");
  CREATE INDEX "_game_live_updates_v_version_version_updated_at_idx" ON "_game_live_updates_v" USING btree ("version_updated_at");
  CREATE INDEX "_game_live_updates_v_version_version_created_at_idx" ON "_game_live_updates_v" USING btree ("version_created_at");
  CREATE INDEX "_game_live_updates_v_version_version__status_idx" ON "_game_live_updates_v" USING btree ("version__status");
  CREATE INDEX "_game_live_updates_v_created_at_idx" ON "_game_live_updates_v" USING btree ("created_at");
  CREATE INDEX "_game_live_updates_v_updated_at_idx" ON "_game_live_updates_v" USING btree ("updated_at");
  CREATE INDEX "_game_live_updates_v_snapshot_idx" ON "_game_live_updates_v" USING btree ("snapshot");
  CREATE INDEX "_game_live_updates_v_published_locale_idx" ON "_game_live_updates_v" USING btree ("published_locale");
  CREATE INDEX "_game_live_updates_v_latest_idx" ON "_game_live_updates_v" USING btree ("latest");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_game_live_updates_fk" FOREIGN KEY ("game_live_updates_id") REFERENCES "public"."game_live_updates"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_game_live_updates_id_idx" ON "payload_locked_documents_rels" USING btree ("game_live_updates_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "game_live_updates_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "game_live_updates_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "game_live_updates" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_game_live_updates_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_game_live_updates_v_version_sources" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_game_live_updates_v" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "game_live_updates_facts" CASCADE;
  DROP TABLE "game_live_updates_sources" CASCADE;
  DROP TABLE "game_live_updates" CASCADE;
  DROP TABLE "_game_live_updates_v_version_facts" CASCADE;
  DROP TABLE "_game_live_updates_v_version_sources" CASCADE;
  DROP TABLE "_game_live_updates_v" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_game_live_updates_fk";
  
  DROP INDEX "payload_locked_documents_rels_game_live_updates_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "game_live_updates_id";
  DROP TYPE "public"."enum_game_live_updates_game_id";
  DROP TYPE "public"."enum_game_live_updates_locale";
  DROP TYPE "public"."enum_game_live_updates_kind";
  DROP TYPE "public"."enum_game_live_updates_status";
  DROP TYPE "public"."enum__game_live_updates_v_version_game_id";
  DROP TYPE "public"."enum__game_live_updates_v_version_locale";
  DROP TYPE "public"."enum__game_live_updates_v_version_kind";
  DROP TYPE "public"."enum__game_live_updates_v_version_status";
  DROP TYPE "public"."enum__game_live_updates_v_published_locale";`)
}
