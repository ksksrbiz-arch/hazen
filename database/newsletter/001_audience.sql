CREATE TABLE IF NOT EXISTS newsletter_members (
  email TEXT PRIMARY KEY COLLATE NOCASE,
  source TEXT NOT NULL,
  consent_version TEXT NOT NULL,
  joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  unsubscribe_key TEXT UNIQUE NOT NULL,
  unsubscribed_at TEXT
);
CREATE TABLE IF NOT EXISTS newsletter_limits (
  bucket TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  requests INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS newsletter_limits_expiry ON newsletter_limits(expires);
CREATE TABLE IF NOT EXISTS newsletter_settings (id INTEGER PRIMARY KEY CHECK(id=1), salt TEXT NOT NULL);
INSERT OR IGNORE INTO newsletter_settings(id,salt) VALUES(1,hex(randomblob(32)));
