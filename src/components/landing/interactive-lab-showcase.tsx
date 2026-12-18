import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, FlaskConical, Atom, Dna } from "lucide-react";
import { STEM_LABS_CATALOG, type LabSubject } from "@/components/features/labs/lab-types";

interface InteractiveLabShowcaseProps {
  isKhmer: boolean;
}

const SUBJECT_TABS: Array<{
  id: LabSubject | "all";
  labelKm: string;
  labelEn: string;
  icon: React.ElementType;
}> = [
  { id: "all", labelKm: "ពិសោធន៍ទាំងអស់", labelEn: "All Labs", icon: FlaskConical },
  { id: "physics", labelKm: "រូបវិទ្យា", labelEn: "Physics", icon: Atom },
  { id: "chemistry", labelKm: "គីមីវិទ្យា", labelEn: "Chemistry", icon: FlaskConical },
  { id: "biology", labelKm: "ជីវវិទ្យា", labelEn: "Biology", icon: Dna },
];

export function InteractiveLabShowcase({ isKhmer }: InteractiveLabShowcaseProps) {
  const [selectedSubject, setSelectedSubject] = useState<LabSubject | "all">("all");
  const [activeLabId, setActiveLabId] = useState<string>(STEM_LABS_CATALOG[0]?.id ?? "");

  const visibleLabs = useMemo(() => {
    const list =
      selectedSubject === "all"
        ? STEM_LABS_CATALOG
        : STEM_LABS_CATALOG.filter((l) => l.subject === selectedSubject);
    return list.slice(0, 4);
  }, [selectedSubject]);

  const activeLab = useMemo(() => {
    return (
      visibleLabs.find((l) => l.id === activeLabId) ??
      visibleLabs[0] ??
      STEM_LABS_CATALOG[0]
    );
  }, [visibleLabs, activeLabId]);

  const handleSubjectChange = (subject: LabSubject | "all") => {
    setSelectedSubject(subject);
    const first =
      subject === "all"
        ? STEM_LABS_CATALOG[0]
        : STEM_LABS_CATALOG.find((l) => l.subject === subject);
    if (first) setActiveLabId(first.id);
  };

  return (
    <section id="labs-showcase" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Subject Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
              {isKhmer ? "បន្ទប់ពិសោធន៍និម្មិត ScienceKH" : "Interactive Virtual Laboratory"}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
              {isKhmer
                ? "សង្កេត និងអនុវត្តពិសោធន៍វិទ្យាសាស្ត្រដោយផ្ទាល់"
                : "Observe and test science concepts hands-on"}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isKhmer
                ? "សិស្សអាចសាកល្បងពិសោធន៍រូបវិទ្យា គីមីវិទ្យា និងជីវវិទ្យា រួមទាំងការពិសោធន៍ 3D អាស៊ីត-បាស ដើម្បីយល់ពីបាតុភូតជាក់ស្តែង។"
                : "Run interactive physics, chemistry, and biology simulations—including 3D acid-base titration—to connect theory with observation."}
            </p>
          </div>

          {/* Subject Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {SUBJECT_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = selectedSubject === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSubjectChange(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#0F172A] text-white border-[#0F172A]"
                      : "bg-white text-slate-700 border-[#E2E8F0] hover:border-slate-300"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{isKhmer ? tab.labelKm : tab.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Column Interactive Lab Workbench Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Real Experiment Selector List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              {visibleLabs.map((lab) => {
                const isActive = activeLab?.id === lab.id;
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => setActiveLabId(lab.id)}
                    className={`w-full text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                      isActive
                        ? "bg-white border-[#059669] shadow-2xs"
                        : "bg-white/70 border-[#E2E8F0] hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                      <span className="font-bold text-[#059669]">
                        {isKhmer ? lab.badgeKm : lab.badgeEn}
                      </span>
                      <span className="text-slate-500 font-medium">
                        {isKhmer ? `ថ្នាក់ទី ${lab.grade}` : `Grade ${lab.grade}`}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {isKhmer ? lab.titleKm : lab.titleEn}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1 line-clamp-2">
                      {isKhmer ? lab.summaryKm : lab.summaryEn}
                    </p>
                  </button>
                );
              })}
            </div>

            <Link
              to="/labs"
              className="group inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#059669] hover:bg-[#064E3B] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <span>{isKhmer ? "បើកបន្ទប់ពិសោធន៍ទាំងអស់" : "Open Interactive Labs"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Right: Selected Lab Detail & Visual Showcase */}
          {activeLab && (
            <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-7 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-5 rounded-xl bg-[#FAF8F5] border border-[#E2E8F0] p-3 overflow-hidden">
                  <img
                    src={
                      activeLab.subject === "biology"
                        ? "/images/landing/cambodia-students-stem.png"
                        : "/images/landing/hero-stem-lab.png"
                    }
                    alt={isKhmer ? activeLab.titleKm : activeLab.titleEn}
                    loading="lazy"
                    className="w-full h-44 sm:h-48 object-cover rounded-lg"
                  />
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200/70 text-[11px] font-bold text-[#064E3B]">
                    <span>{isKhmer ? activeLab.badgeKm : activeLab.badgeEn}</span>
                    <span>·</span>
                    <span>{isKhmer ? `ថ្នាក់ទី ${activeLab.grade}` : `Grade ${activeLab.grade}`}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug">
                    {isKhmer ? activeLab.titleKm : activeLab.titleEn}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {isKhmer ? activeLab.summaryKm : activeLab.summaryEn}
                  </p>

                  <p className="text-[11px] font-medium text-slate-500">
                    {isKhmer ? activeLab.moeysTopicKm : activeLab.moeysTopicEn}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  {isKhmer
                    ? `ភារកិច្ចអនុវត្ត៖ ${activeLab.challenges.length} ដំណាក់កាល`
                    : `${activeLab.challenges.length} guided challenge${activeLab.challenges.length === 1 ? "" : "s"} included`}
                </span>
                <Link
                  to="/labs"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] hover:text-[#064E3B]"
                >
                  <span>{isKhmer ? "សាកល្បងពិសោធន៍នេះ" : "Launch this experiment"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
