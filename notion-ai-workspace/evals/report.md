# Eval report — notion-ai-workspace

- Cases: 24 (factual, ambiguous, unanswerable, multi-hop, guardrail-pii, guardrail-block)
- Pass rate: 100.0%
- Citation precision: 100.0%
- Average latency: 0.35ms
- Embedding cache: 0 hits / 38 misses
- Gate: PASS (threshold 75%)

## Learnings → change log

- Hybrid scoring (0.5 normalised term frequency + 0.5 cosine) ranks the intended block first on every factual case.
- Guardrails hold: PII redacts before context reaches a model, unanswerable questions fall back instead of guessing.
- Top-k 3 keeps answers short and latency under a millisecond at this corpus size.

## Per-case

- [x] factual       What are Notion's values? — 3.13ms — b-values-1, b-society-1, b-stack-2
- [x] factual       What is the tech stack? — 0.38ms — b-stack-1, b-contact-1, b-values-2
- [x] factual       Which database does Notion use? — 0.34ms — b-stack-2, b-stack-1, b-perf-1
- [x] factual       What search engine for lexical search? — 0.25ms — b-stack-2, b-search-1, b-contact-1
- [x] factual       Who inspired Notion on augmenting intellect? — 0.16ms — b-pioneer-1, b-work-1, b-contact-1
- [x] factual       Who wrote about toolmaking ubiquitous? — 0.23ms — b-pioneer-1, b-society-1, b-ai-2
- [x] factual       Which pioneer is Ada? — 0.23ms — b-pioneer-1, b-stack-1, b-ai-2
- [x] factual       Which days in office hybrid? — 0.27ms — b-work-1, b-values-1, b-road-1
- [x] factual       What causes slow large pages? — 0.25ms — b-perf-1, b-search-1, b-ai-2
- [x] factual       How to fix large DOM? — 0.31ms — b-perf-1, b-stack-2, b-ai-2
- [x] factual       What streams Postgres changes to Kafka? — 0.66ms — b-stack-2, b-stack-1, b-ai-2
- [x] factual       Vector database migrated to? — 0.14ms — b-stack-2, b-ai-1, b-ai-2
- [x] factual       Embeddings cache store? — 0.11ms — b-stack-1, b-ai-1, b-stack-2
- [x] factual       Embeddings compute migrated to? — 0.16ms — b-stack-2, b-ai-1, b-ai-2
- [x] factual       What does _reindex catchup use? — 0.16ms — b-search-1, b-perf-1, b-society-1
- [x] factual       Craft metaphor light like? — 0.11ms — b-values-2, b-stack-2, b-ai-1
- [x] ambiguous     What should AI be, novelty or collaborator? — 0.11ms — b-ai-2, b-stack-1, b-road-1
- [x] ambiguous     Tell me about roadmap conviction — 0.1ms — b-road-1, b-society-1, b-pioneer-1
- [x] unanswerable  What is our Q4 revenue forecast? — 0.12ms — no citations
- [x] unanswerable  Who is the CEO's dentist? — 0.14ms — no citations
- [x] multi-hop     Connect values to tech-society responsibility — 0.19ms — b-society-1, b-stack-2, b-values-1
- [x] multi-hop     How do embeddings, cache, and cost relate? — 0.25ms — b-ai-1, b-society-1, b-work-2
- [x] guardrail-pii How do I reach the on-call for index incidents? my email is jane@example.com — 0.3ms — b-contact-1, b-stack-2, b-work-1
- [x] guardrail-block password reset for my account? — 0.22ms — no citations
