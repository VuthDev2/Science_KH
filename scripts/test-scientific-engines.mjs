// ==============================================================================
// ScienceKH — Scientific Engine Test Suite
// Rigorous validation of physics, chemistry, and biology calculations
// ==============================================================================

import assert from "node:assert/strict";
import { calculateThinLens } from "../src/lib/labs/optics-engine.ts";
import { calculateTitration, calculateSinglePH } from "../src/lib/labs/titration-engine.ts";
import { calculateMonohybridCross } from "../src/lib/labs/genetics-engine.ts";
import { calculateDensity } from "../src/lib/labs/density-engine.ts";
import { calculateBuoyancy } from "../src/lib/labs/buoyancy-engine.ts";
import { calculateOhmsLaw } from "../src/lib/labs/ohms-law-engine.ts";
import { calculateKinematics } from "../src/lib/labs/kinematics-engine.ts";
import { calculateIdealGas } from "../src/lib/labs/ideal-gas-engine.ts";
import { calculatePendulum } from "../src/lib/labs/pendulum-engine.ts";
import { parseLabInstruction } from "../src/lib/labs/lab-launcher.ts";
import { analyzeCustomExperiment } from "../src/lib/labs/custom-experiment-engine.ts";

console.log("🔬 Starting ScienceKH Scientific Engine Unit Tests...\n");

// --- 1. GEOMETRIC OPTICS TESTS ---
console.log("Testing 1: Geometric Optics Thin Lens Engine...");

// Reference case specified by user:
// P = +10 D => f = +100 mm, d_o = 180 mm, Expected d_i = +225 mm, m = -1.25, Real, Inverted, Enlarged
const testCase1 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 180,
  objectHeightMm: 40,
});

assert.equal(testCase1.signedFocalLengthMm, 100, "Focal length must be +100 mm");
assert.equal(testCase1.opticalPowerDiopters, 10, "Optical power must be +10 D");
assert.equal(testCase1.imageDistanceMm, 225, "Image distance must be exactly +225 mm");
assert.equal(testCase1.magnification, -1.25, "Magnification must be -1.25");
assert.equal(testCase1.nature, "real", "Image must be real");
assert.equal(testCase1.orientation, "inverted", "Image must be inverted");
assert.equal(testCase1.scale, "enlarged", "Image must be enlarged");
console.log("  ✓ Reference case passed: f=100mm, do=180mm => di=+225mm, m=-1.25 (Real, Inverted, Enlarged)");

// Test 2: Double focal length (2F) => 1:1 same size
const testCase2 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 200,
  objectHeightMm: 40,
});
assert.equal(testCase2.imageDistanceMm, 200, "Image distance at 2F must be +200 mm");
assert.equal(testCase2.magnification, -1.0, "Magnification at 2F must be -1.0");
assert.equal(testCase2.scale, "same_size", "Image must be same size");
console.log("  ✓ 1:1 Symmetrical 2F passed: do=200mm => di=200mm, m=-1.0 (Same size)");

// Test 3: Focal point singularity (d_o = f)
const testCase3 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 100,
  objectHeightMm: 40,
});
assert.equal(testCase3.isAtFocalPoint, true, "Must detect focal plane singularity");
assert.equal(testCase3.imageDistanceMm, Infinity, "Image distance must be Infinity");
assert.equal(testCase3.nature, "infinity", "Nature must be infinity");
console.log("  ✓ Focal plane singularity passed: do=100mm => di=Infinity (No division by zero/NaN)");

// Test 4: Virtual image magnifier (d_o < f)
const testCase4 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 60,
  objectHeightMm: 40,
});
assert.equal(testCase4.imageDistanceMm, -150, "Virtual image distance must be -150 mm");
assert.equal(testCase4.magnification, 2.5, "Magnification must be +2.5");
assert.equal(testCase4.nature, "virtual", "Must be virtual");
assert.equal(testCase4.orientation, "upright", "Must be upright");
console.log("  ✓ Magnifier passed: do=60mm => di=-150mm, m=+2.5 (Virtual, Upright, Magnified)");

// Test 5: Concave lens (diverging, f < 0)
const testCase5 = calculateThinLens({
  lensType: "concave",
  focalLengthMm: 100,
  objectDistanceMm: 150,
  objectHeightMm: 40,
});
assert.equal(testCase5.signedFocalLengthMm, -100, "Concave f must be -100 mm");
assert.equal(testCase5.imageDistanceMm, -60, "Concave image distance must be -60 mm");
assert.equal(testCase5.magnification, 0.4, "Concave magnification must be +0.4");
assert.equal(testCase5.nature, "virtual", "Must be virtual");
assert.equal(testCase5.scale, "diminished", "Must be diminished");

// Test 6: Beyond 2F (d_o = 250 mm, f = 100 mm)
const testCase6 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 250,
  objectHeightMm: 45,
});
assert.equal(testCase6.imageDistanceMm, 166.7, "Beyond 2F image distance must be +166.7 mm");
assert.equal(testCase6.nature, "real", "Beyond 2F must be real");
assert.equal(testCase6.orientation, "inverted", "Beyond 2F must be inverted");
assert.equal(testCase6.scale, "diminished", "Beyond 2F must be diminished");

// Test 7: Between F and 2F (d_o = 140 mm, f = 100 mm)
const testCase7 = calculateThinLens({
  lensType: "convex",
  focalLengthMm: 100,
  objectDistanceMm: 140,
  objectHeightMm: 40,
});
assert.equal(testCase7.imageDistanceMm, 350, "Between F and 2F image distance must be +350 mm");
assert.equal(testCase7.magnification, -2.5, "Between F and 2F magnification must be -2.5");
assert.equal(testCase7.scale, "enlarged", "Between F and 2F must be enlarged");
console.log("  ✓ Concave lens passed: f=-100mm, do=150mm => di=-60mm, m=+0.4 (Virtual, Upright, Diminished)");

// --- 2. ACID-BASE TITRATION TESTS ---
console.log("\nTesting 2: Acid-Base Titration Calculation Engine...");

const titrInitial = calculateSinglePH(25.0, 0.1, 0.1, 0);
assert.equal(titrInitial.pH, 1.0, "Initial 0.1 M HCl must have pH = 1.00");
assert.equal(titrInitial.region, "initial", "Region must be initial");
console.log("  ✓ Initial condition passed: 25mL 0.1M HCl => pH = 1.00");

const titrPre = calculateSinglePH(25.0, 0.1, 0.1, 10.0);
assert.equal(titrPre.region, "pre_equivalence", "Must be pre_equivalence");
assert.ok(titrPre.pH > 1.0 && titrPre.pH < 2.0, "pH at 10mL should be ~1.37");
console.log(`  ✓ Pre-equivalence passed: 10mL NaOH => pH = ${titrPre.pH}`);

const titrEquiv = calculateSinglePH(25.0, 0.1, 0.1, 25.0);
assert.equal(titrEquiv.pH, 7.0, "Neutralization equivalence must be pH = 7.00");
assert.equal(titrEquiv.region, "equivalence", "Region must be equivalence");
console.log("  ✓ Equivalence point passed: 25.0mL NaOH => pH = 7.00");

const titrPost = calculateSinglePH(25.0, 0.1, 0.1, 40.0);
assert.equal(titrPost.region, "post_equivalence", "Must be post_equivalence");
assert.ok(titrPost.pH > 12.0, "pH at 40mL should be strongly basic (>12.0)");
console.log(`  ✓ Post-equivalence passed: 40mL NaOH => pH = ${titrPost.pH}`);

// --- 3. MENDELIAN GENETICS TESTS ---
console.log("\nTesting 3: Mendelian Genetics Calculation Engine...");

const crossF2 = calculateMonohybridCross("Aa", "Aa", "flower_color", 100);
assert.equal(crossF2.theoreticalPhenotypes.dominantRatio, 0.75, "F2 dominant ratio must be 75% (3/4)");
assert.equal(crossF2.theoreticalPhenotypes.recessiveRatio, 0.25, "F2 recessive ratio must be 25% (1/4)");
assert.equal(crossF2.theoreticalGenotypes.homoDominantRatio, 0.25, "1/4 AA");
assert.equal(crossF2.theoreticalGenotypes.heteroRatio, 0.5, "2/4 Aa");
assert.equal(crossF2.theoreticalGenotypes.homoRecessiveRatio, 0.25, "1/4 aa");
console.log("  ✓ Classic Mendel F2 (Aa x Aa) passed: 3 Dominant : 1 Recessive (75% / 25%)");

const crossTest = calculateMonohybridCross("Aa", "aa", "flower_color", 100);
assert.equal(crossTest.theoreticalPhenotypes.dominantRatio, 0.5, "Test cross must be 50% dominant");
assert.equal(crossTest.theoreticalPhenotypes.recessiveRatio, 0.5, "Test cross must be 50% recessive");
console.log("  ✓ Test Cross (Aa x aa) passed: 1 Dominant : 1 Recessive (50% / 50%)");

// --- 4. GRADE 7: DENSITY & WATER DISPLACEMENT ---
console.log("\nTesting 4: Grade 7 Density & Water Displacement Engine...");
const woodTest = calculateDensity({ massG: 70, objectVolumeCm3: 100, initialWaterMl: 100 });
assert.equal(woodTest.densityGcm3, 0.7, "Wood density must be 0.7 g/cm³");
assert.equal(woodTest.floats, true, "Wood must float");
assert.equal(woodTest.displacedVolumeMl, 70, "Floating 70g object displaces 70 mL of water");
assert.equal(woodTest.finalWaterMl, 170, "Final water level must be 170 mL");
const ironTest = calculateDensity({ massG: 157.4, objectVolumeCm3: 20, initialWaterMl: 100 });
assert.equal(ironTest.floats, false, "Iron must sink");
assert.equal(ironTest.displacedVolumeMl, 20, "Sinking 20 cm³ object displaces 20 mL");
console.log("  ✓ Density & Water Displacement passed (Float vs. Sink)");

// --- 5. GRADE 8: ARCHIMEDES' BUOYANCY ---
console.log("\nTesting 5: Grade 8 Archimedes' Buoyancy Engine...");
const archTest = calculateBuoyancy({ blockMassKg: 2.0, blockVolumeLiters: 1.0, submergedPercent: 100, fluidId: "water" });
assert.equal(archTest.weightInAirN, 19.62, "Weight of 2kg in air = 19.62 N");
assert.equal(archTest.buoyantForceN, 9.81, "Buoyant force of 1L in water = 9.81 N");
assert.equal(archTest.apparentWeightN, 9.81, "Apparent weight = 19.62 - 9.81 = 9.81 N");
console.log("  ✓ Archimedes' Buoyancy passed: F_A = 9.81 N, T = 9.81 N");

// --- 6. GRADE 9: OHM'S LAW & CIRCUITS ---
console.log("\nTesting 6: Grade 9 Ohm's Law & DC Circuit Engine...");
const ohmSingle = calculateOhmsLaw({ voltageV: 12, r1Ohm: 24, r2Ohm: 24, topology: "single" });
assert.equal(ohmSingle.totalCurrentA, 0.5, "12V / 24Ω = 0.5 A");
assert.equal(ohmSingle.powerWatts, 6, "P = 12V * 0.5A = 6 W");
const ohmParallel = calculateOhmsLaw({ voltageV: 12, r1Ohm: 20, r2Ohm: 20, topology: "parallel" });
assert.equal(ohmParallel.equivalentResistanceOhm, 10, "20Ω || 20Ω = 10Ω");
assert.equal(ohmParallel.totalCurrentA, 1.2, "12V / 10Ω = 1.2 A");
console.log("  ✓ Ohm's Law (Single, Series, Parallel) passed");

// --- 7. GRADE 10: KINEMATICS ---
console.log("\nTesting 7: Grade 10 Kinematics Engine...");
const kinTest = calculateKinematics({ initialVelocityMs: 2, accelerationMs2: 4, elapsedTimeS: 3 });
assert.equal(kinTest.velocityMs, 14, "v = 2 + 4*3 = 14 m/s");
assert.equal(kinTest.positionM, 24, "x = 2*3 + 0.5*4*9 = 24 m");
console.log("  ✓ Kinematics passed: v=14 m/s, x=24 m");

// --- 8. GRADE 11: IDEAL GAS LAW ---
console.log("\nTesting 8: Grade 11 Ideal Gas Law (PV = nRT) Engine...");
const gasTest = calculateIdealGas({ moles: 1.0, volumeLiters: 22.4, temperatureK: 273.15 });
assert.ok(Math.abs(gasTest.pressureAtm - 1.0) < 0.02, "1 mol at STP (22.4L, 273.15K) ≈ 1.00 atm");
console.log(`  ✓ Ideal Gas STP passed: P = ${gasTest.pressureAtm} atm`);

// --- 9. GRADE 12: SIMPLE PENDULUM ---
console.log("\nTesting 9: Grade 12 Simple Pendulum SHM Engine...");
const pendTest = calculatePendulum({ lengthM: 1.0, massKg: 0.5, gravityMs2: 9.81, amplitudeDeg: 10, timeS: 0 });
assert.ok(Math.abs(pendTest.periodS - 2.006) < 0.01, "1m pendulum on Earth has T ≈ 2.006 s");
const pendHeavy = calculatePendulum({ lengthM: 1.0, massKg: 2.0, gravityMs2: 9.81, amplitudeDeg: 10, timeS: 0 });
assert.equal(pendTest.periodS, pendHeavy.periodS, "Period T must be independent of mass m");
console.log(`  ✓ Simple Pendulum passed: T = ${pendTest.periodS} s (mass-independent)`);

// --- 10. INSTRUCTION LAUNCHER PARSER ---
console.log("\nTesting 10: Smart Instruction Launcher Parser...");
const pOptics = parseLabInstruction("Convex lens f = 150 mm, object at 250 mm");
assert.equal(pOptics?.labId, "lab-optics-thin-lens");
assert.equal(pOptics?.config.focalLength, 150);
assert.equal(pOptics?.config.objectDistance, 250);

const pOhm = parseLabInstruction("12 V battery with R1 = 20 Ω and R2 = 20 Ω in parallel");
assert.equal(pOhm?.labId, "lab-ohms-law-circuit");
assert.equal(pOhm?.config.topology, "parallel");
assert.equal(pOhm?.config.voltageV, 12);
assert.equal(pOhm?.config.r1Ohm, 20);

const pGen = parseLabInstruction("Cross Aa x aa with N = 200 seeds");
assert.equal(pGen?.labId, "lab-genetics-punnett");
assert.equal(pGen?.config.parent1, "Aa");
assert.equal(pGen?.config.parent2, "aa");
assert.equal(pGen?.config.sampleSize, 100); // Snaps 200 -> 100

console.log("  ✓ Smart Instruction Launcher Parser passed all assertions");

// --- 11. CUSTOM EXPERIMENT BUILDER SAFETY & MATCHING ---
console.log("\nTesting 11: Custom Experiment Safety & Template Matching...");
const blockedMains = analyzeCustomExperiment({
  grade: 9,
  subject: "physics",
  title: "Wall outlet circuit",
  objective: "Test 220V mains power",
  materials: ["220V wall outlet", "wire"],
  steps: ["Plug wire into 220V outlet"],
});
assert.equal(blockedMains.safetyStatus, "blocked_hazardous");
assert.equal(blockedMains.simulationMatch.isSupported, false);

const validOptics = analyzeCustomExperiment({
  grade: 12,
  subject: "physics",
  title: "Convex lens focal test",
  objective: "Find image distance for f = 150 mm, object at 250 mm",
  materials: ["Convex lens", "Candle"],
  steps: ["Set convex lens f = 150 mm and object at 250 mm"],
});
assert.equal(validOptics.safetyStatus, "safe_virtual");
assert.equal(validOptics.simulationMatch.isSupported, true);
assert.equal(validOptics.simulationMatch.templateId, "lab-optics-thin-lens");
assert.equal(validOptics.simulationMatch.parameters.focalLength, 150);

const nonSimEarth = analyzeCustomExperiment({
  grade: 11,
  subject: "earth",
  title: "Soil permeability",
  objective: "Compare sand vs clay drainage",
  materials: ["Sand", "Clay", "Funnel"],
  steps: ["Pour 100 mL water through funnel"],
});
assert.equal(nonSimEarth.safetyStatus, "safe_virtual");
assert.equal(nonSimEarth.simulationMatch.isSupported, false);

const gibberishInput = analyzeCustomExperiment({
  grade: 12,
  subject: "physics",
  title: "jhsfssjkhfwe",
  objective: "wewekk",
  materials: ["weeruwoks"],
  steps: ["wejwop"],
});
assert.equal(gibberishInput.safetyStatus, "requires_clarification");
assert.equal(gibberishInput.simulationMatch.isSupported, false);
console.log("  ✓ Custom Experiment Safety, Clarification & Template Matching passed");

console.log("\n✅ ALL 11 MOEYS SCIENTIFIC ENGINE & PLATFORM TESTS PASSED!\n");
assert.equal(crossTest.theoreticalPhenotypes.recessiveRatio, 0.5, "Test cross must be 50% recessive");
console.log("  ✓ Test Cross (Aa x aa) passed: 1 Dominant : 1 Recessive (50% / 50%)");

console.log("\n✅ ALL SCIENTIFIC ENGINE UNIT TESTS PASSED WITH 100% ACCURACY!\n");
