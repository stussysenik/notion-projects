import { readFileSync } from 'node:fs';
import { buildIndex, EmbeddingCache } from './retrieval.ts';
import { ask } from './orchestrate.ts';
import { summary } from './metrics.ts';

const workspace = JSON.parse(readFileSync(new URL('../data/blocks.json', import.meta.url), 'utf8')) as {
  id: string;
  text: string;
}[];

const cache = new EmbeddingCache();
const index = buildIndex(workspace, cache);

const QUESTIONS = [
  "What are Notion's values?",
  'What is the tech stack?',
  'Who inspired augmenting intellect?',
  'What is the Q4 revenue forecast?',
];

for (const question of QUESTIONS) {
  const result = ask(index, question, cache);
  const citations = result.citations.join(', ') || 'none';
  console.log(`Q: ${question}`);
  console.log(`A: ${result.answer.slice(0, 120)}…`);
  console.log(`   citations: ${citations} • ${result.latencyMs}ms\n`);
}

console.log('metrics:', summary(), `cache: ${cache.hits} hits / ${cache.misses} misses`);