import { readFileSync } from 'node:fs';
import http from 'node:http';
import { buildIndex, EmbeddingCache } from './retrieval.ts';
import { ask } from './orchestrate.ts';
import { summary } from './metrics.ts';

const workspace = JSON.parse(readFileSync(new URL('../data/blocks.json', import.meta.url), 'utf8')) as {
  id: string;
  text: string;
}[];

export const cache = new EmbeddingCache();
export const index = buildIndex(workspace, cache);

const UI = new URL('../ui/', import.meta.url);
const CONTENT_TYPES: Record<string, { file: string; type: string }> = {
  '/': { file: 'showcase.html', type: 'text/html' },
  '/showcase': { file: 'showcase.html', type: 'text/html' },
  '/app': { file: 'app.html', type: 'text/html' },
  '/evals': { file: 'evals.html', type: 'text/html' },
  '/app.js': { file: 'app.js', type: 'text/javascript' },
  '/app.css': { file: 'app.css', type: 'text/css' },
  '/tokens': { file: 'tokens.css', type: 'text/css' },
  '/tokens.css': { file: 'tokens.css', type: 'text/css' },
  '/brand.css': { file: 'brand.css', type: 'text/css' },
};

function json(res: http.ServerResponse, body: unknown, status = 200): void {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

export const server = http.createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url ?? '/', 'http://localhost');

  const asset = CONTENT_TYPES[pathname];
  if (asset) {
    res.writeHead(200, { 'content-type': asset.type });
    return res.end(readFileSync(new URL(asset.file, UI)));
  }

  if (pathname === '/ask') return json(res, ask(index, searchParams.get('q') ?? '', cache));
  if (pathname === '/health') return json(res, { ok: true, blocks: index.length });
  if (pathname === '/metrics') return json(res, { ...summary(), cacheEntries: cache.size, cacheHits: cache.hits });

  return json(res, { error: 'try / /app /evals /ask?q=... /health /metrics' }, 404);
});

if (process.argv[1]?.endsWith('server.ts')) {
  const port = Number(process.env.PORT ?? 3000);
  server.listen(port, () => console.log(`bench. ai-workspace on http://localhost:${port}`));
}