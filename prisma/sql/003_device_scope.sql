-- DAK 360 — scope saved quotes and bookmarks to the visitor's device.
-- Before this, every visitor could list (and delete) everyone's items.
-- Safe to run more than once. Rows saved before this change keep an
-- empty deviceId and are no longer returned to anyone.

ALTER TABLE "SavedQuote"   ADD COLUMN IF NOT EXISTS "deviceId" TEXT NOT NULL DEFAULT '';
ALTER TABLE "UserBookmark" ADD COLUMN IF NOT EXISTS "deviceId" TEXT NOT NULL DEFAULT '';

DROP INDEX IF EXISTS "UserBookmark_itemType_itemId_key";
CREATE UNIQUE INDEX IF NOT EXISTS "UserBookmark_deviceId_itemType_itemId_key"
  ON "UserBookmark" ("deviceId", "itemType", "itemId");
CREATE INDEX IF NOT EXISTS "UserBookmark_deviceId_idx" ON "UserBookmark" ("deviceId");
CREATE INDEX IF NOT EXISTS "SavedQuote_deviceId_idx"   ON "SavedQuote" ("deviceId");
