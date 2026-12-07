-- ═══════════════════════════════════════════════════════════════════
-- DAK 360 — Postal Knowledge Base (DAK AI retrieval layer)
-- Run once in Supabase → SQL Editor. Safe to re-run.
--
--   knowledge_sources      one row per document VERSION (official page,
--                          circular, verified rate book section, Academy
--                          chapter). Old versions are kept as 'superseded'
--                          so history is preserved but never wins search.
--   knowledge_chunks       searchable passages of each source.
--   knowledge_refresh_runs audit log of every refresh (what was checked,
--                          what changed, what failed).
-- ═══════════════════════════════════════════════════════════════════

-- pgvector powers meaning-based search. Supabase ships it; enable it here.
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS knowledge_sources (
  id             TEXT PRIMARY KEY,
  slug           TEXT NOT NULL,
  title          TEXT NOT NULL,
  category       TEXT NOT NULL,
  source_type    TEXT NOT NULL,   -- official-page | official-circular | verified-data | academy-notes | uploaded
  corpus         TEXT NOT NULL DEFAULT 'operations', -- operations | academy
  url            TEXT,
  authority      TEXT,            -- e.g. "S.O. 4241(E), 01.08.2026" or "indiapost.gov.in"
  issued_on      DATE,
  effective_from DATE,
  retrieved_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
  status         TEXT NOT NULL DEFAULT 'current', -- current | superseded | historical
  version        INTEGER NOT NULL DEFAULT 1,
  content_hash   TEXT NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (slug, version)
);
CREATE INDEX IF NOT EXISTS knowledge_sources_slug_status_idx ON knowledge_sources (slug, status);
CREATE INDEX IF NOT EXISTS knowledge_sources_category_idx    ON knowledge_sources (category);

CREATE TABLE IF NOT EXISTS knowledge_chunks (
  id        TEXT PRIMARY KEY,
  source_id TEXT NOT NULL REFERENCES knowledge_sources(id) ON DELETE CASCADE,
  ordinal   INTEGER NOT NULL,
  heading   TEXT,
  content   TEXT NOT NULL,
  tsv       tsvector GENERATED ALWAYS AS (
              setweight(to_tsvector('english', coalesce(heading, '')), 'A') ||
              setweight(to_tsvector('english', content), 'B')
            ) STORED,
  embedding vector(768)
);
CREATE INDEX IF NOT EXISTS knowledge_chunks_source_idx ON knowledge_chunks (source_id);
CREATE INDEX IF NOT EXISTS knowledge_chunks_tsv_idx    ON knowledge_chunks USING GIN (tsv);
CREATE INDEX IF NOT EXISTS knowledge_chunks_embedding_idx
  ON knowledge_chunks USING hnsw (embedding vector_cosine_ops);

CREATE TABLE IF NOT EXISTS knowledge_refresh_runs (
  id          TEXT PRIMARY KEY,
  trigger     TEXT NOT NULL,           -- cron | admin
  started_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  finished_at TIMESTAMPTZ,
  ok          BOOLEAN,
  summary     JSONB
);

-- These tables are only touched by the server (Prisma, service connection).
-- Lock them away from the public anon/authenticated API roles.
ALTER TABLE knowledge_sources      ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_chunks       ENABLE ROW LEVEL SECURITY;
ALTER TABLE knowledge_refresh_runs ENABLE ROW LEVEL SECURITY;
