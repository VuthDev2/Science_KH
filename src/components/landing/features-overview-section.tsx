import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  FileText,
  FlaskConical,
  Library,
  Compass,
  BarChart3,
  ArrowRight,
} from "lucide-react";

interface FeaturesOverviewSectionProps {
  isKhmer: boolean;
}

interface FeatureItem {
  id: string;
  icon: React.ElementType;
  titleKm: string;
  titleEn: string;
  descKm: string;
  descEn: string;
  to: string;
  isHash?: boolean;
}

const CORE_FEATURES: FeatureItem[] = [
  {
    id: "lessons",
    icon: BookOpen,
    titleKm: "មេរៀនមានរចនាសម្ព័ន្ធច្បាស់លាស់",
    titleEn: "Structured Lessons",
    descKm: "មេរៀនបែងចែកតាមថ្នាក់ទី ៧–១២ និងជំពូកសំខាន់ៗ ងាយយល់ និងសិក្សាតាមលំដាប់។",
    descEn: "Organized by grade and chapter across Grades 7–12 for clear, step-by-step study.",
    to: "/lessons",
  },
  {
    id: "exams",
    icon: FileText,
    titleKm: "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ",
    titleEn: "National Exam Hub",
    descKm: "ប្រមូលផ្តុំវិញ្ញាសាបាក់ឌុប និងសិស្សពូកែឆ្នាំមុនៗ សម្រាប់ត្រៀមប្រឡងជាក់ស្តែង។",
    descEn: "Access archived Bac II and Outstanding Student past papers organized by year and subject.",
    to: "/exams",
  },
  {
    id: "labs",
    icon: FlaskConical,
    titleKm: "បន្ទប់ពិសោធន៍អន្តរកម្ម",
    titleEn: "Interactive Lab",
    descKm: "សាកល្បងពិសោធន៍វិទ្យាសាស្ត្រ និងសង្កេតបាតុភូតដោយផ្ទាល់លើអេក្រង់។",
    descEn: "Explore virtual STEM experiments and observe scientific concepts hands-on.",
    to: "/labs",
  },
  {
    id: "tools",
    icon: Library,
    titleKm: "ឧបករណ៍ និងឯកសារជំនួយការសិក្សា",
    titleEn: "Study Tools",
    descKm: "រូបមន្តសង្ខេប វាក្យសព្ទវិទ្យាសាស្ត្រ និងឯកសារយោងសម្រាប់រំលឹកមេរៀនរហ័ស។",
    descEn: "Quick-reference formulas, bilingual STEM vocabulary, and study guides.",
    to: "/reference",
  },
  {
    id: "curriculum",
    icon: Compass,
    titleKm: "ការសិក្សាស្របតាមកម្មវិធីសិក្សា",
    titleEn: "Curriculum-aligned Learning",
    descKm: "ខ្លឹមសារមេរៀន និងលំហាត់រៀបចំតាមលំដាប់កម្មវិធីសិក្សាថ្នាក់ទី ៧ ដល់ទី ១២។",
    descEn: "Lessons and practice exercises structured around Cambodia's Grade 7–12 syllabus.",
    to: "#curriculum",
    isHash: true,
  },
  {
    id: "progress",
    icon: BarChart3,
    titleKm: "តាមដានវឌ្ឍនភាពសិក្សា",
    titleEn: "Learning Progress",
    descKm: "កត់ត្រាមេរៀនដែលបានបញ្ចប់ ពិន្ទុ XP និងសន្ទុះសិក្សាប្រចាំថ្ងៃរបស់អ្នក។",
    descEn: "Track completed lessons, daily study streaks, and mastery across subjects.",
    to: "/home",
  },
];

export function FeaturesOverviewSection({ isKhmer }: FeaturesOverviewSectionProps) {
  return (
    <section
      id="features"
      className="py-16 sm:py-24 bg-[#F8FAFC] border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            {isKhmer ? "មុខងារស្នូលរបស់ ScienceKH" : "Core Platform Features"}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {isKhmer
              ? "អ្វីគ្រប់យ៉ាងដែលសិស្សត្រូវការ នៅក្នុងកន្លែងតែមួយ"
              : "Everything students need to study with clarity"}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {isKhmer
              ? "រចនាឡើងសម្រាប់សិស្សវិទ្យាល័យ និងអនុវិទ្យាល័យកម្ពុជា ដើម្បីរៀនយល់ ហាត់អនុវត្ត និងត្រៀមប្រឡងប្រកបដោយទំនុកចិត្ត។"
              : "Designed for Cambodian secondary and high school students to understand concepts, practice exercises, and prepare for exams."}
          </p>
        </div>

        {/* Clean Minimal Feature Rows / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {CORE_FEATURES.map((item) => {
            const Icon = item.icon;
            const cardInner = (
              <div className="h-full rounded-2xl bg-white border border-slate-200/90 p-6 flex flex-col justify-between gap-5 hover:border-emerald-600/40 hover:shadow-sm transition-all duration-200 group">
                <div className="space-y-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-colors duration-200">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                    {isKhmer ? item.titleKm : item.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isKhmer ? item.descKm : item.descEn}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
                  <span>{isKhmer ? "ស្វែងយល់បន្ថែម" : "Open"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </div>
            );

            if (item.isHash) {
              return (
                <a key={item.id} href={item.to} className="block cursor-pointer">
                  {cardInner}
                </a>
              );
            }

            return (
              <Link key={item.id} to={item.to as any} className="block cursor-pointer">
                {cardInner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
