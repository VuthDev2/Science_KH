// ==============================================================================
// ScienceKH — Lesson Outline & Curriculum Unit Navigation Helpers
// Extracts deterministic Table of Contents sections from lesson Markdown and
// resolves unit metadata + previous/next lesson progression.
// ==============================================================================

import { ALL_CURATED_LESSONS, getCuratedLesson } from "@/lib/curriculum/index";
import type { CuratedLesson } from "@/lib/curriculum/types";
import { MOEYS_UNITS_REGISTRY, type CurriculumUnitDefinition } from "@/lib/curriculum/units";

export interface LessonTocItem {
  id: string;
  title: string;
  level: 2 | 3;
  kind: "intro" | "section" | "check" | "practice" | "summary";
}

/**
 * Generates a deterministic DOM id for a markdown heading at a given index.
 */
export function buildHeadingId(index: number): string {
  return `lesson-sec-${index}`;
}

/**
 * Strips inline markdown formatting (`**`, `*`, `` ` ``, `$...$`) for clean ToC labels.
 */
function stripInlineMarkdown(raw: string): string {
  return raw
    .replace(/\$\$(.*?)\$\$/g, "$1")
    .replace(/\$(.*?)\$/g, "$1")
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, "$1/$2")
    .replace(/\\infty/g, "∞")
    .replace(/\\times/g, "×")
    .replace(/\\pm/g, "±")
    .replace(/\\left|\\right/g, "")
    .replace(/[*_`~]/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .trim();
}

export type LessonMarkdownPart =
  | { kind: "intro"; markdown: string; headingStartIndex: number }
  | {
      kind: "section";
      id: string;
      title: string;
      headingIndex: number;
      bodyHeadingStartIndex: number;
      markdown: string;
    };

function trimBlankLines(lines: string[]): string {
  let start = 0;
  let end = lines.length;
  while (start < end && !lines[start].trim()) start += 1;
  while (end > start && !lines[end - 1].trim()) end -= 1;
  return lines.slice(start, end).join("\n");
}

export function splitLessonMarkdownSections(markdown: string): LessonMarkdownPart[] {
  const parts: LessonMarkdownPart[] = [];
  const lines = markdown.split("\n");
  let currentSection: Extract<LessonMarkdownPart, { kind: "section" }> | null = null;
  let bufferedLines: string[] = [];
  let headingIndex = 0;
  let fence: { character: string; length: number } | null = null;

  const flush = () => {
    const content = trimBlankLines(bufferedLines);
    if (currentSection) {
      parts.push({ ...currentSection, markdown: content });
      currentSection = null;
    } else if (content) {
      parts.push({ kind: "intro", markdown: content, headingStartIndex: 0 });
    }
    bufferedLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);

    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!fence) {
        fence = { character: marker[0], length: marker.length };
      } else if (marker[0] === fence.character && marker.length >= fence.length) {
        fence = null;
      }
      bufferedLines.push(line);
      continue;
    }

    if (!fence) {
      const sectionHeading = /^##\s+(.+)$/.exec(trimmed);
      if (sectionHeading) {
        flush();
        currentSection = {
          kind: "section",
          id: buildHeadingId(headingIndex),
          title: sectionHeading[1],
          headingIndex,
          bodyHeadingStartIndex: headingIndex + 1,
          markdown: "",
        };
        headingIndex += 1;
        continue;
      }

      const nestedHeading = /^#{2,3}\s+(.+)$/.exec(trimmed);
      if (nestedHeading && stripInlineMarkdown(nestedHeading[1])) {
        headingIndex += 1;
      }
    }

    bufferedLines.push(line);
  }

  flush();
  return parts;
}

/**
 * Extracts `##` and `###` headings from lesson markdown body in exact render order,
 * followed by interactive sections when supported by the lesson.
 */
export function extractLessonOutline(
  body: string | null | undefined,
  options: {
    isKhmer: boolean;
    hasConceptCheck: boolean;
    hasPracticeExercises: boolean;
  },
): LessonTocItem[] {
  const items: LessonTocItem[] = [
    {
      id: "lesson-intro",
      title: options.isKhmer ? "សេចក្តីផ្តើម" : "Introduction",
      level: 2,
      kind: "intro",
    },
  ];

  if (body) {
    const lines = body.split("\n");
    let fence: { character: string; length: number } | null = null;
    let headingIdx = 0;

    for (const line of lines) {
      const trimmed = line.trim();
      const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
      if (fenceMatch) {
        const marker = fenceMatch[1];
        if (!fence) {
          fence = { character: marker[0], length: marker.length };
        } else if (marker[0] === fence.character && marker.length >= fence.length) {
          fence = null;
        }
        continue;
      }
      if (fence) continue;

      const match = /^(#{2,3})\s+(.+)$/.exec(trimmed);
      if (match) {
        const level = match[1].length as 2 | 3;
        const cleanTitle = stripInlineMarkdown(match[2]);
        if (cleanTitle) {
          items.push({
            id: buildHeadingId(headingIdx),
            title: cleanTitle,
            level,
            kind: "section",
          });
          headingIdx += 1;
        }
      }
    }
  }

  if (options.hasConceptCheck) {
    items.push({
      id: "lesson-concept-check",
      title: options.isKhmer ? "ស្ទង់ការយល់ដឹង" : "Review Question",
      level: 2,
      kind: "check",
    });
  }

  if (options.hasPracticeExercises) {
    items.push({
      id: "lesson-practice-exercises",
      title: options.isKhmer ? "លំហាត់អនុវត្ត" : "Practice Exercises",
      level: 2,
      kind: "practice",
    });
  }

  items.push({
    id: "lesson-summary-footer",
    title: options.isKhmer ? "សង្ខេប និងបញ្ចប់មេរៀន" : "Summary & Next",
    level: 2,
    kind: "summary",
  });

  return items;
}

export interface LessonUnitContext {
  unit: CurriculumUnitDefinition | null;
  prevLesson: CuratedLesson | null;
  nextLesson: CuratedLesson | null;
}

/**
 * Finds the MoEYS Unit (ជំពូក) containing this lesson and resolves
 * the exact previous & next lessons within the same grade and subject.
 */
export function findLessonUnitContext(
  lessonId: string,
  grade?: number,
  subjectSlug?: string,
): LessonUnitContext {
  let unit: CurriculumUnitDefinition | null = null;
  let orderedLessons: CuratedLesson[] = [];

  if (grade && subjectSlug) {
    const registryKey = `${grade}-${subjectSlug}`;
    const units = MOEYS_UNITS_REGISTRY[registryKey] || [];
    unit = units.find((u) => u.lessonIds.includes(lessonId)) || null;

    if (units.length > 0) {
      orderedLessons = units
        .flatMap((u) => u.lessonIds)
        .map((id) => getCuratedLesson(id))
        .filter((l): l is CuratedLesson => Boolean(l));
    }
  }

  // Fallback to sort_order only if not found in unit registry
  if (orderedLessons.length === 0 && grade && subjectSlug) {
    orderedLessons = ALL_CURATED_LESSONS.filter(
      (l) => l.grade === grade && l.subject.slug === subjectSlug,
    ).sort((a, b) => a.sort_order - b.sort_order);
  }

  const idx = orderedLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = idx > 0 ? orderedLessons[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < orderedLessons.length - 1 ? orderedLessons[idx + 1] : null;

  return { unit, prevLesson, nextLesson };
}
