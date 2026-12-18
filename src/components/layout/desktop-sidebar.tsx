// ==============================================================================
// ScienceKH — Desktop Left Navigation Sidebar (បារចំហៀងរុករកកុំព្យូទ័រ)
// Minimalist, premium academic SaaS navigation inspired by Duolingo desktop architecture
// Permanent full-width (248px) sidebar with brand & navigation links
// ==============================================================================

import { Link, useRouterState } from "@tanstack/react-router";
import {
  NavHomeIcon,
  NavCurriculumIcon,
  NavLabsIcon,
  NavMentorIcon,
  NavExploreIcon,
  NavProgressIcon,
  NavProfileIcon,
} from "./nav-icons";
import { ScienceLogo } from "@/components/brand/science-logo";
import { useProfile } from "@/lib/use-profile";
import { triggerHapticSelection } from "@/lib/native-mobile";
import { sounds } from "@/lib/sound-effects";
import { cn } from "@/lib/utils";

export function DesktopSidebar() {
  const { lang } = useProfile();
  const isKhmer = lang === "km";
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const navItems = [
    {
      to: "/home",
      labelKm: "ទំព័រដើម",
      labelEn: "Home",
      icon: NavHomeIcon,
      exact: true,
    },
    {
      to: "/lessons",
      labelKm: "កម្មវិធីសិក្សា",
      labelEn: "Curriculum",
      icon: NavCurriculumIcon,
      exact: false,
    },
    {
      to: "/labs",
      labelKm: "បន្ទប់ពិសោធន៍",
      labelEn: "STEM Labs",
      icon: NavLabsIcon,
      exact: false,
    },
    {
      to: "/tutor",
      labelKm: "លោកគ្រូ វុឌ្ឍ",
      labelEn: "STEM Mentor",
      icon: NavMentorIcon,
      exact: false,
    },
    {
      to: "/explore",
      labelKm: "ស្វែងយល់",
      labelEn: "Explore",
      icon: NavExploreIcon,
      exact: false,
      matchPrefixes: ["/explore", "/reference", "/exams"],
    },
    {
      to: "/leaderboard",
      labelKm: "វឌ្ឍនភាព",
      labelEn: "Progress",
      icon: NavProgressIcon,
      exact: false,
    },
    {
      to: "/profile",
      labelKm: "គណនី",
      labelEn: "Profile",
      icon: NavProfileIcon,
      exact: true,
    },
  ];

  return (
    <aside
      className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 flex-col w-[234px] bg-white dark:bg-slate-900 border-r border-[#E5EAF0] dark:border-slate-800 select-none"
      aria-label="Desktop Navigation"
    >
      {/* 1. Header with ScienceKH Brand */}
      <div className="h-16 flex items-center px-4 border-b border-[#E5EAF0] dark:border-slate-800 shrink-0">
        <Link
          to="/home"
          onClick={() => sounds.playPop()}
          className="flex items-center gap-2.5 overflow-hidden transition-all duration-200 group cursor-pointer"
        >
          <ScienceLogo className="h-10 w-10 group-hover:scale-105 transition-transform" />
          <div className="min-w-0 flex flex-col">
            <span className="font-display font-black text-[17px] tracking-tight text-slate-900 dark:text-white leading-tight">
              Science<span className="text-emerald-600 dark:text-emerald-400">KH</span>
            </span>
            <span className="text-[10.5px] font-semibold text-slate-400 tracking-wider uppercase leading-none">
              {isKhmer ? "អប់រំជាតិ MoEYS" : "Cambodia EdTech"}
            </span>
          </div>
        </Link>
      </div>

      {/* 2. Main Navigation Items */}
      <nav className="flex-1 overflow-y-auto no-scrollbar py-4 px-3 space-y-1.5">
        {navItems.map((item) => {
          const isActive = item.matchPrefixes
            ? item.matchPrefixes.some((p) => pathname === p || pathname.startsWith(p + "/"))
            : item.exact
              ? pathname === item.to
              : pathname === item.to || pathname.startsWith(item.to + "/");
          const IconComp = item.icon;
          const label = isKhmer ? item.labelKm : item.labelEn;

          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => {
                sounds.playPop();
                triggerHapticSelection();
              }}
              className={cn(
                "group flex items-center gap-3.5 px-3.5 py-2.5 min-h-[44px] rounded-2xl transition-all duration-150 cursor-pointer border",
                isActive
                  ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-bold border-emerald-200/80 dark:border-emerald-800/60 shadow-2xs"
                  : "border-transparent text-slate-600 dark:text-slate-400 font-semibold hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
              )}
            >
              <div className="w-8 h-8 grid place-items-center shrink-0 transition-transform duration-150 group-hover:scale-105">
                <IconComp className="w-[26px] h-[26px]" active={isActive} />
              </div>

              <span className="truncate flex-1 text-[14.5px] leading-relaxed tracking-tight">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
