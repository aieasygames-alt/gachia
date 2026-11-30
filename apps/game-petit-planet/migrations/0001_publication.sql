CREATE TABLE IF NOT EXISTS petit_planet_publication (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  revision INTEGER NOT NULL CHECK (revision > 0),
  payload TEXT NOT NULL,
  synced_at TEXT NOT NULL
);
