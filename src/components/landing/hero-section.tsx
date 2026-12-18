import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen } from "lucide-react";
import { ScienceMascot } from "@/components/ui/science-mascot";
import { sounds } from "@/lib/sound-effects";

interface HeroSectionProps {
  isKhmer: boolean;
}

export function HeroSection({ isKhmer }: HeroSectionProps) {
  return (
    <section className="bg-white pt-10 pb-16 sm:pt-16 sm:pb-24 border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Strong Headline, Concise Description, Real CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-emerald-800">
              <span>{isKhmer ? "សម្រាប់សិស្សកម្ពុជា ថ្នាក់ទី ៧–១២" : "For Cambodian Students · Grades 7–12"}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black text-slate-900 tracking-tight leading-[1.24] sm:leading-[1.18]">
              {isKhmer
                ? "រៀនកាន់តែឆ្លាតវៃ ដើម្បីអនាគតកាន់តែប្រសើរ"
                : "Learn Smarter for a Brighter Future"}
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base lg:text-lg text-slate-600 leading-relaxed">
              {isKhmer
                ? "ScienceKH ជួយសិស្សកម្ពុជាថ្នាក់ទី ៧–១២ ស្វែងយល់មេរៀន ហាត់លំហាត់ វិញ្ញាសាប្រឡងជាតិ និងការពិសោធន៍អន្តរកម្មនៅក្នុងកន្លែងតែមួយ។"
                : "ScienceKH helps Cambodian students in Grades 7–12 explore lessons, practice exercises, national exam resources, and interactive learning experiences in one place."}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to="/auth"
                search={{ mode: "signup" }}
                onClick={() => sounds.playPop()}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                <span>{isKhmer ? "ចាប់ផ្តើមរៀន" : "Start Learning"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <a
                href="#curriculum"
                onClick={() => sounds.playPop()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-300 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-slate-600" />
                <span>{isKhmer ? "ស្វែងយល់ពីកម្មវិធីសិក្សា" : "Explore Curriculum"}</span>
              </a>
            </div>
          </div>

          {/* Right: ScienceKH Rabbit Mascot Brand Character */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 flex flex-col items-center text-center space-y-4">
              <ScienceMascot
                pose="hero"
                size="xl"
                interactive
                isKhmer={isKhmer}
                speechKm="សួស្តី! តោះចាប់ផ្តើមរៀន!"
                speechEn="Ready to learn?"
              />
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  {isKhmer ? "ដំណើរនៃការសិក្សារបស់អ្នក" : "Your Learning Journey"}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isKhmer
                    ? "យល់មេរៀន · ហាត់លំហាត់ · ត្រៀមប្រឡងជាតិ"
                    : "Understand concepts · Practice · Prepare for exams"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
