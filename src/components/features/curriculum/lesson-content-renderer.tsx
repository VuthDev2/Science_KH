// ==============================================================================
// ScienceKH — Textbook-Grade Educational Content Renderer
// Supports: Clean typography (16-17px, 1.75-1.8 line height), KaTeX math blocks,
// Worked examples, Tables, Chemical/Scientific notation, and anchored headings.
// ==============================================================================

import React, { Component, useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import katex from "katex";
import { ChevronDown } from "lucide-react";
import { cleanLatexMathString } from "@/lib/utils";
import { buildHeadingId, splitLessonMarkdownSections } from "./lesson-toc";

export class SafeMarkdownBoundary extends Component<
  { children: React.ReactNode; fallbackText: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallbackText: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: { fallbackText: string }) {
    if (prevProps.fallbackText !== this.props.fallbackText && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="whitespace-pre-wrap text-[15px] sm:text-[16px] leading-[1.8] text-[#111827] dark:text-slate-200 p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5EAF0] dark:border-slate-700 font-sans">
          {this.props.fallbackText}
        </div>
      );
    }
    return this.props.children;
  }
}

export function SafeMathBlock({ math }: { math: string }) {
  try {
    const cleaned = cleanLatexMathString(math);
    const html = katex.renderToString(cleaned, {
      displayMode: true,
      throwOnError: false,
      strict: false,
    });
    return (
      <div
        className="katex-display my-0 overflow-x-auto py-1"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return <span className="font-mono text-sm">{math}</span>;
  }
}

interface LessonContentRendererProps {
  body: string | null | undefined;
  isKhmer: boolean;
}

interface LessonMarkdownContentProps {
  markdown: string;
  isKhmer: boolean;
  headingStartIndex: number;
  headingAsSummary?: boolean;
}

function LessonMarkdownContent({
  markdown,
  isKhmer,
  headingStartIndex,
  headingAsSummary = false,
}: LessonMarkdownContentProps) {
  let headingIndex = headingStartIndex;

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[[rehypeKatex, { throwOnError: false, strict: false }]]}
      components={{
        h2: ({ children }) => {
          const id = buildHeadingId(headingIndex++);
          if (headingAsSummary) {
            return (
              <span
                id={id}
                role="heading"
                aria-level={2}
                className="min-w-0 flex-1 font-display text-[18px] sm:text-[21px] font-semibold sm:font-bold text-[#111827] dark:text-white leading-relaxed break-words"
              >
                {children}
              </span>
            );
          }
          return (
            <h2
              id={id}
              className="scroll-mt-24 mt-2.5 sm:mt-9 mb-1.5 sm:mb-3 pb-1.5 sm:pb-2 border-b border-[#E5EAF0] dark:border-slate-800 font-display text-[18px] sm:text-[21px] font-semibold sm:font-bold text-[#111827] dark:text-white leading-relaxed break-words"
            >
              {children}
            </h2>
          );
        },
        h3: ({ children }) => {
          const id = buildHeadingId(headingIndex++);
          return (
            <h3
              id={id}
              className="scroll-mt-24 mt-2.5 sm:mt-6 mb-1.5 sm:mb-2 font-display text-[18px] sm:text-[18px] font-semibold sm:font-bold text-[#111827] dark:text-slate-100 leading-relaxed break-words"
            >
              {children}
            </h3>
          );
        },
        p: ({ children }) => (
          <p className="text-[15px] sm:text-[17px] leading-[1.65] sm:leading-[1.8] text-[#111827]/90 dark:text-slate-300 my-1.5 sm:my-3.5 min-w-0 max-w-full break-words">
            {children}
          </p>
        ),
        ul: ({ children }) => (
          <ul className="my-1.5 sm:my-3.5 space-y-1.5 sm:space-y-2.5 pl-0.5 list-none min-w-0">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="my-1.5 sm:my-3.5 space-y-1.5 sm:space-y-2.5 pl-5 list-decimal text-[15px] sm:text-[17px] leading-[1.65] sm:leading-[1.8] text-[#111827]/90 dark:text-slate-300 min-w-0">
            {children}
          </ol>
        ),
        li: ({ children }) => (
          <li className="flex items-start gap-2.5 sm:gap-3 text-[15px] sm:text-[17px] leading-[1.65] sm:leading-[1.8] text-[#111827]/90 dark:text-slate-300 min-w-0">
            <span className="mt-[0.72rem] h-1.5 w-1.5 rounded-full bg-[#059669] shrink-0" />
            <div className="flex-1 min-w-0 break-words">{children}</div>
          </li>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-[#111827] dark:text-white">{children}</strong>
        ),
        blockquote: ({ children }) => (
          <aside className="my-4 sm:my-6 border-l-2 border-[#059669] rounded-r-lg bg-[#F8FAFC] dark:bg-slate-900/50 px-3 py-2 sm:rounded-none sm:bg-transparent sm:dark:bg-transparent sm:px-0 sm:py-1 space-y-1.5 min-w-0 max-w-full overflow-hidden">
            <div className="text-xs font-bold uppercase tracking-wide text-[#059669] dark:text-emerald-400">
              <span>{isKhmer ? "ឧទាហរណ៍ និងគន្លឹះសំខាន់" : "Worked Example & Key Note"}</span>
            </div>
            <div className="text-[15px] sm:text-[16px] leading-[1.65] sm:leading-[1.8] text-[#111827] dark:text-slate-200 [&>p]:my-1 min-w-0 max-w-full break-words">
              {children}
            </div>
          </aside>
        ),
        table: ({ children }) => (
          <div className="my-4 sm:my-6 w-full overflow-x-auto rounded-xl border border-[#E5EAF0] dark:border-slate-800">
            <table className="w-full border-collapse text-left text-[15px]">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-[#F8FAFC] dark:bg-slate-800/80 border-b border-[#E5EAF0] dark:border-slate-700 text-[#111827] dark:text-white font-bold">
            {children}
          </thead>
        ),
        th: ({ children }) => (
          <th className="px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-bold">{children}</th>
        ),
        td: ({ children }) => (
          <td className="px-3 sm:px-4 py-2.5 border-t border-[#E5EAF0] dark:border-slate-800 text-[#111827]/90 dark:text-slate-300">
            {children}
          </td>
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = Boolean(className);
          if (isBlock) {
            return (
              <code
                className="block w-full overflow-x-auto rounded-xl bg-[#F8FAFC] dark:bg-slate-800/80 border border-[#E5EAF0] dark:border-slate-700 p-4 font-mono text-sm text-[#111827] dark:text-slate-200 my-4"
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <code
              className="px-1.5 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-slate-800 border border-[#E5EAF0] dark:border-slate-700 font-mono text-[0.9em] text-[#111827] dark:text-slate-200"
              {...props}
            >
              {children}
            </code>
          );
        },
        hr: () => <hr className="my-4 sm:my-8 border-t border-[#E5EAF0] dark:border-slate-800" />,
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}

export function LessonContentRenderer({ body, isKhmer }: LessonContentRendererProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 767px)");
    const updateViewport = () => setIsMobile(mobileViewport.matches);
    updateViewport();
    mobileViewport.addEventListener("change", updateViewport);
    return () => mobileViewport.removeEventListener("change", updateViewport);
  }, []);

  if (!body) {
    return (
      <p className="text-[#64748B] text-[15px] sm:text-[16px] leading-[1.8]">
        {isKhmer ? "មិនទាន់មានទិន្នន័យមេរៀននេះនៅឡើយទេ។" : "Lesson content is not yet available."}
      </p>
    );
  }

  const parts = splitLessonMarkdownSections(body);
  const firstSectionId = parts.find((part) => part.kind === "section")?.id;

  return (
    <div className="lesson-prose font-sans max-w-none min-w-0 text-[#111827] dark:text-slate-200 [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:max-w-full [&_.katex-display]:py-1.5 [&_.katex-display]:my-2.5 [&_.katex-display]:text-[1em]">
      <SafeMarkdownBoundary fallbackText={body}>
        {parts.map((part) => {
          if (part.kind === "intro") {
            return (
              <LessonMarkdownContent
                key="lesson-intro-content"
                markdown={part.markdown}
                isKhmer={isKhmer}
                headingStartIndex={part.headingStartIndex}
              />
            );
          }

          return (
            <details
              key={part.id}
              data-lesson-section
              open={!isMobile || part.id === firstSectionId}
              className="group border-b border-[#E5EAF0] dark:border-slate-800"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] [&::-webkit-details-marker]:hidden">
                <LessonMarkdownContent
                  markdown={`## ${part.title}`}
                  isKhmer={isKhmer}
                  headingStartIndex={part.headingIndex}
                  headingAsSummary
                />
                <ChevronDown className="h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              {part.markdown && (
                <div className="pb-2.5 sm:pb-4">
                  <LessonMarkdownContent
                    markdown={part.markdown}
                    isKhmer={isKhmer}
                    headingStartIndex={part.bodyHeadingStartIndex}
                  />
                </div>
              )}
            </details>
          );
        })}
      </SafeMarkdownBoundary>
    </div>
  );
}
