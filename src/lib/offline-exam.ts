// ==============================================================================
// ScienceKH — Offline Exam Archive & Storage Reliability Engine
// Enables Cambodian high school students in rural/provincial areas to save
// authentic past exam papers and solutions to their local device with 1-tap.
// ==============================================================================

import type { HistoricalExamPaper } from "@/lib/moeys-exam-bank";
import {
  idbDelete,
  idbGet,
  idbSet,
  saveManifestPreference,
} from "@/lib/offline/idb-store";

const OFFLINE_EXAM_IDS_KEY = "sciencekh_offline_exam_ids";
const CACHE_NAME = "sciencekh-exam-cache-v1";

/**
 * Get list of exam IDs currently stored for offline study
 */
export const getOfflineExamIds = (): string[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(OFFLINE_EXAM_IDS_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

/**
 * Check if a specific exam paper is saved locally for offline study
 */
export const isExamSavedOffline = (examId: string): boolean => {
  const ids = getOfflineExamIds();
  return ids.includes(examId);
};

/**
 * Retrieve cached exam metadata from local storage (legacy synchronous fallback)
 */
export const getOfflineExam = (examId: string): HistoricalExamPaper | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(`sciencekh_offline_exam_${examId}`);
    return raw ? (JSON.parse(raw) as HistoricalExamPaper) : null;
  } catch {
    return null;
  }
};

/**
 * Retrieve cached exam paper asynchronously from IndexedDB (with legacy localStorage fallback)
 */
export const getOfflineExamAsync = async (
  examId: string
): Promise<HistoricalExamPaper | null> => {
  if (typeof window === "undefined") return null;
  const fromIdb = await idbGet<HistoricalExamPaper>("exams", examId);
  if (fromIdb) return fromIdb;

  const legacy = getOfflineExam(examId);
  if (legacy) {
    // Migrate legacy localStorage paper into IndexedDB and free localStorage quota
    const migrated = await idbSet("exams", examId, legacy);
    if (migrated) {
      try {
        localStorage.removeItem(`sciencekh_offline_exam_${examId}`);
      } catch {}
    }
  }
  return legacy;
};

/**
 * Save an entire exam paper into IndexedDB and its PDF (if supported) for offline study
 */
export const saveExamOffline = async (paper: HistoricalExamPaper): Promise<boolean> => {
  if (typeof window === "undefined") return false;
  try {
    // 1. Save full JSON structure into IndexedDB (falls back to localStorage only if IDB fails)
    const savedToIdb = await idbSet("exams", paper.id, paper);
    if (!savedToIdb) {
      localStorage.setItem(`sciencekh_offline_exam_${paper.id}`, JSON.stringify(paper));
    }

    // 2. Update list of offline IDs in Capacitor Preferences + localStorage manifest
    const ids = getOfflineExamIds();
    if (!ids.includes(paper.id)) {
      ids.push(paper.id);
      await saveManifestPreference(OFFLINE_EXAM_IDS_KEY, ids);
    }

    // 3. Cache PDF blob via Cache API if reachable
    if (paper.pdfUrl && "caches" in window) {
      try {
        const cache = await window.caches.open(CACHE_NAME);
        fetch(paper.pdfUrl, { mode: "no-cors" })
          .then((res) => cache.put(paper.pdfUrl!, res))
          .catch(() => {});
      } catch {}
    }

    return true;
  } catch (e) {
    console.warn("[ScienceKH Offline] Failed to save exam:", e);
    return false;
  }
};

/**
 * Remove an exam paper from IndexedDB and legacy localStorage
 */
export const removeOfflineExam = async (examId: string): Promise<boolean> => {
  if (typeof window === "undefined") return false;
  try {
    await idbDelete("exams", examId);
    localStorage.removeItem(`sciencekh_offline_exam_${examId}`);
    const ids = getOfflineExamIds().filter((id) => id !== examId);
    await saveManifestPreference(OFFLINE_EXAM_IDS_KEY, ids);
    return true;
  } catch {
    return false;
  }
};

/**
 * Permanent Cloud Storage CDN URL resolver for all 328 historical exam papers.
 * Points to ScienceKH Supabase / Cloudflare R2 bucket with unbreaking, fast delivery.
 */
export const resolveExamPermanentUrl = (paper: HistoricalExamPaper): string => {
  if (paper.pdfUrl && paper.pdfUrl.startsWith("http")) {
    return paper.pdfUrl;
  }
  // Standardized permanent ScienceKH cloud storage path
  const filename = `${paper.examinationCategory}-${paper.subject}-${paper.examinationYear || 2026}.pdf`;
  return `https://vdfxixbvhikckkdrpmom.supabase.co/storage/v1/object/public/exam-archive/${filename}`;
};
