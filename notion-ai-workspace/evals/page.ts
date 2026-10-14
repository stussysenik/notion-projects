import { readFileSync, writeFileSync } from 'node:fs';

interface Case {
  q: string;
  expect?: string;
  kind: string;
}

const CASES = JSON.parse(readFileSync(new URL('../evals/dataset.json', import.meta.url), 'utf8')) as Case[];
const REPORT = readFileSync(new URL('../evals/report.md', import.meta.url), 'utf8');

const metric = (label: string): string | undefined => REPORT.match(new RegExp(`^- ${label}: (.*)$`, 'm'))?.[1];

const escape = (value: string): string =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ROWS = CASES.map(
  (testCase, index) => `      <tr>
        <td>${String(index + 1).padStart(2, '0')}</td>
        <td>${escape(testCase.kind)}</td>
        <td>${escape(testCase.q)}</td>
        <td>${escape(testCase.expect ?? '—')}</td>
      </tr>`,
).join('\n');

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>bench. — eval report</title>
    <link rel="stylesheet" href="/tokens.css" />
    <link rel="stylesheet" href="/brand.css" />
    <link rel="stylesheet" href="/app.css" />
  </head>
  <body>
    <main class="showcase">
      <div class="hero__mark">
        <a class="wordmark" href="/">bench.</a>
        <nav class="showcase__nav">
          <a href="/">Showcase</a>
          <a href="/app">App</a>
          <a href="/evals" aria-current="page">Evals</a>
        </nav>
      </div>

      <section class="hero">
        <h1 class="hero__title">Quality, measured.</h1>
        <p class="hero__lead">
          ${CASES.length} cases across factual, ambiguous, unanswerable, multi-hop and guardrail categories. The runner
          exits non-zero below a 75% pass rate, so a regression fails the command.
        </p>
      </section>

      <div class="ledger">
        <div class="ledger__item"><span class="ledger__value">${escape(metric('Pass rate') ?? '—')}</span><span class="ledger__label">pass rate</span></div>
        <div class="ledger__item"><span class="ledger__value">${escape(metric('Citation precision') ?? '—')}</span><span class="ledger__label">citation precision</span></div>
        <div class="ledger__item"><span class="ledger__value">${escape(metric('Average latency') ?? '—')}</span><span class="ledger__label">average latency</span></div>
        <div class="ledger__item"><span class="ledger__value">${escape(metric('Gate') ?? '—')}</span><span class="ledger__label">gate</span></div>
      </div>

      <section class="section">
        <p class="section__eyebrow">Cases</p>
        <h2 class="section__title">What each case expects.</h2>
        <table class="records">
          <thead>
            <tr>
              <th>#</th>
              <th>Category</th>
              <th>Question</th>
              <th>Expected</th>
            </tr>
          </thead>
          <tbody>
${ROWS}
          </tbody>
        </table>
      </section>

      <section class="section">
        <p class="section__eyebrow">Reproduce</p>
        <h2 class="section__title">Run it yourself.</h2>
        <pre class="command">npm run eval   # writes evals/report.md, exits 1 below 75%</pre>
      </section>

      <footer class="app-footer">
        <a class="wordmark" href="/">bench.</a>
        <span>Report generated from the last run. Source cases: evals/dataset.json</span>
      </footer>
    </main>
  </body>
</html>
`;

const out = new URL('../ui/evals.html', import.meta.url);
writeFileSync(out, page);
console.log(`wrote ${out.pathname} — ${CASES.length} cases`);