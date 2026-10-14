import { retrieve, type BlockDoc, type EmbeddingCache, type Hit } from './retrieval.ts';
import { gate } from './guardrails.ts';
import { recordLatency } from './metrics.ts';
import { hasSubstance } from './text.ts';

export interface AskResult {
  answer: string;
  citations: string[];
  latencyMs: number;
  flagged: boolean;
  needsHuman?: boolean;
}

const MIN_SCORE = 0.3;
const TOP_K = 3;

/**
 * Retrieve, gate, then answer. Every claim carries a block id; anything that
 * fails the score or substance check returns an honest fallback instead of a guess.
 */
export function ask(index: BlockDoc[], query: string, cache: EmbeddingCache, k = TOP_K): AskResult {
  const started = performance.now();

  const hits: Hit[] = retrieve(index, query, cache, k);
  const gated = gate(query, hits);
  const elapsed = () => +(performance.now() - started).toFixed(2);

  if (!gated.ok || !gated.contexts) {
    return { answer: "I can't help with that request.", citations: [], latencyMs: elapsed(), flagged: true };
  }

  const contexts = gated.contexts;
  const best = contexts[0];
  const grounded = best !== undefined && best.score >= MIN_SCORE && contexts.some((c) => hasSubstance(query, c.text));

  if (!grounded) {
    return {
      answer:
        "I don't have that in your workspace yet. Add a block about it, or rephrase — I can draft one with you.",
      citations: [],
      latencyMs: elapsed(),
      flagged: true,
      needsHuman: true,
    };
  }

  const answer = `Based on your workspace:\n${contexts.map((c) => `• ${c.text} [${c.id}]`).join('\n')}`;
  const result: AskResult = {
    answer,
    citations: contexts.map((c) => c.id),
    latencyMs: elapsed(),
    flagged: false,
  };
  recordLatency(result.latencyMs);
  return result;
}