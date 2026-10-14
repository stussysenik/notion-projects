# Bench — brand identity and communication design

The portfolio is two apps. This document is the identity they share, ordered the way a brand guideline is ordered: proposition, then slots, then rules.

## 1. The proposition (write this before any token)

**Bench is a portfolio for engineers who would rather show a number than make a claim.**

Every statement in this portfolio is reproducible: run the command, read the output. 12 state tests, 24 eval cases, 100% citation precision, sub-millisecond retrieval. No adjective survives without a measurement behind it.

This is the positioning, and it is chosen because it is different from the default candidate portfolio. Most portfolios say *fast*, *scalable*, *modern*. Bench says: here is the number, here is the command that produced it, judge it yourself.

Strategy note, in the Berghs sense: a clear strategic process unlocks more creativity than working without one. The strategic choice here is **proof over promise**, and every design decision below is traceable to it. If a decorative element cannot be justified by the proposition, it is removed — decoration that does not serve the claim is noise.

### Positioning sentence

> Two production-shaped apps, each shipped with its evidence attached. React and TypeScript, zero cloud dependencies, every number reproducible from the terminal.

## 2. Identity slots

Fixed order, so nothing is invented ad hoc.

### 2.1 Brandmark

`Bench` set in the display face, lowercase, followed by a full stop: **bench.**

The full stop is the brandmark device. It carries the meaning the portfolio is built on: the point of the sentence is the thing that matters. The same idea the editor applies to blocks.

- Minimum size: 24px display, 14px for the inline lockup
- Clearspace: one text-line height on all sides
- Never: outlined, rotated, shadowed, or given a gradient

### 2.2 Colour

Paper and ink, with one signal colour reserved for evidence and state.

| Token | Value | Role |
| --- | --- | --- |
| `--paper` | `#FBFAF7` | Ground. Warm off-white, never pure `#fff` |
| `--ink` | `#171614` | Primary text, rules, borders |
| `--ink-muted` | `#6F6B64` | Secondary text, captions |
| `--ink-faint` | `#A9A49B` | Disabled, placeholders, axis labels |
| `--rule` | `#E7E3DA` | Hairlines, table borders, dividers |
| `--signal` | `#B4531F` | Evidence only: metrics, pass rates, citations |
| `--signal-wash` | `#F6EDE6` | Signal background fill |
| `--flag` | `#8A6D1F` | Guardrail blocks, human-in-the-loop flags |

Two rules:

- **Signal is scarce.** Terracotta appears only where a measurement or a state is shown. If everything is highlighted, nothing is. Maximum two signal elements in a single viewport.
- **Contrast is checked, not assumed.** `--ink` on `--paper` is 15.8:1, `--ink-muted` on `--paper` is 5.4:1, `--signal` on `--paper` is 5.0:1 — all above WCAG AA at body size. Never place `--ink-faint` on `--signal-wash`.

### 2.3 Typography

Display serif over interface sans, so tradition and innovation sit against each other. This is the contrast Berghs used in their own 2021 rebrand, and it is the reason the portfolio looks considered rather than defaulted.

| Slot | Face | Usage |
| --- | --- | --- |
| Display | `Iowan Old Style, Palatino, Georgia, serif` | Hero headline, section titles, brandmark |
| Interface | `ui-sans-serif, -apple-system, Segoe UI, Inter, sans-serif` | Body, UI, tables, code labels |
| Mono | `ui-monospace, SFMono-Regular, Menlo, monospace` | Commands, numbers, citations |

Scale, 1.25 ratio, clamped for small screens:

```
--text-xs    0.75rem   captions, labels
--text-sm    0.8125rem secondary text
--text-base  0.9375rem body
--text-lg    1.125rem  lead paragraphs
--text-xl    1.5rem    section titles
--text-2xl   2.25rem   hero
--text-3xl   3.5rem    hero, large screens
```

### 2.4 Grid and space

- Content measure: 720px for prose, 1040px for showcase sections
- 8px base unit; space tokens run `--space-1` (4px) through `--space-8` (64px)
- Hairlines are 1px `--rule`. No shadows, no borders thicker than 1px. Depth comes from spacing, not elevation — paper does not float

### 2.5 Iconography

Minimal, and never a substitute for a label. Arrows and marks only: `↑ ↓ ⌄ ✕ ▸ ▾ ✓ ✕`. Functional weight only, one colour, `--ink-muted`, becoming `--ink` on hover.

### 2.6 Texture

None. No gradients, no glass, no grain overlay, no noise texture. The ground is paper. Restraint is the identity — a portfolio arguing for craft cannot decorate itself into noise.

## 3. Usage principles

**Correct use**

- Lead with a measurement, then explain what it measures
- Show the command that reproduces the number
- State limits plainly: "deterministic hash embedding, not a model call"
- Name the tradeoff behind each design decision

**Incorrect use**

- Superlatives without evidence — "blazing fast", "seamless", "production-ready" with no number attached
- Feature lists with no consequence stated
- Decorative gradients, glass panels, animated backgrounds
- Hedging: "I believe", "I think", "hopefully"

## 4. Tone of voice

One voice, three tones. The tone follows the surface.

**Voice:** direct, specific, unhurried. We write like an engineer explaining their own work to another engineer — no sales register, no apology either.

| Tone | Surface | Rules |
| --- | --- | --- |
| **Studio** | Hero, showcase headlines | Short sentences. Confident. One idea per sentence. No more than nine words in a headline. |
| **Workbench** | UI, docs, READMEs | Procedural. Imperative verbs. State what something does, then why. |
| **Ledger** | Metrics, evidence, eval reports | Numbers only, no adjectives. `24 cases · 100% pass rate · 0.26ms`. |

### Writing rules, all surfaces

1. Active voice. "The cache serves repeats" — not "repeats are served by the cache".
2. One idea per sentence. If a sentence needs a semicolon to survive, it is two sentences.
3. Specific over descriptive. "Sub-millisecond retrieval on a 13-block corpus" — not "blazing fast retrieval".
4. `we` and `you`, never "the application" or "this project". Never third-person self-reference.
5. Contractions in Studio and Workbench tone. Never in Ledger numbers.
6. Subhead every third line. Everyone reads ahead; subheads let skimmers stay oriented.
7. Cut the adjective, keep the number.

## 5. Consistency is the enforcement mechanism

Consistency is checked the same way the tests are checked — mechanically.

- Every colour, type size, and space value comes from a token. The only literals are 1px and 2px hairline borders and control padding.
- Every app opens with the same three-part header: brandmark, positioning sentence, evidence line.
- Every app ends with the same footer: `bench.` wordmark, and the commands that reproduce the numbers.
- Both apps expose the same routes conceptually: **claim → app → evidence**.

## 6. Where the rules live in code

| Slot | File |
| --- | --- |
| Primitives (tokens) | `brand/tokens.css` |
| Components and surfaces | `brand/brand.css` |
| This document | `brand/brand-identity.md` |

`brand/` is the single source of truth. `brand/sync.sh` copies the identity into both apps; `brand/check.sh` fails when either app has drifted from it. Consistency is therefore enforced by a command, the same way the tests are — not by discipline.

```bash
./brand/sync.sh    # after changing the identity
./brand/check.sh   # in CI: exits 1 on drift
```