import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  MessageSquareCheck,
  Target,
} from "lucide-react";
import { ScienceMascot } from "@/components/ui/science-mascot";

interface LearningExperienceSectionProps {
  isKhmer: boolean;
}

export function LearningExperienceSection({ isKhmer }: LearningExperienceSectionProps) {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: "1",
      icon: Layers,
      titleKm: "ជ្រើសរើសថ្នាក់រៀន",
      titleEn: "Choose your grade",
      descKm: "ជ្រើសរើសកម្រិតថ្នាក់ពីទី ៧ ដល់ទី ១២ និងមុខវិជ្ជាដែលអ្នកចង់សិក្សា។",
      descEn: "Select your grade from 7 to 12 and pick the subject you want to study.",
    },
    {
      num: "2",
      icon: BookOpen,
      titleKm: "ស្វែងយល់មេរៀន",
      titleEn: "Explore a lesson",
      descKm: "អានខ្លឹមសារសង្ខេប រូបមន្តសំខាន់ៗ និងឧទាហរណ៍តាមជំពូកនីមួយៗ។",
      descEn: "Read concise chapter explanations, formulas, and worked examples.",
    },
    {
      num: "3",
      icon: Target,
      titleKm: "ហាត់អនុវត្តសំណួរ",
      titleEn: "Practice questions",
      descKm: "ឆ្លើយសំណួរអន្តរកម្មដើម្បីផ្ទៀងផ្ទាត់ការយល់ដឹងលើមេរៀននីមួយៗ។",
      descEn: "Answer interactive questions to check your understanding of each topic.",
    },
    {
      num: "4",
      icon: MessageSquareCheck,
      titleKm: "ទទួលមតិកែលម្អភ្លាមៗ",
      titleEn: "Receive feedback",
      descKm: "ពិនិត្យមើលចម្លើយត្រឹមត្រូវ និងដំណោះស្រាយជាជំហានៗភ្លាមៗបន្ទាប់ពីឆ្លើយ។",
      descEn: "See the correct answer and step-by-step explanation immediately after checking.",
    },
    {
      num: "5",
      icon: ArrowRight,
      titleKm: "បន្តការសិក្សាទៅមុខ",
      titleEn: "Continue learning",
      descKm: "រក្សាទុកមេរៀនដែលបានបញ្ចប់ ហើយបន្តទៅមេរៀនបន្ទាប់តាមផែនទីសិក្សា។",
      descEn: "Save completed lessons and move directly to the next lesson on your path.",
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#FAF8F5] border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
            {isKhmer ? "បទពិសោធន៍នៃការសិក្សា" : "Learning Experience"}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
            {isKhmer
              ? "របៀបដែលសិស្សសិក្សានៅលើ ScienceKH"
              : "How students learn step by step"}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: 5 Authentic Learning Steps */}
          <div className="lg:col-span-5 space-y-2.5">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = activeStep === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left rounded-xl border p-3.5 flex items-start gap-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? "bg-emerald-50/60 border-[#059669]/50"
                      : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white"
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isActive
                        ? "bg-[#059669] text-white"
                        : "bg-white border border-[#E2E8F0] text-slate-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {isKhmer
                        ? `${step.num}. ${step.titleKm}`
                        : `${step.num}. ${step.titleEn}`}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {isKhmer ? step.descKm : step.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Authentic ScienceKH Product UI Preview (No Fake Stats) */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-[#FAF8F5] p-5 sm:p-7">
            <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
              {/* App Header */}
              <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between text-xs">
                <span className="font-bold text-[#0F172A]">ScienceKH</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#064E3B] font-semibold border border-emerald-200/70">
                  {isKhmer ? "ថ្នាក់ទី ១២ · គណិតវិទ្យា" : "Grade 12 · Mathematics"}
                </span>
              </div>

              <div className="p-5 sm:p-6 min-h-[300px] flex flex-col justify-between gap-5">
                {activeStep === 0 && (
                  <div className="space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {isKhmer ? "១. ជ្រើសរើសថ្នាក់ និងមុខវិជ្ជា" : "1. Select Grade & Subject"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[7, 8, 9, 10, 11, 12].map((g) => (
                        <span
                          key={g}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                            g === 12
                              ? "bg-[#059669] text-white border-[#059669]"
                              : "bg-[#F8FAFC] text-slate-700 border-[#E2E8F0]"
                          }`}
                        >
                          {isKhmer ? `ថ្នាក់ទី ${g}` : `Grade ${g}`}
                        </span>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      {[
                        isKhmer ? "គណិតវិទ្យា" : "Mathematics",
                        isKhmer ? "រូបវិទ្យា" : "Physics",
                        isKhmer ? "គីមីវិទ្យា" : "Chemistry",
                        isKhmer ? "ជីវវិទ្យា" : "Biology",
                      ].map((subj, i) => (
                        <div
                          key={subj}
                          className={`p-3 rounded-xl border text-xs font-bold ${
                            i === 0
                              ? "border-[#059669] bg-emerald-50/70 text-[#064E3B]"
                              : "border-[#E2E8F0] bg-[#F8FAFC] text-slate-700"
                          }`}
                        >
                          {subj}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-[#059669]">
                        {isKhmer ? "ជំពូកទី ១ · លីមីត និងភាពជាប់" : "Unit 1 · Limits & Continuity"}
                      </p>
                      <h4 className="text-base font-bold text-[#0F172A]">
                        {isKhmer
                          ? "លីមីតនៃអនុគមន៍ និងរាងមិនកំណត់"
                          : "Limits of Functions & Indeterminate Forms"}
                      </h4>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-slate-700 leading-relaxed space-y-2">
                      <p className="font-bold text-[#0F172A]">
                        {isKhmer ? "រាងមិនកំណត់គ្រឹះ" : "Classic Indeterminate Forms"}
                      </p>
                      <p>
                        {isKhmer
                          ? "រាងមិនកំណត់គ្រឹះមាន៖ 0/0, ∞/∞, ∞ − ∞ និង 0 × ∞។ ដើម្បីគណនាលីមីត គេបំបែកកត្តា ឬគុណនឹងកន្សោមកំប្លេដើម្បីសម្រួល។"
                          : "Classic forms include 0/0, ∞/∞, ∞ − ∞, and 0 × ∞. Factor or multiply by the conjugate to simplify before evaluating."}
                      </p>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="space-y-4">
                    <p className="text-sm font-bold text-[#0F172A] leading-relaxed">
                      {isKhmer
                        ? "ក្នុងចំណោមកន្សោមខាងក្រោម តើមួយណាជារាងមិនកំណត់?"
                        : "Which of the following expressions represents an indeterminate limit form?"}
                    </p>
                    <div className="space-y-2">
                      <div className="p-3 rounded-xl border-2 border-[#059669] bg-emerald-50/60 text-xs font-bold text-[#064E3B]">
                        A. 0 / 0
                      </div>
                      <div className="p-3 rounded-xl border border-[#E2E8F0] bg-white text-xs font-medium text-slate-600">
                        B. 0 / 1 = 0
                      </div>
                      <div className="p-3 rounded-xl border border-[#E2E8F0] bg-white text-xs font-medium text-slate-600">
                        C. 1 / 0 = ∞
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-start gap-3">
                      <ScienceMascot pose="great" size="xs" className="shrink-0" />
                      <div className="space-y-1">
                        <p className="text-sm font-extrabold text-[#064E3B] flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                          <span>{isKhmer ? "ត្រឹមត្រូវណាស់!" : "Nicely Done!"}</span>
                        </p>
                        <p className="text-xs text-emerald-900 leading-relaxed">
                          {isKhmer
                            ? "រាងមិនកំណត់គ្រឹះក្នុងកម្មវិធីបាក់ឌុបមាន៖ 0/0, ∞/∞, ∞ − ∞ និង 0 × ∞។"
                            : "Classic indeterminate limit forms include 0/0, ∞/∞, ∞ − ∞, and 0 × ∞."}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 4 && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-3.5">
                      <ScienceMascot pose="congrats" size="xs" className="shrink-0" />
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-[#0F172A]">
                          {isKhmer ? "មេរៀនត្រូវបានបញ្ចប់" : "Lesson Complete"}
                        </p>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {isKhmer
                            ? "ត្រឡប់ទៅផែនទីសិក្សា ដើម្បីបន្តមេរៀនបន្ទាប់ក្នុងជំពូកនេះ។"
                            : "Return to your subject roadmap to continue to the next lesson in this unit."}
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/lessons"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#059669] hover:bg-[#064E3B] text-white text-xs font-bold transition-colors"
                    >
                      <span>{isKhmer ? "ចូលទៅកាន់មេរៀន" : "Go to Lessons"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span>
                    {isKhmer
                      ? `ជំហានទី ${activeStep + 1} ក្នុងចំណោម ៥`
                      : `Step ${activeStep + 1} of 5`}
                  </span>
                  <span className="font-semibold text-[#0F172A]">ScienceKH</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
