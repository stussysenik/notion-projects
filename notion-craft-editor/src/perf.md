# Large-page perf diagnosis (cross-functional round script — 10 min)
Prompt you'll get: "Users report Notion slow on large pages."

## 1. Clarify (customer in every room)
- Which pages? How large (blocks, depth)? Which interaction (type, scroll, load)? Devices? Show me a trace/video.
- Impact: activation? retention? Who suffers today?

## 2. Measure first (truth seeker)
- React Profiler: which components re-render on keystroke? (Unmemoized rows = cascade.)
- DOM nodes count, layout thrash, long tasks; Network: fetch waterfall (children paginated? N+1?).
- p50/p95 interaction latency + bundle.

## 3. Hypotheses ranked
1. Excessive re-renders — single keystroke re-renders 10k rows.
2. Large DOM tree — 10k nodes, images/embeds unmounted never.
3. Inefficient fetching — whole subtree fetched, no pagination/virtual fetch.
4. Indexing/search on main thread.

## 4. Fixes mapped to this repo
- Memo + reducer colocate state: `BlockView = memo(...)`, local draft state per row, commit on blur.
- Windowing: `useVirtualWindow` renders ~40 rows, not 10k; `flatten` respects collapsed toggles.
- Paginate children + fractional `position` for O(1) reorder (see schema.sql).
- Move ES/vector indexing off hot path (batch/snapshot, like Notion's reindexer).

## 5. Experiment (growth lens)
- Ship reversible variant to 5%: virtualized vs full render; metric: p95 keystroke latency, scroll jank, 7-day retention on large pages.
- Guardrails: correctness (undo intact), a11y (keyboard reorder), rollback plan.

## 6. Tradeoff close (debate to progress)
- "I'd cut X scope to protect Golden Path — keep main thing main thing — and ship perf win why-not-today."
