// ==============================================================================
// @sciencekh/lab-core — Realistic Measurement Noise Service
// Adds authentic human reaction-time jitter (~+/-0.15s), meter noise,
// and scale parallax so repeated trials genuinely matter.
// ==============================================================================

export interface NoiseOptions {
  /** Deterministic pseudo-random function in [0, 1) for reproducible tests */
  rng?: () => number;
}

/** Box-Muller approximate normal sample clamped to [-3, 3] sigma */
function sampleGaussian(rng: () => number = Math.random): number {
  const u1 = Math.max(1e-7, rng());
  const u2 = rng();
  const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.max(-3, Math.min(3, z));
}

/**
 * Adds human stopwatch reaction-time error (~ +/-0.15 s at 2 sigma).
 * Clamps result to >= 0.01 s.
 */
export function applyReactionTimeNoise(
  trueSeconds: number,
  maxAmplitudeSec = 0.15,
  options?: NoiseOptions,
): number {
  const sigma = maxAmplitudeSec / 2;
  const offset = Math.max(
    -maxAmplitudeSec,
    Math.min(maxAmplitudeSec, sampleGaussian(options?.rng) * sigma),
  );
  return Math.max(0.01, Number((trueSeconds + offset).toFixed(2)));
}

/**
 * Adds realistic analog/digital meter noise (e.g. +/- 0.02 pH, +/- 0.5% voltage).
 */
export function applyMeterNoise(
  trueValue: number,
  absoluteNoiseSigma: number,
  decimals = 2,
  options?: NoiseOptions,
): number {
  const delta = sampleGaussian(options?.rng) * absoluteNoiseSigma;
  return Number((trueValue + delta).toFixed(decimals));
}

/**
 * Simulates parallax error when reading a scale off-axis (degrees off normal).
 */
export function applyParallaxError(
  trueReading: number,
  viewingAngleDeg: number,
  scaleDepthFactor = 0.02,
): number {
  const rad = (viewingAngleDeg * Math.PI) / 180;
  return Number((trueReading + Math.tan(rad) * scaleDepthFactor).toFixed(3));
}
