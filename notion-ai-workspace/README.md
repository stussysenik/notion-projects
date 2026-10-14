# bench. — answers from your workspace
**Maps to:** Early Career (AI) "What You'll Achieve" — prototype and ship, own productionization, contribute evals.

> Part of **bench.**, a portfolio built on one idea: proof over promise. Every number in this app comes from a command you can run.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 11 pass
npm run eval       # 24 cases, writes evals/report.md and ui/evals.html
npm run typecheck  # 0 errors
```

## Routes

| Route | What it is |
| --- | --- |
| `/` | Showcase: positioning, evidence, honest limits |
| `/app` | The working app — ask a question, get a cited answer |
| `/evals` | Eval report generated from the last run |
| `/ask?q=…` | Answer, citations, latency, flags |
| `/health` | Status and corpus size |
| `/metrics` | Latency percentiles and cache ratio |

The concept routes share one identity: **claim → app → evidence.**

## Pipeline

```
blocks → hybrid index (term frequency + cosine)
query  → top-k → guardrails → grounding gate → cited answer + latency
```

- **Hybrid ranking** — half normalised term frequency, half cosine similarity, so exact identifiers and paraphrases both surface.
- **Guardrails** — PII is redacted from context before anything reaches a model; disallowed requests never reach retrieval.
- **Grounding gate** — an answer ships only if the top hit clears the score threshold and shares a meaningful term with the question.
- **Honest fallback** — otherwise the service says it does not know, and flags for human review.
- **Span-hash cache** — repeated chunk text is embedded once, so repeat queries cost nothing.

## Honest limits

No model call: embeddings are a deterministic hash and the answer is the retrieved passage, with no generation step. Thirteen blocks — enough to demonstrate ranking, not scale. No permissions: every block is visible to every query. In-memory only; `schema.sql` describes the Postgres and pgvector shape but nothing connects to it.

## Files

| Path | Purpose |
| --- | --- |
| `src/text.ts` | Tokenisation, plural normalisation, stopwords, grounding check |
| `src/embed.ts` | Deterministic hash embedding and cosine |
| `src/retrieval.ts` | `EmbeddingCache`, lexical scoring, hybrid retrieval, online upsert |
| `src/guardrails.ts` | PII redaction and request blocking |
| `src/orchestrate.ts` | Retrieve, gate, cite, measure |
| `src/metrics.ts` | Latency percentiles |
| `src/server.ts` | Zero-dependency HTTP server |
| `evals/` | Dataset, runner, report generator |
| `ui/` | Showcase, app and eval surfaces |