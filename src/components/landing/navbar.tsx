import { useState, useEffect } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Globe, ArrowRight } from "lucide-react";
import { ScienceLogo } from "@/components/brand/science-logo";
import type { LandingCopy, SupportedLanguage } from "./types";

interface NavbarProps {
  copy: LandingCopy["nav"];
  currentLang: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
}

interface NavItem {
  labelKm: string;
  labelEn: string;
  to: string;
  isHash?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { labelKm: "ទំព័រដើម", labelEn: "Home", to: "/" },
  { labelKm: "មេរៀន", labelEn: "Lessons", to: "/lessons" },
  { labelKm: "វិញ្ញាសាប្រឡងជាតិ", labelEn: "National Exam Hub", to: "/exams" },
  { labelKm: "បន្ទប់ពិសោធន៍", labelEn: "Interactive Lab", to: "/labs" },
  { labelKm: "ឧបករណ៍សិក្សា", labelEn: "Study Tools", to: "/reference" },
  { labelKm: "កម្មវិធីសិក្សា", labelEn: "Curriculum", to: "#curriculum", isHash: true },
];

export function Navbar({ copy, currentLang, onLanguageChange }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isKhmer = currentLang === "km";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-15">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] rounded-lg p-1 -m-1"
            aria-label="ScienceKH Home"
          >
            <ScienceLogo className="h-8 w-8" />
            <div className="flex flex-col">
              <span className="font-extrabold text-base tracking-tight text-[#0F172A] leading-tight">
                Science<span className="text-[#059669]">KH</span>
              </span>
              <span className="text-[10px] font-medium text-slate-500 leading-none">
                {isKhmer ? "ថ្នាក់ទី ៧–១២" : "Grades 7–12"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const label = isKhmer ? item.labelKm : item.labelEn;
              const isActive = !item.isHash && location.pathname === item.to;
              const cls = `relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? "text-[#064E3B] bg-emerald-50/80 font-semibold"
                  : "text-slate-600 hover:text-[#0F172A] hover:bg-slate-50"
              }`;

              if (item.isHash) {
                return (
                  <a key={item.to} href={item.to} className={cls}>
                    {label}
                  </a>
                );
              }

              return (
                <Link key={item.to} to={item.to as any} className={cls}>
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <div
              className="inline-flex items-center p-0.5 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]"
              role="group"
              aria-label={copy.languageToggleAria}
            >
              <button
                type="button"
                onClick={() => onLanguageChange("km")}
                aria-pressed={currentLang === "km"}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  currentLang === "km"
                    ? "bg-white text-[#064E3B] shadow-2xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                ខ្មែរ
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange("en")}
                aria-pressed={currentLang === "en"}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  currentLang === "en"
                    ? "bg-white text-[#064E3B] shadow-2xs"
                    : "text-slate-600 hover:text-[#0F172A]"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              to="/auth"
              className="text-sm font-semibold text-slate-700 hover:text-[#0F172A] px-3 py-1.5 rounded-lg transition-colors"
            >
              {isKhmer ? "ចូលគណនី" : "Sign in"}
            </Link>

            <Link
              to="/auth"
              search={{ mode: "signup" }}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-[#059669] hover:bg-[#064E3B] text-white transition-colors"
            >
              <span>{isKhmer ? "ចាប់ផ្តើមរៀន" : "Start Learning"}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Right Cluster */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => onLanguageChange(currentLang === "km" ? "en" : "km")}
              className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center text-xs font-bold rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-700 cursor-pointer"
              aria-label={copy.languageToggleAria}
            >
              {currentLang === "km" ? "EN" : "ខ្មែរ"}
            </button>

            <Link
              to="/auth"
              search={{ mode: "signup" }}
              className="min-h-[44px] px-3.5 inline-flex items-center justify-center text-xs font-bold rounded-xl bg-[#059669] text-white hover:bg-[#064E3B] transition-colors whitespace-nowrap"
            >
              {isKhmer ? "ចាប់ផ្តើម" : "Start"}
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? copy.closeMenuAria : copy.menuToggleAria}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-[#E2E8F0] bg-white px-4 pt-3 pb-5 shadow-md">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const label = isKhmer ? item.labelKm : item.labelEn;
              const isActive = !item.isHash && location.pathname === item.to;
              const cls = `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-emerald-50 text-[#064E3B] font-semibold"
                  : "text-slate-700 hover:text-[#0F172A] hover:bg-slate-50"
              }`;
              if (item.isHash) {
                return (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cls}
                  >
                    {label}
                  </a>
                );
              }
              return (
                <Link
                  key={item.to}
                  to={item.to as any}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cls}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col gap-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                {isKhmer ? "ភាសា" : "Language"}
              </span>
              <div className="inline-flex items-center p-0.5 bg-[#F8FAFC] rounded-lg border border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => onLanguageChange("km")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                    currentLang === "km" ? "bg-white text-[#064E3B] shadow-2xs" : "text-slate-600"
                  }`}
                >
                  ភាសាខ្មែរ
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange("en")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                    currentLang === "en" ? "bg-white text-[#064E3B] shadow-2xs" : "text-slate-600"
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                to="/auth"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-semibold text-slate-700 rounded-xl border border-[#E2E8F0] hover:bg-slate-50 transition-colors"
              >
                {isKhmer ? "ចូលគណនី" : "Sign in"}
              </Link>
              <Link
                to="/auth"
                search={{ mode: "signup" }}
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-semibold bg-[#059669] text-white rounded-xl hover:bg-[#064E3B] transition-colors"
              >
                {isKhmer ? "ចាប់ផ្តើមរៀន" : "Start Learning"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
