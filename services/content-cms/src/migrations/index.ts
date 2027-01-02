import * as migration_20261101_074512_editor_initial from './20261101_074512_editor_initial';
import * as migration_20261105_063243_unified_content from './20261105_063243_unified_content';
import * as migration_20261121_001218_genshin_collection_reviews from './20261121_001218_genshin_collection_reviews';
import * as migration_20261130_025205_homepage_settings from './20261130_025205_homepage_settings';
import * as migration_20270101_062924_starrail_updates from './20270101_062924_starrail_updates';
import * as migration_20270101_145645_game_live_updates from './20270101_145645_game_live_updates';
import * as migration_20270102_090000_game_live_updates_all_main_games from './20270102_090000_game_live_updates_all_main_games';
import * as migration_20270102_095000_game_live_updates_all_17_games from './20270102_095000_game_live_updates_all_17_games';

export const migrations = [
  {
    up: migration_20261101_074512_editor_initial.up,
    down: migration_20261101_074512_editor_initial.down,
    name: '20261101_074512_editor_initial',
  },
  {
    up: migration_20261105_063243_unified_content.up,
    down: migration_20261105_063243_unified_content.down,
    name: '20261105_063243_unified_content',
  },
  {
    up: migration_20261121_001218_genshin_collection_reviews.up,
    down: migration_20261121_001218_genshin_collection_reviews.down,
    name: '20261121_001218_genshin_collection_reviews',
  },
  {
    up: migration_20261130_025205_homepage_settings.up,
    down: migration_20261130_025205_homepage_settings.down,
    name: '20261130_025205_homepage_settings',
  },
  {
    up: migration_20270101_062924_starrail_updates.up,
    down: migration_20270101_062924_starrail_updates.down,
    name: '20270101_062924_starrail_updates',
  },
  {
    up: migration_20270101_145645_game_live_updates.up,
    down: migration_20270101_145645_game_live_updates.down,
    name: '20270101_145645_game_live_updates'
  },
  {
    up: migration_20270102_090000_game_live_updates_all_main_games.up,
    down: migration_20270102_090000_game_live_updates_all_main_games.down,
    name: '20270102_090000_game_live_updates_all_main_games',
  },
  {
    up: migration_20270102_095000_game_live_updates_all_17_games.up,
    down: migration_20270102_095000_game_live_updates_all_17_games.down,
    name: '20270102_095000_game_live_updates_all_17_games',
  },
];
