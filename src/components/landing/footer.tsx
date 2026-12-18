import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ScienceLogo } from "@/components/brand/science-logo";
import type { SupportedLanguage } from "./types";

interface FooterProps {
  currentLang: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
}

export function Footer({ currentLang, onLanguageChange }: FooterProps) {
  const isKhmer = currentLang === "km";

  return (
    <>
      {/* Clean Final CTA Band */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            {isKhmer
              ? "ត្រៀមខ្លួនសម្រាប់ការសិក្សាដ៏មានប្រសិទ្ធភាពហើយឬនៅ?"
              : "Ready to start your learning journey?"}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            {isKhmer
              ? "ចូលរួមសិក្សាមេរៀន លំហាត់ និងវិញ្ញាសាប្រឡងជាតិថ្នាក់ទី ៧–១២ នៅលើ ScienceKH។"
              : "Explore Grade 7–12 lessons, practice exercises, and past exam papers on ScienceKH."}
          </p>
          <div className="pt-1 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/auth"
              search={{ mode: "signup" }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              <span>{isKhmer ? "ចាប់ផ្តើមរៀន" : "Start Learning"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#curriculum"
              className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-300 transition-colors cursor-pointer"
            >
              {isKhmer ? "ស្វែងយល់ពីកម្មវិធីសិក្សា" : "Explore Curriculum"}
            </a>
          </div>
        </div>
      </section>

      {/* Clean Institutional Footer */}
      <footer className="bg-white text-slate-600 text-xs py-12 sm:py-16 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1 space-y-3">
              <div className="flex items-center gap-2.5">
                <ScienceLogo className="h-8 w-8" />
                <div className="flex flex-col">
                  <span className="text-base font-bold text-slate-900 tracking-tight leading-none">
                    Science<span className="text-emerald-600">KH</span>
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 mt-1">
                    {isKhmer ? "ថ្នាក់ទី ៧–១២" : "Grades 7–12"}
                  </span>
                </div>
              </div>
              <p className="text-slate-500 leading-relaxed">
                {isKhmer
                  ? "កម្មវិធីសិក្សា STEM និងមុខវិជ្ជាសំខាន់ៗសម្រាប់សិស្សកម្ពុជាថ្នាក់ទី ៧ ដល់ទី ១២។"
                  : "Interactive learning platform for Cambodian students in Grades 7–12."}
              </p>
            </div>

            {/* Platform Links */}
            <div className="space-y-3">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
                {isKhmer ? "កម្មវិធីសិក្សា" : "Platform"}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/lessons" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "មេរៀន" : "Lessons"}
                  </Link>
                </li>
                <li>
                  <Link to="/exams" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "មជ្ឈមណ្ឌលវិញ្ញាសាប្រឡងជាតិ" : "National Exam Hub"}
                  </Link>
                </li>
                <li>
                  <Link to="/labs" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "បន្ទប់ពិសោធន៍អន្តរកម្ម" : "Interactive Lab"}
                  </Link>
                </li>
                <li>
                  <Link to="/reference" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "ឧបករណ៍សិក្សា" : "Study Tools"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal & Support */}
            <div className="space-y-3">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
                {isKhmer ? "គោលការណ៍" : "Legal"}
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link to="/privacy" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "គោលការណ៍ភាពឯកជន" : "Privacy Policy"}
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-emerald-700 transition-colors">
                    {isKhmer ? "លក្ខខណ្ឌប្រើប្រាស់" : "Terms of Service"}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Real Contact Info from Codebase */}
            <div className="space-y-3">
              <h4 className="text-slate-900 font-bold text-xs uppercase tracking-wider">
                {isKhmer ? "ទំនាក់ទំនង" : "Contact"}
              </h4>
              <ul className="space-y-2 text-slate-500">
                <li>
                  <a
                    href="mailto:archive@sciencekh.edu.kh"
                    className="hover:text-emerald-700 transition-colors"
                  >
                    archive@sciencekh.edu.kh
                  </a>
                </li>
                <li>Telegram: @sciencekh_support</li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-slate-500">
              © {new Date().getFullYear()} ScienceKH.{" "}
              {isKhmer ? "រក្សាសិទ្ធិគ្រប់យ៉ាង។" : "All rights reserved."}
            </p>

            <div
              className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200"
              role="group"
              aria-label="Language selection"
            >
              <button
                type="button"
                onClick={() => onLanguageChange("km")}
                aria-pressed={currentLang === "km"}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  currentLang === "km"
                    ? "bg-white text-slate-900 shadow-2xs font-semibold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                ភាសាខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange("en")}
                aria-pressed={currentLang === "en"}
                className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                  currentLang === "en"
                    ? "bg-white text-slate-900 shadow-2xs font-semibold"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
