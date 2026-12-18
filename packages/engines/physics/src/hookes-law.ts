// ==============================================================================
// @sciencekh/engines/physics — Hooke's Law & Elastic Limit Model (Grade 10)
// ==============================================================================

export type SpringType = "soft" | "medium" | "stiff";

export interface SpringSpec {
  id: SpringType;
  kNm: number;
  restLengthCm: number;
  elasticLimitG: number;
  coilCount: number;
  wireWidthPx: number;
}

export const SPRING_SPECS: Record<SpringType, SpringSpec> = {
  soft: {
    id: "soft",
    kNm: 12,
    restLengthCm: 15,
    elasticLimitG: 500,
    coilCount: 11,
    wireWidthPx: 2.5,
  },
  medium: {
    id: "medium",
    kNm: 25,
    restLengthCm: 15,
    elasticLimitG: 500,
    coilCount: 12,
    wireWidthPx: 3.2,
  },
  stiff: {
    id: "stiff",
    kNm: 45,
    restLengthCm: 15,
    elasticLimitG: 500,
    coilCount: 14,
    wireWidthPx: 4,
  },
};

export interface HookesLawInput {
  springType: SpringType;
  massG: number;
  gravity?: number;
  previouslyOverloaded?: boolean;
  maxOverloadMassG?: number;
  rulerNoiseCm?: number;
}

export interface HookesLawResult {
  forceN: number;
  trueExtensionCm: number;
  measuredExtensionCm: number;
  totalLengthCm: number;
  permanentSetCm: number;
  isElasticLimitExceeded: boolean;
  effectiveKNm: number;
}

export function computeHookesLaw(input: HookesLawInput): HookesLawResult {
  const spec = SPRING_SPECS[input.springType];
  const g = input.gravity ?? 9.81;
  const massG = Math.max(0, input.massG);
  const forceN = Number(((massG / 1000) * g).toFixed(3));
  const peakMass = Math.max(massG, input.maxOverloadMassG ?? 0);
  const exceededNow = massG > spec.elasticLimitG;
  const isElasticLimitExceeded = exceededNow || Boolean(input.previouslyOverloaded) || peakMass > spec.elasticLimitG;

  // Permanent plastic deformation once > 500g is hung
  const permanentSetCm = isElasticLimitExceeded
    ? Number((Math.max(0.6, (Math.max(550, peakMass) - spec.elasticLimitG) * 0.014)).toFixed(2))
    : 0;

  // Ideal Hookean extension F = k * x -> x(cm) = (F / k) * 100
  const elasticExtensionCm = (forceN / spec.kNm) * 100;
  // Nonlinear yielding above 500g
  const yieldExtraCm = exceededNow ? Math.pow((massG - spec.elasticLimitG) / 100, 1.35) * 1.8 : 0;

  const trueExtensionCm = Number((elasticExtensionCm + permanentSetCm + yieldExtraCm).toFixed(2));
  const noise = input.rulerNoiseCm ?? 0;
  const measuredExtensionCm = Number(Math.max(0, trueExtensionCm + noise).toFixed(2));
  const totalLengthCm = Number((spec.restLengthCm + measuredExtensionCm).toFixed(2));

  return {
    forceN,
    trueExtensionCm,
    measuredExtensionCm,
    totalLengthCm,
    permanentSetCm,
    isElasticLimitExceeded,
    effectiveKNm: spec.kNm,
  };
}

export function fitSpringConstant(
  points: Array<{ forceN: number; extensionCm: number }>
): { kNm: number; rSquared: number } | null {
  const valid = points.filter((p) => p.forceN > 0 && p.extensionCm > 0);
  if (valid.length < 2) return null;

  const xs = valid.map((p) => p.extensionCm / 100); // meters
  const ys = valid.map((p) => p.forceN);
  const n = valid.length;
  const meanX = xs.reduce((a, b) => a + b, 0) / n;
  const meanY = ys.reduce((a, b) => a + b, 0) / n;

  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - meanX) * (ys[i] - meanY);
    den += (xs[i] - meanX) * (xs[i] - meanX);
  }
  if (den <= 1e-10) return null;
  const slope = num / den;
  const intercept = meanY - slope * meanX;

  let ssTot = 0;
  let ssRes = 0;
  for (let i = 0; i < n; i++) {
    const pred = slope * xs[i] + intercept;
    ssTot += (ys[i] - meanY) ** 2;
    ssRes += (ys[i] - pred) ** 2;
  }
  const rSquared = ssTot > 1e-10 ? Math.max(0, 1 - ssRes / ssTot) : 1;
  return {
    kNm: Number(slope.toFixed(2)),
    rSquared: Number(rSquared.toFixed(4)),
  };
}
