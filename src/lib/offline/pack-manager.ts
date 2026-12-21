// ==============================================================================
// ScienceKH — Offline Grade & Subject Pack Manager
// Enables students on 3G/4G or rural connections to download a full Grade or
// Subject pack (lessons, quizzes, and exam papers) into IndexedDB over Wi-Fi.
// ==============================================================================

import type { HistoricalExamPaper } from "@/lib/moeys-exam-bank";
import {
  idbDelete,
  idbGet,
  idbSet,
  readManifestPreference,
  saveManifestPreference,
} from "./idb-store";

const PACK_MANIFEST_KEY = "sciencekh_offline_packs_manifest_v1";

export interface OfflinePackManifest {
  packId: string;
  grade: number;
  subjectSlug: string; // "all" or specific subject slug
  downloadedAt: string;
  sizeBytes: number;
  lessonCount: number;
  examCount: number;
}

export interface OfflineGradePackData {
  packId: string;
  grade: number;
  subjectSlug: string;
  lessons: unknown[];
  exams: HistoricalExamPaper[];
}

export function buildPackId(grade: number, subjectSlug = "all"): string {
  return `grade-${grade}-${subjectSlug}`;
}

export async function getDownloadedPackManifests(): Promise<OfflinePackManifest[]> {
  return readManifestPreference<OfflinePackManifest[]>(PACK_MANIFEST_KEY, []);
}

export async function isPackDownloaded(
  grade: number,
  subjectSlug = "all"
): Promise<boolean> {
  const manifests = await getDownloadedPackManifests();
  const packId = buildPackId(grade, subjectSlug);
  return manifests.some((m) => m.packId === packId);
}

/**
 * Download and store a Grade (or Grade + Subject) study pack into IndexedDB.
 */
export async function downloadStudyPack(
  grade: number,
  subjectSlug = "all",
  onProgress?: (percent: number) => void
): Promise<OfflinePackManifest | null> {
  if (typeof window === "undefined") return null;

  try {
    onProgress?.(10);
    const [{ CURATED_MOEYS_LESSONS }, { HISTORICAL_EXAM_ARCHIVE }] = await Promise.all([
      import("@/lib/curated-lessons"),
      import("@/lib/moeys-exam-bank"),
    ]);
    onProgress?.(45);

    const filteredLessons = CURATED_MOEYS_LESSONS.filter((lesson: any) => {
      const lessonGrade = lesson.grade ?? lesson.gradeLevel;
      const gradeMatch = lessonGrade === grade;
      const subjectMatch =
        subjectSlug === "all" ||
        lesson.subjectSlug === subjectSlug ||
        lesson.subject === subjectSlug;
      return gradeMatch && subjectMatch;
    });

    const filteredExams = HISTORICAL_EXAM_ARCHIVE.filter((exam) => {
      const examGrade = exam.grade ?? (exam.examinationCategory === "bacii" ? 12 : 9);
      const gradeMatch = examGrade === grade;
      const subjectMatch = subjectSlug === "all" || exam.subject === subjectSlug;
      return gradeMatch && subjectMatch;
    });

    onProgress?.(70);

    const packId = buildPackId(grade, subjectSlug);
    const packData: OfflineGradePackData = {
      packId,
      grade,
      subjectSlug,
      lessons: filteredLessons,
      exams: filteredExams,
    };

    const estimatedBytes = new Blob([JSON.stringify(packData)]).size;
    const saved = await idbSet("packs", packId, packData);
    if (!saved) return null;

    const manifest: OfflinePackManifest = {
      packId,
      grade,
      subjectSlug,
      downloadedAt: new Date().toISOString(),
      sizeBytes: estimatedBytes,
      lessonCount: filteredLessons.length,
      examCount: filteredExams.length,
    };

    const existing = await getDownloadedPackManifests();
    const updated = [...existing.filter((m) => m.packId !== packId), manifest];
    await saveManifestPreference(PACK_MANIFEST_KEY, updated);

    onProgress?.(100);
    return manifest;
  } catch (err) {
    console.warn("[ScienceKH Offline Pack] Download failed:", err);
    return null;
  }
}

export async function getOfflineStudyPack(
  grade: number,
  subjectSlug = "all"
): Promise<OfflineGradePackData | null> {
  return idbGet<OfflineGradePackData>("packs", buildPackId(grade, subjectSlug));
}

export async function removeStudyPack(
  grade: number,
  subjectSlug = "all"
): Promise<boolean> {
  const packId = buildPackId(grade, subjectSlug);
  const deleted = await idbDelete("packs", packId);
  const existing = await getDownloadedPackManifests();
  await saveManifestPreference(
    PACK_MANIFEST_KEY,
    existing.filter((m) => m.packId !== packId)
  );
  return deleted;
}

export async function getTotalOfflinePackBytes(): Promise<number> {
  const manifests = await getDownloadedPackManifests();
  return manifests.reduce((sum, m) => sum + (m.sizeBytes || 0), 0);
}
