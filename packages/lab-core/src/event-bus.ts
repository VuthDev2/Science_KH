// ==============================================================================
// @sciencekh/lab-core — Lightweight Typed Event Bus
// ==============================================================================

import type { LabConsequenceEvent } from "./types";

export interface LabEventMap {
  "sim:tick": { simTime: number; dt: number };
  "sim:reset": { labId: string };
  "step:completed": { stepId: string };
  "trial:recorded": { trialId: string };
  "consequence:triggered": LabConsequenceEvent;
  "result:submitted": { quantityId: string; percentError: number };
}

type Handler<T> = (payload: T) => void;

export class LabEventBus {
  private listeners = new Map<keyof LabEventMap, Set<Handler<never>>>();

  on<K extends keyof LabEventMap>(event: K, handler: Handler<LabEventMap[K]>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    const set = this.listeners.get(event)!;
    set.add(handler as Handler<never>);
    return () => {
      set.delete(handler as Handler<never>);
    };
  }

  emit<K extends keyof LabEventMap>(event: K, payload: LabEventMap[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const handler of set) {
      (handler as Handler<LabEventMap[K]>)(payload);
    }
  }

  clear(): void {
    this.listeners.clear();
  }
}

export const labEventBus = new LabEventBus();
