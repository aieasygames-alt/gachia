-- Per-game complete live update publications (zzz, wuwa, endfield, hi3).
CREATE TABLE IF NOT EXISTS cms_game_live_publication (
  game_id TEXT PRIMARY KEY NOT NULL,
  revision INTEGER NOT NULL CHECK (revision > 0),
  payload TEXT NOT NULL,
  published_at TEXT NOT NULL
);
