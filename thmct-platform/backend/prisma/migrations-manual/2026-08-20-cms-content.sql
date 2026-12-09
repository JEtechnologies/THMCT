-- CMS Phase 1: Contact Settings extensions + PanuiItem table
--
-- Run this ONCE in the Supabase SQL Editor (Project → SQL Editor → New query).
-- Idempotent — safe to re-run.

BEGIN;

-- Extend SystemSettings with the alt-phone fields and Version-A bookings email.
ALTER TABLE "SystemSettings"
  ADD COLUMN IF NOT EXISTS "contactAltPhone"          TEXT,
  ADD COLUMN IF NOT EXISTS "contactAltPhoneHref"      TEXT,
  ADD COLUMN IF NOT EXISTS "contactPageBookingsEmail" TEXT;

-- Seed the singleton row if it doesn't exist yet, with the currently-approved values.
INSERT INTO "SystemSettings" (
  "id", "contactPhone", "contactPhoneHref",
  "contactAltPhone", "contactAltPhoneHref",
  "contactGeneralEmail", "contactBookingsEmail", "contactPageBookingsEmail",
  "orgName", "tagline", "updatedAt"
) VALUES (
  'global',
  '022 155 4327', 'tel:+64221554327',
  '0800 4 84628', 'tel:0800484628',
  'info@thmct.org.nz', 'bookings@thmct.co.nz', 'bookings@thmct.org.nz',
  'Te Houtaewa Māori Charitable Trust',
  'Strengthening lives through care, wisdom, and culture — rooted locally, reaching globally.',
  NOW()
) ON CONFLICT ("id") DO NOTHING;

-- Editable pānui / news items.
CREATE TABLE IF NOT EXISTS "PanuiItem" (
  "id"          TEXT        PRIMARY KEY,
  "title"       TEXT        NOT NULL,
  "publishedAt" TEXT        NOT NULL,
  "blurb"       TEXT        NOT NULL,
  "linkUrl"     TEXT,
  "isPublished" BOOLEAN     NOT NULL DEFAULT TRUE,
  "order"       INTEGER     NOT NULL DEFAULT 0,
  "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"   TIMESTAMP(3) NOT NULL
);

CREATE INDEX IF NOT EXISTS "PanuiItem_isPublished_order_idx"
  ON "PanuiItem" ("isPublished", "order");

COMMIT;
