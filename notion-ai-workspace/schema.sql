-- AI workspace store: workspace blocks + embeddings metadata (pgvector in prod)
CREATE EXTENSION IF NOT EXISTS pg_trgm;
-- CREATE EXTENSION IF NOT EXISTS vector; -- enable in prod for embeddings
CREATE TABLE IF NOT EXISTS ai_blocks (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL DEFAULT 'demo',
  text TEXT NOT NULL,
  embedding FLOAT4[] NULL, -- use vector(768/1536) with pgvector in prod
  doc_version BIGINT NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_ai_blocks_trgm ON ai_blocks USING GIN (text gin_trgm_ops);
-- ES mapping note: blocks index with standard analyzer + per-language analyzers roadmap;
-- reindex via snapshot/restore + _reindex version_type:external (see playbook).
-- Vector note: prod turbopuffer namespace per generation; local cosine in retrieval.js mirrors it.
