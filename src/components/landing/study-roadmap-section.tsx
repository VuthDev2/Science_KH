import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Cpu,
  Dna,
  FlaskConical,
  Globe2,
  Landmark,
  Languages,
  MapPin,
  Scale,
} from "lucide-react";
import { ALL_CURATED_LESSONS } from "@/lib/curriculum/index";
import { MOEYS_UNITS_REGISTRY } from "@/lib/curriculum/units";
import { ScienceMascot } from "@/components/ui/science-mascot";

interface StudyRoadmapSectionProps {
  isKhmer: boolean;
}

type GradeBand = "7-9" | "10-12";

interface SubjectSummary {
  slug: string;
  nameKm: string;
  nameEn: string;
  lessonCount: number;
  unitCount: number;
}

const GRADES_BY_BAND: Record<GradeBand, number[]> = {
  "7-9": [7, 8, 9],
  "10-12": [10, 11, 12],
};

const STEM_SLUGS = new Set(["mathematics", "physics", "chemistry", "biology", "earth", "ict"]);

const SUBJECT_ICONS: Record<string, React.ElementType> = {
  mathematics: Calculator,
  physics: Atom,
  chemistry: FlaskConical,
  biology: Dna,
  earth: Globe2,
  ict: Cpu,
  khmer: BookOpen,
  english: Languages,
  history: Landmark,
  geography: MapPin,
  morality: Scale,
};

export function StudyRoadmapSection({ isKhmer }: StudyRoadmapSectionProps) {
  const [selectedBand, setSelectedBand] = useState<GradeBand>("10-12");
  const [selectedGrade, setSelectedGrade] = useState<number>(12);

  const handleBandChange = (band: GradeBand) => {
    setSelectedBand(band);
    setSelectedGrade(band === "7-9" ? 9 : 12);
  };

  const { stemSubjects, humanitiesSubjects, totalLessons } = useMemo(() => {
    const gradeLessons = ALL_CURATED_LESSONS.filter((l) => l.grade === selectedGrade);
    const bySlug = new Map<string, SubjectSummary>();

    for (const lesson of gradeLessons) {
      const slug = lesson.subject.slug;
      const existing = bySlug.get(slug);
      if (existing) {
        existing.lessonCount += 1;
      } else {
        const unitKey = `${selectedGrade}-${slug}`;
        const units = MOEYS_UNITS_REGISTRY[unitKey] ?? [];
        bySlug.set(slug, {
          slug,
          nameKm: lesson.subject.name_km,
          nameEn: lesson.subject.name_en,
          lessonCount: 1,
          unitCount: units.length,
        });
      }
    }

    const all = Array.from(bySlug.values());
    return {
      stemSubjects: all.filter((s) => STEM_SLUGS.has(s.slug)),
      humanitiesSubjects: all.filter((s) => !STEM_SLUGS.has(s.slug)),
      totalLessons: gradeLessons.length,
    };
  }, [selectedGrade]);

  const renderSubjectRow = (subj: SubjectSummary) => {
    const Icon = SUBJECT_ICONS[subj.slug] || BookOpen;
    return (
      <Link
        key={subj.slug}
        to="/lessons"
        search={{ grade: selectedGrade, subject: subj.slug } as any}
        className="group flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-white border border-slate-200/80 hover:border-emerald-600/50 hover:shadow-2xs transition-all duration-150 cursor-pointer"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-700 shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-colors">
            <Icon className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate leading-snug">
              {isKhmer ? subj.nameKm : subj.nameEn}
            </h4>
            <p className="text-xs text-slate-500 leading-tight mt-0.5">
              {subj.unitCount > 0 && (
                <>
                  <span>
                    {subj.unitCount} {isKhmer ? "ជំពូក" : subj.unitCount === 1 ? "unit" : "units"}
                  </span>
                  <span className="mx-1.5 text-slate-300">·</span>
                </>
              )}
              <span>
                {subj.lessonCount} {isKhmer ? "មេរៀន" : subj.lessonCount === 1 ? "lesson" : "lessons"}
              </span>
            </p>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
      </Link>
    );
  };

  return (
    <section id="curriculum" className="py-16 sm:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Clean Header + Compact Journey Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
              {isKhmer ? "កម្មវិធីសិក្សា ScienceKH · ថ្នាក់ទី ៧–១២" : "Study Roadmap · Grades 7–12"}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {isKhmer
                ? "ជ្រើសរើសថ្នាក់ និងមុខវិជ្ជាសិក្សារបស់អ្នក"
                : "Choose your grade and explore subjects"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isKhmer
                ? "យល់គោលគំនិត ហាត់អនុវត្តលំហាត់ និងត្រៀមប្រឡងជាតិ តាមមុខវិជ្ជាជាក់ស្តែងក្នុងថ្នាក់នីមួយៗ។"
                : "Move from understanding concepts to practicing exercises and preparing for exams."}
            </p>
          </div>

          {/* Single Compact Mascot Journey Pill (No Duplicate Boxes) */}
          <div className="inline-flex items-center gap-3 self-start lg:self-auto px-4 py-2.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90">
            <ScienceMascot
              pose="studying"
              size="xs"
              interactive
              isKhmer={isKhmer}
              speechKm="រើសមុខវិជ្ជាខាងក្រោម!"
              speechEn="Pick a subject below!"
              className="shrink-0"
            />
            <div className="text-xs leading-snug">
              <span className="font-bold text-slate-900 block">
                {isKhmer ? "ដំណើរសិក្សា ៣ ដំណាក់កាល" : "Your Learning Journey"}
              </span>
              <span className="text-slate-500">
                {isKhmer
                  ? "មេរៀន → លំហាត់ → ប្រឡងជាតិ"
                  : "Concepts → Practice → Exams"}
              </span>
            </div>
          </div>
        </div>

        {/* Unified Grade Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
          {/* Band Switcher */}
          <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80 self-start">
            <button
              type="button"
              onClick={() => handleBandChange("7-9")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedBand === "7-9"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isKhmer ? "អនុវិទ្យាល័យ (៧–៩)" : "Grades 7–9"}
            </button>
            <button
              type="button"
              onClick={() => handleBandChange("10-12")}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedBand === "10-12"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {isKhmer ? "វិទ្យាល័យ (១០–១២)" : "Grades 10–12"}
            </button>
          </div>

          {/* Grade Pills + Total Count */}
          <div className="flex flex-wrap items-center gap-2">
            {GRADES_BY_BAND[selectedBand].map((grade) => {
              const active = selectedGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                    active
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {isKhmer ? `ថ្នាក់ទី ${grade}` : `Grade ${grade}`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Organized Two-Column Subject Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Group 1: STEM & Sciences */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {isKhmer ? "វិទ្យាសាស្ត្រ និងបច្ចេកវិទ្យា (STEM)" : "STEM & Natural Sciences"}
              </h3>
              <span className="text-xs font-medium text-slate-500">
                {stemSubjects.length} {isKhmer ? "មុខវិជ្ជា" : "subjects"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {stemSubjects.map(renderSubjectRow)}
            </div>
          </div>

          {/* Group 2: Languages & Humanities */}
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                {isKhmer ? "ភាសា និងវិទ្យាសាស្ត្រសង្គម" : "Languages & Social Sciences"}
              </h3>
              <span className="text-xs font-medium text-slate-500">
                {humanitiesSubjects.length} {isKhmer ? "មុខវិជ្ជា" : "subjects"}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {humanitiesSubjects.map(renderSubjectRow)}
            </div>
          </div>
        </div>

        {/* Clean Footer Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 text-xs text-slate-500">
          <span>
            {isKhmer
              ? `សរុប ${stemSubjects.length + humanitiesSubjects.length} មុខវិជ្ជា · ${totalLessons} មេរៀនសម្រាប់ថ្នាក់ទី ${selectedGrade}`
              : `${stemSubjects.length + humanitiesSubjects.length} subjects · ${totalLessons} lessons available in Grade ${selectedGrade}`}
          </span>
          <Link
            to="/lessons"
            search={{ grade: selectedGrade } as any}
            className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800"
          >
            <span>{isKhmer ? `បើកមេរៀនថ្នាក់ទី ${selectedGrade} ទាំងអស់` : `Browse all Grade ${selectedGrade} lessons`}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
