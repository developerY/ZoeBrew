-- Cloudflare D1 migration: ZoeBrew "Join The Brew" newsletter subscribers
-- Apply locally:  npx wrangler d1 migrations apply zoebrew-db --local
-- Apply remotely: npx wrangler d1 migrations apply zoebrew-db --remote

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id TEXT PRIMARY KEY NOT NULL,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  source_path TEXT NOT NULL DEFAULT '/',
  status TEXT NOT NULL DEFAULT 'subscribed',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_created_at
  ON newsletter_subscribers (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_source_path
  ON newsletter_subscribers (source_path);
