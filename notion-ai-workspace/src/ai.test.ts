import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { buildIndex, EmbeddingCache, retrieve, upsertBlock } from './retrieval.ts';
import { ask } from './orchestrate.ts';
import { gate, redactPII } from './guardrails.ts';
import { hasSubstance, tokens } from './text.ts';

const WORKSPACE = [
  { id: 'a', text: 'React TypeScript Node Postgres Elasticsearch stack' },
  { id: 'b', text: 'Engelbart augmenting human intellect Kay toolmaking' },
];

function fixture() {
  const cache = new EmbeddingCache();
  return { cache, index: buildIndex(WORKSPACE, cache) };
}

describe('text helpers', () => {
  it('normalises plurals so "embeddings" matches "embedding"', () => {
    assert.deepEqual(tokens('embeddings caches'), ['embedding', 'cache']);
  });

  it('ignores stopword-only overlap', () => {
    assert.equal(hasSubstance('what is our', 'what is our'), false);
    assert.equal(hasSubstance('revenue forecast', 'customer retention'), false);
    assert.equal(hasSubstance('revenue forecast', 'the revenue forecast lives here'), true);
  });
});

describe('retrieval', () => {
  it('returns ranked hits', () => {
    const { cache, index } = fixture();
    assert.ok(retrieve(index, 'What database? Postgres?', cache).length > 0);
  });

  it('hybrid scoring prefers lexical and vector agreement', () => {
    const { cache, index } = fixture();
    assert.equal(retrieve(index, 'Engelbart intellect', cache)[0].id, 'b');
  });

  it('embedding cache serves repeats without recomputing', () => {
    const cache = new EmbeddingCache();
    cache.embedText('repeat me');
    assert.equal(cache.hits, 0);
    cache.embedText('repeat me');
    assert.equal(cache.hits, 1);
    assert.equal(cache.misses, 1);
  });

  it('online upsert replaces the document and its vector', () => {
    const { cache, index } = fixture();
    const next = upsertBlock(index, { id: 'a', text: 'Ray Serve serves embeddings' }, cache);
    assert.equal(retrieve(next, 'Ray Serve', cache)[0].id, 'a');
  });
});

describe('orchestration', () => {
  it('cites sources for a grounded question', () => {
    const { cache, index } = fixture();
    const result = ask(index, 'What is the stack? React?', cache);
    assert.deepEqual(result.citations, ['a', 'b']);
    assert.equal(result.flagged, false);
  });

  it('falls back honestly instead of guessing', () => {
    const { cache, index } = fixture();
    const result = ask(index, 'CEO dentist revenue forecast zzz qq', cache);
    assert.deepEqual(result.citations, []);
    assert.match(result.answer, /don't have/i);
    assert.equal(result.needsHuman, true);
  });
});

describe('guardrails', () => {
  it('redacts PII from retrieved context', () => {
    assert.match(redactPII('mail jane@example.com'), /\[REDACTED-EMAIL\]/);
  });

  it('blocks disallowed requests', () => {
    assert.equal(gate('my password please', []).ok, false);
  });

  it('passes and redacts allowed requests', () => {
    const result = gate('values', [{ id: 'a', text: 'mail jane@example.com', score: 1 }]);
    assert.equal(result.ok, true);
    assert.match(result.contexts?.[0].text ?? '', /REDACTED/);
  });
});