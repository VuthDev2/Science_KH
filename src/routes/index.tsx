import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/landing/navbar";
import { ScrollBookExperience } from "@/components/landing/scroll-book-experience";
import { StudyRoadmapSection } from "@/components/landing/study-roadmap-section";
import { InteractiveLabShowcase } from "@/components/landing/interactive-lab-showcase";
import { ExamHubPreview } from "@/components/landing/exam-hub-preview";
import { LearningExperienceSection } from "@/components/landing/learning-experience-section";
import { FaqSection } from "@/components/landing/faq-section";
import { Footer } from "@/components/landing/footer";
import { MobileWelcomeScreen } from "@/components/landing/mobile-welcome-screen";
import { isNativeApp } from "@/lib/native-mobile";
import { landingI18n } from "@/components/landing/i18n";
import type { SupportedLanguage } from "@/components/landing/types";
import { JsonLd } from "@/components/seo/json-ld";
import { generateEducationalAppSchema } from "@/lib/seo/schema-generator";
import { SITE_CONFIG } from "@/lib/seo/constants";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ScienceKH — រៀនកាន់តែឆ្លាតវៃ ដើម្បីអនាគតកាន់តែប្រសើរ (Grades 7–12)" },
      {
        name: "description",
        content:
          "ScienceKH helps Cambodian students in Grades 7–12 explore structured lessons, practice exercises, national exam resources, and interactive learning experiences in one place.",
      },
    ],
    links: [{ rel: "canonical", href: SITE_CONFIG.siteUrl }],
  }),
  component: LandingPage,
});

function LandingPage() {
  const { user, loading } = useAuth();
  const [lang, setLang] = useState<SupportedLanguage>("km");
  const copy = landingI18n[lang];
  const isKhmer = lang === "km";

  if (!loading && user) {
    return <Navigate to="/home" />;
  }

  if (isNativeApp()) {
    return <MobileWelcomeScreen />;
  }

  return (
    <div
      lang={lang}
      className="min-h-screen bg-white text-slate-900 antialiased font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-clip"
    >
      <JsonLd data={generateEducationalAppSchema()} />

      <Navbar copy={copy.nav} currentLang={lang} onLanguageChange={setLang} />

      <main>
        <ScrollBookExperience isKhmer={isKhmer} />
        <StudyRoadmapSection isKhmer={isKhmer} />
        <InteractiveLabShowcase isKhmer={isKhmer} />
        <ExamHubPreview isKhmer={isKhmer} />
        <LearningExperienceSection isKhmer={isKhmer} />
        <FaqSection copy={copy.faq} />
      </main>

      <Footer currentLang={lang} onLanguageChange={setLang} />
    </div>
  );
}
