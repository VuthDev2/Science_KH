import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ScienceLogo } from "@/components/brand/science-logo";
import { SITE_CONFIG } from "@/lib/seo/constants";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [{ title: "Terms of Service — ScienceKH" }],
    links: [{ rel: "canonical", href: `${SITE_CONFIG.siteUrl}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-slate-900">
            <ScienceLogo className="h-8 w-8" />
            <span>
              Science<span className="text-emerald-600">KH</span>
            </span>
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6 text-sm text-slate-600 leading-relaxed">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Terms of Service / លក្ខខណ្ឌប្រើប្រាស់
        </h1>
        <p>
          ScienceKH provides educational lessons, practice exercises, and exam archive resources for
          personal student learning and classroom support.
        </p>
        <p>
          For support inquiries, reach us at{" "}
          <a href="mailto:archive@sciencekh.edu.kh" className="text-emerald-700 font-semibold">
            archive@sciencekh.edu.kh
          </a>
          .
        </p>
      </main>
    </div>
  );
}
