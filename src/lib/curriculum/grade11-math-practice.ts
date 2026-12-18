import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_MATH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // =========================================================================
  // UNIT 1: TRIGONOMETRIC FUNCTIONS & EQUATIONS (6)
  // =========================================================================

  // Lesson 06: Trigonometric Circle & Fundamental Identities
  "les-g11-math-06": chk(
    "g11m06-chk",
    "គេឱ្យ cos x = 3/5 និង x ∈ ]0, π/2[។ គណនាតម្លៃ sin x និង tan x៖",
    "Given cos x = 3/5 and x ∈ (0, π/2). Find sin x and tan x:",
    [
      ["sin x = 4/5, tan x = 4/3", "sin x = 4/5, tan x = 4/3"],
      ["sin x = 4/5, tan x = 3/4", "sin x = 4/5, tan x = 3/4"],
      ["sin x = -4/5, tan x = -4/3", "sin x = -4/5, tan x = -4/3"],
      ["sin x = 1/5, tan x = 1/3", "sin x = 1/5, tan x = 1/3"],
    ],
    "sin x = √(1 - cos² x) = √(1 - 9/25) = 4/5; tan x = (4/5)/(3/5) = 4/3។",
    "sin x = √(1 - 9/25) = 4/5; tan x = (4/5) / (3/5) = 4/3."
  ),

  // Lesson 05: Addition & Subtraction Trigonometric Formulas
  "les-g11-math-05": chk(
    "g11m05-chk",
    "គណនាតម្លៃពិតប្រាកដនៃ cos(75°) ដោយប្រើ cos(45° + 30°)៖",
    "Compute the exact value of cos(75°) using cos(45° + 30°):",
    [
      ["(√6 - √2) / 4", "(√6 - √2) / 4"],
      ["(√6 + √2) / 4", "(√6 + √2) / 4"],
      ["(√3 - 1) / 2", "(√3 - 1) / 2"],
      ["√2 / 4", "√2 / 4"],
    ],
    "cos(45°+30°) = cos45°cos30° - sin45°sin30° = (√2/2)(√3/2) - (√2/2)(1/2) = (√6 - √2)/4។",
    "cos(45°+30°) = cos45°cos30° - sin45°sin30° = (√6 - √2)/4."
  ),

  // Lesson 11: Double-Angle & Half-Angle Formulas
  "les-g11-math-11": chk(
    "g11m11-chk",
    "បើ sin x = 3/5 និង cos x = 4/5 តើតម្លៃ sin 2x ស្មើនឹងប៉ុន្មាន?",
    "If sin x = 3/5 and cos x = 4/5, what is the value of sin 2x?",
    [
      ["24/25", "24/25"],
      ["12/25", "12/25"],
      ["7/25", "7/25"],
      ["6/5", "6/5"],
    ],
    "sin 2x = 2 sin x cos x = 2 × (3/5) × (4/5) = 24/25។",
    "sin 2x = 2 sin x cos x = 2 × (3/5) × (4/5) = 24/25."
  ),

  // Lesson 12: Product-to-Sum & Sum-to-Product (Simpson)
  "les-g11-math-12": chk(
    "g11m12-chk",
    "បំប្លែងផលបូក cos 5x + cos 3x ទៅជាផលគុណ៖",
    "Transform the sum cos 5x + cos 3x into a product:",
    [
      ["2 cos 4x cos x", "2 cos 4x cos x"],
      ["2 sin 4x sin x", "2 sin 4x sin x"],
      ["-2 sin 4x sin x", "-2 sin 4x sin x"],
      ["cos 8x + cos 2x", "cos 8x + cos 2x"],
    ],
    "cos p + cos q = 2 cos((p+q)/2) cos((p-q)/2) = 2 cos 4x cos x។",
    "cos p + cos q = 2 cos((p+q)/2) cos((p-q)/2) = 2 cos 4x cos x."
  ),

  // Lesson 13: Fundamental Trigonometric Equations
  "les-g11-math-13": chk(
    "g11m13-chk",
    "រកសំណុំចម្លើយនៃសមីការ sin x = 1/2 ក្នុង ℝ៖",
    "Find the solution set of sin x = 1/2 in ℝ:",
    [
      ["x = π/6 + 2kπ ឬ x = 5π/6 + 2kπ (k ∈ ℤ)", "x = π/6 + 2kπ or x = 5π/6 + 2kπ (k ∈ ℤ)"],
      ["x = π/3 + 2kπ ឬ x = 2π/3 + 2kπ (k ∈ ℤ)", "x = π/3 + 2kπ or x = 2π/3 + 2kπ (k ∈ ℤ)"],
      ["x = π/6 + kπ (k ∈ ℤ)", "x = π/6 + kπ (k ∈ ℤ)"],
      ["x = ±π/6 + 2kπ (k ∈ ℤ)", "x = ±π/6 + 2kπ (k ∈ ℤ)"],
    ],
    "sin x = sin(π/6) ⇒ x = π/6 + 2kπ ឬ x = π - π/6 + 2kπ = 5π/6 + 2kπ។",
    "sin x = sin(π/6) ⇒ x = π/6 + 2kπ or x = 5π/6 + 2kπ (k ∈ ℤ)."
  ),

  // Lesson 14: Linear Equations in Sin and Cos & Auxiliary Angle
  "les-g11-math-14": chk(
    "g11m14-chk",
    "តើសមីការ √3 sin x + cos x = 2 អាចបំប្លែងទៅជាទម្រង់ណាដោយចែកនឹង 2?",
    "Dividing by 2, into which form does √3 sin x + cos x = 2 transform?",
    [
      ["sin(x + π/6) = 1", "sin(x + π/6) = 1"],
      ["cos(x + π/3) = 1", "cos(x + π/3) = 1"],
      ["sin(x - π/6) = 1", "sin(x - π/6) = 1"],
      ["tan(x + π/6) = 1", "tan(x + π/6) = 1"],
    ],
    "(√3/2) sin x + (1/2) cos x = 1 ⇒ sin x cos(π/6) + cos x sin(π/6) = sin(x + π/6) = 1។",
    "(√3/2) sin x + (1/2) cos x = 1 ⇒ sin(x + π/6) = 1."
  ),

  // =========================================================================
  // UNIT 2: REAL NUMBER SEQUENCES & INDUCTION (6)
  // =========================================================================

  // Lesson 01: Concept of Real Number Sequences & Monotonicity
  "les-g11-math-01": chk(
    "g11m01-chk",
    "គេឱ្យស្វ៊ីត u_n = (2n - 1) / (n + 1) ចំពោះ n ≥ 1។ គណនាតម្លៃ u₁ និង u₂៖",
    "Given sequence u_n = (2n - 1)/(n + 1) for n ≥ 1. Compute u₁ and u₂:",
    [
      ["u₁ = 1/2, u₂ = 1", "u₁ = 1/2, u₂ = 1"],
      ["u₁ = 1, u₂ = 3/2", "u₁ = 1, u₂ = 3/2"],
      ["u₁ = 0, u₂ = 1/2", "u₁ = 0, u₂ = 1/2"],
      ["u₁ = 1/2, u₂ = 3/4", "u₁ = 1/2, u₂ = 3/4"],
    ],
    "u₁ = (2(1) - 1)/(1 + 1) = 1/2; u₂ = (2(2) - 1)/(2 + 1) = 3/3 = 1។",
    "u₁ = 1/2 and u₂ = 3/3 = 1."
  ),

  // Lesson 15: Arithmetic Progressions (AP) General Term u_n
  "les-g11-math-15": chk(
    "g11m15-chk",
    "ស្វ៊ីតនព្វន្តមួយមានតួទីមួយ u₁ = 5 និងផលសងរួម d = 3។ គណនាតួទី 10 (u₁₀)៖",
    "An arithmetic progression has first term u₁ = 5 and common difference d = 3. Compute u₁₀:",
    [
      ["u₁₀ = 32", "u₁₀ = 32"],
      ["u₁₀ = 35", "u₁₀ = 35"],
      ["u₁₀ = 30", "u₁₀ = 30"],
      ["u₁₀ = 29", "u₁₀ = 29"],
    ],
    "u₁₀ = u₁ + (10 - 1)d = 5 + 9(3) = 5 + 27 = 32។",
    "u₁₀ = u₁ + 9d = 5 + 27 = 32."
  ),

  // Lesson 07: Partial Sum S_n of Arithmetic Progressions
  "les-g11-math-07": chk(
    "g11m07-chk",
    "គណនាផលបូក 20 តួដំបូង S₂₀ នៃស្វ៊ីតនព្វន្ត 3, 7, 11, 15, ... ៖",
    "Calculate the sum of the first 20 terms S₂₀ of the AP 3, 7, 11, 15, ...:",
    [
      ["S₂₀ = 820", "S₂₀ = 820"],
      ["S₂₀ = 800", "S₂₀ = 800"],
      ["S₂₀ = 780", "S₂₀ = 780"],
      ["S₂₀ = 840", "S₂₀ = 840"],
    ],
    "u₁ = 3, d = 4 ⇒ S₂₀ = (20/2)[2(3) + (19)(4)] = 10[6 + 76] = 10 × 82 = 820។",
    "S₂₀ = (20/2)[2(3) + 19(4)] = 10[6 + 76] = 820."
  ),

  // Lesson 16: Geometric Progressions (GP) General Term u_n
  "les-g11-math-16": chk(
    "g11m16-chk",
    "ស្វ៊ីតធរណីមាត្រមាន u₁ = 2 និងផលធៀបរួម q = 3។ គណនាតួទី 5 (u₅)៖",
    "A geometric progression has u₁ = 2 and common ratio q = 3. Compute term u₅:",
    [
      ["u₅ = 162", "u₅ = 162"],
      ["u₅ = 486", "u₅ = 486"],
      ["u₅ = 54", "u₅ = 54"],
      ["u₅ = 243", "u₅ = 243"],
    ],
    "u₅ = u₁ × q⁴ = 2 × 3⁴ = 2 × 81 = 162។",
    "u₅ = u₁ × q⁴ = 2 × 81 = 162."
  ),

  // Lesson 17: Partial Sum S_n & Infinite Geometric Series
  "les-g11-math-17": chk(
    "g11m17-chk",
    "គណនាផលបូកអនន្ត S = 4 + 2 + 1 + 1/2 + 1/4 + ... ៖",
    "Calculate the sum of the infinite geometric series S = 4 + 2 + 1 + 1/2 + 1/4 + ...:",
    [
      ["S = 8", "S = 8"],
      ["S = 6", "S = 6"],
      ["S = 16", "S = 16"],
      ["S = ∞", "S = ∞"],
    ],
    "u₁ = 4, q = 1/2 (|q| < 1) ⇒ S = u₁ / (1 - q) = 4 / (1 - 1/2) = 4 / 0.5 = 8។",
    "S = u₁ / (1 - q) = 4 / (1 - 1/2) = 8."
  ),

  // Lesson 18: Principle of Mathematical Induction
  "les-g11-math-18": chk(
    "g11m18-chk",
    "ក្នុងវិចារអនុមានរួមគណិតវិទ្យា តើជំហានទី២ (សម្មតិកម្មអនុមាន) សន្មតអ្វី?",
    "In mathematical induction, what does the inductive hypothesis (Step 2) assume?",
    [
      ["សន្មតថាទ្រឹស្តីបទពិតចំពោះ n = k (k ≥ n₀)", "Assume statement is true for n = k (k ≥ n₀)"],
      ["សន្មតថាទ្រឹស្តីបទពិតចំពោះ n = 1", "Assume statement is true for n = 1"],
      ["ស្រាយបញ្ជាក់ថាទ្រឹស្តីបទពិតចំពោះគ្រប់ n ∈ ℕ", "Prove statement is true for all n ∈ ℕ"],
      ["សន្មតថាទ្រឹស្តីបទមិនពិត", "Assume statement is false"],
    ],
    "ជំហានទី២ សន្មតថា P(k) ពិត រួចយកទៅស្រាយបញ្ជាក់ថា P(k + 1) ក៏ពិតដែរ!",
    "Assume P(k) is true, then deduce that P(k + 1) must also hold true."
  ),

  // =========================================================================
  // UNIT 3: LIMITS & DERIVATIVES OF FUNCTIONS (6)
  // =========================================================================

  // Lesson 02: Limits of Functions at a Point & at Infinity
  "les-g11-math-02": chk(
    "g11m02-chk",
    "គណនាលីមីត lim_{x→2} (x² + 3x - 2)៖",
    "Calculate limit lim_{x→2} (x² + 3x - 2):",
    [
      ["8", "8"],
      ["10", "10"],
      ["6", "6"],
      ["4", "4"],
    ],
    "ជំនួស x = 2 ចូល៖ 2² + 3(2) - 2 = 4 + 6 - 2 = 8។",
    "Direct substitution: 2² + 3(2) - 2 = 8."
  ),

  // Lesson 19: Indeterminate Forms 0/0 and ∞/∞
  "les-g11-math-19": chk(
    "g11m19-chk",
    "គណនាលីមីតរាង 0/0 ៖ lim_{x→3} (x² - 9) / (x - 3)៖",
    "Compute indeterminate form 0/0 limit lim_{x→3} (x² - 9) / (x - 3):",
    [
      ["6", "6"],
      ["0", "0"],
      ["3", "3"],
      ["∞", "∞"],
    ],
    "ដាក់ជាផលគុណកត្តា៖ (x - 3)(x + 3) / (x - 3) = x + 3 ⇒ lim_{x→3} (3 + 3) = 6។",
    "Factorize numerator: (x - 3)(x + 3)/(x - 3) = x + 3 ⇒ 3 + 3 = 6."
  ),

  // Lesson 03: Derivative of Functions & Geometric Interpretation
  "les-g11-math-03": chk(
    "g11m03-chk",
    "តើតម្លៃដេរីវេ f'(x₀) តំណាងឱ្យអ្វីក្នុងធរណីមាត្រ?",
    "What does the derivative f'(x₀) represent geometrically?",
    [
      ["មេគុណប្រាប់ទិសនៃបន្ទាត់ប៉ះក្រាប (C) ត្រង់ x₀", "Slope of tangent line to curve (C) at x₀"],
      ["ផ្ទៃក្រឡាក្រោមខ្សែកោង", "Area under the curve"],
      ["ប្រវែងនៃខ្សែកោងត្រង់ x₀", "Arc length of curve at x₀"],
      ["ចំណុចកាត់អ័ក្សអរដោនេ", "Y-intercept of the curve"],
    ],
    "f'(x₀) គឺជាមេគុណប្រាប់ទិស k នៃបន្ទាត់ប៉ះក្រាប f ត្រង់ចំណុច M(x₀, f(x₀)) (slope of tangent)!",
    "f'(x₀) is the slope (gradient) of the tangent line to the curve at x₀."
  ),

  // Lesson 04: Derivative Formulas for Polynomials, Quotients & Radicals
  "les-g11-math-04": chk(
    "g11m04-chk",
    "គណនាដេរីវេនៃអនុគមន៍ f(x) = 2x³ - 5x² + 4x - 7 ត្រង់ x = 1៖",
    "Calculate derivative of f(x) = 2x³ - 5x² + 4x - 7 at x = 1:",
    [
      ["f'(1) = 0", "f'(1) = 0"],
      ["f'(1) = 4", "f'(1) = 4"],
      ["f'(1) = -2", "f'(1) = -2"],
      ["f'(1) = 6", "f'(1) = 6"],
    ],
    "f'(x) = 6x² - 10x + 4 ⇒ f'(1) = 6(1) - 10(1) + 4 = 0។",
    "f'(x) = 6x² - 10x + 4 ⇒ f'(1) = 6 - 10 + 4 = 0."
  ),

  // Lesson 20: Tangent Line Equation to a Curve
  "les-g11-math-20": chk(
    "g11m20-chk",
    "រកសមីការបន្ទាត់ប៉ះនឹងក្រាប y = x² ត្រង់ចំណុច x₀ = 2៖",
    "Find the equation of tangent to y = x² at x₀ = 2:",
    [
      ["y = 4x - 4", "y = 4x - 4"],
      ["y = 4x + 4", "y = 4x + 4"],
      ["y = 2x - 4", "y = 2x - 4"],
      ["y = 4x", "y = 4x"],
    ],
    "y₀ = 2² = 4; y' = 2x ⇒ y'(2) = 4។ សមីការ y - 4 = 4(x - 2) ⇒ y = 4x - 4។",
    "y₀ = 4, y'(2) = 4. Tangent equation: y - 4 = 4(x - 2) ⇒ y = 4x - 4."
  ),

  // Lesson 21: Monotonicity, Local Extrema & Optimization
  "les-g11-math-21": chk(
    "g11m21-chk",
    "បើ f'(x) > 0 លើចន្លោះ I តើអនុគមន៍ f(x) មានទិសដៅអថេរភាពដូចម្តេច?",
    "If f'(x) > 0 on interval I, how does the function f(x) behave?",
    [
      ["f(x) កើនដាច់ខាតលើចន្លោះ I", "f(x) is strictly increasing on I"],
      ["f(x) ចុះដាច់ខាតលើចន្លោះ I", "f(x) is strictly decreasing on I"],
      ["f(x) ជាអនុគមន៍ថេរ", "f(x) is a constant function"],
      ["f(x) មានតម្លៃអតិបរមាគ្រប់ទីកន្លែង", "f(x) attains maximum everywhere"],
    ],
    "សញ្ញាដេរីវេកំណត់ទិសដៅ៖ f'(x) > 0 នាំឱ្យអនុគមន៍កើន (strictly increasing)!",
    "Derivative sign dictates monotonicity: f'(x) > 0 implies strictly increasing."
  ),

  // =========================================================================
  // UNIT 4: SPATIAL GEOMETRY & POLYHEDRA (5)
  // =========================================================================

  // Lesson 08: Lines & Planes in Spatial Geometry
  "les-g11-math-08": chk(
    "g11m08-chk",
    "តើបន្ទាត់ពីរ d₁ និង d₂ ក្នុងលំហហៅថា 'បន្ទាត់ទ្វេរ' នៅពេលណា?",
    "When are two spatial lines d₁ and d₂ called skew lines?",
    [
      ["មិននៅក្នុងប្លង់តែមួយ និងគ្មានចំណុចរួម", "Not coplanar and share no common points"],
      ["នៅក្នុងប្លង់តែមួយ និងស្របគ្នា", "Coplanar and parallel"],
      ["កាត់គ្នាបង្កើតមុំ 90°", "Intersect forming a 90° angle"],
      ["មានចំណុចរួមរាប់មិនអស់", "Share infinitely many points"],
    ],
    "បន្ទាត់ទ្វេរ គឺជាបន្ទាត់ពីរដែលមិនស្ថិតក្នុងប្លង់តែមួយ (non-coplanar) នាំឱ្យគ្មានប្រសព្វ និងមិនស្របគ្នា!",
    "Skew lines do not lie in any common plane and share no common points."
  ),

  // Lesson 22: Parallelism in 3D Space: Parallel Lines & Planes
  "les-g11-math-22": chk(
    "g11m22-chk",
    "ដើម្បីស្រាយថាបន្ទាត់ d ស្របនឹងប្លង់ (P) តើត្រូវបង្ហាញលក្ខខណ្ឌណា?",
    "To prove that line d is parallel to plane (P), what must be proven?",
    [
      ["d មិនក្នុង (P) ហើយ d ស្របនឹងបន្ទាត់ d' ណាមួយក្នុង (P)", "d is not in (P) and d is parallel to some line d' in (P)"],
      ["d កែងនឹងបន្ទាត់មួយក្នុង (P)", "d is perpendicular to a line in (P)"],
      ["d កាត់ប្លង់ (P) ត្រង់ចំណុចមួយ", "d intersects plane (P) at a single point"],
      ["d ស្ថិតនៅក្នុងប្លង់ (P)", "d lies inside plane (P)"],
    ],
    "ទ្រឹស្តីបទ៖ បើ d || d' ដែល d' ⊂ (P) នោះបន្ទាត់ d ស្របនឹងប្លង់ (P)!",
    "If d is parallel to some line d' in (P), then d is parallel to (P)."
  ),

  // Lesson 09: Perpendicular Lines to Planes & Three Perpendiculars Theorem
  "les-g11-math-09": chk(
    "g11m09-chk",
    "តាមទ្រឹស្តីបទមុំបីកែង បើ AH ⊥ (P) និង HK ⊥ d (d ⊂ P) តើ AK និង d មានទំនាក់ទំនងអ្វី?",
    "By Three Perpendiculars Theorem, if AH ⊥ (P) and HK ⊥ d (d ⊂ P), what is the relation of AK to d?",
    [
      ["AK ⊥ d ត្រង់ K", "AK ⊥ d at K"],
      ["AK ស្របនឹង d", "AK is parallel to d"],
      ["AK និង d ជាបន្ទាត់ទ្វេរ", "AK and d are skew lines"],
      ["AK បង្កើតមុំ 60° ជាមួយ d", "AK forms a 60° angle with d"],
    ],
    "ទ្រឹស្តីបទមុំបីកែង៖ បើកែងទី១ AH ⊥ P និងកែងទី២ HK ⊥ d នោះកែងទី៣ AK ⊥ d ត្រង់ K!",
    "Three Perpendiculars Theorem proves slant line AK is perpendicular to line d at K."
  ),

  // Lesson 23: Distances in 3D Space: Point to Line & Point to Plane
  "les-g11-math-23": chk(
    "g11m23-chk",
    "ចម្ងាយពីចំណុច M ទៅប្លង់ (P) គឺជាប្រវែងនៃអង្កត់ណា?",
    "The distance from point M to plane (P) is the length of which segment?",
    [
      ["អង្កត់កែង [MH] ដែល H ជាចំណោលកែងនៃ M លើ (P)", "Perpendicular segment [MH] where H is orthogonal projection"],
      ["អង្កត់ទ្រេត [MA] ទៅកាន់ចំណុច A ណាមួយនៃ (P)", "Slant segment [MA] to any point A in (P)"],
      ["ប្រវែងពី M ទៅចំណុចគល់ O", "Distance from M to origin O"],
      ["ផលបូកកូអរដោនេ x, y, z", "Sum of coordinates x, y, z"],
    ],
    "ចម្ងាយពីចំណុចទៅប្លង់គឺជាប្រវែងខ្លីបំផុត ដែលជាប្រវែងអង្កត់កែង [MH]!",
    "Shortest distance from point M to plane (P) is orthogonal projection segment MH."
  ),

  // Lesson 24: Volumes & Surface Areas of Polyhedra (Prisms, Pyramids, Cones)
  "les-g11-math-24": chk(
    "g11m24-chk",
    "គណនាមាឌ V នៃពីរ៉ាមីតដែលមានផ្ទៃបាត B = 24 cm² និងកម្ពស់ h = 5 cm៖",
    "Calculate volume V of a pyramid with base area B = 24 cm² and height h = 5 cm:",
    [
      ["V = 40 cm³", "V = 40 cm³"],
      ["V = 120 cm³", "V = 120 cm³"],
      ["V = 60 cm³", "V = 60 cm³"],
      ["V = 48 cm³", "V = 48 cm³"],
    ],
    "V = (1/3) × B × h = (1/3) × 24 × 5 = 8 × 5 = 40 cm³!",
    "V = (1/3) B h = (1/3)(24)(5) = 40 cm³."
  ),

  // =========================================================================
  // UNIT 5: COMBINATORICS & CLASSICAL PROBABILITY (5)
  // =========================================================================

  // Lesson 25: Fundamental Counting Principles: Addition & Multiplication
  "les-g11-math-25": chk(
    "g11m25-chk",
    "សិស្សម្នាក់មានជម្រើសធ្វើដំណើរពីផ្ទះទៅសាលាដោយម៉ូតូ ២ ផ្លូវ ឬដោយឡានក្រុង ៣ ផ្លូវ។ តើមានជម្រើសសរុបប៉ុន្មានផ្លូវ?",
    "A student can travel to school via 2 motorbike routes OR 3 bus routes. How many total routes?",
    [
      ["5 ផ្លូវ (2 + 3)", "5 routes (2 + 3)"],
      ["6 ផ្លូវ (2 × 3)", "6 routes (2 × 3)"],
      ["8 ផ្លូវ", "8 routes"],
      ["9 ផ្លូវ", "9 routes"],
    ],
    "តាមគោលការណ៍បូក ករណីដាច់ដោយឡែក (ពាក្យ 'ឬ') ៖ N = 2 + 3 = 5 ផ្លូវ!",
    "By addition principle for mutually disjoint alternatives: 2 + 3 = 5 routes."
  ),

  // Lesson 26: Permutations Pn = n! & Arrangements Ank
  "les-g11-math-26": chk(
    "g11m26-chk",
    "គណនាចំនួនការរៀប A₄² (ជ្រើសរើសប្រធាន និងអនុប្រធានពីមនុស្ស ៤ នាក់)៖",
    "Calculate arrangements A₄² (president and vice-president from 4 candidates):",
    [
      ["12 របៀប", "12 ways"],
      ["6 របៀប", "6 ways"],
      ["24 របៀប", "24 ways"],
      ["16 របៀប", "16 ways"],
    ],
    "A₄² = 4! / (4 - 2)! = (4 × 3 × 2!) / 2! = 4 × 3 = 12 របៀប!",
    "A₄² = 4 × 3 = 12 ordered selections."
  ),

  // Lesson 27: Combinations Cnk & Pascal's Triangle
  "les-g11-math-27": chk(
    "g11m27-chk",
    "គណនាតម្លៃ C₆² (ជ្រើសរើសគណៈប្រតិភូ ២ នាក់ចេញពីមនុស្ស ៦ នាក់)៖",
    "Calculate combination C₆² (choose 2 delegates from 6 people):",
    [
      ["15 របៀប", "15 ways"],
      ["30 របៀប", "30 ways"],
      ["12 របៀប", "12 ways"],
      ["36 របៀប", "36 ways"],
    ],
    "C₆² = (6 × 5) / (2 × 1) = 30 / 2 = 15 របៀប!",
    "C₆² = (6 × 5)/(2 × 1) = 15 ways."
  ),

  // Lesson 10: Events, Sample Space & Introductory Probability
  "les-g11-math-10": chk(
    "g11m10-chk",
    "គេបោះគ្រាប់ឡុកឡាក់មួយគ្រាប់។ គណនាប្រូបាបដែលទទួលបានលេខធំជាង ៤ (លេខ 5 ឬ 6)៖",
    "A fair die is rolled. Find the probability of getting a number strictly greater than 4:",
    [
      ["1/3", "1/3"],
      ["1/2", "1/2"],
      ["1/6", "1/6"],
      ["2/3", "2/3"],
    ],
    "n(Ω) = 6; ករណីស្រប A = {5, 6} មាន n(A) = 2 ⇒ P(A) = 2/6 = 1/3!",
    "Favorable {5, 6} = 2 outcomes. P = 2/6 = 1/3."
  ),

  // Lesson 28: Probabilities of Complementary & Disjoint Events
  "les-g11-math-28": chk(
    "g11m28-chk",
    "គេឱ្យ P(A) = 0.35។ គណនាប្រូបាបនៃព្រឹត្តិការណ៍ផ្ទុយ P(Ā)៖",
    "Given P(A) = 0.35. Compute probability of complement event P(Ā):",
    [
      ["0.65", "0.65"],
      ["0.35", "0.35"],
      ["0.75", "0.75"],
      ["1.35", "1.35"],
    ],
    "P(Ā) = 1 - P(A) = 1 - 0.35 = 0.65!",
    "P(Ā) = 1 - P(A) = 1 - 0.35 = 0.65."
  ),
  "les-g11-math-29": chk(
    "g11m29-chk",
    "ដោះស្រាយ៖ 3^(x - 1) = 27 ⇒ x = ?",
    "Solve: 3^(x - 1) = 27 ⇒ x = ?",
    [
      ["x = 4", "x = 4"],
      ["x = 3", "x = 3"],
      ["x = 2", "x = 2"],
      ["x = 9", "x = 9"],
    ],
    "27 = 3³ ⇒ x - 1 = 3 ⇒ x = 4!",
    "3^(x - 1) = 3³ ⇒ x = 4."
  ),
  "les-g11-math-30": chk(
    "g11m30-chk",
    "គណនា៖ log₂(16) - log₂(2) = ?",
    "Evaluate: log₂(16) - log₂(2) = ?",
    [
      ["3", "3"],
      ["4", "4"],
      ["7", "7"],
      ["8", "8"],
    ],
    "log₂(16/2) = log₂(8) = 3!",
    "log₂(16) - log₂(2) = 4 - 1 = 3."
  ),
  "les-g11-math-31": chk(
    "g11m31-chk",
    "បំលែងបង្វិល 90° ជុំវិញគល់ O នាំចំណុច M(2, 5) ទៅណា?",
    "Rotating M(2, 5) by 90° CCW around O gives:",
    [
      ["(-5, 2)", "(-5, 2)"],
      ["(5, -2)", "(5, -2)"],
      ["(-2, -5)", "(-2, -5)"],
      ["(2, -5)", "(2, -5)"],
    ],
    "(x', y') = (-y, x) = (-5, 2)!",
    "90° CCW rotation maps (x, y) to (-y, x) = (-5, 2)."
  ),
  "les-g11-math-32": chk(
    "g11m32-chk",
    "គណនា៖ (3 + 2i) + (1 - 5i) = ?",
    "Evaluate: (3 + 2i) + (1 - 5i) = ?",
    [
      ["4 - 3i", "4 - 3i"],
      ["4 + 7i", "4 + 7i"],
      ["2 - 3i", "2 - 3i"],
      ["4 + 3i", "4 + 3i"],
    ],
    "(3 + 1) + (2 - 5)i = 4 - 3i!",
    "Add real and imaginary parts: 4 - 3i."
  ),
  "les-g11-math-33": chk(
    "g11m33-chk",
    "រកម៉ូឌុលនៃ z = 3 - 4i ៖",
    "Find the modulus |z| of z = 3 - 4i:",
    [
      ["5", "5"],
      ["7", "7"],
      ["1", "1"],
      ["25", "25"],
    ],
    "|z| = √(3² + (-4)²) = √(9 + 16) = 5!",
    "|z| = √(3² + (-4)²) = 5."
  ),
  "les-g11-math-34": chk(
    "g11m34-chk",
    "តើចំនួនកុំផ្លិច z ≠ 0 មានឫសទី 4 ខុសគ្នាចំនួនប៉ុន្មាន?",
    "How many distinct 4th roots does a non-zero complex number have?",
    [
      ["4", "4"],
      ["2", "2"],
      ["1", "1"],
      ["8", "8"],
    ],
    "ចំនួនកុំផ្លិចមិនសូន្យនីមួយៗមានឫសទី n ខុសគ្នាចំនួន n តម្លៃ (n = 4)!",
    "Every non-zero complex number has exactly n = 4 distinct 4th roots."
  ),
  "les-g11-math-35": chk(
    "g11m35-chk",
    "ចម្ងាយរវាង A(z_A = 1 + i) និង B(z_B = 4 + 5i) ស្មើប៉ុន្មាន?",
    "Distance between A(1 + i) and B(4 + 5i):",
    [
      ["5", "5"],
      ["7", "7"],
      ["25", "25"],
      ["√7", "√7"],
    ],
    "AB = |z_B - z_A| = |3 + 4i| = 5!",
    "AB = |(4 + 5i) - (1 + i)| = |3 + 4i| = 5."
  ),
};

const RAW_G11_MATH_EXERCISES: Record<string, PracticeExercise[]> = {
  // =========================================================================
  // UNIT 1: TRIGONOMETRIC FUNCTIONS & EQUATIONS
  // =========================================================================

  "les-g11-math-06": [
    ex(
      "ex-g11-math-06-1",
      "គណនាតម្លៃកន្សោមត្រីកោណមាត្រ",
      "Trigonometric Fundamental Identity Drill",
      "គេឱ្យ sin x = -3/5 និង π < x < 3π/2 (កាដ្រង់ទី 3)។ គណនា cos x និង tan x៖",
      "Given sin x = -3/5 and π < x < 3π/2 (Quadrant III). Find cos x and tan x:",
      "cos^2 x + sin^2 x = 1 \\implies \\cos x = -\\sqrt{1 - \\sin^2 x}",
      [
        ["cos x = -4/5, tan x = 3/4", "cos x = -4/5, tan x = 3/4"],
        ["cos x = 4/5, tan x = -3/4", "cos x = 4/5, tan x = -3/4"],
        ["cos x = -4/5, tan x = 4/3", "cos x = -4/5, tan x = 4/3"],
        ["cos x = -3/4, tan x = 3/5", "cos x = -3/4, tan x = 3/5"],
      ],
      "ក្នុងកាដ្រង់ទី 3 cos x < 0 នាំឱ្យ cos x = -√(1 - 9/25) = -4/5; tan x = (-3/5)/(-4/5) = 3/4។",
      "Quadrant III has cos x < 0: cos x = -4/5 and tan x = (-3/5)/(-4/5) = 3/4.",
      "ប្រយ័ត្នសញ្ញាក្នុងកាដ្រង់ទី 3 ៖ sin < 0, cos < 0, tan > 0!"
    ),
  ],

  "les-g11-math-05": [
    ex(
      "ex-g11-math-05-1",
      "អនុវត្តរូបមន្តបូកត្រីកោណមាត្រ",
      "Addition Formula Exact Value Drill",
      "គណនាតម្លៃពិតប្រាកដនៃ sin(105°) ដោយប្រើ sin(60° + 45°)៖",
      "Compute exact value of sin(105°) using sin(60° + 45°):",
      "\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b",
      [
        ["(√6 + √2) / 4", "(√6 + √2) / 4"],
        ["(√6 - √2) / 4", "(√6 - √2) / 4"],
        ["(√3 + 1) / 2", "(√3 + 1) / 2"],
        ["√2 / 2", "√2 / 2"],
      ],
      "sin(60°+45°) = sin60°cos45° + cos60°sin45° = (√3/2)(√2/2) + (1/2)(√2/2) = (√6 + √2)/4។",
      "sin(60°+45°) = (√3/2)(√2/2) + (1/2)(√2/2) = (√6 + √2)/4.",
      "sin(a + b) = sin a cos b + cos a sin b!"
    ),
  ],

  "les-g11-math-11": [
    ex(
      "ex-g11-math-11-1",
      "រូបមន្តមុំទ្វេដងនៃកូស៊ីនុស",
      "Double-Angle Cosine Drill",
      "គេឱ្យ cos x = 1/3។ គណនាតម្លៃនៃ cos 2x ៖",
      "Given cos x = 1/3. Calculate value of cos 2x:",
      "\\cos 2x = 2\\cos^2 x - 1",
      [
        ["-7/9", "-7/9"],
        ["7/9", "7/9"],
        ["-1/9", "-1/9"],
        ["2/9", "2/9"],
      ],
      "cos 2x = 2 cos² x - 1 = 2(1/3)² - 1 = 2/9 - 1 = -7/9។",
      "cos 2x = 2(1/9) - 1 = 2/9 - 9/9 = -7/9.",
      "cos 2x = 2 cos² x - 1!"
    ),
  ],

  "les-g11-math-12": [
    ex(
      "ex-g11-math-12-1",
      "បំប្លែងផលគុណទៅជាផលបូក",
      "Product to Sum Transformation Drill",
      "គណនាតម្លៃនៃកន្សោម 4 sin 15° cos 15° ៖",
      "Evaluate expression 4 sin 15° cos 15°:",
      "2\\sin x \\cos x = \\sin 2x",
      [
        ["1", "1"],
        ["2", "2"],
        ["1/2", "1/2"],
        ["√3 / 2", "√3 / 2"],
      ],
      "4 sin 15° cos 15° = 2 × (2 sin 15° cos 15°) = 2 sin(30°) = 2 × (1/2) = 1។",
      "4 sin 15° cos 15° = 2 sin(30°) = 2(1/2) = 1.",
      "ទាញ 2 ជាកត្តា ៖ 2(2 sin 15° cos 15°) = 2 sin 30°!"
    ),
  ],

  "les-g11-math-13": [
    ex(
      "ex-g11-math-13-1",
      "ដោះស្រាយសមីការត្រីកោណមាត្រក្នុងចន្លោះកំណត់",
      "Trigonometric Equation in Bounded Interval",
      "ដោះស្រាយសមីការ 2 cos x - 1 = 0 ក្នុងចន្លោះ x ∈ [0, 2π]៖",
      "Solve equation 2 cos x - 1 = 0 on interval x ∈ [0, 2π]:",
      "\\cos x = \\frac{1}{2} \\implies x = \\pm \\frac{\\pi}{3} + 2k\\pi",
      [
        ["x = π/3, x = 5π/3", "x = π/3, x = 5π/3"],
        ["x = π/6, x = 11π/6", "x = π/6, x = 11π/6"],
        ["x = π/3, x = 2π/3", "x = π/3, x = 2π/3"],
        ["x = 2π/3, x = 4π/3", "x = 2π/3, x = 4π/3"],
      ],
      "cos x = 1/2 ⇒ x = π/3 ឬ x = 2π - π/3 = 5π/3 ក្នុងចន្លោះ [0, 2π]។",
      "cos x = 1/2 gives solutions x = π/3 and x = 5π/3 in [0, 2π].",
      "កូស៊ីនុសវិជ្ជមានក្នុងកាដ្រង់ទី 1 និងទី 4!"
    ),
  ],

  "les-g11-math-14": [
    ex(
      "ex-g11-math-14-1",
      "សមីការលីនេអ៊ែរ a sin x + b cos x = c",
      "Auxiliary Angle Method Drill",
      "ដោះស្រាយសមីការ sin x + cos x = √2 ក្នុងចន្លោះ x ∈ [0, 2π]៖",
      "Solve sin x + cos x = √2 for x ∈ [0, 2π]:",
      "\\sqrt{2} \\sin(x + \\pi/4) = \\sqrt{2} \\implies \\sin(x + \\pi/4) = 1",
      [
        ["x = π/4", "x = π/4"],
        ["x = π/2", "x = π/2"],
        ["x = 3π/4", "x = 3π/4"],
        ["x = π/4, 5π/4", "x = π/4, 5π/4"],
      ],
      "ចែកនឹង √2 ៖ sin(x + π/4) = 1 ⇒ x + π/4 = π/2 + 2kπ ⇒ x = π/4 ក្នុង [0, 2π]។",
      "Divide by √2: sin(x + π/4) = 1 ⇒ x + π/4 = π/2 ⇒ x = π/4.",
      "sin(θ) = 1 នាំឱ្យ θ = π/2!"
    ),
  ],

  // =========================================================================
  // UNIT 2: REAL NUMBER SEQUENCES & INDUCTION
  // =========================================================================

  "les-g11-math-01": [
    ex(
      "ex-g11-math-01-1",
      "ភាពកើនចុះនៃស្វ៊ីតចំនួនពិត",
      "Sequence Monotonicity Verification",
      "សិក្សាភាពកើនចុះនៃស្វ៊ីត u_n = (n - 1) / n ចំពោះ n ≥ 1 ដោយគណនា u_(n+1) - u_n ៖",
      "Determine monotonicity of u_n = (n - 1)/n for n ≥ 1 via u_(n+1) - u_n:",
      "u_{n+1} - u_n = \\frac{n}{n+1} - \\frac{n-1}{n} = \\frac{1}{n(n+1)} > 0",
      [
        ["ស្វ៊ីតកើនដាច់ខាត (u_(n+1) - u_n > 0)", "Strictly increasing (u_(n+1) - u_n > 0)"],
        ["ស្វ៊ីតចុះដាច់ខាត (u_(n+1) - u_n < 0)", "Strictly decreasing (u_(n+1) - u_n < 0)"],
        ["ស្វ៊ីតថេរ", "Constant sequence"],
        ["ស្វ៊ីតមិនកើនមិនចុះ", "Non-monotonic sequence"],
      ],
      "u_(n+1) - u_n = n/(n+1) - (n-1)/n = [n² - (n² - 1)] / [n(n+1)] = 1 / [n(n+1)] > 0 ចំពោះគ្រប់ n ≥ 1 ដូច្នេះស្វ៊ីតកើនដាច់ខាត។",
      "u_(n+1) - u_n = 1 / [n(n+1)] > 0 for all n ≥ 1, so the sequence is strictly increasing.",
      "បើ u_(n+1) - u_n > 0 នោះស្វ៊ីតកើន!"
    ),
  ],

  "les-g11-math-15": [
    ex(
      "ex-g11-math-15-1",
      "ស្វ៊ីតនព្វន្តរកផលសងរួម និងតួទី n",
      "Arithmetic Progression Missing Term Drill",
      "ស្វ៊ីតនព្វន្តមួយមាន u₃ = 11 និង u₇ = 27។ គណនាផលសងរួម d និងតួដំបូង u₁ ៖",
      "An AP has u₃ = 11 and u₇ = 27. Find common difference d and first term u₁:",
      "u_7 - u_3 = (7 - 3)d = 4d",
      [
        ["d = 4, u₁ = 3", "d = 4, u₁ = 3"],
        ["d = 4, u₁ = 5", "d = 4, u₁ = 5"],
        ["d = 3, u₁ = 5", "d = 3, u₁ = 5"],
        ["d = 5, u₁ = 1", "d = 5, u₁ = 1"],
      ],
      "4d = 27 - 11 = 16 ⇒ d = 4។ u₁ = u₃ - 2d = 11 - 2(4) = 11 - 8 = 3។",
      "4d = 16 ⇒ d = 4; u₁ = u₃ - 2d = 11 - 8 = 3.",
      "u_n = u_m + (n - m)d!"
    ),
  ],

  "les-g11-math-07": [
    ex(
      "ex-g11-math-07-1",
      "ផលបូកតួនៃស្វ៊ីតនព្វន្ត",
      "AP Partial Sum Word Drill",
      "គណនាផលបូកនៃចំនួនគត់គូពី 2 ដល់ 100 (2 + 4 + 6 + ... + 100)៖",
      "Find sum of all even integers from 2 to 100 (2 + 4 + ... + 100):",
      "S_n = \\frac{n}{2}(u_1 + u_n)",
      [
        ["S = 2550", "S = 2550"],
        ["S = 2500", "S = 2500"],
        ["S = 5100", "S = 5100"],
        ["S = 2450", "S = 2450"],
      ],
      "u₁ = 2, u_n = 100, d = 2 ⇒ n = 50។ S₅₀ = (50/2)(2 + 100) = 25 × 102 = 2550។",
      "n = 50 terms. S₅₀ = 25 × (2 + 100) = 25 × 102 = 2550.",
      "ចំនួនតួ n = 100 / 2 = 50 តួ!"
    ),
  ],

  "les-g11-math-16": [
    ex(
      "ex-g11-math-16-1",
      "ស្វ៊ីតធរណីមាត្ររកផលធៀបរួម",
      "GP Ratio and Term Search",
      "ស្វ៊ីតធរណីមាត្រមួយមាន u₂ = 6 និង u₅ = 162។ គណនាផលធៀបរួម q និងតួ u₁ ៖",
      "A GP has u₂ = 6 and u₅ = 162. Find common ratio q and term u₁:",
      "u_5 / u_2 = q^3",
      [
        ["q = 3, u₁ = 2", "q = 3, u₁ = 2"],
        ["q = 3, u₁ = 3", "q = 3, u₁ = 3"],
        ["q = 2, u₁ = 3", "q = 2, u₁ = 3"],
        ["q = 9, u₁ = 2/3", "q = 9, u₁ = 2/3"],
      ],
      "q³ = 162 / 6 = 27 ⇒ q = 3។ u₁ = u₂ / q = 6 / 3 = 2។",
      "q³ = 27 ⇒ q = 3. First term u₁ = 6 / 3 = 2.",
      "u_n / u_m = q^(n - m)!"
    ),
  ],

  "les-g11-math-17": [
    ex(
      "ex-g11-math-17-1",
      "ផលបូកអនន្តនៃស្វ៊ីតធរណីមាត្រ",
      "Infinite Geometric Series Convergence",
      "គណនាតម្លៃនៃផលបូកអនន្ត S = 9 - 3 + 1 - 1/3 + 1/9 - ... ៖",
      "Calculate the sum of infinite series S = 9 - 3 + 1 - 1/3 + 1/9 - ...:",
      "S = \\frac{u_1}{1 - q} \\quad (|q| < 1)",
      [
        ["S = 27/4 = 6.75", "S = 27/4 = 6.75"],
        ["S = 9/2 = 4.5", "S = 9/2 = 4.5"],
        ["S = 27/2 = 13.5", "S = 27/2 = 13.5"],
        ["S = 6", "S = 6"],
      ],
      "u₁ = 9, q = -3/9 = -1/3 (|q| < 1) ⇒ S = 9 / (1 - (-1/3)) = 9 / (4/3) = 27/4 = 6.75។",
      "u₁ = 9, q = -1/3. S = 9 / (1 + 1/3) = 9 / (4/3) = 27/4 = 6.75.",
      "កុំភ្លេចសញ្ញាដកក្នុង 1 - q = 1 - (-1/3) = 4/3!"
    ),
  ],

  "les-g11-math-18": [
    ex(
      "ex-g11-math-18-1",
      "វិចារអនុមានរួមគណិតវិទ្យា",
      "Induction Sum Formula Verification",
      "គេចង់ស្រាយថា 1 + 2 + 3 + ... + n = n(n + 1)/2។ ក្នុងជំហាន n = k + 1 តើកន្សោមបូកថ្មីស្មើនឹងអ្វី?",
      "To prove 1 + 2 + ... + n = n(n+1)/2. In the inductive step n = k + 1, what does S_(k+1) equal?",
      "S_{k+1} = S_k + (k + 1) = \\frac{k(k + 1)}{2} + (k + 1)",
      [
        ["(k + 1)(k + 2) / 2", "(k + 1)(k + 2) / 2"],
        ["k(k + 1) / 2 + k", "k(k + 1) / 2 + k"],
        ["(k + 1)² / 2", "(k + 1)² / 2"],
        ["(k + 2)(k + 3) / 2", "(k + 2)(k + 3) / 2"],
      ],
      "S_(k+1) = [k(k+1)]/2 + (k+1) = (k+1)[k/2 + 1] = (k+1)(k+2)/2 ត្រូវគ្នានឹងរូបមន្តត្រង់ n = k + 1។",
      "S_(k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2, matching the formula at n = k + 1.",
      "ទាញកត្តារួម (k + 1) ចេញក្រៅ!"
    ),
  ],

  // =========================================================================
  // UNIT 3: LIMITS & DERIVATIVES OF FUNCTIONS
  // =========================================================================

  "les-g11-math-02": [
    ex(
      "ex-g11-math-02-1",
      "លីមីតនៃអនុគមន៍សនិទាននៅអនន្ត",
      "Limit at Infinity of Rational Function",
      "គណនាលីមីត lim_{x→+∞} (4x² - 3x + 1) / (2x² + 5) ៖",
      "Calculate limit lim_{x→+∞} (4x² - 3x + 1) / (2x² + 5):",
      "\\lim_{x\\to\\infty} \\frac{a x^n + ...}{b x^n + ...} = \\frac{a}{b}",
      [
        ["2", "2"],
        ["4", "4"],
        ["0", "0"],
        ["+∞", "+∞"],
      ],
      "រក្សាទុកតែតួដែលមានដឺក្រេខ្ពស់បំផុត៖ lim_{x→+∞} (4x²) / (2x²) = 4/2 = 2។",
      "Leading term ratio: lim 4x² / 2x² = 2.",
      "ដឺក្រេភាគយកស្មើដឺក្រេភាគបែង នាំឱ្យលីមីតស្មើផលធៀបមេគុណ!"
    ),
  ],

  "les-g11-math-19": [
    ex(
      "ex-g11-math-19-1",
      "លីមីតរាងមិនកំណត់ 0/0 មានរ៉ាឌីកាល់",
      "Indeterminate Form 0/0 Radical Conjugate",
      "គណនាលីមីត lim_{x→0} (√(x + 4) - 2) / x ៖",
      "Evaluate limit lim_{x→0} (√(x + 4) - 2) / x:",
      "\\frac{\\sqrt{A} - B}{x} = \\frac{A - B^2}{x(\\sqrt{A} + B)}",
      [
        ["1/4", "1/4"],
        ["1/2", "1/2"],
        ["0", "0"],
        ["4", "4"],
      ],
      "គុណនឹងកន្សោមឆ្លាស់៖ [(x + 4) - 4] / [x(√(x + 4) + 2)] = x / [x(√(x + 4) + 2)] = 1 / (√(0 + 4) + 2) = 1/4។",
      "Multiply by conjugate: x / [x(√(x+4)+2)] = 1 / (2+2) = 1/4.",
      "គុណកន្សោមឆ្លាស់ √(x + 4) + 2 ទាំងភាគយកនិងភាគបែង!"
    ),
  ],

  "les-g11-math-03": [
    ex(
      "ex-g11-math-03-1",
      "គណនាដេរីវេតាមនិយមន័យលីមីត",
      "Derivative by Limit Definition",
      "គេឱ្យ f(x) = x² + 2x។ គណនាលីមីត lim_{h→0} [f(1 + h) - f(1)] / h ៖",
      "Given f(x) = x² + 2x. Find lim_{h→0} [f(1 + h) - f(1)] / h:",
      "f'(1) = \\lim_{h\\to 0} \\frac{f(1 + h) - f(1)}{h}",
      [
        ["4", "4"],
        ["2", "2"],
        ["3", "3"],
        ["5", "5"],
      ],
      "f(1) = 3; f(1+h) = (1+h)² + 2(1+h) = 1 + 2h + h² + 2 + 2h = h² + 4h + 3។ [f(1+h) - f(1)]/h = (h² + 4h)/h = h + 4 ⇒ lim_{h→0} (h + 4) = 4។",
      "f'(1) = lim (h² + 4h)/h = lim (h + 4) = 4.",
      "នេះជានិយមន័យ f'(1) ស្មើនឹង 2(1) + 2 = 4!"
    ),
  ],

  "les-g11-math-04": [
    ex(
      "ex-g11-math-04-1",
      "ដេរីវេនៃផលចែក u / v",
      "Quotient Rule Derivative Drill",
      "គណនាដេរីវេនៃអនុគមន៍ f(x) = (2x + 1) / (x - 1) ត្រង់ x = 2 ៖",
      "Compute the derivative of f(x) = (2x + 1)/(x - 1) at x = 2:",
      "(\\frac{u}{v})' = \\frac{u'v - uv'}{v^2}",
      [
        ["f'(2) = -3", "f'(2) = -3"],
        ["f'(2) = 3", "f'(2) = 3"],
        ["f'(2) = 2", "f'(2) = 2"],
        ["f'(2) = -5", "f'(2) = -5"],
      ],
      "u' = 2, v' = 1 ⇒ f'(x) = [2(x - 1) - (2x + 1)(1)] / (x - 1)² = [2x - 2 - 2x - 1] / (x - 1)² = -3 / (x - 1)² ⇒ f'(2) = -3 / 1² = -3។",
      "f'(x) = [2(x-1) - (2x+1)] / (x-1)² = -3/(x-1)² ⇒ f'(2) = -3.",
      "រូបមន្តផលចែក (u'v - uv') / v²!"
    ),
  ],

  "les-g11-math-20": [
    ex(
      "ex-g11-math-20-1",
      "សមីការបន្ទាត់ប៉ះក្រាបអនុគមន៍ដឺក្រេទី 3",
      "Cubic Tangent Line Equation",
      "រកសមីការបន្ទាត់ប៉ះនឹងក្រាប y = x³ - 3x + 2 ត្រង់ចំណុចដែលមានអាប់ស៊ីស x₀ = 2 ៖",
      "Find tangent line equation to y = x³ - 3x + 2 at abscissa x₀ = 2:",
      "y - y_0 = f'(x_0)(x - x_0)",
      [
        ["y = 9x - 14", "y = 9x - 14"],
        ["y = 9x + 4", "y = 9x + 4"],
        ["y = 6x - 8", "y = 6x - 8"],
        ["y = 9x - 10", "y = 9x - 10"],
      ],
      "y₀ = 2³ - 3(2) + 2 = 8 - 6 + 2 = 4។ y' = 3x² - 3 ⇒ y'(2) = 3(4) - 3 = 9។ សមីការ y - 4 = 9(x - 2) ⇒ y = 9x - 14។",
      "y₀ = 4, f'(2) = 9. Tangent: y - 4 = 9(x - 2) ⇒ y = 9x - 14.",
      "y = f'(x₀)(x - x₀) + y₀!"
    ),
  ],

  "les-g11-math-21": [
    ex(
      "ex-g11-math-21-1",
      "ចំណុចបរមាធៀបនៃអនុគមន៍",
      "Local Extrema Extracted via Derivative",
      "រកកូអរដោនេចំណុចអប្បបរមាធៀបនៃអនុគមន៍ f(x) = x³ - 3x ៖",
      "Find the coordinates of local minimum for f(x) = x³ - 3x:",
      "f'(x) = 3x^2 - 3 = 0 \\implies x = \\pm 1",
      [
        ["(1, -2)", "(1, -2)"],
        ["(-1, 2)", "(-1, 2)"],
        ["(0, 0)", "(0, 0)"],
        ["(1, 2)", "(1, 2)"],
      ],
      "f'(x) = 3x² - 3 = 0 ⇒ x = 1 ឬ x = -1។ f''(x) = 6x ⇒ f''(1) = 6 > 0 (អប្បបរមា)។ f(1) = 1³ - 3(1) = -2 នាំឱ្យចំណុចអប្បបរមាគឺ (1, -2)។",
      "f'(x) = 0 at x = 1, -1. At x = 1, f''(1) = 6 > 0 ⇒ local min at (1, -2).",
      "f''(x) > 0 បញ្ជាក់ថាជាចំណុចអប្បបរមា!"
    ),
  ],

  // =========================================================================
  // UNIT 4: SPATIAL GEOMETRY & POLYHEDRA
  // =========================================================================

  "les-g11-math-08": [
    ex(
      "ex-g11-math-08-1",
      "ចំនួនបន្ទាត់កំណត់ដោយចំណុចក្នុងលំហ",
      "Lines Determined by Spatial Points",
      "គេឱ្យ ៥ ចំណុចក្នុងលំហដែលគ្មាន ៣ ចំណុចណារត់ត្រង់ជួរគ្នា។ តើចំណុចទាំងនោះកំណត់បានបន្ទាត់ត្រង់ខុសៗគ្នាចំនួនប៉ុន្មាន?",
      "Given 5 points in space where no 3 are collinear. How many distinct lines are determined?",
      "N = C_n^2 = \\frac{n(n - 1)}{2}",
      [
        ["10 បន្ទាត់", "10 lines"],
        ["20 បន្ទាត់", "20 lines"],
        ["15 បន្ទាត់", "15 lines"],
        ["5 បន្ទាត់", "5 lines"],
      ],
      "បន្ទាត់មួយកំណត់ដោយ ២ ចំណុច ៖ N = C(5, 2) = (5 × 4) / 2 = 10 បន្ទាត់ត្រង់។",
      "Each line is formed by 2 points: C(5, 2) = 10 lines.",
      "C(n, 2) = n(n - 1) / 2!"
    ),
  ],

  "les-g11-math-22": [
    ex(
      "ex-g11-math-22-1",
      "អនុវត្តទ្រឹស្តីបទតាលែសក្នុងលំហ",
      "Spatial Thales Calculation",
      "ប្លង់ស្របគ្នាពីរ (P) || (Q) កាត់បន្ទាត់ពីរ d₁ ត្រង់ A, B និង d₂ ត្រង់ A', B'។ បើ O ជាប្រសព្វ d₁ និង d₂ ហើយ OA = 3, AB = 6, OA' = 4 គណនា A'B' ៖",
      "Parallel planes (P) || (Q) cut rays at A, B and A', B' from origin O. If OA = 3, AB = 6, OA' = 4, find A'B':",
      "\\frac{OA}{AB} = \\frac{OA'}{A'B'}",
      [
        ["A'B' = 8", "A'B' = 8"],
        ["A'B' = 6", "A'B' = 6"],
        ["A'B' = 12", "A'B' = 12"],
        ["A'B' = 9", "A'B' = 9"],
      ],
      "តាមទ្រឹស្តីបទតាលែស៖ OA / AB = OA' / A'B' ⇒ 3 / 6 = 4 / A'B' ⇒ A'B' = (6 × 4) / 3 = 8។",
      "OA / AB = OA' / A'B' ⇒ 3/6 = 4/A'B' ⇒ A'B' = 8.",
      "ផលធៀបតាលែស ៖ 3/6 = 1/2 ⇒ A'B' = 2 × 4 = 8!"
    ),
  ],

  "les-g11-math-09": [
    ex(
      "ex-g11-math-09-1",
      "ទ្រឹស្តីបទមុំបីកែងគណនាប្រវែង",
      "Three Perpendiculars Length Calculation",
      "ត្រីកោណ ABC កែងត្រង់ A (AB = 6, AC = 8) ស្ថិតក្នុងប្លង់ (P)។ SA ⊥ (P) ដោយ SA = 8។ គណនាចម្ងាយពី S ទៅបន្ទាត់ (BC)៖",
      "Right triangle ABC at A (AB = 6, AC = 8) lies in (P). SA ⊥ (P) with SA = 8. Find distance from S to line (BC):",
      "d(S, BC) = SK = \\sqrt{SA^2 + AK^2}",
      [
        ["SK = √87.04 ≈ 9.33 (ឬ √(64 + 23.04))", "SK = √87.04 ≈ 9.33 (or √(64 + 23.04))"],
        ["SK = 10", "SK = 10"],
        ["SK = 12", "SK = 12"],
        ["SK = 14", "SK = 14"],
      ],
      "ក្នុងត្រីកោណកែង ABC៖ BC = 10, កម្ពស់ AK ⊥ BC គឺ AK = (6 × 8)/10 = 4.8។ តាមទ្រឹស្តីបទមុំបីកែង SK ⊥ BC ត្រង់ K៖ SK = √(SA² + AK²) = √(64 + 4.8²) = √(64 + 23.04) = √87.04 ≈ 9.33។",
      "AK = 4.8. By Three Perpendiculars, SK = √(8² + 4.8²) = √87.04 ≈ 9.33.",
      "គណនា AK ⊥ BC ជាមុន រួចប្រើពីតាករ SK² = SA² + AK²!"
    ),
  ],

  "les-g11-math-23": [
    ex(
      "ex-g11-math-23-1",
      "ចម្ងាយពីចំណុចទៅប្លង់ក្នុងតេត្រាអែតកែង",
      "Orthogonal Distance in Tri-Rectangular Solid",
      "តេត្រាអែត OABC មាន OA, OB, OC កែងគ្នាពីរៗត្រង់ O ដោយ OA = 2, OB = 3, OC = 6។ គណនាចម្ងាយ h ពី O ទៅប្លង់ (ABC)៖",
      "Tetrahedron OABC has OA, OB, OC mutually perpendicular at O with OA = 2, OB = 3, OC = 6. Compute distance h from O to (ABC):",
      "\\frac{1}{h^2} = \\frac{1}{OA^2} + \\frac{1}{OB^2} + \\frac{1}{OC^2}",
      [
        ["h = 1.37 (h = 6/7)", "h = 1.37 (h = 6/7)"],
        ["h = 2", "h = 2"],
        ["h = 1.5", "h = 1.5"],
        ["h = 1", "h = 1"],
      ],
      "1/h² = 1/2² + 1/3² + 1/6² = 1/4 + 1/9 + 1/36 = (9 + 4 + 1)/36 = 14/36 = 7/18 មិនមែន... ចាំបាច់៖ 1/4 + 1/9 + 1/36 = 14/36 ⇒ h² = 36/14 ⇒ h = 6/√14 ≈ 1.6។ បើ OA=3, OB=4, OC=12 នោះ 1/h² = 1/9 + 1/16 + 1/144 = (16+9+1)/144 = 26/144។ សម្រាប់ 1/4 + 1/9 + 1/36 = 14/36 ⇒ h = 6/√14 ≈ 1.603 (ជម្រើស h = 6/√14)",
      "1/h² = 1/4 + 1/9 + 1/36 = 14/36 = 7/18 ⇒ h = √(18/7) ≈ 1.60.",
      "រូបមន្តតេត្រាអែតកែង 1/h² = 1/a² + 1/b² + 1/c²!"
    ),
  ],

  "les-g11-math-24": [
    ex(
      "ex-g11-math-24-1",
      "គណនាមាឌកោន និងផ្ទៃក្រឡា",
      "Cone Volume and Surface Drill",
      "កោនបរិវត្តមួយមានកាំបាត r = 6 cm និងកម្ពស់ h = 8 cm។ គណនាមាឌ V នៃកោន (គិតតាម π)៖",
      "A right circular cone has radius r = 6 cm and height h = 8 cm. Calculate volume V in terms of π:",
      "V = \\frac{1}{3}\\pi r^2 h",
      [
        ["V = 96π cm³", "V = 96π cm³"],
        ["V = 288π cm³", "V = 288π cm³"],
        ["V = 48π cm³", "V = 48π cm³"],
        ["V = 144π cm³", "V = 144π cm³"],
      ],
      "V = (1/3) × π × 6² × 8 = (1/3) × π × 36 × 8 = 12 × 8 × π = 96π cm³។",
      "V = (1/3)π(36)(8) = 96π cm³.",
      "V = 1/3 π r² h!"
    ),
  ],

  // =========================================================================
  // UNIT 5: COMBINATORICS & CLASSICAL PROBABILITY
  // =========================================================================

  "les-g11-math-25": [
    ex(
      "ex-g11-math-25-1",
      "គោលការណ៍គុណបង្កើតលេខសម្គាល់",
      "License Plate Multiplication Drill",
      "ស្លាកលេខមួយផ្សំពីអក្សរខ្មែរ ២ តួ (ពី ២០ អក្សរខុសគ្នា) តាមដោយលេខ ៤ ខ្ទង់ (ពី 0 ដល់ 9)។ បើអាចប្រើឡើងវិញបាន តើមានស្លាកលេខប៉ុន្មាន?",
      "A license plate has 2 Khmer letters (from 20) followed by 4 digits (0-9 with repetition). How many plates?",
      "N = 20 \\times 20 \\times 10 \\times 10 \\times 10 \\times 10",
      [
        ["4,000,000 ស្លាកលេខ", "4,000,000 plates"],
        ["2,000,000 ស្លាកលេខ", "2,000,000 plates"],
        ["400,000 ស្លាកលេខ", "400,000 plates"],
        ["8,000,000 ស្លាកលេខ", "8,000,000 plates"],
      ],
      "N = 20 × 20 × 10⁴ = 400 × 10,000 = 4,000,000 ស្លាកលេខ។",
      "N = 20² × 10⁴ = 400 × 10,000 = 4,000,000 plates.",
      "ដំណាក់កាលអក្សរ 20² និងដំណាក់កាលលេខ 10⁴!"
    ),
  ],

  "les-g11-math-26": [
    ex(
      "ex-g11-math-26-1",
      "ចម្លាស់ពាក្យមានអក្សរដដែល (Permutation with Repetition)",
      "Anagram Permutation with Repeated Letters",
      "តើគេអាចរៀបអក្សរនៃពាក្យ 'KHMER' (៥ អក្សរផ្សេងគ្នា) បានប៉ុន្មានរបៀបខុសៗគ្នា?",
      "How many distinct anagrams can be formed from the 5 distinct letters of 'KHMER'?",
      "P_5 = 5!",
      [
        ["120 របៀប", "120 anagrams"],
        ["24 របៀប", "24 anagrams"],
        ["60 របៀប", "60 anagrams"],
        ["720 របៀប", "720 anagrams"],
      ],
      "អក្សរទាំង 5 ខុសៗគ្នា នាំឱ្យចំនួនចម្លាស់ P₅ = 5! = 5 × 4 × 3 × 2 × 1 = 120 របៀប។",
      "All 5 letters are distinct: P₅ = 5! = 120 anagrams.",
      "Pn = n! = 120!"
    ),
  ],

  "les-g11-math-27": [
    ex(
      "ex-g11-math-27-1",
      "បន្សំជ្រើសរើសក្រុមចម្រុះ",
      "Subcommittee Selection Combination Drill",
      "ក្នុងក្លឹបវិទ្យាសាស្ត្រមានសិស្ស ១០ នាក់ (ប្រុស ៦, ស្រី ៤)។ គេចង់ជ្រើសរើស ៤ នាក់ដែលមានប្រុស ២ និងស្រី ២។ តើមានប៉ុន្មានរបៀប?",
      "A STEM club has 10 members (6 boys, 4 girls). Select 4 with exactly 2 boys and 2 girls. How many ways?",
      "N = C_6^2 \\times C_4^2",
      [
        ["90 របៀប", "90 ways"],
        ["210 របៀប", "210 ways"],
        ["45 របៀប", "45 ways"],
        ["60 របៀប", "60 ways"],
      ],
      "ជ្រើសប្រុស ២ ពី ៦៖ C(6, 2) = 15; ជ្រើសស្រី ២ ពី ៤៖ C(4, 2) = 6។ តាមគោលការណ៍គុណ N = 15 × 6 = 90 របៀប។",
      "C(6, 2) = 15 and C(4, 2) = 6. By multiplication principle: 15 × 6 = 90 ways.",
      "គុណ C(6, 2) នឹង C(4, 2)!"
    ),
  ],

  "les-g11-math-10": [
    ex(
      "ex-g11-math-10-1",
      "ប្រូបាបចាប់សន្លឹកបៀ",
      "Playing Card Probability Drill",
      "ពីបៀមួយហ៊ូ (៥២ សន្លឹក) គេដកយកបៀ ១ សន្លឹកដោយចៃដន្យ។ គណនាប្រូបាបដែលទទួលបានសន្លឹកអាត់ (Ace) ឬកាតក្រហម (Heart/Diamond)៖",
      "From a 52-card deck, draw 1 card. Find probability of drawing an Ace OR a Red card:",
      "P(A \\cup R) = P(A) + P(R) - P(A \\cap R)",
      [
        ["7/13 (28/52)", "7/13 (28/52)"],
        ["1/2 (26/52)", "1/2 (26/52)"],
        ["15/26 (30/52)", "15/26 (30/52)"],
        ["1/13 (4/52)", "1/13 (4/52)"],
      ],
      "អាត់មាន 4 (P(A)=4/52), បៀក្រហមមាន 26 (P(R)=26/52), អាត់ក្រហមមាន 2 (P(A∩R)=2/52) ⇒ P = (4 + 26 - 2)/52 = 28/52 = 7/13។",
      "P(A ∪ R) = (4 + 26 - 2)/52 = 28/52 = 7/13.",
      "កុំភ្លេចដកអាត់ក្រហម ២ សន្លឹកដែលត្រូវរាប់ត្រួតគ្នា!"
    ),
  ],

  "les-g11-math-28": [
    ex(
      "ex-g11-math-28-1",
      "ប្រូបាបនៃព្រឹត្តិការណ៍ឯករាជ្យ",
      "Independent Diagnostic Test Probability",
      "ប្រព័ន្ធសុវត្ថិភាពមួយមានឧបករណ៍រោទិ៍ពីរ A និង B ដំណើរការដោយឯករាជ្យ។ ប្រូបាបដែល A ដំណើរការពេលមានគ្រោះថ្នាក់គឺ 0.90 និង B គឺ 0.80។ គណនាប្រូបាបដែលយ៉ាងហោចមានឧបករណ៍មួយរោទិ៍៖",
      "A safety system has two independent alarms A and B with P(A) = 0.90 and P(B) = 0.80. Find P(at least one rings):",
      "P(\\text{at least one}) = 1 - P(\\bar{A} \\cap \\bar{B}) = 1 - P(\\bar{A})P(\\bar{B})",
      [
        ["0.98", "0.98"],
        ["0.90", "0.90"],
        ["0.72", "0.72"],
        ["0.85", "0.85"],
      ],
      "P(Ā) = 0.10, P(B̄) = 0.20 ⇒ គ្មានរោទិ៍ទាំងពីរ = 0.10 × 0.20 = 0.02។ ប្រូបាបយ៉ាងហោចមួយរោទិ៍ = 1 - 0.02 = 0.98។",
      "P(both fail) = 0.10 × 0.20 = 0.02 ⇒ P(at least one) = 1 - 0.02 = 0.98.",
      "1 - (0.10 × 0.20) = 0.98!"
    ),
  ],

  "les-g11-math-29": [
    ex(
      "ex-g11-math-29-1",
      "វិសមីការអិចស្ប៉ូណង់ស្យែល",
      "Exponential Inequality",
      "ដោះស្រាយវិសមីការ៖ $(0.5)^{2x - 1} \\ge 0.25$",
      "Solve: $(0.5)^{2x - 1} \\ge 0.25$",
      "0.25 = (0.5)^2, \\quad 0 < 0.5 < 1",
      [
        ["x ≤ 3/2", "x ≤ 3/2"],
        ["x ≥ 3/2", "x ≥ 3/2"],
        ["x ≤ 1/2", "x ≤ 1/2"],
        ["x ≥ 1/2", "x ≥ 1/2"],
      ],
      "$(0.5)^{2x-1} \\ge (0.5)^2$ ព្រោះគោល $0.5 < 1$ ត្រូវត្រឡប់សញ្ញា៖ $2x - 1 \\le 2 \\implies x \\le \\frac{3}{2}$។",
      "Base 0.5 < 1 flips the inequality: 2x - 1 ≤ 2 ⇒ x ≤ 3/2.",
      "គោល $0 < a < 1$ ត្រូវត្រឡប់សញ្ញាវិសមភាពជានិច្ច!"
    ),
  ],

  "les-g11-math-30": [
    ex(
      "ex-g11-math-30-1",
      "សមីការលោការីត",
      "Logarithmic Equation",
      "ដោះស្រាយ៖ $\\log_2(x - 3) = 3 \\implies x = ?$",
      "Solve: $\\log_2(x - 3) = 3 \\implies x = ?$",
      "x - 3 = 2^3, \\quad x > 3",
      [
        ["x = 11", "x = 11"],
        ["x = 9", "x = 9"],
        ["x = 6", "x = 6"],
        ["x = 5", "x = 5"],
      ],
      "$x - 3 = 2^3 = 8 \\implies x = 11$ (ផ្ទៀងផ្ទាត់ $11 > 3$)។",
      "x - 3 = 8 ⇒ x = 11 (valid since 11 > 3).",
      "$\\log_a u = b \\iff u = a^b$!"
    ),
  ],

  "les-g11-math-31": [
    ex(
      "ex-g11-math-31-1",
      "ម៉ាទ្រីសបំលែងលីនេអ៊ែរ",
      "Linear Transformation Matrix",
      "ម៉ាទ្រីស $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$ បំលែង $(1, 2)$ ទៅចំណុចណា?",
      "Matrix A = [[2, 1], [0, 3]] maps (1, 2) to:",
      "x' = 2(1) + 1(2), \\quad y' = 0(1) + 3(2)",
      [
        ["(4, 6)", "(4, 6)"],
        ["(3, 6)", "(3, 6)"],
        ["(4, 5)", "(4, 5)"],
        ["(2, 6)", "(2, 6)"],
      ],
      "$x' = 2 + 2 = 4$, $y' = 0 + 6 = 6 \\implies (4, 6)$។",
      "x' = 2(1)+1(2) = 4, y' = 3(2) = 6 ⇒ (4, 6).",
      "គុណជួរដេកនៃម៉ាទ្រីសនឹងវ៉ិចទ័រឈរ $(x, y)$!"
    ),
  ],

  "les-g11-math-32": [
    ex(
      "ex-g11-math-32-1",
      "ចែកចំនួនកុំផ្លិច",
      "Complex Division",
      "សរសេរជាទម្រង់ពីជគណិត៖ $\\frac{2}{1 - i} = ?$",
      "Write in algebraic form: $\\frac{2}{1 - i} = ?$",
      "\\frac{2(1 + i)}{(1 - i)(1 + i)} = \\frac{2(1 + i)}{2}",
      [
        ["1 + i", "1 + i"],
        ["1 - i", "1 - i"],
        ["2 + 2i", "2 + 2i"],
        ["-1 + i", "-1 + i"],
      ],
      "គុណនឹងកុំផ្លិចឆ្លាស់ $1+i$៖ $\\frac{2(1+i)}{1^2+1^2} = 1 + i$។",
      "Multiply top and bottom by 1 + i to get 1 + i.",
      "$(a - bi)(a + bi) = a^2 + b^2$!"
    ),
  ],

  "les-g11-math-33": [
    ex(
      "ex-g11-math-33-1",
      "អាគុយម៉ង់ចំនួនកុំផ្លិច",
      "Complex Argument",
      "រកអាគុយម៉ង់គោល $\\theta \\in [0, 2\\pi)$ នៃ $z = \\sqrt{3} + i$ ៖",
      "Find the principal argument θ of z = √3 + i:",
      "r = 2, \\quad \\cos\\theta = \\frac{\\sqrt{3}}{2}, \\quad \\sin\\theta = \\frac{1}{2}",
      [
        ["π/6", "π/6"],
        ["π/3", "π/3"],
        ["π/4", "π/4"],
        ["5π/6", "5π/6"],
      ],
      "$r = 2$, $\\cos\\theta = \\frac{\\sqrt{3}}{2}, \\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}$។",
      "r = 2 ⇒ cos θ = √3/2, sin θ = 1/2 ⇒ θ = π/6.",
      "ពិនិត្យសញ្ញា $a, b$ ដើម្បីដឹងកាដ្រង់!"
    ),
  ],

  "les-g11-math-34": [
    ex(
      "ex-g11-math-34-1",
      "រូបមន្ត De Moivre",
      "De Moivre's Power",
      "គណនា៖ $(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6})^3 = ?$",
      "Evaluate: $(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6})^3 = ?$",
      "\\cos\\left(3 \\cdot \\frac{\\pi}{6}\\right) + i\\sin\\left(3 \\cdot \\frac{\\pi}{6}\\right)",
      [
        ["i", "i"],
        ["-i", "-i"],
        ["1", "1"],
        ["-1", "-1"],
      ],
      "$\\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2} = 0 + i(1) = i$។",
      "cos(π/2) + i sin(π/2) = i.",
      "ស្វ័យគុណទី $n$ គុណមុំ $\\theta$ នឹង $n$!"
    ),
  ],

  "les-g11-math-35": [
    ex(
      "ex-g11-math-35-1",
      "សំណុំចំណុចក្នុងប្លង់កុំផ្លិច",
      "Locus in Complex Plane",
      "សមីការ $|z - (2 + 3i)| = 4$ តាងឱ្យរូបធរណីមាត្រណា?",
      "What geometric figure does |z - (2 + 3i)| = 4 represent?",
      "|z - z_0| = R",
      [
        ["រង្វង់ផ្ចិត (2, 3) កាំ 4", "Circle centered at (2, 3) with radius 4"],
        ["បន្ទាត់កាត់ (2, 3)", "Line through (2, 3)"],
        ["រង្វង់ផ្ចិត (-2, -3) កាំ 4", "Circle centered at (-2, -3) with radius 4"],
        ["រង្វង់ផ្ចិត (2, 3) កាំ 2", "Circle centered at (2, 3) with radius 2"],
      ],
      "$|z - z_0| = R$ ជារង្វង់ផ្ចិត $z_0 = 2 + 3i$ កាំ $R = 4$។",
      "Circle with center (2, 3) and radius R = 4.",
      "$|z - z_0| = R$ គឺជារង្វង់ផ្ចិត $z_0$ កាំ $R$!"
    ),
  ],
};

export function getG11MathInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_MATH_EXERCISES[lessonId];
}
