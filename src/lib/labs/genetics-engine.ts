// ==============================================================================
// ScienceKH — Mendelian Genetics Calculation Engine (ម៉ាស៊ីនគណនាពន្ធុវិទ្យាម៉ង់ដែល)
// Separated, pure scientific domain logic for monohybrid cross genetics.
// Computes theoretical Punnett probabilities and runs empirical Monte Carlo sampling.
// ==============================================================================

export type AllelePair = "AA" | "Aa" | "aa";

export interface GeneticTrait {
  id: string;
  nameKm: string;
  nameEn: string;
  dominantSymbol: string; // e.g. "P" or "R"
  recessiveSymbol: string; // e.g. "p" or "r"
  dominantPhenotypeKm: string; // e.g. "ផ្កាស្វាយ (Purple)"
  dominantPhenotypeEn: string;
  recessivePhenotypeKm: string; // e.g. "ផ្កាស (White)"
  recessivePhenotypeEn: string;
}

export const SUPPORTED_TRAITS: GeneticTrait[] = [
  {
    id: "flower_color",
    nameKm: "ពណ៌ផ្កាសណ្តែក (Flower Color)",
    nameEn: "Pea Flower Color",
    dominantSymbol: "A",
    recessiveSymbol: "a",
    dominantPhenotypeKm: "ផ្កាស្វាយ (Purple)",
    dominantPhenotypeEn: "Purple Flower",
    recessivePhenotypeKm: "ផ្កាស (White)",
    recessivePhenotypeEn: "White Flower",
  },
  {
    id: "seed_shape",
    nameKm: "ទ្រង់ទ្រាយគ្រាប់ (Seed Shape)",
    nameEn: "Pea Seed Shape",
    dominantSymbol: "R",
    recessiveSymbol: "r",
    dominantPhenotypeKm: "គ្រាប់រលីង (Round)",
    dominantPhenotypeEn: "Round Seed",
    recessivePhenotypeKm: "គ្រាប់ជ្រួញ (Wrinkled)",
    recessivePhenotypeEn: "Wrinkled Seed",
  },
  {
    id: "plant_height",
    nameKm: "កម្ពស់ដើម (Stem Height)",
    nameEn: "Plant Stem Height",
    dominantSymbol: "T",
    recessiveSymbol: "t",
    dominantPhenotypeKm: "ដើមខ្ពស់ (Tall)",
    dominantPhenotypeEn: "Tall Stem",
    recessivePhenotypeKm: "ដើមទាប (Dwarf)",
    recessivePhenotypeEn: "Dwarf Stem",
  },
];

export interface PunnettCell {
  row: number;
  col: number;
  parent1Gamete: string;
  parent2Gamete: string;
  genotype: AllelePair;
  isDominantPhenotype: boolean;
}

export interface MonohybridOutput {
  trait: GeneticTrait;
  parent1Genotype: AllelePair;
  parent2Genotype: AllelePair;
  parent1Gametes: string[]; // 2 gamete alleles e.g. ["A", "a"]
  parent2Gametes: string[];
  punnettSquare: PunnettCell[];
  // Theoretical ratios
  theoreticalGenotypes: {
    homoDominantRatio: number; // e.g. 0.25
    heteroRatio: number; // e.g. 0.50
    homoRecessiveRatio: number; // e.g. 0.25
  };
  theoreticalPhenotypes: {
    dominantRatio: number; // e.g. 0.75 (3/4)
    recessiveRatio: number; // e.g. 0.25 (1/4)
    ratioStringKm: string; // "៣ ត្រួត ៖ ១ លុប"
    ratioStringEn: string; // "3 Dominant : 1 Recessive"
  };
  // Empirical simulated sample results
  empiricalSample: {
    sampleSize: number;
    observedAA: number;
    observedAa: number;
    observedAaRec: number;
    observedDominant: number;
    observedRecessive: number;
    dominantPercentage: number;
    recessivePercentage: number;
    sampleVarianceExplanationKm: string;
    sampleVarianceExplanationEn: string;
  };
  modelAssumptionsKm: string[];
  modelAssumptionsEn: string[];
}

export function calculateMonohybridCross(
  parent1: AllelePair,
  parent2: AllelePair,
  traitId: string = "flower_color",
  simulatedSampleSize: number = 50
): MonohybridOutput {
  const trait = SUPPORTED_TRAITS.find((t) => t.id === traitId) || SUPPORTED_TRAITS[0];

  // 1. Generate gametes
  const getGametes = (pair: AllelePair): string[] => {
    if (pair === "AA") return ["A", "A"];
    if (pair === "Aa") return ["A", "a"];
    return ["a", "a"];
  };

  const p1Gametes = getGametes(parent1);
  const p2Gametes = getGametes(parent2);

  // 2. Punnett 2x2 Square
  const punnettSquare: PunnettCell[] = [];
  const normalizeGenotype = (g1: string, g2: string): AllelePair => {
    if (g1 === "A" && g2 === "A") return "AA";
    if (g1 === "a" && g2 === "a") return "aa";
    return "Aa";
  };

  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      const g1 = p1Gametes[r];
      const g2 = p2Gametes[c];
      const gt = normalizeGenotype(g1, g2);
      punnettSquare.push({
        row: r,
        col: c,
        parent1Gamete: g1,
        parent2Gamete: g2,
        genotype: gt,
        isDominantPhenotype: gt === "AA" || gt === "Aa",
      });
    }
  }

  // 3. Theoretical Genotypic & Phenotypic Probabilities
  let countAA = 0;
  let countAa = 0;
  let countAaRec = 0;

  punnettSquare.forEach((cell) => {
    if (cell.genotype === "AA") countAA++;
    else if (cell.genotype === "Aa") countAa++;
    else countAaRec++;
  });

  const domCount = countAA + countAa;
  const recCount = countAaRec;

  const homoDominantRatio = countAA / 4;
  const heteroRatio = countAa / 4;
  const homoRecessiveRatio = countAaRec / 4;

  const dominantRatio = domCount / 4;
  const recessiveRatio = recCount / 4;

  let ratioKm = `${domCount} ត្រួត ៖ ${recCount} លុប`;
  let ratioEn = `${domCount} Dominant : ${recCount} Recessive`;
  if (domCount === 4 && recCount === 0) {
    ratioKm = "១០០% ត្រួត (ឯកសណ្ឋាន F1)";
    ratioEn = "100% Dominant (Mendel's Uniformity)";
  } else if (domCount === 3 && recCount === 1) {
    ratioKm = "៣ ត្រួត ៖ ១ លុប (Mendel F2)";
    ratioEn = "3 Dominant : 1 Recessive (Classic F2)";
  } else if (domCount === 2 && recCount === 2) {
    ratioKm = "១ ត្រួត ៖ ១ លុប (តេស្តក្រូស Test-Cross)";
    ratioEn = "1 Dominant : 1 Recessive (Test-Cross)";
  }

  // 4. Empirical Sample Simulation (Pseudo-random offspring based on actual gamete probabilities)
  const N = Math.max(10, Math.min(500, simulatedSampleSize));
  let obsAA = 0;
  let obsAa = 0;
  let obsRec = 0;

  for (let i = 0; i < N; i++) {
    const g1 = p1Gametes[Math.floor(Math.random() * 2)];
    const g2 = p2Gametes[Math.floor(Math.random() * 2)];
    const offspringGt = normalizeGenotype(g1, g2);

    if (offspringGt === "AA") obsAA++;
    else if (offspringGt === "Aa") obsAa++;
    else obsRec++;
  }

  const obsDom = obsAA + obsAa;
  const obsRecessive = obsRec;
  const domPct = +((obsDom / N) * 100).toFixed(1);
  const recPct = +((obsRecessive / N) * 100).toFixed(1);

  const varianceDescKm =
    N <= 20
      ? `គំរូតូច (${N} កូន)៖ សមាមាត្រជាក់ស្តែង (${domPct}% ៖ ${recPct}%) អាចមានគម្លាតពីទ្រឹស្តី (${dominantRatio * 100}%) ដោយសារកត្តាចៃដន្យនៃការបង្កកំណើត។`
      : `គំរូធំ (${N} កូន)៖ តាមច្បាប់ចំនួនធំ (Law of Large Numbers) សមាមាត្រជាក់ស្តែង (${domPct}% ៖ ${recPct}%) នឹងខិតទៅរកទ្រឹស្តី (${dominantRatio * 100}% ៖ ${recessiveRatio * 100}%) យ៉ាងជិតស្និទ្ធ។`;

  const varianceDescEn =
    N <= 20
      ? `Small sample size (N=${N}): Observed frequency may deviate from theoretical probability due to random fertilisation chance.`
      : `Large sample size (N=${N}): According to the Law of Large Numbers, empirical frequencies converge closely to theoretical probabilities.`;

  return {
    trait,
    parent1Genotype: parent1,
    parent2Genotype: parent2,
    parent1Gametes: p1Gametes,
    parent2Gametes: p2Gametes,
    punnettSquare,
    theoreticalGenotypes: {
      homoDominantRatio,
      heteroRatio,
      homoRecessiveRatio,
    },
    theoreticalPhenotypes: {
      dominantRatio,
      recessiveRatio,
      ratioStringKm: ratioKm,
      ratioStringEn: ratioEn,
    },
    empiricalSample: {
      sampleSize: N,
      observedAA: obsAA,
      observedAa: obsAa,
      observedAaRec: obsRec,
      observedDominant: obsDom,
      observedRecessive: obsRecessive,
      dominantPercentage: domPct,
      recessivePercentage: recPct,
      sampleVarianceExplanationKm: varianceDescKm,
      sampleVarianceExplanationEn: varianceDescEn,
    },
    modelAssumptionsKm: [
      "១. ក្រឹត្យក្រមភាពត្រួតពេញលេញ (Complete Dominance)៖ អាឡែល A ត្រួតលើ a ទាំងស្រុង។",
      "២. ក្រឹត្យក្រមបំណែងចែកដោយឯករាជ្យ (Independent Assortment) ក្នុងអំឡុងមេយ៉ូស។",
      "៣. គ្មានការផ្លាស់ប្តូរហ្សែនដោយសារកត្តាបរិស្ថាន ឬការភ្ជាប់ពូជ (Linked Genes)។",
    ],
    modelAssumptionsEn: [
      "1. Complete Dominance: Allele A completely masks the recessive allele a in heterozygotes.",
      "2. Independent Assortment and random fertilization during gamete fusion.",
      "3. Single-locus autosomal inheritance without genetic linkage or epigenetic effects.",
    ],
  };
}
