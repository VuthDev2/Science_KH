// ==============================================================================
// ScienceKH — Pure Scientific Engine: Kinematics & Free Fall (Grade 10)
// MoEYS Grade 10 Physics (les-g10-phys-01 & les-g10-phys-06):
// v(t) = v0 + a*t, x(t) = v0*t + 0.5*a*t^2
// ==============================================================================

export interface KinematicsInput {
  initialVelocityMs: number; // v0 (0 - 15 m/s)
  accelerationMs2: number;   // a (-5 to +10 m/s², or 9.81 m/s² for free fall)
  elapsedTimeS: number;      // t (0 - 6.0 s)
}

export interface KinematicsPoint {
  t: number;
  x: number;
  v: number;
}

export interface KinematicsResult {
  positionM: number;
  velocityMs: number;
  averageVelocityMs: number;
  kineticEnergyFactor: number; // 0.5 * v^2 (J/kg)
  motionTypeKm: string;
  motionTypeEn: string;
  trajectory: KinematicsPoint[];
}

export function calculateKinematics(input: KinematicsInput): KinematicsResult {
  const v0 = input.initialVelocityMs;
  const a = input.accelerationMs2;
  const t = Math.max(0, input.elapsedTimeS);

  const v = v0 + a * t;
  const x = v0 * t + 0.5 * a * t * t;
  const avgV = t > 0 ? x / t : v0;

  let motionTypeKm = "ចលនាត្រង់ស្មើ (Uniform)";
  let motionTypeEn = "Uniform Motion (a = 0)";
  if (Math.abs(a) > 0.01) {
    if (v0 * a >= 0) {
      motionTypeKm = "ចលនាត្រង់ស្ទុះស្មើ (Accelerated)";
      motionTypeEn = "Uniformly Accelerated";
    } else {
      motionTypeKm = "ចលនាត្រង់យឺតស្មើ (Decelerated)";
      motionTypeEn = "Uniformly Decelerated";
    }
  }

  const trajectory: KinematicsPoint[] = [];
  for (let ts = 0; ts <= 6.001; ts += 0.25) {
    trajectory.push({
      t: +ts.toFixed(2),
      x: +(v0 * ts + 0.5 * a * ts * ts).toFixed(2),
      v: +(v0 + a * ts).toFixed(2),
    });
  }

  return {
    positionM: +x.toFixed(2),
    velocityMs: +v.toFixed(2),
    averageVelocityMs: +avgV.toFixed(2),
    kineticEnergyFactor: +(0.5 * v * v).toFixed(2),
    motionTypeKm,
    motionTypeEn,
    trajectory,
  };
}
