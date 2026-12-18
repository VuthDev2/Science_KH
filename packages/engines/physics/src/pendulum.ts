// ==============================================================================
// @sciencekh/engines/physics — Nonlinear Damped Simple Pendulum (RK4)
// Solves: theta'' = -(g / L) * sin(theta) - c * theta'
// ==============================================================================

export interface PendulumParams {
  lengthM: number; // String length L (m)
  massKg: number; // Bob mass m (kg)
  gravity: number; // Gravitational acceleration g (m/s^2)
  damping: number; // Linear damping coefficient c (1/s)
}

export interface PendulumState {
  thetaRad: number; // Angular displacement from vertical (rad)
  omegaRadS: number; // Angular velocity (rad/s)
  simTime: number; // Elapsed simulation time (s)
  oscillations: number; // Completed full oscillations
}

export interface PendulumMetrics {
  angleDeg: number;
  kineticEnergyJ: number;
  potentialEnergyJ: number;
  totalEnergyJ: number;
  linearSpeedMS: number;
}

/**
 * Computes angular acceleration: theta'' = -(g / L) * sin(theta) - c * omega
 */
function angularAcceleration(
  theta: number,
  omega: number,
  params: PendulumParams,
): number {
  const L = Math.max(0.05, params.lengthM);
  return -(params.gravity / L) * Math.sin(theta) - params.damping * omega;
}

/**
 * Advances pendulum state by dt seconds using 4th-order Runge-Kutta (RK4).
 * Tracks full oscillation count via positive-going zero crossings of theta.
 */
export function stepPendulumRK4(
  state: PendulumState,
  params: PendulumParams,
  dt: number,
): PendulumState {
  const { thetaRad: y1, omegaRadS: y2 } = state;

  const k1Theta = y2;
  const k1Omega = angularAcceleration(y1, y2, params);

  const k2Theta = y2 + 0.5 * dt * k1Omega;
  const k2Omega = angularAcceleration(
    y1 + 0.5 * dt * k1Theta,
    y2 + 0.5 * dt * k1Omega,
    params,
  );

  const k3Theta = y2 + 0.5 * dt * k2Omega;
  const k3Omega = angularAcceleration(
    y1 + 0.5 * dt * k2Theta,
    y2 + 0.5 * dt * k2Omega,
    params,
  );

  const k4Theta = y2 + dt * k3Omega;
  const k4Omega = angularAcceleration(
    y1 + dt * k3Theta,
    y2 + dt * k3Omega,
    params,
  );

  const nextTheta = y1 + (dt / 6) * (k1Theta + 2 * k2Theta + 2 * k3Theta + k4Theta);
  const nextOmega = y2 + (dt / 6) * (k1Omega + 2 * k2Omega + 2 * k3Omega + k4Omega);

  // Count full oscillation whenever bob crosses equilibrium moving in positive direction
  const crossedZeroPositive = y1 < 0 && nextTheta >= 0 && nextOmega > 0;

  return {
    thetaRad: nextTheta,
    omegaRadS: nextOmega,
    simTime: state.simTime + dt,
    oscillations: state.oscillations + (crossedZeroPositive ? 1 : 0),
  };
}

/**
 * Small-angle period T0 = 2 * pi * sqrt(L / g)
 */
export function theoreticalSmallAnglePeriod(lengthM: number, gravity: number): number {
  return 2 * Math.PI * Math.sqrt(Math.max(0.05, lengthM) / Math.max(0.1, gravity));
}

/**
 * Elliptic integral series expansion for large-angle period:
 * T = T0 * (1 + (1/16)*theta0^2 + (11/3072)*theta0^4)
 */
export function theoreticalExactPeriod(
  lengthM: number,
  gravity: number,
  initialAngleDeg: number,
): number {
  const t0 = theoreticalSmallAnglePeriod(lengthM, gravity);
  const a = (Math.abs(initialAngleDeg) * Math.PI) / 180;
  return t0 * (1 + (1 / 16) * a * a + (11 / 3072) * Math.pow(a, 4));
}

export function computePendulumMetrics(
  state: PendulumState,
  params: PendulumParams,
): PendulumMetrics {
  const L = Math.max(0.05, params.lengthM);
  const v = L * state.omegaRadS;
  const ek = 0.5 * params.massKg * v * v;
  const height = L * (1 - Math.cos(state.thetaRad));
  const ep = params.massKg * params.gravity * height;
  return {
    angleDeg: (state.thetaRad * 180) / Math.PI,
    kineticEnergyJ: ek,
    potentialEnergyJ: ep,
    totalEnergyJ: ek + ep,
    linearSpeedMS: Math.abs(v),
  };
}
