import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  FileText,
  FlaskConical,
  Library,
  SkipForward,
  CheckCircle2,
} from "lucide-react";
import { ScienceLogo } from "@/components/brand/science-logo";
import { ScienceMascot } from "@/components/ui/science-mascot";

interface ScrollBookExperienceProps {
  isKhmer: boolean;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function ScrollBookExperience({ isKhmer }: ScrollBookExperienceProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeScene, setActiveScene] = useState<1 | 2 | 3 | 4>(1);
  const [mobilePage, setMobilePage] = useState<1 | 2>(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mq.matches);
    updateMotion();
    mq.addEventListener("change", updateMotion);
    return () => mq.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) return;

    let rafId = 0;
    let targetP = 0;
    let currentP = 0;

    const applyProgress = (p: number) => {
      const stage = stageRef.current;
      if (!stage) return;

      const openRatio = easeInOutCubic(clamp01((p - 0.12) / 0.42));
      const mascotRatio = easeInOutCubic(clamp01((p - 0.34) / 0.24));
      const featuresRatio = easeInOutCubic(clamp01((p - 0.50) / 0.26));
      const settleRatio = clamp01((p - 0.90) / 0.10);
      const coverContentFade = clamp01(1 - openRatio * 2.2);
      const mobileCoverOpacity = clamp01(1 - (openRatio - 0.25) / 0.35);

      stage.style.setProperty("--book-open", openRatio.toFixed(4));
      stage.style.setProperty("--cover-deg", `${(-172 * openRatio).toFixed(2)}deg`);
      stage.style.setProperty("--book-shift-x", `${(50 * openRatio).toFixed(2)}%`);
      stage.style.setProperty(
        "--book-scale",
        `${(1 - 0.04 * openRatio - 0.04 * settleRatio).toFixed(4)}`,
      );
      stage.style.setProperty("--mascot-progress", mascotRatio.toFixed(4));
      stage.style.setProperty("--features-progress", featuresRatio.toFixed(4));
      stage.style.setProperty("--cover-fade", coverContentFade.toFixed(4));
      stage.style.setProperty("--mobile-cover-opacity", mobileCoverOpacity.toFixed(4));
      stage.style.setProperty("--settle-fade", `${(1 - 0.18 * settleRatio).toFixed(4)}`);

      const nextScene: 1 | 2 | 3 | 4 =
        p < 0.14 ? 1 : p < 0.52 ? 2 : p < 0.90 ? 3 : 4;
      setActiveScene((prev) => (prev === nextScene ? prev : nextScene));

      const nextMobilePage: 1 | 2 = p < 0.62 ? 1 : 2;
      setMobilePage((prev) => (prev === nextMobilePage ? prev : nextMobilePage));
    };

    const tick = () => {
      const diff = targetP - currentP;
      if (Math.abs(diff) < 0.0004) {
        currentP = targetP;
        applyProgress(currentP);
        rafId = 0;
        return;
      }
      currentP += diff * 0.1;
      applyProgress(currentP);
      rafId = window.requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetP = clamp01(-rect.top / scrollable);
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    applyProgress(0);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [reducedMotion]);

  const scrollToPhase = (ratio: number) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = Math.max(0, track.offsetHeight - window.innerHeight);
    const targetTop = track.offsetTop + scrollable * ratio;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      aria-label={isKhmer ? "ដំណើរនៃការបើកសៀវភៅ ScienceKH" : "Open the Book Experience"}
      className="bg-[#FAF8F5] border-b border-[#E2E8F0]"
    >
      {/* Responsive Full-Screen Sticky Scroll Stage */}
      <div
        ref={trackRef}
        className={reducedMotion ? "py-12" : "relative min-h-[380vh] md:min-h-[440vh]"}
      >
        <div
          ref={stageRef}
          style={
            {
              "--book-open": reducedMotion ? "1" : "0",
              "--cover-deg": reducedMotion ? "-172deg" : "0deg",
              "--book-shift-x": "0%",
              "--book-scale": "1",
              "--mascot-progress": reducedMotion ? "1" : "0",
              "--features-progress": reducedMotion ? "1" : "0",
              "--cover-fade": reducedMotion ? "0" : "1",
              "--mobile-cover-opacity": "1",
              "--settle-fade": "1",
            } as React.CSSProperties
          }
          className={
            reducedMotion
              ? "max-w-6xl mx-auto px-4 sm:px-6 space-y-12"
              : "sticky top-14 sm:top-15 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-3.75rem)] flex flex-col justify-between overflow-hidden px-4 sm:px-6 lg:px-10 py-3 sm:py-4"
          }
        >
          {/* Top Bar: Scene Indicator + Skip Link */}
          {!reducedMotion && (
            <div className="max-w-6xl w-full mx-auto flex items-center justify-between text-xs z-30">
              <div className="flex items-center gap-2.5 text-slate-600 font-medium">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                <span>
                  {activeScene === 1 &&
                    (isKhmer ? "០១ · បើកសៀវភៅ ScienceKH" : "01 · The Closed Book")}
                  {activeScene === 2 &&
                    (isKhmer ? "០២ · កំពុងបើកទំព័រចំណេះដឹង" : "02 · Opening the Pages")}
                  {activeScene === 3 &&
                    (isKhmer ? "០៣ · មុខងារស្នូល ScienceKH" : "03 · Features Emerge")}
                  {activeScene === 4 &&
                    (isKhmer ? "០៤ · ជ្រើសរើសថ្នាក់ និងមុខវិជ្ជា" : "04 · Continue to Curriculum")}
                </span>
              </div>

              <a
                href="#curriculum"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 hover:text-[#0F172A] hover:bg-white/90 border border-transparent hover:border-[#E2E8F0] transition-colors font-medium"
              >
                <span>{isKhmer ? "រំលងទៅកម្មវិធីសិក្សា" : "Skip to Curriculum"}</span>
                <SkipForward className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Center Full-Screen Book Stage */}
          <div
            className="w-full flex-1 flex items-center justify-center relative"
            style={{ opacity: "var(--settle-fade)" }}
          >
            <div
              className={
                reducedMotion
                  ? "relative mx-auto w-full max-w-4xl"
                  : "flex items-center justify-center relative w-full"
              }
              style={
                reducedMotion
                  ? undefined
                  : {
                      perspective: "2400px",
                      transform: "scale(var(--book-scale))",
                    }
              }
            >
              {/* Dominant Hardcover Book (responsive on mobile, scales up on desktop) */}
              <div
                className={
                  reducedMotion
                    ? "relative w-full h-auto"
                    : "relative w-full max-w-[380px] sm:max-w-[410px] md:w-[370px] md:max-w-none lg:w-[460px] xl:w-[500px] h-[500px] sm:h-[540px] md:h-[500px] lg:h-[580px] xl:h-[620px] max-h-[75vh] md:translate-x-[var(--book-shift-x)]"
                }
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transformStyle: "preserve-3d",
                      }
                }
              >
                {/* Realistic Grounded Contact Shadow */}
                {!reducedMotion && (
                  <div
                    className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[92%] h-7 rounded-full bg-[#0F172A]/16 blur-xl pointer-events-none"
                    aria-hidden="true"
                  />
                )}

                {/* Back Cover & Right Page Block */}
                {!reducedMotion && (
                  <div
                    className="absolute inset-0 rounded-r-2xl rounded-l-sm bg-[#064E3B] border border-[#04392B] shadow-2xl"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Right Cream Page (Desktop: Features 3 & 4 | Mobile: switches 01 -> 02 on scroll/tap) */}
                    <div
                      className="absolute inset-y-2.5 sm:inset-y-3 right-2 sm:right-2.5 left-2 sm:left-2.5 rounded-r-xl bg-[#FAF7F0] border border-slate-200/90 shadow-inner overflow-y-auto md:overflow-hidden flex flex-col justify-between p-4 sm:p-5 lg:p-7"
                      style={{
                        backgroundImage:
                          "linear-gradient(90deg, rgba(15,23,42,0.06) 0%, rgba(255,255,255,0) 7%)",
                      }}
                    >
                      <div
                        className="h-full flex flex-col justify-between gap-2.5 sm:gap-3"
                        style={{
                          opacity: "var(--features-progress)",
                          transform:
                            "translateY(calc((1 - var(--features-progress)) * 18px))",
                          pointerEvents: activeScene >= 3 ? "auto" : "none",
                        }}
                      >
                        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2 sm:pb-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                            <span className="md:hidden">
                              {mobilePage === 1
                                ? isKhmer
                                  ? "មេរៀន និងវិញ្ញាសា"
                                  : "Lessons & Exams"
                                : isKhmer
                                  ? "ពិសោធន៍ និងឧបករណ៍"
                                  : "Labs & Study Tools"}
                            </span>
                            <span className="hidden md:inline">
                              {isKhmer ? "ពិសោធន៍ និងឧបករណ៍" : "Labs & Study Tools"}
                            </span>
                          </span>
                          {/* Mobile Page Toggle (01 / 02) */}
                          <div className="flex md:hidden items-center gap-1 bg-white/80 border border-slate-200 rounded-lg p-0.5">
                            <button
                              type="button"
                              onClick={() => scrollToPhase(0.55)}
                              className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition-colors cursor-pointer ${
                                mobilePage === 1
                                  ? "bg-[#059669] text-white"
                                  : "text-slate-500"
                              }`}
                            >
                              01
                            </button>
                            <button
                              type="button"
                              onClick={() => scrollToPhase(0.76)}
                              className={`px-2 py-0.5 text-[10px] font-bold rounded-md transition-colors cursor-pointer ${
                                mobilePage === 2
                                  ? "bg-[#059669] text-white"
                                  : "text-slate-500"
                              }`}
                            >
                              02
                            </button>
                          </div>
                          <span className="hidden md:inline text-[11px] font-medium text-slate-400">
                            02
                          </span>
                        </div>

                        {/* Mobile Page 1 Content (Lessons & Exam Hub) */}
                        <div className={mobilePage === 1 ? "flex md:hidden flex-col gap-2.5 flex-1 justify-center" : "hidden"}>
                          <Link
                            to="/lessons"
                            className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 hover:border-[#059669]/50 transition-colors space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#059669]">
                                  <BookOpen className="w-4 h-4" />
                                </div>
                                <h3 className="text-sm font-bold text-[#0F172A]">
                                  {isKhmer ? "មេរៀនមានរចនាសម្ព័ន្ធ" : "Structured Lessons"}
                                </h3>
                              </div>
                              <ArrowRight className="w-4 h-4 text-[#059669]" />
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {isKhmer
                                ? "មេរៀនថ្នាក់ទី ៧–១២ រៀបចំតាមជំពូក និងលំដាប់កម្មវិធីសិក្សា។"
                                : "Grade 7–12 lessons organized by chapter and learning sequence."}
                            </p>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-[#064E3B] border border-emerald-200/70">
                                <CheckCircle2 className="w-3 h-3 text-[#059669]" />
                                {isKhmer ? "ជំពូក ១" : "Unit 1"}
                              </span>
                              <span className="text-slate-300">→</span>
                              <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] text-slate-700 border border-[#E2E8F0]">
                                {isKhmer ? "ជំពូក ២" : "Unit 2"}
                              </span>
                              <span className="text-slate-300">→</span>
                              <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] text-slate-500 border border-[#E2E8F0]">
                                {isKhmer ? "លំហាត់" : "Quiz"}
                              </span>
                            </div>
                          </Link>

                          <Link
                            to="/exams"
                            className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 hover:border-[#059669]/50 transition-colors flex items-center gap-3"
                          >
                            <div className="w-14 h-14 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-1.5 shrink-0 flex items-center justify-center">
                              <img
                                src="/images/landing/bacii-exam-mastery.png"
                                alt={isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex items-center gap-1.5 text-[#059669]">
                                <FileText className="w-4 h-4 shrink-0" />
                                <h3 className="text-sm font-bold text-[#0F172A] truncate">
                                  {isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                                </h3>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed">
                                {isKhmer
                                  ? "វិញ្ញាសាបាក់ឌុប និងសិស្សពូកែ ឆ្នាំ ២០១១–២០២៤។"
                                  : "Bac II & Outstanding papers (2011–2024)."}
                              </p>
                              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                                <span>{isKhmer ? "ស្វែងរកវិញ្ញាសា" : "View Exams"}</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </Link>
                        </div>

                        {/* Desktop Always Visible | Mobile Page 2 Content (Labs & Study Tools) */}
                        <div className={mobilePage === 2 ? "flex flex-col gap-2.5 sm:gap-3 flex-1 justify-center" : "hidden md:flex md:flex-col md:gap-3 md:flex-1 md:justify-between"}>
                        {/* Feature 3: Interactive Lab (Visual Preview + Real Route) */}
                        <Link
                          to="/labs"
                          className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 lg:p-4 hover:border-[#059669]/50 transition-colors flex items-center gap-3 sm:gap-3.5"
                        >
                          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden shrink-0">
                            <img
                              src="/images/landing/hero-stem-lab.png"
                              alt={isKhmer ? "បន្ទប់ពិសោធន៍អន្តរកម្ម" : "Interactive STEM Lab"}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-1.5 text-[#059669]">
                              <FlaskConical className="w-4 h-4 shrink-0" />
                              <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                                {isKhmer ? "បន្ទប់ពិសោធន៍អន្តរកម្ម" : "Interactive Lab"}
                              </h3>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {isKhmer
                                ? "ពិសោធន៍វិទ្យាសាស្ត្រ និងសង្កេតបាតុភូតដោយផ្ទាល់។"
                                : "Explore virtual STEM experiments hands-on."}
                            </p>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                              <span>{isKhmer ? "បើកបន្ទប់ពិសោធន៍" : "Open Lab"}</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </Link>

                        {/* Feature 4: Study Tools (Formula & Bilingual Reference Preview) */}
                        <Link
                          to="/reference"
                          className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 lg:p-4 hover:border-[#059669]/50 transition-colors space-y-2 sm:space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#059669]">
                                <Library className="w-4 h-4" />
                              </div>
                              <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                                {isKhmer ? "ឧបករណ៍សិក្សា" : "Study Tools"}
                              </h3>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#059669] group-hover:translate-x-0.5 transition-transform" />
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {isKhmer
                              ? "រូបមន្តសង្ខេប វាក្យសព្ទវិទ្យាសាស្ត្រ និងឯកសារយោង។"
                              : "Formulas, bilingual STEM vocabulary, and quick study guides."}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-0.5 text-[11px] font-medium text-slate-700">
                            <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
                              F = ma
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
                              pH = -log[H₃O⁺]
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0]">
                              អាតូម ↔ Atom
                            </span>
                          </div>
                        </Link>
                        </div>

                        <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                          <span>{isKhmer ? "ថ្នាក់ទី ៧–១២" : "Grades 7–12"}</span>
                          <span>ScienceKH</span>
                        </div>
                      </div>
                    </div>

                    {/* Multi-layered Realistic Cream Page-Block Edge */}
                    <div
                      className="absolute top-3 bottom-3 -right-1 w-1.5 bg-[#EDE8DC] border-y border-r border-slate-300/80 rounded-r-xs"
                      aria-hidden="true"
                    />
                    <div
                      className="absolute top-3.5 bottom-3.5 -right-2 w-1.5 bg-[#F5F1E6] border-y border-r border-slate-300/70 rounded-r-xs"
                      aria-hidden="true"
                    />
                  </div>
                )}

                {/* Center Spine Rabbit Mascot */}
                {!reducedMotion && (
                  <div
                    className="absolute -top-10 sm:-top-12 left-1/2 md:left-0 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center"
                    style={{
                      opacity: "var(--mascot-progress)",
                      transform:
                        "translate(-50%, calc((1 - var(--mascot-progress)) * 40px)) scale(calc(0.75 + 0.25 * var(--mascot-progress)))",
                    }}
                  >
                    <div className="pointer-events-auto">
                      <ScienceMascot
                        pose="studying"
                        size="md"
                        interactive
                        isKhmer={isKhmer}
                        speechKm="តោះស្វែងយល់ពី ScienceKH!"
                        speechEn="Let's explore ScienceKH!"
                      />
                    </div>
                  </div>
                )}

                {/* Front Cover (Rotates Open Smoothly) */}
                {!reducedMotion && (
                  <div
                    className={`absolute inset-0 origin-left opacity-[var(--mobile-cover-opacity)] md:opacity-100 ${
                      activeScene >= 3 ? "pointer-events-none md:pointer-events-auto" : "pointer-events-auto"
                    }`}
                    style={{
                      transformStyle: "preserve-3d",
                      transform: "rotateY(var(--cover-deg))",
                    }}
                  >
                    {/* Front Outer Hardcover: Deep Emerald Cloth & Foil Border Inlay */}
                    <div
                      className="absolute inset-0 rounded-r-2xl rounded-l-sm bg-gradient-to-br from-[#0B5D47] via-[#064E3B] to-[#043629] border border-[#0E7459]/50 shadow-2xl p-6 sm:p-8 lg:p-10 flex flex-col justify-between text-white"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      {/* Spine Rib & Subtle Foil Frame */}
                      <div
                        className="absolute inset-y-0 left-4 w-px bg-white/15"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-3.5 left-7 rounded-r-xl border border-emerald-200/15 pointer-events-none"
                        aria-hidden="true"
                      />

                      {/* Cover Header */}
                      <div className="pl-5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                            <ScienceLogo onDark className="w-5 h-5" />
                          </div>
                          <span className="font-extrabold tracking-tight text-base text-white">
                            ScienceKH
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200/80">
                          {isKhmer ? "ថ្នាក់ទី ៧–១២" : "GRADES 7–12"}
                        </span>
                      </div>

                      {/* Cover Center Hero Headline & CTAs */}
                      <div
                        className="pl-4 sm:pl-5 space-y-4 sm:space-y-5 my-auto"
                        style={{ opacity: "var(--cover-fade)" }}
                      >
                        <h1 className="text-[26px] sm:text-3xl lg:text-[42px] font-black tracking-tight text-white leading-[1.3] lg:leading-[1.24]">
                          {isKhmer
                            ? "ដំណើរនៃការសិក្សារបស់អ្នកចាប់ផ្តើមនៅទីនេះ"
                            : "Your Learning Journey Begins Here"}
                        </h1>

                        <p className="text-xs sm:text-sm lg:text-base text-emerald-100/85 leading-relaxed">
                          {isKhmer
                            ? "ស្វែងយល់ពីមេរៀន រៀនចំណេះដឹងថ្មីៗ និងត្រៀមខ្លួនសម្រាប់អនាគតរបស់អ្នកជាមួយ ScienceKH។"
                            : "Explore lessons, discover knowledge, and prepare for your future with ScienceKH."}
                        </p>

                        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => scrollToPhase(window.innerWidth >= 768 ? 0.66 : 0.55)}
                            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white hover:bg-emerald-50 text-[#0F172A] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                          >
                            <span>{isKhmer ? "បើកសៀវភៅ" : "Open the Book"}</span>
                            <ArrowDown className="w-4 h-4 text-[#059669]" />
                          </button>

                          <Link
                            to="/lessons"
                            className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-bold transition-colors cursor-pointer"
                          >
                            <span>{isKhmer ? "ស្វែងយល់ការសិក្សា" : "Explore Learning"}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>

                      {/* Cover Footer */}
                      <div className="pl-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-emerald-100/80">
                        <span>
                          {isKhmer
                            ? "មេរៀន · ពិសោធន៍ · វិញ្ញាសាប្រឡងជាតិ"
                            : "Lessons · Virtual Labs · Exam Hub"}
                        </span>
                        <span>{isKhmer ? "រំកិលចុះក្រោម ↓" : "Scroll ↓"}</span>
                      </div>
                    </div>

                    {/* Inner Left Cream Page (Features 1 & 2 with distinct visual presentations) */}
                    <div
                      className="absolute inset-0 rounded-l-2xl rounded-r-sm bg-[#FAF7F0] border border-slate-200/90 shadow-inner p-5 lg:p-7 flex flex-col justify-between"
                      style={{
                        backfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                        backgroundImage:
                          "linear-gradient(270deg, rgba(15,23,42,0.06) 0%, rgba(255,255,255,0) 7%)",
                      }}
                    >
                      <div
                        className="h-full flex flex-col justify-between gap-3"
                        style={{
                          opacity: "var(--features-progress)",
                          transform:
                            "translateY(calc((1 - var(--features-progress)) * 18px))",
                          pointerEvents: activeScene >= 3 ? "auto" : "none",
                        }}
                      >
                        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                            {isKhmer ? "មេរៀន និងវិញ្ញាសា" : "Lessons & Exams"}
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">01</span>
                        </div>

                        {/* Feature 1: Structured Lessons (Mini Unit Path Preview) */}
                        <Link
                          to="/lessons"
                          className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 lg:p-4 hover:border-[#059669]/50 transition-colors space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#059669]">
                                <BookOpen className="w-4 h-4" />
                              </div>
                              <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                                {isKhmer ? "មេរៀនមានរចនាសម្ព័ន្ធ" : "Structured Lessons"}
                              </h3>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#059669] group-hover:translate-x-0.5 transition-transform" />
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {isKhmer
                              ? "មេរៀនថ្នាក់ទី ៧–១២ រៀបចំតាមជំពូក និងលំដាប់កម្មវិធីសិក្សា។"
                              : "Grade 7–12 lessons organized by chapter and learning sequence."}
                          </p>
                          <div className="flex items-center gap-2 pt-0.5 text-[11px] font-semibold">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-[#064E3B] border border-emerald-200/70">
                              <CheckCircle2 className="w-3 h-3 text-[#059669]" />
                              {isKhmer ? "ជំពូក ១" : "Unit 1"}
                            </span>
                            <span className="text-slate-300">→</span>
                            <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] text-slate-700 border border-[#E2E8F0]">
                              {isKhmer ? "ជំពូក ២" : "Unit 2"}
                            </span>
                            <span className="text-slate-300">→</span>
                            <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] text-slate-500 border border-[#E2E8F0]">
                              {isKhmer ? "លំហាត់" : "Quiz"}
                            </span>
                          </div>
                        </Link>

                        {/* Feature 2: National Exam Hub (Archival Past-Paper Preview) */}
                        <Link
                          to="/exams"
                          className="group rounded-xl border border-[#E2E8F0] bg-white p-3.5 lg:p-4 hover:border-[#059669]/50 transition-colors flex items-center gap-3.5"
                        >
                          <div className="w-16 h-16 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-1.5 shrink-0 flex items-center justify-center">
                            <img
                              src="/images/landing/bacii-exam-mastery.png"
                              alt={isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex items-center gap-1.5 text-[#059669]">
                              <FileText className="w-4 h-4 shrink-0" />
                              <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#059669] transition-colors">
                                {isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                              </h3>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                              {isKhmer
                                ? "វិញ្ញាសាបាក់ឌុប និងសិស្សពូកែ ឆ្នាំ ២០១១–២០២៤។"
                                : "Bac II & Outstanding Student papers (2011–2024)."}
                            </p>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#059669]">
                              <span>{isKhmer ? "ស្វែងរកវិញ្ញាសា" : "View Exams"}</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </div>
                        </Link>

                        <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                          <span>{isKhmer ? "កម្មវិធីសិក្សា" : "Curriculum"}</span>
                          <span>01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Reduced-motion fallback */}
                {reducedMotion && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#FAF7F0] rounded-3xl border border-[#E2E8F0] p-6">
                    <Link
                      to="/lessons"
                      className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex items-start gap-3 hover:border-[#059669]/50 transition-colors"
                    >
                      <BookOpen className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A]">
                          {isKhmer ? "មេរៀនមានរចនាសម្ព័ន្ធ" : "Structured Lessons"}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {isKhmer
                            ? "មេរៀនថ្នាក់ទី ៧–១២ រៀបចំតាមជំពូក។"
                            : "Grade 7–12 lessons organized by chapter."}
                        </p>
                      </div>
                    </Link>
                    <Link
                      to="/exams"
                      className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex items-start gap-3 hover:border-[#059669]/50 transition-colors"
                    >
                      <FileText className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A]">
                          {isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {isKhmer
                            ? "វិញ្ញាសាបាក់ឌុប និងសិស្សពូកែឆ្នាំមុនៗ។"
                            : "Bac II and Outstanding Student past papers."}
                        </p>
                      </div>
                    </Link>
                    <Link
                      to="/labs"
                      className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex items-start gap-3 hover:border-[#059669]/50 transition-colors"
                    >
                      <FlaskConical className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A]">
                          {isKhmer ? "បន្ទប់ពិសោធន៍អន្តរកម្ម" : "Interactive Lab"}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {isKhmer
                            ? "ពិសោធន៍វិទ្យាសាស្ត្រនិម្មិត។"
                            : "Virtual STEM experiments hands-on."}
                        </p>
                      </div>
                    </Link>
                    <Link
                      to="/reference"
                      className="rounded-xl bg-white border border-[#E2E8F0] p-5 flex items-start gap-3 hover:border-[#059669]/50 transition-colors"
                    >
                      <Library className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A]">
                          {isKhmer ? "ឧបករណ៍សិក្សា" : "Study Tools"}
                        </h3>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          {isKhmer
                            ? "រូបមន្តសង្ខេប និងឯកសារយោង។"
                            : "Formulas and quick study guides."}
                        </p>
                      </div>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Scroll Cue */}
          {!reducedMotion && (
            <div className="max-w-6xl w-full mx-auto flex items-center justify-center text-xs font-medium text-slate-500">
              <span>
                {activeScene < 4
                  ? isKhmer
                    ? "រំកិលចុះក្រោមយឺតៗ ដើម្បីបើកសៀវភៅ និងមើលមុខងារទាំងអស់"
                    : "Scroll down slowly to open the book and discover all features"
                  : isKhmer
                    ? "បន្តរំកិលដើម្បីជ្រើសរើសថ្នាក់ និងមុខវិជ្ជា"
                    : "Continue scrolling to choose your grade and subjects"}
              </span>
            </div>
          )}
        </div>
      </div>

    </section>
  );
}
