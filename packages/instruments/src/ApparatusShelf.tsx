// ==============================================================================
// @sciencekh/instruments — Interactive Apparatus Shelf & 3-Star Mission Bar
// Supports Drag-and-Drop (desktop) & Tap-to-Place (touch) onto bench sockets.
// ==============================================================================

import { useState } from "react";
import { Check, Star, Lightbulb, GripVertical } from "lucide-react";
import {
  canPlaceSocketItem,
  tText,
  type BenchSocketItem,
  type HypothesisQuestion,
  type LabLocale,
  type LabStarsProgress,
} from "@lab-core/index";

export interface ApparatusShelfProps {
  items: BenchSocketItem[];
  placedIds: string[];
  onPlaceItem: (itemId: string) => void;
  onQuickAssembleAll?: () => void;
  locale: LabLocale;
}

export function ApparatusShelf({
  items,
  placedIds,
  onPlaceItem,
  onQuickAssembleAll,
  locale,
}: ApparatusShelfProps) {
  const isKhmer = locale === "km";
  const allPlaced = items.every((i) => placedIds.includes(i.id));

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
          {isKhmer ? "ធ្នើរសម្ភារ (អូស ឬចុចដាក់លើតុ)" : "Equipment Shelf (Drag or Tap to Place)"}
        </span>
        {!allPlaced && onQuickAssembleAll && (
          <button
            type="button"
            onClick={onQuickAssembleAll}
            className="text-[11px] font-bold text-[#0F766E] hover:underline cursor-pointer"
          >
            {isKhmer ? "ដាក់ទាំងអស់" : "Auto-Setup"}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {items.map((item) => {
          const placed = placedIds.includes(item.id);
          const ready = canPlaceSocketItem(item, placedIds);
          return (
            <button
              key={item.id}
              type="button"
              draggable={ready}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", item.id);
              }}
              onClick={() => {
                if (ready) onPlaceItem(item.id);
              }}
              disabled={!ready && !placed}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-bold border inline-flex items-center gap-1.5 transition ${
                placed
                  ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-700 dark:text-emerald-300"
                  : ready
                    ? "bg-amber-50 dark:bg-amber-950/40 border-amber-300 text-amber-900 dark:text-amber-200 hover:bg-amber-100 cursor-grab active:cursor-grabbing"
                    : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 opacity-60 cursor-not-allowed"
              }`}
            >
              {placed ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <GripVertical className="w-3.5 h-3.5 opacity-60 shrink-0" />
              )}
              <span>{tText(item.label, locale)}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface LabMissionHeaderProps {
  stars: LabStarsProgress;
  hypothesis?: HypothesisQuestion;
  locale: LabLocale;
  mysteryActive?: boolean;
  onToggleMystery?: () => void;
  mysteryLabel?: string;
}

export function LabMissionHeader({
  stars,
  hypothesis,
  locale,
  mysteryActive = false,
  onToggleMystery,
  mysteryLabel,
}: LabMissionHeaderProps) {
  const isKhmer = locale === "km";
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [showPredict, setShowPredict] = useState(false);

  const starList = [
    { key: "assembled" as const, label: isKhmer ? "ដំឡើង" : "Build" },
    { key: "verified" as const, label: isKhmer ? "ទ្រឹស្តី" : "Verify" },
    { key: "mysterySolved" as const, label: isKhmer ? "អាថ៌កំបាំង" : "Mystery" },
  ];

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2.5 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {/* 3-Star Progress */}
        <div className="flex items-center gap-2">
          {starList.map((s) => {
            const earned = stars[s.key];
            return (
              <span
                key={s.key}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                  earned
                    ? "bg-amber-50 border-amber-300 text-amber-800"
                    : "bg-slate-50 border-slate-200 text-slate-400"
                }`}
              >
                <Star className={`w-3 h-3 ${earned ? "fill-amber-400 text-amber-500" : ""}`} />
                <span>{s.label}</span>
              </span>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {hypothesis && (
            <button
              type="button"
              onClick={() => setShowPredict((v) => !v)}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold border inline-flex items-center gap-1 cursor-pointer ${
                selectedOpt
                  ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                  : "bg-slate-50 border-slate-200 text-slate-700"
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>{isKhmer ? "ទស្សន៍ទាយ" : "Predict"}</span>
            </button>
          )}

          {onToggleMystery && (
            <button
              type="button"
              onClick={onToggleMystery}
              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                mysteryActive
                  ? "bg-violet-600 text-white border-violet-600"
                  : "bg-white border-slate-200 text-slate-700 hover:border-violet-400"
              }`}
            >
              {mysteryLabel || (isKhmer ? "បេសកកម្មអាថ៌កំបាំង" : "Mystery Mode")}
            </button>
          )}
        </div>
      </div>

      {showPredict && hypothesis && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2 text-xs">
          <div className="font-bold text-slate-900 dark:text-white">
            {tText(hypothesis.prompt, locale)}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {hypothesis.options.map((opt) => {
              const picked = selectedOpt === opt.id;
              const isCorrect = opt.id === hypothesis.correctOptionId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOpt(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg border font-semibold cursor-pointer transition ${
                    picked
                      ? isCorrect
                        ? "bg-green-100 border-green-400 text-green-900"
                        : "bg-red-100 border-red-400 text-red-900"
                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {tText(opt.label, locale)}
                </button>
              );
            })}
          </div>
          {selectedOpt && (
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {tText(hypothesis.explanation, locale)}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
