import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'aniimo';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'ananta';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'guihuan';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'roco';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'roco-cn';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'sea';
    ALTER TYPE "public"."enum_game_live_updates_game_id" ADD VALUE IF NOT EXISTS 'skjh';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'aniimo';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'ananta';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'guihuan';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'roco';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'roco-cn';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'sea';
    ALTER TYPE "public"."enum__game_live_updates_v_version_game_id" ADD VALUE IF NOT EXISTS 'skjh';
  `)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Pure-additive enum expansion: PostgreSQL does not support dropping enum values safely in place.
}
