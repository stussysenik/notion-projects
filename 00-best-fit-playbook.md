# Notion Best-Fit Playbook — Early Career + Early Career (AI)
Target roles:
- https://jobs.ashbyhq.com/notion/297b4ece-765f-4eea-b1b8-46057cb6501f (SWE, Early Career)
- https://jobs.ashbyhq.com/notion/85947779-6b87-466a-98bc-30a640448c28 (SWE, Early Career AI)
Location: San Francisco, Hybrid (Mon/Tue/Thu in-person). Range: $130-150k base. Level: 0-2 YOE, NOT new-grad, must start FT now.

## 1. Company in one line (use this language)
> Notion is the collaborative AI workspace where teams and agents think together — knowledge, projects, meetings, AI side-by-side. Notinos are customer zero. Goal isn't next feature; it's setting standard for how humans work together in AI era.

Mission lineage: make toolmaking ubiquitous (Alan Kay / Engelbart / Ada Lovelace — augment human intellect, not automate away). Fortune 5 million + top-of-class enterprise both matter. Defend Notion's soul: still light like paper for individuals.

## 2. Values — speak these verbatim
Current careers page (2026):
1. **Customer in every room** — serving customers is only quest. Can't go wrong making customers successful.
2. **Own the outcome** — AI commoditized capabilities; agency matters. Spot opportunity, take initiative, own result. Agency is muscle.
3. **Why not today** — collective urgency/speed. Ask "why not today?" not "next week".
4. **Direct and kind** — dial up directness to build trust, win, drive outcomes. Kind = responsible for impact, not nice/praise-diluting. Assume positive intent. Give feedback in-person/video, early before small→big.

Enduring hiring values (still screened):
- Drivers of mission (mission first, tend garden/pull weeds, optimize globally not territories, trust to own & pull through)
- Pace setters (bias to action on reversible decisions, habit of urgency — "how about tomorrow morning", inspire teammates)
- Truth seekers (start with users not metrics, rigorous first-principles + pro-con lists, courage for hard tradeoffs/focus, debate to progress not win)
- Craft + eudaemonia (exceptional not good-enough; talent compounds; Ivan reviews almost every hire; investor test: "would I be more confident if they joined tomorrow?")

Product craft language (drop in portfolio/README/interviews):
- "Make it dumb" — best interface is one people know before they know it
- Light like paper, delightful like Japanese wooden toys, obvious UX like Chinese buffet
- Keep Golden Path, keep main thing main thing
- Jazz not formation (listen/adapt), F1 pit crew for GTM
- Throw away finished work as practice to get better

AI note (explicit in JD): don't need deep AI expertise for every role, but must be intellectually curious, tinkering, use AI as real collaborator (Cursor, Claude Code, etc.) to think better + make work easier to build on. Not novelty.

## 3. What day-to-day actually looks like
- Shape core UX + accelerate discovery of value. Increasing autonomy, millions of users.
- Own scoped projects end-to-end with design/product/data. Critical technical decisions.
- Prototype → ship → iterate on feedback/insights. Run experiments (activation/retention/collab/revenue).
- Improve perf/reliability/quality of editor, databases, sharing, search.
- Build internal tools/platform so all engineers ship quickly+safely.
- Team norms, code quality, learning culture, thoughtful tradeoffs.
- Live in Notion Dev dogfood env, prototype + feedback loops daily.
- AI tracks: (a) AI product eng — UX+API+retrieval+orchestration+quality/reliability, (b) Model/systems — latency/cost/safety/robustness, serving + experimentation infra, (c) Evals — eval frameworks + auto/human-in-loop testing, dataset → experiment → analysis → change.
- In-person osmolarity: quick question → whiteboard; IC-only Slack; "always trying to say yes to each other — even legal!"

## 4. Tech stack to mirror (ATS + portfolio must hit these tokens)
Must-have keywords: React, TypeScript, Node.js, Postgres (or MySQL), Elasticsearch, distributed systems, data structures & algorithms, LLMs, embeddings, retrieval, orchestration, evaluation/evals, monitoring, guardrails, latency, cost, reliability, Cursor, Claude Code, AI-assisted development.
Deep context (show you did homework):
- Frontend: React + TS block editor, real-time collab (OT vs CRDT discussion), virtualization for large pages, avoiding re-renders / large DOM / fetch waterfalls.
- Backend: Node.js services, Postgres sharded (480 logical shards, 96 physical), AWS RDS.
- Data: Debezium CDC → Kafka → Spark/Hudi → S3 data lake → Snowflake; Elasticsearch lexical index (snapshot/restore reindexer, version_type:external catchup); vector DB (turbopuffer serverless, DynamoDB span-hash cache); Ray on Anyscale for embeddings (preprocessing+inference unified, 90% cost save, Ray Serve for query embedding).
- Infra: Terraform, Kubernetes/EKS, Airflow orchestration, regional isolation (US/EU), data residency.
Nice-to-have signals: Spark, Kafka, Ray, turbopuffer/pgvector, DynamoDB, Snowflake, Terraform, CRDT/OT, virtualization.

## 5. Ashby filter + interview map — how to pass
Ashby parses: title recency, 0-2 YOE (show "0-2 years — eligible now", not "May 2027 grad"), SF availability, stack keywords verbatim, action verbs (prototype, ship, own, iterate, evaluate, monitor).
Interview funnel (5 weeks, 5 rounds — from 2026 reports):
1. Take-home (5 days window, 4-6h): block editor — text/heading/list + drag-drop reorder + undo/redo. Judged: code organization, component design, state management (reducer).
   → Our artifact `notion-craft-editor` IS this, plus extension-ready.
2. Live extension (60m pair): extend YOUR take-home — toggle lists + nested blocks, refactor together. Tests collaboration, feedback grace, tradeoff talk.
   → Practice: explain reducer, add nesting live, accept refactor.
3. System design: realtime collab same page — OT vs CRDT, concurrent same-block edits, permissions, versioning, fanout.
   → Our doc `system-design-realtime-collab.md` gives answer frame.
4. Cross-functional (45m w/ PM/design): "Notion slow on large pages" — diagnose re-renders/DOM/fetch + product tradeoff, experiment design.
   → Our perf artifact + experiment doc covers.
5. Behavioral (30m): motivation, past projects, craft, values. Ivan bar: craft + values. References are strong predictor — prep referees.
   → Our story bank maps STAR → Customer/Own/Why-not-today/Direct-kind.

Filter killers to avoid: "new grad May 2027", no Postgres/ES mention, no AI tinkering evidence, generic LeetCode-only resume, no shipped prototype link, remote-only.

## 6. Artifact plan in this repo (each maps to "What You'll Achieve")
- `notion-craft-editor/` — React+TS block editor: heading/text/bulleted/toggle/nested, drag-drop, undo/redo as a pure history reducer, memoized rows, 12 tests. = Take-home + Core product + Perf.
- `notion-ai-workspace/` — Node+TS API: hybrid lexical+vector retrieval over workspace blocks, citation-required orchestration, guardrails (PII redaction, blocklist, honest unanswerable fallback), latency metrics + embedding cache, eval harness (24 cases, report-gated). = AI product + Model/systems + Evals.
- `resumes/` — `resume-early-career.md` + `resume-early-career-ai.md` ATS-optimized with exact JD phrases.
- `application/` — cover narratives + Ashby Q&A (why Notion, pioneers nod, tech-society view).
- `interview-prep/` — system-design answer, perf diagnosis script, story bank, live-extension checklist.

## 7. Language cheat-sheet (copy-paste into resume/bullets)
- "Partnered with design/product/data to prototype and ship..."
- "Owned scoped productionization: integrated [model/technique] into [workflow] + monitoring/guardrails, improved latency X% / cost Y%..."
- "Built/extended eval set (N cases), ran experiments, translated learnings into..."
- "Customer in every room: started from user pain (quote), iterated on feedback..."
- "Owned outcome with high agency: spotted..., drove... without waiting..."
- "Why not today: shipped in ... days, biased to reversible action..."
- "Direct and kind: gave/received candid feedback early, assumed positive intent..."
- "Craft: threw away v1 to keep Golden Path, light like paper..."
- "AI as collaborator: built with Cursor/Claude Code, kept human in loop..."

Pioneers nod (required nice-to-have): one line — "Inspired by Engelbart augmenting intellect / Kay's toolmaking / Lovelace — technology × society responsibility."

## 8. Verification checklist before applying
- [ ] Both resumes parse keywords: React, TypeScript, Node.js, Postgres, Elasticsearch, LLMs, embeddings, retrieval, orchestration, evals, latency/cost/reliability, Cursor/Claude Code
- [ ] 0-2 YOE + "available immediately, SF hybrid Mon/Tue/Thu" explicit
- [ ] Links live: editor demo + AI workspace demo + eval report
- [ ] No "new grad" language, no remote-only, no missing location
- [ ] Cover mentions 2+ values verbatim + one craft phrase + one pioneer
- [ ] Can demo undo/redo reducer + nested toggle extension live in 60m
- [ ] Can whiteboard OT vs CRDT + large-page perf in 10m each
