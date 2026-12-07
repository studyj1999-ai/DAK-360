-- DAK 360 — app tables used through Prisma (Door Book, counters, auth log,
-- saved quotes, bookmarks). Safe to run more than once: nothing is
-- dropped and existing rows are kept.
--
-- Run in Supabase → SQL Editor. The app connects server-side through
-- DATABASE_URL, which bypasses row-level security; RLS is switched on
-- with no policies so the public anon key cannot read or write these
-- tables through Supabase's REST API.

CREATE TABLE IF NOT EXISTS "DoorSignature" (
  "id"        TEXT PRIMARY KEY,
  "h"         TEXT NOT NULL UNIQUE,
  "n"         TEXT NOT NULL,
  "sig"       TEXT,
  "anon"      BOOLEAN NOT NULL DEFAULT false,
  "firstSeen" BIGINT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "DoorSignature_h_idx" ON "DoorSignature" ("h");
CREATE INDEX IF NOT EXISTS "DoorSignature_createdAt_idx" ON "DoorSignature" ("createdAt");

CREATE TABLE IF NOT EXISTS "AdminAuthEvent" (
  "id"        TEXT PRIMARY KEY,
  "type"      TEXT NOT NULL,
  "detail"    TEXT NOT NULL,
  "timestamp" BIGINT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "AdminAuthEvent_createdAt_idx" ON "AdminAuthEvent" ("createdAt");

CREATE TABLE IF NOT EXISTS "AppCounter" (
  "key"       TEXT PRIMARY KEY,
  "value"     BIGINT NOT NULL DEFAULT 0,
  "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "SavedQuote" (
  "id"         TEXT PRIMARY KEY,
  "calcType"   TEXT NOT NULL,
  "title"      TEXT NOT NULL,
  "summary"    TEXT NOT NULL,
  "inputData"  TEXT NOT NULL,
  "outputData" TEXT NOT NULL,
  "createdAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"  TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS "SavedQuote_calcType_idx" ON "SavedQuote" ("calcType");
CREATE INDEX IF NOT EXISTS "SavedQuote_createdAt_idx" ON "SavedQuote" ("createdAt");

CREATE TABLE IF NOT EXISTS "UserBookmark" (
  "id"        TEXT PRIMARY KEY,
  "itemType"  TEXT NOT NULL,
  "itemId"    TEXT NOT NULL,
  "title"     TEXT NOT NULL,
  "metadata"  TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS "UserBookmark_itemType_itemId_key" ON "UserBookmark" ("itemType", "itemId");
CREATE INDEX IF NOT EXISTS "UserBookmark_itemType_idx" ON "UserBookmark" ("itemType");
CREATE INDEX IF NOT EXISTS "UserBookmark_createdAt_idx" ON "UserBookmark" ("createdAt");

-- Lock every app table against the public REST API (server access is unaffected).
DO $$
DECLARE t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['DoorSignature','AdminAuthEvent','AppCounter','SavedQuote','UserBookmark',
                           'knowledge_sources','knowledge_chunks','knowledge_refresh_runs']
  LOOP
    IF to_regclass(format('public.%I', t)) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', t);
    END IF;
  END LOOP;
END $$;

-- Check: SELECT count(*) FROM "DoorSignature";
