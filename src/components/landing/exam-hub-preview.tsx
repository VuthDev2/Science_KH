import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Calendar, FileText, GraduationCap } from "lucide-react";
import { HISTORICAL_EXAM_ARCHIVE } from "@/lib/moeys-exam-bank";
import type { ExamCategory } from "@/types/exam";

interface ExamHubPreviewProps {
  isKhmer: boolean;
}

const SUBJECT_LABELS: Record<string, { km: string; en: string }> = {
  mathematics: { km: "គណិតវិទ្យា", en: "Mathematics" },
  physics: { km: "រូបវិទ្យា", en: "Physics" },
  chemistry: { km: "គីមីវិទ្យា", en: "Chemistry" },
  biology: { km: "ជីវវិទ្យា", en: "Biology" },
  khmer: { km: "ភាសាខ្មែរ", en: "Khmer Literature" },
  english: { km: "ភាសាអង់គ្លេស", en: "English" },
  history: { km: "ប្រវត្តិវិទ្យា", en: "History" },
  geography: { km: "ភូមិវិទ្យា", en: "Geography" },
  earth: { km: "ផែនដីវិទ្យា", en: "Earth Science" },
  moral_civics: { km: "សីលធម៌-ពលរដ្ឋ", en: "Morality & Civics" },
  french: { km: "ភាសាបារាំង", en: "French" },
};

export function ExamHubPreview({ isKhmer }: ExamHubPreviewProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExamCategory>("bacii");

  const { filteredCount, availableYears, samplePapers } = useMemo(() => {
    const matching = HISTORICAL_EXAM_ARCHIVE.filter(
      (p) => p.examinationCategory === selectedCategory,
    );
    const yearsSet = new Set<number>();
    for (const p of matching) {
      if (typeof p.examinationYear === "number") {
        yearsSet.add(p.examinationYear);
      }
    }
    const sortedYears = Array.from(yearsSet).sort((a, b) => b - a);
    const sortedPapers = [...matching].sort(
      (a, b) => (b.examinationYear ?? 0) - (a.examinationYear ?? 0),
    );
    return {
      filteredCount: matching.length,
      availableYears: sortedYears,
      samplePapers: sortedPapers.slice(0, 6),
    };
  }, [selectedCategory]);

  const categoryLabel = (cat: ExamCategory) => {
    if (cat === "bacii") {
      return isKhmer ? "បាក់ឌុប (ថ្នាក់ទី ១២)" : "Bac II (Grade 12)";
    }
    return isKhmer ? "សិស្សពូកែ (ថ្នាក់ទី ៩ និង ១២)" : "Outstanding Students (G9 & G12)";
  };

  return (
    <section id="exam-prep" className="py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Column: Overview, Level Toggle, Real Archive Metadata, CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                {isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
                {isKhmer
                  ? "បណ្ណសារវិញ្ញាសាប្រឡងជាតិសម្រាប់ការត្រៀមខ្លួន"
                  : "Explore archived national examination papers"}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {isKhmer
                  ? "ស្វែងរកវិញ្ញាសាបាក់ឌុប និងវិញ្ញាសាសិស្សពូកែឆ្នាំមុនៗ រៀបចំតាមកម្រិត ឆ្នាំសម័យប្រឡង និងមុខវិជ្ជា។"
                  : "Browse archived Bac II and Outstanding Student past papers organized by level, examination year, and subject."}
              </p>
            </div>

            {/* Category Switcher */}
            <div className="inline-flex p-1 rounded-xl bg-white border border-[#E2E8F0]">
              <button
                type="button"
                onClick={() => setSelectedCategory("bacii")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "bacii"
                    ? "bg-[#0F172A] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                {isKhmer ? "ប្រឡងបាក់ឌុប" : "Bac II"}
              </button>
              <button
                type="button"
                onClick={() => setSelectedCategory("outstanding_student")}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "outstanding_student"
                    ? "bg-[#0F172A] text-white"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                {isKhmer ? "សិស្សពូកែ" : "Outstanding"}
              </button>
            </div>

            {/* Compact Editorial Metadata List */}
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex items-center gap-4">
              <div className="w-20 h-20 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2 shrink-0 flex items-center justify-center">
                <img
                  src="/images/landing/bacii-exam-mastery.png"
                  alt={isKhmer ? "វិញ្ញាសាប្រឡងជាតិ" : "National Exam Archive"}
                  loading="lazy"
                  className="w-full h-full object-contain"
                />
              </div>
              <dl className="space-y-1.5 text-xs min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-[#059669]" />
                    <span>{isKhmer ? "កម្រិត" : "Level"}</span>
                  </dt>
                  <dd className="font-bold text-[#0F172A] truncate">{categoryLabel(selectedCategory)}</dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{isKhmer ? "ឆ្នាំ" : "Years"}</span>
                  </dt>
                  <dd className="font-bold text-[#0F172A]">
                    {availableYears.length > 0
                      ? `${availableYears[availableYears.length - 1]}–${availableYears[0]}`
                      : "—"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-500 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#059669]" />
                    <span>{isKhmer ? "ឯកសារ" : "Resources"}</span>
                  </dt>
                  <dd className="font-bold text-[#064E3B]">
                    {filteredCount} {isKhmer ? "វិញ្ញាសា" : "papers"}
                  </dd>
                </div>
              </dl>
            </div>

            <Link
              to="/exams"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#059669] hover:bg-[#064E3B] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <span>{isKhmer ? "ស្វែងរកវិញ្ញាសាប្រឡងទាំងអស់" : "Explore Exam Papers"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Right Editorial Ledger of Real Exam Records */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] divide-y divide-slate-100 overflow-hidden">
            <div className="px-5 py-3.5 bg-[#FAF8F5] border-b border-[#E2E8F0] flex items-center justify-between text-xs font-semibold text-slate-600">
              <span>{isKhmer ? "វិញ្ញាសាដែលមានក្នុងបណ្ណសារ" : "Available Examination Papers"}</span>
              <span>{categoryLabel(selectedCategory)}</span>
            </div>

            {samplePapers.map((paper) => {
              const subj = SUBJECT_LABELS[paper.subject];
              const subjLabel = subj ? (isKhmer ? subj.km : subj.en) : paper.subject;
              return (
                <Link
                  key={paper.id}
                  to="/exams"
                  className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-[#064E3B] font-semibold border border-emerald-200/70">
                        {subjLabel}
                      </span>
                      <span className="text-slate-500 font-medium">
                        {isKhmer ? `ថ្នាក់ទី ${paper.grade}` : `Grade ${paper.grade}`}
                      </span>
                      {paper.examinationYear && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-600 font-semibold">{paper.examinationYear}</span>
                        </>
                      )}
                      {paper.durationMinutes && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-500">{paper.durationMinutes}m</span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors truncate leading-snug">
                      {isKhmer ? paper.originalTitleKh : paper.titleEn}
                    </h3>
                  </div>

                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#059669] group-hover:translate-x-0.5 transition-all shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
