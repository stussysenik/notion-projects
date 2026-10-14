# bench. — block editor
**Maps to:** Early Career take-home, "Core Notion product features", and "Improve performance, reliability, and quality".

> Part of **bench.**, a portfolio built on one idea: proof over promise. Every number in this app comes from a command you can run.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 12 state tests
npm run typecheck  # 0 errors
npm run build      # typecheck + production bundle
```

Routes are hash-based: `/` is the showcase, `#/app` is the editor. Both carry the same identity.

## What it does

- Block types: `heading`, `text`, `bulleted`, `toggle`, each nestable inside any other
- Drag-and-drop reorder from the gutter, plus keyboard-operable move buttons
- Undo and redo across every mutation, bounded at 50 steps
- Collapsed toggles hide their subtree from rendering and from the visible count

## Design decisions

1. **One reducer, explicit actions.** Undo becomes a pointer move instead of inverse functions, so a new action never touches history code.
2. **State logic with zero React imports.** The same module runs in Node tests and in the browser — the online and offline indexing parity idea.
3. **Children arrays, not a depth field.** Move and toggle stay proportional to the subtree, and the shape maps to `parent_id` in Postgres.
4. **Structural sharing plus memoized rows.** A keystroke rebuilds one path and re-renders one row.
5. **History bounded at 50 snapshots.** Enough for a page; real multi-user editing swaps snapshots for OT or CRDT patches.

## Honest limits

Single client: no server, no sync, no persistence beyond the page. Undo is snapshot-based, not an operational transform. No virtualization — `src/perf.md` carries the diagnosis and the windowing plan for 10k-block pages, written but not implemented. Editing writes to local state only; `schema.sql` is a design, not a connection.

## Files

| Path | Purpose |
| --- | --- |
| `src/lib/blocks.ts` | Types, `reducer`, `historyReducer`, `flatten` |
| `src/lib/blocks.test.ts` | 12 tests: CRUD, move, nest, toggle, undo/redo, history bounds |
| `src/hooks/useBlockHistory.ts` | `useReducer` binding for history state |
| `src/components/` | `BlockRow`, `Toolbar`, `Chrome` (header, ledger, footer, section) |
| `src/Showcase.tsx` | Positioning, evidence, design decisions, honest limits |
| `src/perf.md` | Large-page diagnosis for the cross-functional round |
| `src/tokens.css`, `src/brand.css` | Identity primitives and components, copied from `brand/` |
| `schema.sql` | Postgres mirror with GIN index and external versioning |