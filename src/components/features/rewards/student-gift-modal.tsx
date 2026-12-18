import { useState } from "react";
import { Gift, Sparkles, X, Check } from "lucide-react";
import { ScienceMascot } from "@/components/ui/science-mascot";
import { launchConfetti } from "@/lib/confetti";
import { sounds } from "@/lib/sound-effects";
import { triggerHapticSuccess } from "@/lib/native-mobile";
import {
  STUDENT_GIFT_CATALOG,
  type GiftItemType,
} from "@/lib/student-gifts";

interface StudentGiftModalProps {
  isOpen: boolean;
  isKhmer?: boolean;
  titleKm?: string;
  titleEn?: string;
  xpBonus: number;
  giftType: GiftItemType;
  alreadyClaimed?: boolean;
  onClaim: () => void;
  onClose: () => void;
}

/**
 * Interactive Duolingo-style Student Gift Box Modal.
 * Plays celebratory confetti, sound, and reveals both XP + a usable study perk.
 */
export function StudentGiftModal({
  isOpen,
  isKhmer = true,
  titleKm = "កាដូប្រចាំថ្ងៃសម្រាប់សិស្ស!",
  titleEn = "Daily Student Gift!",
  xpBonus,
  giftType,
  alreadyClaimed = false,
  onClaim,
  onClose,
}: StudentGiftModalProps) {
  const [opened, setOpened] = useState(alreadyClaimed);

  if (!isOpen) return null;

  const gift = STUDENT_GIFT_CATALOG[giftType];

  const handleOpenGift = () => {
    if (opened) {
      onClose();
      return;
    }
    sounds.playVictory();
    triggerHapticSuccess();
    launchConfetti();
    setOpened(true);
    onClaim();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
      />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-sm rounded-3xl bg-white dark:bg-slate-900 p-6 text-center space-y-4 shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gift modal"
          className="absolute top-3.5 right-3.5 grid h-8 w-8 place-items-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Mascot + Gift Visual */}
        <div className="relative mx-auto flex flex-col items-center pt-1">
          <ScienceMascot
            pose={opened ? "congrats" : "excited"}
            size="lg"
            animate={!opened}
            interactive
            isKhmer={isKhmer}
            speechKm={opened ? "សូមអបអរសាទរ!" : "ចុចបើកកាដូ!"}
            speechEn={opened ? "Enjoy your gift!" : "Tap Open Gift!"}
          />
        </div>

        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Sparkles className="h-3 w-3" />
            <span>{isKhmer ? "រង្វាន់លើកទឹកចិត្ត" : "STUDENT REWARD"}</span>
          </span>
          <h3 className="font-display text-lg font-black text-slate-900 dark:text-white">
            {isKhmer ? titleKm : titleEn}
          </h3>
        </div>

        {opened ? (
          <div className="space-y-2.5 animate-in fade-in zoom-in-95 duration-200">
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 font-black text-amber-700 dark:text-amber-300 text-xs">
                +{xpBonus} XP Bonus
              </div>
              <div className="p-2.5 rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800/60 font-black text-cyan-700 dark:text-cyan-300 text-xs">
                🎟️ +1 {isKhmer ? "សំបុត្រសិស្សពូកែ" : "Scholar Ticket"}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-left flex items-start gap-3">
              <span className="text-2xl leading-none shrink-0">{gift.icon}</span>
              <div className="min-w-0">
                <div className="text-xs font-black text-emerald-800 dark:text-emerald-200">
                  {isKhmer ? gift.titleKm : gift.titleEn}
                </div>
                <p className="text-[11px] text-emerald-700/85 dark:text-emerald-300/85 leading-relaxed mt-0.5">
                  {isKhmer ? gift.descriptionKm : gift.descriptionEn}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {isKhmer
              ? "ទន្សាយវិទ្យាសាស្ត្រមានកាដូពិសេសជូនអ្នក! ចុចបើកប្រអប់កាដូដើម្បីទទួល XP និងឧបករណ៍ជំនួយសិក្សា។"
              : "Your ScienceKH buddy brought you a gift! Tap below to unwrap bonus XP and a study perk."}
          </p>
        )}

        <button
          type="button"
          onClick={handleOpenGift}
          className={`w-full h-11 rounded-2xl font-black text-xs uppercase tracking-wider cursor-pointer transition active:translate-y-0.5 flex items-center justify-center gap-2 ${
            opened
              ? "bg-emerald-600 hover:bg-emerald-700 text-white border-b-4 border-emerald-800 active:border-b-0"
              : "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 border-b-4 border-amber-600 active:border-b-0 shadow-md"
          }`}
        >
          {opened ? (
            <>
              <Check className="h-4 w-4" />
              <span>{isKhmer ? "ទទួលយករង្វាន់" : "Awesome, Got It!"}</span>
            </>
          ) : (
            <>
              <Gift className="h-4 w-4" />
              <span>{isKhmer ? "បើកប្រអប់កាដូ" : "Unwrap Gift"}</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
