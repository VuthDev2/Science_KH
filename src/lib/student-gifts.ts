// ==============================================================================
// ScienceKH — Original Cambodian STEM Student Gifts & Scholar Rewards
// Designed specifically for Cambodian Grade 7–12 students:
// - Digital Study Perks (Lab Explorer Pass, Bac II/Brevet Kit, Krama Shield,
//   Sophea Tonsay Buddy Pack)
// - Scholarship Raffle Tickets (សំបុត្ររង្វាន់សិស្សពូកែ) earned from chests & study
// - Classmate Encouragement Gifts on the National Scholars League
// ==============================================================================

export type GiftItemType = "mascot_pack" | "exam_kit" | "krama_shield" | "lab_pass";

export interface StudentGiftDefinition {
  type: GiftItemType;
  icon: string;
  coinCost: number;
  accentClass: string;
  titleKm: string;
  titleEn: string;
  descriptionKm: string;
  descriptionEn: string;
}

export const STUDENT_GIFT_CATALOG: Record<GiftItemType, StudentGiftDefinition> = {
  mascot_pack: {
    type: "mascot_pack",
    icon: "🐰",
    coinCost: 20,
    accentClass: "from-emerald-500 to-teal-600",
    titleKm: "កញ្ចប់សុភាទន្សាយ (ស្ទីគ័រ + កម្លាំងចិត្ត)",
    titleEn: "Sophea Tonsay Care Pack (Sticker + Boost)",
    descriptionKm: "ទទួលបានស្ទីគ័រទន្សាយវិទ្យាសាស្ត្រ និងកម្លាំងចិត្តសិក្សាប្រចាំថ្ងៃ!",
    descriptionEn: "Collect a ScienceKH bunny sticker and daily study encouragement.",
  },
  exam_kit: {
    type: "exam_kit",
    icon: "🎓",
    coinCost: 40,
    accentClass: "from-blue-600 to-indigo-600",
    titleKm: "ឈុតត្រៀមប្រឡងជាតិ (x2 XP ១៥ នាទី)",
    titleEn: "Bac II / Brevet Prep Kit (2x XP 15m)",
    descriptionKm: "បង្កើនពិន្ទុ XP ទ្វេដងសម្រាប់មេរៀន និងវិញ្ញាសាត្រៀមប្រឡងជាតិ MoEYS។",
    descriptionEn: "Double your XP for 15 minutes across lessons and MoEYS exam prep.",
  },
  krama_shield: {
    type: "krama_shield",
    icon: "🧣",
    coinCost: 50,
    accentClass: "from-rose-500 to-amber-500",
    titleKm: "ក្រមាកិត្តិយសការពារ Streak",
    titleEn: "Krama Honor Streak Shield",
    descriptionKm: "ក្រមាជ័យជម្នះសម្រាប់សិស្សពូកែ — ការពារថ្ងៃរៀនជាប់គ្នា (Streak) ១ ថ្ងៃ។",
    descriptionEn: "Traditional Khmer Krama honor shield that protects your study streak for 1 day.",
  },
  lab_pass: {
    type: "lab_pass",
    icon: "🔬",
    coinCost: 60,
    accentClass: "from-cyan-500 to-emerald-600",
    titleKm: "បណ្ណអ្នកស្រាវជ្រាវពិសោធន៍ 3D",
    titleEn: "3D STEM Lab Pioneer Pass",
    descriptionKm: "បណ្ណកិត្តិយសអ្នកវិទ្យាសាស្ត្រវ័យក្មេង សម្រាប់សិស្សចូលចិត្តពិសោធន៍ STEM។",
    descriptionEn: "Young Scientist honor pass celebrating hands-on virtual lab exploration.",
  },
};

export interface StudentGiftState {
  bonusXp: number;
  bonusCoinsDelta: number;
  scholarTickets: number; // ScienceKH Scholar Tickets for real-world/certificate milestones
  lastDailyClaimDate: string | null; // YYYY-MM-DD
  inventory: Record<GiftItemType, number>;
  activeXpBoostUntil: number | null;
  totalGiftsClaimed: number;
  giftedClassmatesToday: string[];
  giftedDate: string | null;
}

const STORAGE_KEY = "sciencekh_student_gifts_v2";

const DEFAULT_STATE: StudentGiftState = {
  bonusXp: 0,
  bonusCoinsDelta: 0,
  scholarTickets: 1, // Welcome ticket for every ScienceKH student
  lastDailyClaimDate: null,
  inventory: {
    mascot_pack: 1,
    exam_kit: 0,
    krama_shield: 1,
    lab_pass: 0,
  },
  activeXpBoostUntil: null,
  totalGiftsClaimed: 0,
  giftedClassmatesToday: [],
  giftedDate: null,
};

export function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getScienceKhDailyChestInfo(): {
  id: string;
  icon: string;
  titleKm: string;
  titleEn: string;
} {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return {
      id: "morning_scholar",
      icon: "🌅",
      titleKm: "កាដូសិស្សពូកែពេលព្រឹក (Morning Scholar Gift)",
      titleEn: "Morning Scholar Gift",
    };
  }
  if (hour >= 18 || hour < 5) {
    return {
      id: "evening_scholar",
      icon: "🌟",
      titleKm: "កាដូសិស្សឧស្សាហ៍ពេលយប់ (Evening Study Gift)",
      titleEn: "Evening Study Gift",
    };
  }
  return {
    id: "daily_scholar",
    icon: "🎁",
    titleKm: "កាដូលើកទឹកចិត្តសិស្ស ScienceKH",
    titleEn: "ScienceKH Student Reward Gift",
  };
}

export function loadStudentGifts(): StudentGiftState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentGiftState>;
    const today = getTodayDateKey();
    const isSameGiftDay = parsed.giftedDate === today;
    return {
      bonusXp: typeof parsed.bonusXp === "number" ? parsed.bonusXp : 0,
      bonusCoinsDelta: typeof parsed.bonusCoinsDelta === "number" ? parsed.bonusCoinsDelta : 0,
      scholarTickets: typeof parsed.scholarTickets === "number" ? parsed.scholarTickets : 1,
      lastDailyClaimDate: parsed.lastDailyClaimDate ?? null,
      inventory: {
        mascot_pack: parsed.inventory?.mascot_pack ?? 1,
        exam_kit: parsed.inventory?.exam_kit ?? 0,
        krama_shield: parsed.inventory?.krama_shield ?? 1,
        lab_pass: parsed.inventory?.lab_pass ?? 0,
      },
      activeXpBoostUntil: parsed.activeXpBoostUntil ?? null,
      totalGiftsClaimed: parsed.totalGiftsClaimed ?? 0,
      giftedClassmatesToday: isSameGiftDay ? (parsed.giftedClassmatesToday ?? []) : [],
      giftedDate: isSameGiftDay ? today : null,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveStudentGifts(state: StudentGiftState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function getEffectiveCoins(baseProfileCoins: number, state: StudentGiftState): number {
  return Math.max(0, baseProfileCoins + state.bonusCoinsDelta);
}

export function canClaimDailyGift(state: StudentGiftState): boolean {
  return state.lastDailyClaimDate !== getTodayDateKey();
}

export function pickMysteryGift(seedInput: string): GiftItemType {
  const pool: GiftItemType[] = ["mascot_pack", "exam_kit", "krama_shield", "lab_pass"];
  let h = 2166136261;
  for (let i = 0; i < seedInput.length; i++) {
    h ^= seedInput.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return pool[(h >>> 0) % pool.length];
}

export function claimStudentGift(
  giftType: GiftItemType,
  xpBonus: number,
  isDaily = false,
  coinsBonus = 15,
  ticketsBonus = 1
): StudentGiftState {
  const current = loadStudentGifts();
  const next: StudentGiftState = {
    ...current,
    bonusXp: current.bonusXp + xpBonus,
    bonusCoinsDelta: current.bonusCoinsDelta + coinsBonus,
    scholarTickets: current.scholarTickets + ticketsBonus,
    lastDailyClaimDate: isDaily ? getTodayDateKey() : current.lastDailyClaimDate,
    inventory: {
      ...current.inventory,
      [giftType]: (current.inventory[giftType] ?? 0) + 1,
    },
    totalGiftsClaimed: current.totalGiftsClaimed + 1,
  };
  saveStudentGifts(next);
  return next;
}

export function buyGiftWithCoins(
  giftType: GiftItemType,
  baseProfileCoins: number
): { ok: boolean; state: StudentGiftState } {
  const current = loadStudentGifts();
  const cost = STUDENT_GIFT_CATALOG[giftType].coinCost;
  const available = getEffectiveCoins(baseProfileCoins, current);
  if (available < cost) {
    return { ok: false, state: current };
  }

  const next: StudentGiftState = {
    ...current,
    bonusCoinsDelta: current.bonusCoinsDelta - cost,
    inventory: {
      ...current.inventory,
      [giftType]: (current.inventory[giftType] ?? 0) + 1,
    },
  };
  saveStudentGifts(next);
  return { ok: true, state: next };
}

export function consumeStudentGift(giftType: GiftItemType): StudentGiftState {
  const current = loadStudentGifts();
  const count = current.inventory[giftType] ?? 0;
  if (count <= 0) return current;

  const next: StudentGiftState = {
    ...current,
    inventory: {
      ...current.inventory,
      [giftType]: count - 1,
    },
    activeXpBoostUntil:
      giftType === "exam_kit" ? Date.now() + 15 * 60 * 1000 : current.activeXpBoostUntil,
  };
  saveStudentGifts(next);
  return next;
}

export function sendGiftToClassmate(classmateKey: string): StudentGiftState {
  const current = loadStudentGifts();
  const today = getTodayDateKey();
  const existing = current.giftedDate === today ? current.giftedClassmatesToday : [];
  if (existing.includes(classmateKey)) return current;

  const next: StudentGiftState = {
    ...current,
    bonusXp: current.bonusXp + 5,
    scholarTickets: current.scholarTickets + 1,
    giftedClassmatesToday: [...existing, classmateKey],
    giftedDate: today,
  };
  saveStudentGifts(next);
  return next;
}
