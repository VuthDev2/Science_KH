// ==============================================================================
// @sciencekh/lab-core — Fixed-Timestep Simulation Loop
// Decouples physics/chemistry integration from display refresh rate (60fps/30fps)
// ==============================================================================

export interface SimulationLoopOptions {
  fixedDt?: number; // seconds per physics step (default 1/120 s)
  maxSubSteps?: number;
  timeScale?: number; // 1 = real-time, 0.25 = slow-motion
  onStep: (dt: number, simTime: number) => void;
  onRender?: (simTime: number) => void;
}

export class FixedTimestepLoop {
  private fixedDt: number;
  private maxSubSteps: number;
  private timeScale: number;
  private accumulator = 0;
  private simTime = 0;
  private lastTimestamp: number | null = null;
  private rafId: number | null = null;
  private running = false;
  private onStep: (dt: number, simTime: number) => void;
  private onRender?: (simTime: number) => void;

  constructor(options: SimulationLoopOptions) {
    this.fixedDt = options.fixedDt ?? 1 / 120;
    this.maxSubSteps = options.maxSubSteps ?? 12;
    this.timeScale = options.timeScale ?? 1;
    this.onStep = options.onStep;
    this.onRender = options.onRender;
  }

  setTimeScale(scale: number): void {
    this.timeScale = Math.max(0.1, Math.min(4, scale));
  }

  getSimTime(): number {
    return this.simTime;
  }

  isRunning(): boolean {
    return this.running;
  }

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTimestamp = null;
    if (typeof requestAnimationFrame !== "undefined") {
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  pause(): void {
    this.running = false;
    this.lastTimestamp = null;
    if (this.rafId !== null && typeof cancelAnimationFrame !== "undefined") {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  reset(): void {
    this.pause();
    this.accumulator = 0;
    this.simTime = 0;
    this.onRender?.(0);
  }

  /** Deterministic manual advance for unit tests & headless verification */
  advance(elapsedSeconds: number): void {
    this.accumulator += elapsedSeconds * this.timeScale;
    let steps = 0;
    while (this.accumulator >= this.fixedDt && steps < this.maxSubSteps) {
      this.simTime += this.fixedDt;
      this.onStep(this.fixedDt, this.simTime);
      this.accumulator -= this.fixedDt;
      steps++;
    }
    this.onRender?.(this.simTime);
  }

  private tick = (timestamp: number): void => {
    if (!this.running) return;
    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
    }
    const rawDelta = Math.min(0.1, Math.max(0, (timestamp - this.lastTimestamp) / 1000));
    this.lastTimestamp = timestamp;
    this.advance(rawDelta);
    if (this.running && typeof requestAnimationFrame !== "undefined") {
      this.rafId = requestAnimationFrame(this.tick);
    }
  };
}
