import { describe, expect, it } from "vitest";
import {
  stepPendulumRK4,
  theoreticalSmallAnglePeriod,
  theoreticalExactPeriod,
  computePendulumMetrics,
  type PendulumParams,
  type PendulumState,
} from "../pendulum";

describe("Physics Engine: Simple Pendulum (RK4)", () => {
  it("matches theoretical small-angle period T = 2*pi*sqrt(L/g) within 0.2%", () => {
    const params: PendulumParams = {
      lengthM: 1.0,
      massKg: 0.1,
      gravity: 9.81,
      damping: 0,
    };
    const theta0 = (5 * Math.PI) / 180;
    let state: PendulumState = {
      thetaRad: theta0,
      omegaRadS: 0,
      simTime: 0,
      oscillations: 0,
    };

    const dt = 1 / 240;
    const crossingTimes: number[] = [];
    let prevOmega = state.omegaRadS;
    let prevTheta = state.thetaRad;

    // Simulate for 12 seconds and detect positive peaks (turning points)
    for (let i = 0; i < 12 * 240; i++) {
      state = stepPendulumRK4(state, params, dt);
      if (prevOmega > 0 && state.omegaRadS <= 0 && prevTheta > 0) {
        crossingTimes.push(state.simTime);
      }
      prevOmega = state.omegaRadS;
      prevTheta = state.thetaRad;
    }

    expect(crossingTimes.length).toBeGreaterThanOrEqual(4);
    const measuredPeriod = crossingTimes[1] - crossingTimes[0];
    const expected = theoreticalSmallAnglePeriod(1.0, 9.81);
    const relError = Math.abs(measuredPeriod - expected) / expected;
    expect(relError).toBeLessThan(0.002);
  });

  it("captures large-angle period elongation at 60 degrees", () => {
    const params: PendulumParams = {
      lengthM: 1.0,
      massKg: 0.2,
      gravity: 9.81,
      damping: 0,
    };
    const theta0 = (60 * Math.PI) / 180;
    let state: PendulumState = {
      thetaRad: theta0,
      omegaRadS: 0,
      simTime: 0,
      oscillations: 0,
    };

    const dt = 1 / 240;
    const peaks: number[] = [];
    let prevOmega = state.omegaRadS;
    for (let i = 0; i < 8 * 240; i++) {
      state = stepPendulumRK4(state, params, dt);
      if (prevOmega > 0 && state.omegaRadS <= 0 && state.thetaRad > 0) {
        peaks.push(state.simTime);
      }
      prevOmega = state.omegaRadS;
    }

    expect(peaks.length).toBeGreaterThanOrEqual(2);
    const measured = peaks[1] - peaks[0];
    const expectedExact = theoreticalExactPeriod(1.0, 9.81, 60);
    expect(Math.abs(measured - expectedExact) / expectedExact).toBeLessThan(0.003);
  });

  it("conserves mechanical energy when damping = 0 and decays when damping > 0", () => {
    const undamped: PendulumParams = { lengthM: 1.0, massKg: 0.5, gravity: 9.81, damping: 0 };
    let s1: PendulumState = { thetaRad: 0.4, omegaRadS: 0, simTime: 0, oscillations: 0 };
    const e0 = computePendulumMetrics(s1, undamped).totalEnergyJ;

    for (let i = 0; i < 1200; i++) {
      s1 = stepPendulumRK4(s1, undamped, 1 / 240);
    }
    const eAfter = computePendulumMetrics(s1, undamped).totalEnergyJ;
    expect(Math.abs(eAfter - e0)).toBeLessThan(1e-5);

    const damped: PendulumParams = { ...undamped, damping: 0.1 };
    let s2: PendulumState = { thetaRad: 0.4, omegaRadS: 0, simTime: 0, oscillations: 0 };
    for (let i = 0; i < 1200; i++) {
      s2 = stepPendulumRK4(s2, damped, 1 / 240);
    }
    const eDamped = computePendulumMetrics(s2, damped).totalEnergyJ;
    expect(eDamped).toBeLessThan(e0 * 0.7);
  });
});
