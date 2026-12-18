// ==============================================================================
// @sciencekh/engines/math — Probability Simulation & Statistics Summary
// ==============================================================================

export function simulateDiceRolls(
  trials: number,
  sides = 6,
  rng: () => number = Math.random,
): { counts: number[]; mean: number } {
  const counts = new Array<number>(sides).fill(0);
  let sum = 0;
  for (let i = 0; i < trials; i++) {
    const face = Math.min(sides, Math.floor(rng() * sides) + 1);
    counts[face - 1]++;
    sum += face;
  }
  return {
    counts,
    mean: trials > 0 ? Number((sum / trials).toFixed(4)) : 0,
  };
}

export function computeStatsSummary(values: number[]): {
  mean: number;
  median: number;
  min: number;
  max: number;
} {
  if (values.length === 0) return { mean: 0, median: 0, min: 0, max: 0 };
  const sorted = [...values].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mid = Math.floor(sorted.length / 2);
  const median =
    sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  return {
    mean: Number((sum / sorted.length).toFixed(4)),
    median: Number(median.toFixed(4)),
    min: sorted[0],
    max: sorted[sorted.length - 1],
  };
}
