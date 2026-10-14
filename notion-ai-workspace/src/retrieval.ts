import { cosine, embed, type Vector } from './embed.ts';
import { tokens } from './text.ts';

export interface BlockDoc {
  id: string;
  text: string;
  vec: Vector;
}

export interface Hit extends Omit<BlockDoc, 'vec'> {
  score: number;
  lex: number;
  vec: number;
}

/** Span-hash cache (DynamoDB analogue): identical chunk text is embedded once. */
export class EmbeddingCache {
  readonly #entries = new Map<string, Vector>();
  hits = 0;
  misses = 0;

  embedText(text: string): Vector {
    const key = text.slice(0, 500);
    const cached = this.#entries.get(key);
    if (cached) {
      this.hits++;
      return cached;
    }
    this.misses++;
    const vector = embed(key);
    this.#entries.set(key, vector);
    return vector;
  }

  get size(): number {
    return this.#entries.size;
  }
}

export function lexicalScore(query: string, document: string): number {
  const queryTokens = new Set(tokens(query));
  const docTokens = tokens(document);
  if (queryTokens.size === 0 || docTokens.length === 0) return 0;

  const frequency = new Map<string, number>();
  for (const t of docTokens) frequency.set(t, (frequency.get(t) ?? 0) + 1);

  let hits = 0;
  for (const t of queryTokens) hits += frequency.get(t) ?? 0;
  return hits / Math.sqrt(docTokens.length);
}

/** Offline path: batch chunk, embed, bulk-load. */
export function buildIndex(blocks: { id: string; text: string }[], cache: EmbeddingCache): BlockDoc[] {
  return blocks.map((b) => ({ ...b, vec: cache.embedText(b.text) }));
}

/** Online path: a single edit lands in both indices immediately. */
export function upsertBlock(index: BlockDoc[], block: { id: string; text: string }, cache: EmbeddingCache): BlockDoc[] {
  const doc = { ...block, vec: cache.embedText(block.text) };
  const at = index.findIndex((b) => b.id === block.id);
  return at >= 0 ? index.map((b, i) => (i === at ? doc : b)) : [...index, doc];
}

/** Hybrid retrieval: normalised lexical term frequency plus vector cosine. */
export function retrieve(index: BlockDoc[], query: string, cache: EmbeddingCache, k = 3): Hit[] {
  const queryVec = cache.embedText(query);
  const scored = index.map((doc) => ({ id: doc.id, text: doc.text, lex: lexicalScore(query, doc.text), vec: cosine(queryVec, doc.vec) }));

  const maxLex = Math.max(0.0001, ...scored.map((s) => s.lex));
  return scored
    .map((s) => ({ ...s, score: 0.5 * (s.lex / maxLex) + 0.5 * s.vec }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}