// ==============================================================================
// ScienceKH — Geometric Optics Calculation Engine (ម៉ាស៊ីនគណនាអុបទិកធរណីមាត្រ)
// Separated, pure scientific domain logic for thin-lens physics.
// Enforces standard Cartesian sign convention and strict numerical safety.
// ==============================================================================

export type LensType = "convex" | "concave";

export interface ThinLensInput {
  lensType: LensType;
  focalLengthMm: number; // Positive magnitude (|f|) in millimeters
  objectDistanceMm: number; // d_o in millimeters (d_o > 0 for real objects)
  objectHeightMm: number; // h_o in millimeters (h_o > 0 for upright objects)
}

export type ImageNature = "real" | "virtual" | "infinity";
export type ImageOrientation = "inverted" | "upright" | "none";
export type ImageScale = "enlarged" | "diminished" | "same_size" | "none";

export interface ThinLensOutput {
  signedFocalLengthMm: number; // +f for convex, -f for concave
  opticalPowerDiopters: number; // P = 1 / f(meters)
  objectDistanceMm: number;
  imageDistanceMm: number; // Signed: + for real, - for virtual, Infinity at focal plane
  objectHeightMm: number;
  imageHeightMm: number; // Signed: - for inverted, + for upright
  magnification: number; // m = -d_i / d_o
  nature: ImageNature;
  orientation: ImageOrientation;
  scale: ImageScale;
  isAtFocalPoint: boolean;
  isAtDoubleFocalPoint: boolean;
  descriptionKm: string;
  descriptionEn: string;
  baciiCaseCategory:
    | "beyond_2f"
    | "at_2f"
    | "between_f_and_2f"
    | "at_f"
    | "inside_f"
    | "concave_diverging";
}

/**
 * Calculates thin-lens optics based on Gaussian lens formula:
 * 1/f = 1/d_o + 1/d_i  =>  d_i = (f * d_o) / (d_o - f)
 * Magnification: m = -d_i / d_o = h_i / h_o
 * Power: P = 1 / f (in meters) = 1000 / f(mm)
 */
export function calculateThinLens(input: ThinLensInput): ThinLensOutput {
  const { lensType, focalLengthMm, objectDistanceMm, objectHeightMm } = input;

  // 1. Safe non-zero focal length & positive object dimensions
  const safeFocalMag = Math.max(10, Math.abs(Number.isFinite(focalLengthMm) ? focalLengthMm : 100));
  const signedF = lensType === "convex" ? safeFocalMag : -safeFocalMag;
  const d_o = Math.max(1, Number.isFinite(objectDistanceMm) ? objectDistanceMm : 100);
  const h_o = Math.max(1, Number.isFinite(objectHeightMm) ? objectHeightMm : 40);

  // Optical power P = 1000 / signedF (diopters)
  const opticalPowerDiopters = +(1000 / signedF).toFixed(2);

  // 2. Check for focal plane singularity: d_o === signedF (only possible for convex f > 0)
  const isAtFocalPoint = lensType === "convex" && Math.abs(d_o - signedF) < 0.25;

  if (isAtFocalPoint) {
    return {
      signedFocalLengthMm: signedF,
      opticalPowerDiopters,
      objectDistanceMm: Math.round(d_o * 10) / 10,
      imageDistanceMm: Infinity,
      objectHeightMm: Math.round(h_o * 10) / 10,
      imageHeightMm: Infinity,
      magnification: Infinity,
      nature: "infinity",
      orientation: "none",
      scale: "none",
      isAtFocalPoint: true,
      isAtDoubleFocalPoint: false,
      descriptionKm: "វត្ថុស្ថិតចំកំណុំ F៖ កាំរស្មីចាំងស្របគ្នា រូបភាពកើតនៅអនន្ត (Infinity)។",
      descriptionEn: "Object at focal point F: Refracted rays emerge parallel; image forms at infinity.",
      baciiCaseCategory: "at_f",
    };
  }

  // 3. Image distance d_i = (f * d_o) / (d_o - f)
  const d_i = (signedF * d_o) / (d_o - signedF);

  // 4. Magnification m = -d_i / d_o
  const magnification = -d_i / d_o;

  // 5. Image height h_i = m * h_o
  const h_i = magnification * h_o;

  // 6. Qualitative classifications
  const isReal = d_i > 0;
  const isVirtual = d_i < 0;
  const nature: ImageNature = isReal ? "real" : isVirtual ? "virtual" : "infinity";

  const isInverted = magnification < 0;
  const orientation: ImageOrientation = isInverted ? "inverted" : "upright";

  const absMag = Math.abs(magnification);
  const isAtDoubleFocalPoint = lensType === "convex" && Math.abs(d_o - 2 * signedF) < 1.0;

  let scale: ImageScale = "same_size";
  if (Math.abs(absMag - 1.0) <= 0.03) {
    scale = "same_size";
  } else if (absMag > 1.0) {
    scale = "enlarged";
  } else {
    scale = "diminished";
  }

  // 7. Academic Category & Conceptual Explanations
  let category: ThinLensOutput["baciiCaseCategory"] = "beyond_2f";
  let descKm = "";
  let descEn = "";

  if (lensType === "concave") {
    category = "concave_diverging";
    descKm = "កែវផត៖ បង្កើតរូបភាពមិនពិត ត្រង់ និងតូចជាងវត្ថុជានិច្ច គ្រប់ទីតាំងវត្ថុ។";
    descEn = "Diverging lens: Always forms a virtual, upright, and diminished image for all object distances.";
  } else if (d_o > 2 * signedF + 0.5) {
    category = "beyond_2f";
    descKm = "វត្ថុហួស 2F (d_o > 2f)៖ រូបភាពពិត ផ្កាប់ និងតូចជាងវត្ថុ។";
    descEn = "Object beyond 2F (do > 2f): Real, inverted, and diminished image between F' and 2F'.";
  } else if (isAtDoubleFocalPoint) {
    category = "at_2f";
    descKm = "វត្ថុចំ 2F (d_o = 2f)៖ រូបភាពពិត ផ្កាប់ និងមានទំហំប៉ុនវត្ថុដើម (m = -1.0)។";
    descEn = "Object at 2F (do = 2f): Real, inverted image of identical size at di = 2f (m = -1.0).";
  } else if (d_o > signedF && d_o < 2 * signedF) {
    category = "between_f_and_2f";
    descKm = "វត្ថុចន្លោះ F និង 2F៖ រូបភាពពិត ផ្កាប់ និងធំជាងវត្ថុ។";
    descEn = "Object between F and 2F: Real, inverted, and enlarged image beyond 2F'.";
  } else {
    category = "inside_f";
    descKm = "វត្ថុក្នុងកំណុំ F (d_o < f)៖ រូបភាពមិនពិត ត្រង់ និងធំជាងវត្ថុ។";
    descEn = "Object inside focal point (do < f): Virtual, upright, and enlarged image on the incident side.";
  }

  return {
    signedFocalLengthMm: signedF,
    opticalPowerDiopters,
    objectDistanceMm: Math.round(d_o * 10) / 10,
    imageDistanceMm: Math.round(d_i * 10) / 10,
    objectHeightMm: Math.round(h_o * 10) / 10,
    imageHeightMm: Math.round(h_i * 10) / 10,
    magnification: +magnification.toFixed(3),
    nature,
    orientation,
    scale,
    isAtFocalPoint: false,
    isAtDoubleFocalPoint,
    descriptionKm: descKm,
    descriptionEn: descEn,
    baciiCaseCategory: category,
  };
}

export interface OpticsPreset {
  id: string;
  group: "converging" | "diverging";
  nameKm: string;
  nameEn: string;
  descriptionKm: string;
  descriptionEn: string;
  applicationKm?: string;
  applicationEn?: string;
  input: ThinLensInput;
}

export const OPTICS_PRESETS: OpticsPreset[] = [
  {
    id: "beyond_2f",
    group: "converging",
    nameKm: "វត្ថុហួស 2F",
    nameEn: "Object beyond 2F",
    descriptionKm: "d_o = 250 mm, f = +100 mm · រូបភាពពិត ផ្កាប់ តូចជាងវត្ថុ",
    descriptionEn: "do = 250 mm, f = +100 mm · Real, inverted, diminished",
    applicationKm: "ប្រើប្រាស់ក្នុងម៉ាស៊ីនថតរូប និងកែវភ្នែក",
    applicationEn: "Optical principle used in cameras and the human eye",
    input: { lensType: "convex", focalLengthMm: 100, objectDistanceMm: 250, objectHeightMm: 45 },
  },
  {
    id: "at_2f",
    group: "converging",
    nameKm: "វត្ថុចំ 2F",
    nameEn: "Object at 2F",
    descriptionKm: "d_o = 200 mm, f = +100 mm · រូបភាពពិត ផ្កាប់ ប៉ុនវត្ថុ (1:1)",
    descriptionEn: "do = 200 mm, f = +100 mm · Real, inverted, equal size (1:1)",
    applicationKm: "ប្រើប្រាស់ក្នុងម៉ាស៊ីនថតចម្លងឯកសារ 1:1",
    applicationEn: "Optical symmetry used in 1:1 document copiers",
    input: { lensType: "convex", focalLengthMm: 100, objectDistanceMm: 200, objectHeightMm: 45 },
  },
  {
    id: "between_f_and_2f",
    group: "converging",
    nameKm: "វត្ថុចន្លោះ F និង 2F",
    nameEn: "Object between F and 2F",
    descriptionKm: "d_o = 140 mm, f = +100 mm · រូបភាពពិត ផ្កាប់ ធំជាងវត្ថុ",
    descriptionEn: "do = 140 mm, f = +100 mm · Real, inverted, enlarged",
    applicationKm: "ប្រើប្រាស់ក្នុងម៉ាស៊ីនបញ្ចាំងស្លាយ និងមីក្រូទស្សន៍",
    applicationEn: "Optical principle used in projectors and objective lenses",
    input: { lensType: "convex", focalLengthMm: 100, objectDistanceMm: 140, objectHeightMm: 40 },
  },
  {
    id: "at_f",
    group: "converging",
    nameKm: "វត្ថុចំកំណុំ F",
    nameEn: "Object at focal point",
    descriptionKm: "d_o = 100 mm, f = +100 mm · កាំរស្មីស្រប រូបភាពនៅអនន្ត",
    descriptionEn: "do = 100 mm, f = +100 mm · Parallel refracted rays (infinity)",
    applicationKm: "ប្រើប្រាស់ក្នុងពិលបញ្ចាំង និងប្រភពពន្លឺស្រប",
    applicationEn: "Optical principle used in collimators and spotlights",
    input: { lensType: "convex", focalLengthMm: 100, objectDistanceMm: 100, objectHeightMm: 45 },
  },
  {
    id: "inside_f",
    group: "converging",
    nameKm: "វត្ថុក្នុងកំណុំ F",
    nameEn: "Object inside focal point",
    descriptionKm: "d_o = 60 mm, f = +100 mm · រូបភាពមិនពិត ត្រង់ ធំជាងវត្ថុ",
    descriptionEn: "do = 60 mm, f = +100 mm · Virtual, upright, enlarged",
    applicationKm: "ប្រើប្រាស់ជាកែវពង្រីកដៃ",
    applicationEn: "Optical principle used in handheld magnifying glasses",
    input: { lensType: "convex", focalLengthMm: 100, objectDistanceMm: 60, objectHeightMm: 40 },
  },
  {
    id: "concave_diverging",
    group: "diverging",
    nameKm: "កែវផត (បំបែកពន្លឺ)",
    nameEn: "Diverging lens",
    descriptionKm: "d_o = 150 mm, f = −100 mm · រូបភាពមិនពិត ត្រង់ តូចជាងវត្ថុ",
    descriptionEn: "do = 150 mm, f = −100 mm · Virtual, upright, diminished",
    applicationKm: "ប្រើប្រាស់សម្រាប់កែតម្រូវភ្នែកមីញ៉ូប",
    applicationEn: "Optical principle used to correct myopia (nearsightedness)",
    input: { lensType: "concave", focalLengthMm: 100, objectDistanceMm: 150, objectHeightMm: 45 },
  },
];
