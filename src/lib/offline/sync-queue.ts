// ==============================================================================
// ScienceKH — Offline Progress & XP Sync Queue
// Queues lesson completions & XP earned while offline in IndexedDB and flushes
// them automatically when connectivity is restored or the native app resumes.
// ==============================================================================

import { recordLessonCompletion } from "@/lib/gamification.functions";
import { idbDelete, idbGetAllEntries, idbSet } from "./idb-store";

export interface QueuedLessonCompletion {
  id: string;
  type: "lesson_completion";
  createdAt: string;
  retries: number;
  payload: {
    lessonId: string;
    quizId: string;
    score: number;
    total: number;
    passed: boolean;
    answers: Record<string, number>;
    earnedXp: number;
  };
}

let isFlushing = false;
let listenersInitialized = false;

/**
 * Enqueue a lesson completion so XP and streaks are never lost offline.
 */
export async function enqueueLessonCompletion(
  payload: QueuedLessonCompletion["payload"]
): Promise<boolean> {
  const id = `lc_${payload.lessonId}_${Date.now()}`;
  const item: QueuedLessonCompletion = {
    id,
    type: "lesson_completion",
    createdAt: new Date().toISOString(),
    retries: 0,
    payload,
  };
  return idbSet("sync_queue", id, item);
}

/**
 * Get the number of pending offline sync items.
 */
export async function getPendingSyncCount(): Promise<number> {
  const items = await idbGetAllEntries<QueuedLessonCompletion>("sync_queue");
  return items.length;
}

/**
 * Flush all queued offline completions to Supabase when online.
 */
export async function flushOfflineSyncQueue(): Promise<{
  synced: number;
  remaining: number;
}> {
  if (typeof window === "undefined") return { synced: 0, remaining: 0 };
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    const remaining = await getPendingSyncCount();
    return { synced: 0, remaining };
  }
  if (isFlushing) {
    const remaining = await getPendingSyncCount();
    return { synced: 0, remaining };
  }

  isFlushing = true;
  let synced = 0;

  try {
    const entries = await idbGetAllEntries<QueuedLessonCompletion>("sync_queue");
    for (const { key, value } of entries) {
      try {
        await recordLessonCompletion({ data: value.payload });
        await idbDelete("sync_queue", key);
        synced++;
      } catch {
        // Keep in queue for next reconnect, up to 10 retries
        if (value.retries >= 10) {
          await idbDelete("sync_queue", key);
        } else {
          await idbSet("sync_queue", key, {
            ...value,
            retries: value.retries + 1,
          });
        }
      }
    }
    const remaining = await getPendingSyncCount();
    return { synced, remaining };
  } finally {
    isFlushing = false;
  }
}

/**
 * Register browser online listener once to auto-flush queued progress.
 */
export function initOfflineSyncListeners(): void {
  if (listenersInitialized || typeof window === "undefined") return;
  listenersInitialized = true;

  window.addEventListener("online", () => {
    void flushOfflineSyncQueue();
  });

  // Attempt an initial flush if already online
  if (typeof navigator === "undefined" || navigator.onLine !== false) {
    void flushOfflineSyncQueue();
  }
}
