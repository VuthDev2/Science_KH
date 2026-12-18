import type { LandingCopy } from "./types";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

interface HowItWorksSectionProps {
  copy: LandingCopy["howItWorks"];
}

export function HowItWorksSection({ copy }: HowItWorksSectionProps) {
  return (
    <section
      id="how-it-works"
      className="py-14 sm:py-20 md:py-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal animation="fade-up" duration={600}>
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14">
            <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider">
              {copy.badge}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {copy.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{copy.subtitle}</p>
          </div>
        </ScrollReveal>

        {/* Minimalist Visual + 3 Steps Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Editorial Illustration Showcase */}
          <ScrollReveal
            animation="fade-right"
            duration={700}
            className="lg:col-span-5"
          >
            <div className="group rounded-3xl border border-slate-200/80 bg-slate-50/60 p-3 sm:p-4 shadow-xs hover:shadow-lg transition-all duration-500 overflow-hidden">
              <div className="overflow-hidden rounded-2xl bg-white">
                <img
                  src="/images/landing/cambodia-students-stem.png"
                  alt={copy.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* 3 Steps */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:gap-5 relative">
            {copy.steps.map((item, idx) => (
              <ScrollReveal
                key={idx}
                animation="fade-left"
                delay={idx * 110}
                duration={600}
                className="relative rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 sm:p-6 flex items-start gap-4 hover:bg-white hover:border-emerald-300/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-xs group-hover:bg-emerald-600 group-hover:scale-105 transition-all duration-200">
                  {item.step}
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-950 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
