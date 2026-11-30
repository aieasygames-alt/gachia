-- Complete per-game projections. Empty docs is an explicit withdrawal.
CREATE TABLE IF NOT EXISTS cms_home_feed (
  source TEXT PRIMARY KEY NOT NULL,
  revision INTEGER NOT NULL CHECK (revision > 0),
  source_revision INTEGER NOT NULL CHECK (source_revision > 0),
  payload TEXT NOT NULL,
  published_at TEXT NOT NULL
);
