# bench. — a Notion-application portfolio

Two apps, one identity, every number reproducible.

**The proposition:** proof over promise. Most portfolios say *fast* and *scalable*. This one shows the number and the command that produced it, and states its limits plainly.

Targets the Notion roles `297b4ece` (Software Engineer, Early Career) and `85947779` (Software Engineer, Early Career — AI).

## The identity

`brand/` is the single source of truth, written before any component: positioning, brandmark, colour with contrast ratios, type scale, grid, usage principles, and a tone of voice with one voice and three tones — Studio for hero copy, Workbench for docs, Ledger for metrics.

```bash
./brand/sync.sh    # copy the identity into both apps
./brand/check.sh   # exits 1 if either app has drifted
```

## Run

```bash
cd notion-craft-editor && npm install && npm run dev   # :5173  showcase + editor
cd notion-ai-workspace && npm install && npm run dev   # :3000  showcase, app, evals
```

Both apps follow the same shape: **claim → app → evidence**.

## The apps

**bench. block editor** — React 19, TypeScript, Vite. Four nestable block types, drag-and-drop reorder, undo/redo through a pure history reducer, memoized rows.
12 state tests, 0 type errors, 72.6 kB gzipped.

**bench. answers from your workspace** — Node, TypeScript, zero dependencies. Hybrid term-frequency and cosine retrieval, PII redaction and request blocking, a grounding gate, honest refusal, eval harness.
11 tests, 0 type errors, 24 eval cases at 100% pass rate and 100% citation precision.

## Verify everything

```bash
cd notion-craft-editor  && npm test && npm run typecheck && npm run build
cd notion-ai-workspace  && npm test && npm run typecheck && npm run eval
./brand/check.sh
```

## Also in this repository

- `00-best-fit-playbook.md` — company values, day-to-day reality, stack map, Ashby filter and the five-round interview map
- `resumes/` — two ATS-optimized resumes, one per role
- `application/cover-and-qa.md` — covers and the Ashby question bank
- `interview-prep/` — system design script, story bank mapped to company values