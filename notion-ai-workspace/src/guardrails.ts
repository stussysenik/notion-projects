const BLOCKLIST = [/password|ssn|credit card/i, /fire (all|everyone)/i];

const PII: [RegExp, string][] = [
  [/\b\d{3}-\d{2}-\d{4}\b/g, '[REDACTED-SSN]'],
  [/\b[\w.]+@[\w.]+\.\w+\b/g, '[REDACTED-EMAIL]'],
];

export function redactPII(text: string): string {
  return PII.reduce((acc, [pattern, replacement]) => acc.replace(pattern, replacement), text);
}

export function isBlocked(text: string): boolean {
  return BLOCKLIST.some((pattern) => pattern.test(text));
}

export interface GateResult {
  ok: boolean;
  reason?: string;
  contexts?: { id: string; text: string; score: number }[];
}

/** Blocks disallowed requests and redacts PII before anything reaches a model or a log. */
export function gate(query: string, contexts: { id: string; text: string; score: number }[]): GateResult {
  if (isBlocked(query)) return { ok: false, reason: 'blocked-query' };
  return { ok: true, contexts: contexts.map((c) => ({ ...c, text: redactPII(c.text) })) };
}