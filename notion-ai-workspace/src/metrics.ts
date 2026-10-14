export interface MetricsSummary {
  calls: number;
  avgMs: number;
  p95Ms: number;
}

const latencies: number[] = [];

export function recordLatency(ms: number): void {
  latencies.push(ms);
}

export function summary(): MetricsSummary {
  if (latencies.length === 0) return { calls: 0, avgMs: 0, p95Ms: 0 };
  const sorted = [...latencies].sort((a, b) => a - b);
  const avg = sorted.reduce((sum, x) => sum + x, 0) / sorted.length;
  const p95 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.95))];
  return { calls: sorted.length, avgMs: +avg.toFixed(2), p95Ms: +p95.toFixed(2) };
}

export function reset(): void {
  latencies.length = 0;
}