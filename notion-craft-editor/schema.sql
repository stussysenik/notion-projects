-- Postgres mirror for block editor (क्षितिज: sharding-aware, ES-indexable)
CREATE TABLE IF NOT EXISTS blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL,
  parent_id UUID REFERENCES blocks(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL CHECK (block_type IN ('text','heading','bulleted','toggle')),
  text TEXT NOT NULL DEFAULT '',
  collapsed BOOLEAN NOT NULL DEFAULT FALSE,
  position DOUBLE PRECISION NOT NULL DEFAULT 0, -- fractional indexing for drag-drop reorder
  doc_version BIGINT NOT NULL DEFAULT 1,        -- external versioning for ES catchup
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_blocks_workspace_parent ON blocks (workspace_id, parent_id);
CREATE INDEX IF NOT EXISTS idx_blocks_text_gin ON blocks USING GIN (to_tsvector('english', text));
-- sharding note: production shards by workspace_id (480 logical shards); this schema is shard-ready.
