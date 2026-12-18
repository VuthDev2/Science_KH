// ==============================================================================
// @sciencekh/lab-core — Interactive Lab Game Mechanics
// Shared snap-socket apparatus assembly, hypothesis checks, & 3-star mastery.
// ==============================================================================

import type { LocalizedText } from "./types";

export interface BenchSocketItem {
  id: string;
  label: LocalizedText;
  /** Optional prerequisite socket IDs that should be placed first */
  requires?: string[];
}

export interface HypothesisQuestion {
  id: string;
  prompt: LocalizedText;
  options: Array<{
    id: string;
    label: LocalizedText;
  }>;
  correctOptionId: string;
  explanation: LocalizedText;
}

export interface LabStarsProgress {
  assembled: boolean; // ★1: Built apparatus on bench
  verified: boolean; // ★2: Measured & verified theory (< 5% error)
  mysterySolved: boolean; // ★3: Completed mystery challenge
}

export function countStars(progress: LabStarsProgress): number {
  return (
    (progress.assembled ? 1 : 0) +
    (progress.verified ? 1 : 0) +
    (progress.mysterySolved ? 1 : 0)
  );
}

export function canPlaceSocketItem(
  item: BenchSocketItem,
  placedIds: string[],
): boolean {
  if (placedIds.includes(item.id)) return false;
  if (!item.requires || item.requires.length === 0) return true;
  return item.requires.every((req) => placedIds.includes(req));
}
