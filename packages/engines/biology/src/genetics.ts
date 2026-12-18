// ==============================================================================
// @sciencekh/engines/biology — Stochastic Mendelian Genetics Engine
// Uses real random sampling so offspring counts show authentic variation.
// ==============================================================================

export interface MonohybridResult {
  dominantCount: number;
  recessiveCount: number;
  genotypes: { AA: number; Aa: number; aa: number };
  total: number;
}

export interface DihybridResult {
  AB: number;
  Ab: number;
  aB: number;
  ab: number;
  total: number;
}

export function simulateMonohybridCross(
  parent1: string,
  parent2: string,
  offspringCount: number,
  rng: () => number = Math.random,
): MonohybridResult {
  const p1 = parent1.slice(0, 2).split("");
  const p2 = parent2.slice(0, 2).split("");
  const genotypes = { AA: 0, Aa: 0, aa: 0 };
  let dominantCount = 0;
  let recessiveCount = 0;

  for (let i = 0; i < offspringCount; i++) {
    const a1 = p1[rng() < 0.5 ? 0 : 1];
    const a2 = p2[rng() < 0.5 ? 0 : 1];
    const hasDominant = a1 === a1.toUpperCase() || a2 === a2.toUpperCase();
    if (a1 === a1.toUpperCase() && a2 === a2.toUpperCase()) genotypes.AA++;
    else if (hasDominant) genotypes.Aa++;
    else genotypes.aa++;

    if (hasDominant) dominantCount++;
    else recessiveCount++;
  }

  return { dominantCount, recessiveCount, genotypes, total: offspringCount };
}

export function simulateDihybridCross(
  offspringCount: number,
  rng: () => number = Math.random,
): DihybridResult {
  let AB = 0;
  let Ab = 0;
  let aB = 0;
  let ab = 0;

  for (let i = 0; i < offspringCount; i++) {
    const hasA = rng() < 0.75; // Aa x Aa -> 3/4 dominant
    const hasB = rng() < 0.75; // Bb x Bb -> 3/4 dominant
    if (hasA && hasB) AB++;
    else if (hasA && !hasB) Ab++;
    else if (!hasA && hasB) aB++;
    else ab++;
  }

  return { AB, Ab, aB, ab, total: offspringCount };
}

export function computeChiSquare(
  observed: number[],
  expectedRatios: number[]
): { chiSquare: number; degreesOfFreedom: number; passesAt05: boolean } {
  const total = observed.reduce((a, b) => a + b, 0);
  const ratioSum = expectedRatios.reduce((a, b) => a + b, 0);
  if (total <= 0 || ratioSum <= 0 || observed.length !== expectedRatios.length) {
    return { chiSquare: 0, degreesOfFreedom: 0, passesAt05: true };
  }
  let chiSquare = 0;
  for (let i = 0; i < observed.length; i++) {
    const exp = (total * expectedRatios[i]) / ratioSum;
    if (exp > 0) {
      chiSquare += ((observed[i] - exp) ** 2) / exp;
    }
  }
  const df = Math.max(1, observed.length - 1);
  // Critical values at p=0.05: df=1 -> 3.841, df=2 -> 5.991, df=3 -> 7.815
  const critical = df === 1 ? 3.841 : df === 2 ? 5.991 : 7.815;
  return {
    chiSquare: Number(chiSquare.toFixed(3)),
    degreesOfFreedom: df,
    passesAt05: chiSquare <= critical,
  };
}
