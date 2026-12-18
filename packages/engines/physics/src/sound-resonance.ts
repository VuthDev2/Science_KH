// ==============================================================================
// @sciencekh/engines/physics — Speed of Sound & Resonance Tube (Grade 11)
// ==============================================================================

export interface ResonanceTubeInput {
  frequencyHz: number;
  temperatureC: number;
  airColumnCm: number;
  tubeDiameterCm?: number;
}

export interface ResonanceTubeResult {
  speedOfSoundMs: number;
  wavelengthCm: number;
  endCorrectionCm: number;
  L1Cm: number;
  L2Cm: number;
  L3Cm: number;
  intensity: number; // 0..1
  isAtResonance: boolean;
  nearestHarmonic: 1 | 2 | 3 | null;
  audioGain: number;
}

export function computeResonanceTube(input: ResonanceTubeInput): ResonanceTubeResult {
  const f = Math.max(128, input.frequencyHz);
  const tC = input.temperatureC;
  const diameter = input.tubeDiameterCm ?? 3.6;

  // v = 331.3 + 0.606 * T_C (m/s)
  const speedOfSoundMs = Number((331.3 + 0.606 * tC).toFixed(2));
  const wavelengthCm = Number(((speedOfSoundMs / f) * 100).toFixed(2));
  const endCorrectionCm = Number((0.3 * diameter).toFixed(2));

  const L1Cm = Number(Math.max(1, wavelengthCm / 4 - endCorrectionCm).toFixed(2));
  const L2Cm = Number(((3 * wavelengthCm) / 4 - endCorrectionCm).toFixed(2));
  const L3Cm = Number(((5 * wavelengthCm) / 4 - endCorrectionCm).toFixed(2));

  // Lorentzian resonance width ~ 1.6 cm half-width
  const gamma = 1.6;
  const lorentz = (target: number) => {
    const d = input.airColumnCm - target;
    return 1 / (1 + (d / gamma) ** 2);
  };

  const p1 = lorentz(L1Cm);
  const p2 = lorentz(L2Cm);
  const p3 = lorentz(L3Cm);
  const maxPeak = Math.max(p1, p2, p3);
  const intensity = Number(Math.min(1, Math.max(0.06, maxPeak)).toFixed(3));
  const isAtResonance = intensity >= 0.85;

  let nearestHarmonic: 1 | 2 | 3 | null = null;
  if (isAtResonance) {
    if (p1 >= p2 && p1 >= p3) nearestHarmonic = 1;
    else if (p2 >= p1 && p2 >= p3) nearestHarmonic = 2;
    else nearestHarmonic = 3;
  }

  const audioGain = Number((0.04 + 0.34 * intensity).toFixed(3));

  return {
    speedOfSoundMs,
    wavelengthCm,
    endCorrectionCm,
    L1Cm,
    L2Cm,
    L3Cm,
    intensity,
    isAtResonance,
    nearestHarmonic,
    audioGain,
  };
}

export function estimateSpeedFromResonances(
  frequencyHz: number,
  l1Cm: number,
  l2Cm: number
): number {
  const deltaLM = Math.abs(l2Cm - l1Cm) / 100;
  return Number((2 * frequencyHz * deltaLM).toFixed(2));
}
