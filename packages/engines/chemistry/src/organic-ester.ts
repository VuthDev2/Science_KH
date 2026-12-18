// ==============================================================================
// @sciencekh/engines/chemistry — Esterification & Saponification (Grade 12)
// ==============================================================================

export type CarboxylicAcidId = "ethanoic" | "butanoic" | "salicylic";
export type AlcoholId = "methanol" | "ethanol" | "butanol";
export type OrganicReactionMode = "esterification" | "saponification";

export interface EsterSpec {
  key: string;
  esterNameEn: string;
  esterNameKm: string;
  formula: string;
  aromaEn: string;
  aromaKm: string;
  layerColorHex: string;
}

const ESTER_TABLE: Record<string, EsterSpec> = {
  "ethanoic+ethanol": {
    key: "ethanoic+ethanol",
    esterNameEn: "Ethyl ethanoate",
    esterNameKm: "អេទីលអេតាណូអាត",
    formula: "CH₃COOCH₂CH₃",
    aromaEn: "Sweet Pear / Nail Polish",
    aromaKm: "ក្លិនផ្លែសារីផ្អែម",
    layerColorHex: "#FDE047",
  },
  "ethanoic+butanol": {
    key: "ethanoic+butanol",
    esterNameEn: "Butyl ethanoate",
    esterNameKm: "ប៊ុយទីលអេតាណូអាត",
    formula: "CH₃COO(CH₂)₃CH₃",
    aromaEn: "Ripe Banana",
    aromaKm: "ក្លិនផ្លែចេកទុំ",
    layerColorHex: "#FEF08A",
  },
  "butanoic+ethanol": {
    key: "butanoic+ethanol",
    esterNameEn: "Ethyl butanoate",
    esterNameKm: "អេទីលប៊ុយតាណូអាត",
    formula: "CH₃CH₂CH₂COOCH₂CH₃",
    aromaEn: "Fresh Pineapple",
    aromaKm: "ក្លិនផ្លែម្នាស់",
    layerColorHex: "#FACC15",
  },
  "salicylic+methanol": {
    key: "salicylic+methanol",
    esterNameEn: "Methyl salicylate",
    esterNameKm: "មេទីលសាលីស៊ីឡាត",
    formula: "C₆H₄(OH)COOCH₃",
    aromaEn: "Wintergreen Oil",
    aromaKm: "ក្លិនប្រេងខ្យល់ (Wintergreen)",
    layerColorHex: "#A7F3D0",
  },
};

export interface EsterificationInput {
  mode: OrganicReactionMode;
  acid: CarboxylicAcidId;
  alcohol: AlcoholId;
  hasH2SO4Catalyst: boolean;
  refluxCondenserOn: boolean;
  temperatureC: number;
  timeMin: number;
}

export interface EsterificationResult {
  ester: EsterSpec;
  yieldPercent: number;
  isBoilOffHazard: boolean;
  hazardMessageEn?: string;
  hazardMessageKm?: string;
  soapFormedG: number;
}

export function computeOrganicSynthesis(input: EsterificationInput): EsterificationResult {
  const key = `${input.acid}+${input.alcohol}`;
  const ester: EsterSpec = ESTER_TABLE[key] ?? {
    key,
    esterNameEn: `${input.alcohol} ${input.acid}ate`,
    esterNameKm: `អេស្ទែ (${input.acid} + ${input.alcohol})`,
    formula: "R-COO-R'",
    aromaEn: "Fruity Floral Ester",
    aromaKm: "ក្លិនផ្លែឈើក្រអូប",
    layerColorHex: "#FDE68A",
  };

  if (input.mode === "saponification") {
    const tempFactor = Math.min(1, Math.max(0.15, (input.temperatureC - 20) / 55));
    const timeFactor = 1 - Math.exp(-input.timeMin / 12);
    const yieldPercent = Number((92 * tempFactor * timeFactor).toFixed(1));
    const soapFormedG = Number(((yieldPercent / 100) * 14.5).toFixed(2));
    return {
      ester,
      yieldPercent,
      isBoilOffHazard: false,
      soapFormedG,
    };
  }

  // Esterification: requires reflux condenser if T > 78C (alcohol boiling point)
  const isBoilOffHazard = input.temperatureC > 78 && !input.refluxCondenserOn;
  const maxEquilibriumYield = input.hasH2SO4Catalyst ? 68 : 9;
  const rateFactor = input.hasH2SO4Catalyst
    ? (1 - Math.exp(-(input.timeMin * Math.max(0.2, input.temperatureC / 65)) / 18))
    : (1 - Math.exp(-input.timeMin / 45));

  const penalty = isBoilOffHazard ? 0.35 : 1;
  const yieldPercent = Number((maxEquilibriumYield * rateFactor * penalty).toFixed(1));

  return {
    ester,
    yieldPercent,
    isBoilOffHazard,
    hazardMessageEn: isBoilOffHazard
      ? "Alcohol vapor escaping! Turn ON the Reflux Condenser above 78 °C."
      : undefined,
    hazardMessageKm: isBoilOffHazard
      ? "ចំហាយអាល់កុលកំពុងហើរ! សូមបើកបំពង់ត្រជាក់ Reflux ពេលកម្ដៅលើស 78 °C។"
      : undefined,
    soapFormedG: 0,
  };
}
