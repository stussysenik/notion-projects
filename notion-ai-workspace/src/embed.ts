export const EMBED_DIM = 64;

export type Vector = number[];

/** Deterministic hash embedding: no API key, no network, reproducible in tests. */
export function embed(text: string, dim = EMBED_DIM): Vector {
  const v = new Array<number>(dim).fill(0);
  for (const token of text.toLowerCase().split(/[^a-z0-9]+/g).filter(Boolean)) {
    let h = 2166136261;
    for (let i = 0; i < token.length; i++) {
      h ^= token.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    v[Math.abs(h) % dim] += 1 + token.length / 10;
    v[(Math.abs(h) >> 3) % dim] += 0.5;
  }
  const norm = Math.sqrt(v.reduce((sum, x) => sum + x * x, 0)) || 1;
  return v.map((x) => x / norm);
}

export function cosine(a: Vector, b: Vector): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) sum += a[i] * b[i];
  return sum;
}