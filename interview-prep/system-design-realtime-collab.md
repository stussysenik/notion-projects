# System design answer — Realtime collab, same page (10-min frame)

## Requirements (ask first)
- Same page, many editors, same-block concurrent edits; presence/cursors; offline? permissions; scale: millions workspaces, 480 Postgres shards.

## Core choice: CRDT vs OT
- **OT**: central server transforms ops; needs ordering authority; simpler intent-preserve for text but server bottleneck + complex TP functions.
- **CRDT (Yjs/Automerge-style)**: commutative merges, offline-first, no single orderer; larger metadata, GC needed. **Pick CRDT for blocks + OT-ish text (or Yjs Y.Text)** — matches Notion block tree + need for offline/sync engine.
- Say: "Blocks = CRDT map (id → LWW + fractional position); text = CRDT sequence; versions = docVersion external for ES catchup parity."

## Flow
Client edit → local CRDT apply (instant, make-it-dumb) → sync via WS/Kafka fanout → Postgres writer (shard by workspace_id) → CDC Debezium → search/vector indexers → ES `_reindex external` + vector upsert. Presence via ephemeral channel (not persisted).

## Concurrency same block
- Same field: LWW by (lamport, actor) or merged text CRDT; show conflict UI (keep both + direct-kind nudge).
- Move vs edit: position fractional index independent of text ops — no lost update.

## Scale/perf
- Shard by workspace; hot workspace split; snapshot/restore reindex to avoid live-write contention; NVMe executors lesson.
- Permissions resolved at index time; per-doc ACL in ES + vector metadata filter.

## Tradeoffs close
- CRDT metadata cost vs OT server complexity; choose CRDT for offline + jazz autonomy (team owns end-to-end, no resolve-dependency).
