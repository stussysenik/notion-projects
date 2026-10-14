const form = document.querySelector('#ask');
const input = document.querySelector('#q');
const answer = document.querySelector('#out');
const citations = document.querySelector('#citations');
const runtime = document.querySelector('#runtime');

async function ask(question) {
  answer.textContent = 'Retrieving…';
  citations.textContent = '';

  const result = await fetch(`/ask?q=${encodeURIComponent(question)}`).then((r) => r.json());

  answer.textContent = result.answer;
  citations.innerHTML = result.citations.length
    ? `citations: ${result.citations.join(', ')} · ${result.latencyMs}ms`
    : `no citations · ${result.latencyMs}ms`;

  if (result.flagged) citations.append(' · flagged for human review');
}

async function refreshRuntime() {
  const stats = await fetch('/metrics').then((r) => r.json());
  const values = [stats.calls, `${stats.avgMs}ms`, `${stats.p95Ms}ms`, stats.cacheEntries];
  for (const [index, cell] of runtime.querySelectorAll('.ledger__value').entries()) cell.textContent = values[index];
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (input.value.trim()) ask(input.value.trim());
});

for (const sample of document.querySelectorAll('.samples button')) {
  sample.addEventListener('click', () => {
    input.value = sample.dataset.q;
    ask(sample.dataset.q);
  });
}

ask('What are Notion\'s values?');
refreshRuntime();