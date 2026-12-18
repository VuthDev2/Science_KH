import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_MATH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Sets & Logic (6)
  "les-g10-math-06": chk(
    "g10m06-chk",
    "គេឱ្យ n(A) = 20, n(B) = 15 និង n(A ∩ B) = 7។ គណនា n(A ∪ B)៖",
    "Given n(A) = 20, n(B) = 15, and n(A ∩ B) = 7. Find n(A ∪ B):",
    [
      ["28", "28"],
      ["35", "35"],
      ["42", "42"],
      ["13", "13"],
    ],
    "n(A ∪ B) = 20 + 15 − 7 = 28។",
    "n(A ∪ B) = 20 + 15 − 7 = 28."
  ),
  "les-g10-math-06-p1": chk(
    "g10m06p1-chk",
    "តាមច្បាប់ដឺម៉កង់ តើសំណុំ (A ∩ B)' ស្មើនឹងសំណុំណា?",
    "By De Morgan's Law, what set expression equals (A ∩ B)'?",
    [
      ["A' ∪ B'", "A' ∪ B'"],
      ["A' ∩ B'", "A' ∩ B'"],
      ["A \\ B", "A \\ B"],
      ["A ∪ B", "A ∪ B"],
    ],
    "សញ្ញាបំពេញប្តូរ ∩ ទៅជា ∪៖ (A ∩ B)' = A' ∪ B'។",
    "Complementation flips intersection to union: A' ∪ B'."
  ),
  "les-g10-math-06-p2": chk(
    "g10m06p2-chk",
    "ថ្នាក់មួយមាន 40 នាក់៖ 24 ចូលចិត្តគណិត 21 ចូលចិត្តគីមី និង 5 មិនចូលចិត្តទាំងពីរ។ តើប៉ុន្មាននាក់ចូលចិត្តទាំងពីរមុខ?",
    "In a class of 40, 24 like Math, 21 like Chemistry, and 5 like neither. How many like BOTH?",
    [
      ["10 នាក់", "10 students"],
      ["5 នាក់", "5 students"],
      ["15 នាក់", "15 students"],
      ["35 នាក់", "35 students"],
    ],
    "n(M ∪ C) = 40 − 5 = 35 ⇒ n(M ∩ C) = 24 + 21 − 35 = 10 នាក់។",
    "Union = 35, so overlap = 24 + 21 − 35 = 10."
  ),
  "les-g10-math-06-p3": chk(
    "g10m06p3-chk",
    "តើបដិសេធនៃសំណើ «∀x ∈ ℝ, x² ≥ 0» គឺជាសំណើណា?",
    "What is the logical negation of '∀x ∈ ℝ, x² ≥ 0'?",
    [
      ["∃x ∈ ℝ, x² < 0", "∃x ∈ ℝ, x² < 0"],
      ["∀x ∈ ℝ, x² < 0", "∀x ∈ ℝ, x² < 0"],
      ["∃x ∈ ℝ, x² ≤ 0", "∃x ∈ ℝ, x² ≤ 0"],
      ["∀x ∈ ℝ, x² ≠ 0", "∀x ∈ ℝ, x² ≠ 0"],
    ],
    "បដិសេធ «∀» ក្លាយជា «∃» ហើយ «≥» ក្លាយជា «<»។",
    "Universal ∀ flips to ∃ while ≥ negates strictly to <."
  ),
  "les-g10-math-06-p4": chk(
    "g10m06p4-chk",
    "តើសំណើប្រឆាំងពីសម្មតិកម្ម (Contrapositive) នៃ «បើ x > 3 នោះ x² > 9» គឺជាសំណើណា?",
    "What is the contrapositive of 'If x > 3, then x² > 9'?",
    [
      ["បើ x² ≤ 9 នោះ x ≤ 3", "If x² ≤ 9, then x ≤ 3"],
      ["បើ x² > 9 នោះ x > 3", "If x² > 9, then x > 3"],
      ["បើ x ≤ 3 នោះ x² ≤ 9", "If x ≤ 3, then x² ≤ 9"],
      ["x > 3 និង x² ≤ 9", "x > 3 and x² ≤ 9"],
    ],
    "Contrapositive (¬Q ⇒ ¬P) ត្រឡប់អង្គ និងបដិសេធទាំងសងខាង (x² ≤ 9 ⇒ x ≤ 3)។",
    "Reverse and negate both statements: ¬Q ⇒ ¬P."
  ),
  "les-g10-math-06-p5": chk(
    "g10m06p5-chk",
    "ក្នុងតក្កវិទ្យា តើ ¬(P ⇒ Q) សមមូលនឹងកន្សោមណា?",
    "In mathematical logic, what equals ¬(P ⇒ Q)?",
    [
      ["P ∧ ¬Q", "P ∧ ¬Q"],
      ["¬P ⇒ ¬Q", "¬P ⇒ ¬Q"],
      ["¬P ∨ Q", "¬P ∨ Q"],
      ["Q ∧ ¬P", "Q ∧ ¬P"],
    ],
    "P ⇒ Q មិនពិតលុះត្រាតែ P ពិត និង Q មិនពិត (P ∧ ¬Q)។",
    "An implication fails solely when P is True and Q is False."
  ),

  // Unit 2: Quadratics & Inequalities (7)
  "les-g10-math-11": chk(
    "g10m11-chk",
    "រកតម្លៃ m ដើម្បីឱ្យ x² − 4x + m = 0 មានឫសឌុប៖",
    "Find m so x² − 4x + m = 0 has a double root:",
    [
      ["m = 4", "m = 4"],
      ["m = 16", "m = 16"],
      ["m = -4", "m = -4"],
      ["m = 2", "m = 2"],
    ],
    "Δ = (-4)² − 4m = 0 ⇔ 16 − 4m = 0 ⇒ m = 4។",
    "Δ = 16 − 4m = 0 gives m = 4."
  ),
  "les-g10-math-11-p1": chk(
    "g10m11p1-chk",
    "ដោយប្រើលក្ខណៈមេគុណ រកឫសភ្លាមនៃ 7x² − 10x + 3 = 0៖",
    "Solve mentally via coefficient shortcut: 7x² − 10x + 3 = 0",
    [
      ["x₁ = 1, x₂ = 3/7", "x₁ = 1, x₂ = 3/7"],
      ["x₁ = -1, x₂ = -3/7", "x₁ = -1, x₂ = -3/7"],
      ["x₁ = 1, x₂ = 7/3", "x₁ = 1, x₂ = 7/3"],
      ["x₁ = 3, x₂ = 7", "x₁ = 3, x₂ = 7"],
    ],
    "ដោយ 7 − 10 + 3 = 0 (a + b + c = 0) ⇒ x₁ = 1 និង x₂ = c/a = 3/7។",
    "Since a + b + c = 0, roots are immediately 1 and c/a = 3/7."
  ),
  "les-g10-math-11-p2": chk(
    "g10m11p2-chk",
    "ដោះស្រាយសមីការរ៉ាឌីកាល់ √(x + 6) = x (ផ្ទៀងផ្ទាត់លក្ខខណ្ឌអង្គស្តាំ!)៖",
    "Solve radical equation √(x + 6) = x (check domain x ≥ 0!):",
    [
      ["x = 3 (បដិសេធ x = -2)", "x = 3 (reject x = -2)"],
      ["x = 3 និង x = -2", "x = 3 and x = -2"],
      ["x = -2", "x = -2"],
      ["គ្មានឫសពិត", "No real roots"],
    ],
    "x² − x − 6 = 0 ⇒ x = 3 ឬ x = -2; ដោយ x ≥ 0 ទទួលតែ x = 3។",
    "Squaring gives 3 and -2; enforcing x ≥ 0 leaves x = 3."
  ),
  "les-g10-math-12": chk(
    "g10m12-chk",
    "បើ x₁, x₂ ជាឫសនៃ x² − 5x + 4 = 0, គណនា x₁² + x₂²៖",
    "Given roots x₁, x₂ of x² − 5x + 4 = 0, compute x₁² + x₂²:",
    [
      ["17", "17"],
      ["25", "25"],
      ["33", "33"],
      ["9", "9"],
    ],
    "S = 5, P = 4 ⇒ x₁² + x₂² = S² − 2P = 25 − 8 = 17។",
    "S² − 2P = 25 − 8 = 17."
  ),
  "les-g10-math-12-p1": chk(
    "g10m12p1-chk",
    "រកសមីការដឺក្រេទី ២ ដែលមានឫស 2 − √3 និង 2 + √3៖",
    "Form the quadratic equation with roots 2 − √3 and 2 + √3:",
    [
      ["X² − 4X + 1 = 0", "X² − 4X + 1 = 0"],
      ["X² + 4X + 1 = 0", "X² + 4X + 1 = 0"],
      ["X² − 4X + 7 = 0", "X² − 4X + 7 = 0"],
      ["X² − 2X − 3 = 0", "X² − 2X − 3 = 0"],
    ],
    "S = 4, P = 2² − 3 = 1 ⇒ X² − 4X + 1 = 0។",
    "S = 4 and P = 4 − 3 = 1 yield X² − 4X + 1 = 0."
  ),
  "les-g10-math-05": chk(
    "g10m05-chk",
    "ដោះស្រាយវិសមីការ -x² + 2x − 5 < 0៖",
    "Solve -x² + 2x − 5 < 0:",
    [
      ["x ∈ ℝ (គ្រប់ចំនួនពិត)", "x ∈ ℝ (all real numbers)"],
      ["x ∈ ∅", "x ∈ ∅"],
      ["x ∈ (-1, 5)", "x ∈ (-1, 5)"],
      ["x ∈ (1, +∞)", "x ∈ (1, +∞)"],
    ],
    "Δ' = 1 − 5 = -4 < 0 និង a = -1 < 0 ⇒ ត្រីធាអវិជ្ជមានជានិច្ចគ្រប់ x ∈ ℝ។",
    "With Δ' < 0 and a = -1 < 0, the trinomial stays negative everywhere."
  ),
  "les-g10-math-05-p1": chk(
    "g10m05p1-chk",
    "ដោះស្រាយវិសមីការប្រភាគ (x − 3)/(x + 1) ≥ 0៖",
    "Solve rational inequality (x − 3)/(x + 1) ≥ 0:",
    [
      ["(-∞, -1) ∪ [3, +∞)", "(-∞, -1) ∪ [3, +∞)"],
      ["(-∞, -1] ∪ [3, +∞)", "(-∞, -1] ∪ [3, +∞)"],
      ["(-1, 3]", "(-1, 3]"],
      ["[-1, 3]", "[-1, 3]"],
    ],
    "យកក្រៅឫស និងដាក់វង់ក្រចកបើកត្រង់ភាគបែង x ≠ -1 ៖ (-∞, -1) ∪ [3, +∞)។",
    "Keep denominator pole x = -1 strictly open while closing root x = 3."
  ),

  // Unit 3: Parabolas (6)
  "les-g10-math-01": chk(
    "g10m01-chk",
    "រកកំពូល S នៃប៉ារ៉ាបូល y = 2x² − 4x + 5៖",
    "Find vertex S of y = 2x² − 4x + 5:",
    [
      ["S(1, 3)", "S(1, 3)"],
      ["S(-1, 11)", "S(-1, 11)"],
      ["S(1, 5)", "S(1, 5)"],
      ["S(2, 5)", "S(2, 5)"],
    ],
    "x_S = 4/(2·2) = 1 និង y_S = 2(1) − 4(1) + 5 = 3 ⇒ S(1, 3)។",
    "x_S = 1 and y_S = 3 yield S(1, 3)."
  ),
  "les-g10-math-07": chk(
    "g10m07-chk",
    "ក្រាហ្វប៉ារ៉ាបូល y = -(x + 4)² + 7 មានតម្លៃអតិបរមាស្មើប៉ុន្មាន និងត្រង់ x ណា?",
    "What is the maximum value of y = -(x + 4)² + 7 and where does it occur?",
    [
      ["y_max = 7 ត្រង់ x = -4", "y_max = 7 at x = -4"],
      ["y_max = 7 ត្រង់ x = 4", "y_max = 7 at x = 4"],
      ["y_min = -7 ត្រង់ x = -4", "y_min = -7 at x = -4"],
      ["y_max = -4 ត្រង់ x = 7", "y_max = -4 at x = 7"],
    ],
    "a = -1 < 0 និងកំពូល S(-4, 7) ⇒ តម្លៃអតិបរមា 7 ត្រង់ x = -4។",
    "Downward opening parabola peaks at vertex S(-4, 7)."
  ),
  "les-g10-math-07-p1": chk(
    "g10m07p1-chk",
    "រកតម្លៃអប្បបរមានៃ f(x) = x² − 4x + 6 លើចន្លោះ [3, 6] (ពិនិត្យទីតាំងកំពូល!)៖",
    "Find minimum of f(x) = x² − 4x + 6 on [3, 6]:",
    [
      ["3 (ត្រង់ x = 3)", "3 (at x = 3)"],
      ["2 (ត្រង់ x = 2)", "2 (at x = 2)"],
      ["18 (ត្រង់ x = 6)", "18 (at x = 6)"],
      ["6", "6"],
    ],
    "កំពូល x_S = 2 < 3 នៅក្រៅ [3, 6]; លើ [3, 6] f កើន ⇒ Min = f(3) = 9 − 12 + 6 = 3។",
    "Vertex x = 2 lies left of [3, 6], so increasing f achieves its minimum at endpoint f(3) = 3."
  ),
  "les-g10-math-07-p2": chk(
    "g10m07p2-chk",
    "ប៉ារ៉ាបូល y = x² − 8x + 12 មានអ័ក្សឆ្លុះ x = 4 និងកាត់ Oy ត្រង់ (0, 12)។ រកចំណុចឆ្លុះនឹង (0, 12)៖",
    "Mirror point (0, 12) across parabola axis x = 4:",
    [
      ["(8, 12)", "(8, 12)"],
      ["(4, 12)", "(4, 12)"],
      ["(-8, 12)", "(-8, 12)"],
      ["(8, 0)", "(8, 0)"],
    ],
    "ចម្ងាយពី 0 ទៅ 4 គឺ 4 ⇒ x' = 4 + 4 = 8, y' = 12 ⇒ (8, 12)។",
    "Reflecting x = 0 across x = 4 yields (8, 12)."
  ),
  "les-g10-math-13": chk(
    "g10m13-chk",
    "រក k ដើម្បីឱ្យបន្ទាត់ y = 2x + k ប៉ះនឹងប៉ារ៉ាបូល y = x² + 5៖",
    "Find k so line y = 2x + k is tangent to y = x² + 5:",
    [
      ["k = 4", "k = 4"],
      ["k = 5", "k = 5"],
      ["k = 6", "k = 6"],
      ["k = -4", "k = -4"],
    ],
    "x² − 2x + (5 − k) = 0 មាន Δ' = 1 − (5 − k) = 0 ⇒ k = 4។",
    "Δ' = 1 − (5 − k) = 0 gives k = 4."
  ),
  "les-g10-math-13-p1": chk(
    "g10m13p1-chk",
    "គ្រាប់បាល់បោះឡើងតាម h(t) = -5t² + 30t + 1 (ម៉ែត្រ)។ តើវាឡើងដល់កម្ពស់ខ្ពស់បំផុតប៉ុន្មានម៉ែត្រ?",
    "Ball height obeys h(t) = -5t² + 30t + 1 m. Find its maximum height:",
    [
      ["46 m (ត្រង់ t = 3 s)", "46 m (at t = 3 s)"],
      ["30 m", "30 m"],
      ["45 m", "45 m"],
      ["31 m", "31 m"],
    ],
    "t_max = -30 / (-10) = 3 s ⇒ h(3) = -45 + 90 + 1 = 46 m។",
    "Peak occurs at t = 3 s giving h(3) = 46 m."
  ),

  // Unit 4: Vectors & Analytic Geometry (6)
  "les-g10-math-02": chk(
    "g10m02-chk",
    "គេឱ្យ A(1, 3) និង B(4, -1)។ គណនាប្រវែង ||AB||៖",
    "Given A(1, 3) and B(4, -1), find distance ||AB||:",
    [
      ["5", "5"],
      ["7", "7"],
      ["√7", "√7"],
      ["25", "25"],
    ],
    "AB = (3, -4) ⇒ ||AB|| = √(3² + (-4)²) = 5។",
    "AB = (3, -4) gives norm 5."
  ),
  "les-g10-math-14": chk(
    "g10m14-chk",
    "គណនាផលគុណស្កាលែ u · v ចំពោះ u = (5, -2) និង v = (3, 4)៖",
    "Compute dot product u · v for u = (5, -2) and v = (3, 4):",
    [
      ["7", "7"],
      ["23", "23"],
      ["-23", "-23"],
      ["(15, -8)", "(15, -8)"],
    ],
    "u · v = 5(3) + (-2)(4) = 15 − 8 = 7។",
    "5(3) + (-2)(4) = 7."
  ),
  "les-g10-math-14-p1": chk(
    "g10m14p1-chk",
    "រក m ដើម្បីឱ្យ u = (m, -3) កែងនឹង v = (6, 4)៖",
    "Find m so that u = (m, -3) ⊥ v = (6, 4):",
    [
      ["m = 2", "m = 2"],
      ["m = -2", "m = -2"],
      ["m = 12", "m = 12"],
      ["m = 0", "m = 0"],
    ],
    "6m − 12 = 0 ⇒ m = 2។",
    "Dot product zero: 6m − 12 = 0 ⇒ m = 2."
  ),
  "les-g10-math-04": chk(
    "g10m04-chk",
    "គណនាចម្ងាយពី M(1, 2) ទៅបន្ទាត់ 3x + 4y − 1 = 0៖",
    "Find distance from M(1, 2) to line 3x + 4y − 1 = 0:",
    [
      ["2", "2"],
      ["10", "10"],
      ["12/5", "12/5"],
      ["1/5", "1/5"],
    ],
    "d = |3(1) + 4(2) − 1| / √(3² + 4²) = 10 / 5 = 2។",
    "d = |3 + 8 − 1| / 5 = 2."
  ),
  "les-g10-math-15": chk(
    "g10m15-chk",
    "រក m ដើម្បីឱ្យបន្ទាត់ mx + 3y − 2 = 0 កែងនឹង 2x − 4y + 1 = 0៖",
    "Find m making mx + 3y − 2 = 0 perpendicular to 2x − 4y + 1 = 0:",
    [
      ["m = 6", "m = 6"],
      ["m = -6", "m = -6"],
      ["m = 3/2", "m = 3/2"],
      ["m = -3/2", "m = -3/2"],
    ],
    "n₁ · n₂ = 2m + 3(-4) = 0 ⇒ 2m = 12 ⇒ m = 6។",
    "Orthogonal normals satisfy 2m − 12 = 0 ⇒ m = 6."
  ),
  "les-g10-math-15-p1": chk(
    "g10m15p1-chk",
    "គណនាចម្ងាយរវាងបន្ទាត់ស្របពីរ 5x − 12y + 3 = 0 និង 5x − 12y − 23 = 0៖",
    "Find distance between parallel lines 5x − 12y + 3 = 0 and 5x − 12y − 23 = 0:",
    [
      ["2", "2"],
      ["26", "26"],
      ["20/13", "20/13"],
      ["13", "13"],
    ],
    "d = |3 − (-23)| / √(5² + 12²) = 26 / 13 = 2។",
    "|3 − (-23)| / 13 = 26 / 13 = 2."
  ),

  // Unit 5: Trigonometry (5)
  "les-g10-math-03": chk(
    "g10m03-chk",
    "សម្រួលកន្សោម cos 50° cos 10° − sin 50° sin 10°៖",
    "Simplify cos 50° cos 10° − sin 50° sin 10°:",
    [
      ["1/2 (ស្មើ cos 60°)", "1/2 (cos 60°)"],
      ["cos 40°", "cos 40°"],
      ["√3/2", "√3/2"],
      ["sin 60°", "sin 60°"],
    ],
    "cos a cos b − sin a sin b = cos(a + b) = cos(50° + 10°) = cos 60° = 1/2។",
    "Matches cos(50° + 10°) = cos 60° = 1/2."
  ),
  "les-g10-math-16": chk(
    "g10m16-chk",
    "បើ cos a = 3/5 (a ស្រួច) គណនា cos(2a) តាម 2cos²a − 1៖",
    "Given acute cos a = 3/5, compute cos(2a) via 2cos²a − 1:",
    [
      ["-7/25", "-7/25"],
      ["7/25", "7/25"],
      ["24/25", "24/25"],
      ["6/5", "6/5"],
    ],
    "cos(2a) = 2(9/25) − 1 = 18/25 − 25/25 = -7/25។",
    "2(9/25) − 1 = -7/25."
  ),
  "les-g10-math-17": chk(
    "g10m17-chk",
    "ត្រីកោណ ABC មាន b = 5, c = 8, A = 60°។ គណនាប្រវែងជ្រុង a តាមទ្រឹស្តីបទកូស៊ីនុស៖",
    "In triangle ABC with b = 5, c = 8, and ∠A = 60°, find side a:",
    [
      ["a = 7", "a = 7"],
      ["a = √129", "a = √129"],
      ["a = √49 + 40", "a = √89"],
      ["a = 13", "a = 13"],
    ],
    "a² = 25 + 64 − 2(5)(8)(1/2) = 89 − 40 = 49 ⇒ a = 7។",
    "a² = 25 + 64 − 40 = 49 gives a = 7."
  ),
  "les-g10-math-17-p1": chk(
    "g10m17p1-chk",
    "រកផ្ទៃក្រឡាត្រីកោណដែលមានជ្រុង a = 6, b = 8, c = 10 តាមរូបមន្តហេរ៉ុង៖",
    "Find area of a 6-8-10 triangle via Heron's formula:",
    [
      ["24", "24"],
      ["48", "48"],
      ["12", "12"],
      ["24√2", "24√2"],
    ],
    "p = 12 ⇒ S = √(12 · 6 · 4 · 2) = √576 = 24។",
    "p = 12 gives √(12·6·4·2) = 24."
  ),
  "les-g10-math-u5-exam": chk(
    "g10mu5e-chk",
    "ត្រីកោណ ABC មាន c = 12 និងមុំឈម C = 30°។ រកកាំរង្វង់ចារឹកក្រៅ R៖",
    "In triangle ABC, side c = 12 lies opposite ∠C = 30°. Find circumradius R:",
    [
      ["R = 12", "R = 12"],
      ["R = 24", "R = 24"],
      ["R = 6", "R = 6"],
      ["R = 6√3", "R = 6√3"],
    ],
    "2R = c / sin C = 12 / (1/2) = 24 ⇒ R = 12។",
    "2R = 12 / 0.5 = 24 gives circumradius R = 12."
  ),

  // Unit 6: Statistics & Final Exam (4)
  "les-g10-math-18": chk(
    "g10m18-chk",
    "រកមេដ្យាន (Me) នៃសំណុំ {3, 7, 9, 13, 15, 20}៖",
    "Find median Me of {3, 7, 9, 13, 15, 20}:",
    [
      ["11", "11"],
      ["9", "9"],
      ["13", "13"],
      ["10", "10"],
    ],
    "N = 6 គូ ⇒ Me = (9 + 13) / 2 = 11។",
    "Average middle terms (9 + 13)/2 = 11."
  ),
  "les-g10-math-18-p1": chk(
    "g10m18p1-chk",
    "ទិន្នន័យ X មាន σ_x = 4។ បើបង្កើត Y = 2X − 7 តើគម្លាតស្តង់ដារ σ_y ស្មើប៉ុន្មាន?",
    "If σ_x = 4 and Y = 2X − 7, compute σ_y:",
    [
      ["8", "8"],
      ["1", "1"],
      ["16", "16"],
      ["4", "4"],
    ],
    "σ_y = |2|·σ_x = 2(4) = 8 (ការដក 7 មិនប៉ះពាល់គម្លាតស្តង់ដារទេ)។",
    "Scaling by 2 doubles σ_x to 8; subtracting 7 leaves spread unchanged."
  ),
  "les-g10-math-18-p2": chk(
    "g10m18p2-chk",
    "គណនាវ៉ារ្យ៉ង់ V នៃទិន្នន័យ 3 លេខ {2, 5, 8} (x̄ = 5)៖",
    "Find variance V of {2, 5, 8} (mean x̄ = 5):",
    [
      ["6", "6"],
      ["18", "18"],
      ["√6", "√6"],
      ["3", "3"],
    ],
    "V = [(-3)² + 0² + 3²] / 3 = 18 / 3 = 6។",
    "V = (9 + 0 + 9)/3 = 6."
  ),
  "les-g10-math-u6-exam": chk(
    "g10mu6e-chk",
    "សមីការ x² − 5x + m = 0 មានឫស ១ គឺ x₁ = 2។ រកឫសទី ២ (x₂) និងតម្លៃ m តាមវ្យែត៖",
    "If x₁ = 2 solves x² − 5x + m = 0, use Vieta to find x₂ and m:",
    [
      ["x₂ = 3 និង m = 6", "x₂ = 3 and m = 6"],
      ["x₂ = -3 និង m = -6", "x₂ = -3 and m = -6"],
      ["x₂ = 5 និង m = 10", "x₂ = 5 and m = 10"],
      ["x₂ = 7 និង m = 14", "x₂ = 7 and m = 14"],
    ],
    "x₁ + x₂ = 5 ⇒ x₂ = 3; m = x₁·x₂ = 2 × 3 = 6។",
    "Sum x₁ + x₂ = 5 gives x₂ = 3; product gives m = 6."
  ),
  "les-g10-math-19": chk(
    "g10m19-chk",
    "រកសំណល់នៃការចែក P(x) = x² + 3x + 1 នឹង (x - 1) ៖",
    "Find the remainder when P(x) = x² + 3x + 1 is divided by (x - 1):",
    [
      ["5", "5"],
      ["-1", "-1"],
      ["3", "3"],
      ["1", "1"],
    ],
    "តាមទ្រឹស្តីបទសំណល់ R = P(1) = 1² + 3(1) + 1 = 5!",
    "By the Remainder Theorem, R = P(1) = 1 + 3 + 1 = 5."
  ),
  "les-g10-math-20": chk(
    "g10m20-chk",
    "រកផ្ចិត និងកាំនៃរង្វង់ (x - 3)² + (y + 2)² = 16 ៖",
    "Find center and radius of (x - 3)² + (y + 2)² = 16:",
    [
      ["I(3, -2), R = 4", "I(3, -2), R = 4"],
      ["I(-3, 2), R = 4", "I(-3, 2), R = 4"],
      ["I(3, -2), R = 16", "I(3, -2), R = 16"],
      ["I(3, 2), R = 4", "I(3, 2), R = 4"],
    ],
    "ផ្ចិត (3, -2) និង R = √16 = 4!",
    "Center (3, -2) and radius √16 = 4."
  ),
  "les-g10-math-21": chk(
    "g10m21-chk",
    "គណនាបន្សំ C₅² = ?",
    "Evaluate combination C(5, 2):",
    [
      ["10", "10"],
      ["20", "20"],
      ["5", "5"],
      ["25", "25"],
    ],
    "C₅² = (5 × 4) / 2 = 10!",
    "C(5, 2) = (5 × 4)/2 = 10."
  ),
  "les-g10-math-22": chk(
    "g10m22-chk",
    "រំកិលចំណុច A(1, 2) តាមវ៉ិចទ័រ u(3, -1) បានចំណុចណា?",
    "Translating A(1, 2) by vector u(3, -1) gives:",
    [
      ["(4, 1)", "(4, 1)"],
      ["(-2, 3)", "(-2, 3)"],
      ["(3, -2)", "(3, -2)"],
      ["(4, 3)", "(4, 3)"],
    ],
    "(1 + 3, 2 - 1) = (4, 1)!",
    "(1 + 3, 2 - 1) = (4, 1)."
  ),
  "les-g10-math-23": chk(
    "g10m23-chk",
    "តើត្រូវការចំណុចមិនរត់ត្រង់ជួរយ៉ាងតិចប៉ុន្មានដើម្បីកំណត់ប្លង់មួយ?",
    "How many non-collinear points uniquely determine a plane?",
    [
      ["3 ចំណុច", "3 points"],
      ["2 ចំណុច", "2 points"],
      ["4 ចំណុច", "4 points"],
      ["1 ចំណុច", "1 point"],
    ],
    "៣ ចំណុចមិនរត់ត្រង់ជួរកំណត់បានប្លង់តែមួយគត់!",
    "Exactly 3 non-collinear points determine a unique plane."
  ),
};

const RAW_G10_MATH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-math-06": [
    ex(
      "ex-g10-math-06-1",
      "គណនាប្រមាណវិធីសំណុំ A ∩ B, A ∪ B និង A \\ B",
      "Set Union, Intersection & Difference Drill",
      "គេឱ្យ A = {1, 3, 5, 7, 9} និង B = {2, 3, 5, 8}។ កំណត់ A ∩ B និង A \\ B៖",
      "Given A = {1, 3, 5, 7, 9} and B = {2, 3, 5, 8}, find A ∩ B and A \\ B:",
      "A ∩ B (រួម) | A \\ B (ក្នុង A តែមិនក្នុង B)",
      [
        ["A ∩ B = {3, 5} • A \\ B = {1, 7, 9}", "A ∩ B = {3, 5} • A \\ B = {1, 7, 9}"],
        ["A ∩ B = {1, 7, 9} • A \\ B = {3, 5}", "A ∩ B = {1, 7, 9} • A \\ B = {3, 5}"],
        ["A ∩ B = {2, 8} • A \\ B = {1, 3, 5}", "A ∩ B = {2, 8} • A \\ B = {1, 3, 5}"],
        ["A ∩ B = ∅ • A \\ B = A", "A ∩ B = ∅ • A \\ B = A"],
      ],
      "ធាតុរួមនៃ A និង B គឺ 3, 5 ⇒ A ∩ B = {3, 5}។ ដក 3, 5 ចេញពី A សល់ {1, 7, 9} = A \\ B។",
      "Shared elements give {3, 5}; removing them from A leaves A \\ B = {1, 7, 9}.",
      "A = (A ∩ B) ∪ (A \\ B) ជានិច្ច!"
    ),
  ],
  "les-g10-math-06-p1": [
    ex(
      "ex-g10-math-06-p1-1",
      "អនុវត្តច្បាប់ដឺម៉កង់លើសំណុំសកល",
      "De Morgan Complement Drill",
      "គេឱ្យ E = {1,2,3,4,5,6}, A = {1,2,3}, B = {3,4}។ គណនា A' ∩ B' = (A ∪ B)'៖",
      "In E = {1,2,3,4,5,6}, A = {1,2,3}, B = {3,4}, compute (A ∪ B)' via De Morgan:",
      "(A \\cup B)' = A' \\cap B'",
      [
        ["{5, 6}", "{5, 6}"],
        ["{1, 2, 3, 4}", "{1, 2, 3, 4}"],
        ["{3}", "{3}"],
        ["{1, 2, 4, 5, 6}", "{1, 2, 4, 5, 6}"],
      ],
      "A ∪ B = {1, 2, 3, 4} ⇒ (A ∪ B)' = {5, 6}។ ផ្ទៀងផ្ទាត់៖ A' = {4,5,6}, B' = {1,2,5,6} ⇒ A' ∩ B' = {5, 6}។",
      "Both (A ∪ B)' and A' ∩ B' equal {5, 6}.",
      "ប្រសព្វនៃបំពេញ ស្មើនឹង បំពេញនៃប្រជុំ!"
    ),
  ],
  "les-g10-math-06-p2": [
    ex(
      "ex-g10-set-1",
      "លំហាត់រូបមន្តកាឌីណាល់ n(A ∪ B)",
      "Cardinality of Set Union n(A ∪ B)",
      "គេឱ្យ n(A) = 28, n(B) = 35 និង n(A ∩ B) = 12។ គណនា n(A ∪ B)៖",
      "Given n(A) = 28, n(B) = 35, and n(A ∩ B) = 12. Find n(A ∪ B):",
      "n(A \\cup B) = n(A) + n(B) - n(A \\cap B)",
      [
        ["n(A ∪ B) = 51", "n(A ∪ B) = 51"],
        ["n(A ∪ B) = 63", "n(A ∪ B) = 63"],
        ["n(A ∪ B) = 45", "n(A ∪ B) = 45"],
        ["n(A ∪ B) = 75", "n(A ∪ B) = 75"],
      ],
      "n(A ∪ B) = 28 + 35 − 12 = 63 − 12 = 51។",
      "28 + 35 − 12 = 51.",
      "កុំភ្លេចដកផ្នែកប្រសព្វ n(A ∩ B) ចេញមួយដង ព្រោះវាត្រូវរាប់ ២ ដង!"
    ),
  ],
  "les-g10-math-06-p3": [
    ex(
      "ex-g10-math-06-p3-1",
      "វាយតម្លៃតារាងសច្ចភាព P, Q, R",
      "Evaluating Compound Logic Formulas",
      "ពេល P = ពិត (T), Q = មិនពិត (F) រកតម្លៃសច្ចភាពនៃ (¬P ∨ Q) និង ¬(P ∧ Q)៖",
      "If P = True and Q = False, evaluate (¬P ∨ Q) and ¬(P ∧ Q):",
      "¬T = F, ¬F = T | ∧ vs ∨",
      [
        ["(¬P ∨ Q) = F • ¬(P ∧ Q) = T", "(¬P ∨ Q) = F • ¬(P ∧ Q) = T"],
        ["ទាំងពីរពិត (T, T)", "Both True"],
        ["(¬P ∨ Q) = T • ¬(P ∧ Q) = F", "(¬P ∨ Q) = T • ¬(P ∧ Q) = F"],
        ["ទាំងពីរមិនពិត (F, F)", "Both False"],
      ],
      "¬P = F ⇒ ¬P ∨ Q = F ∨ F = F; P ∧ Q = T ∧ F = F ⇒ ¬(P ∧ Q) = ¬F = T។",
      "¬P ∨ Q = F ∨ F = F, whereas ¬(T ∧ F) = ¬F = T.",
      "គណនាខាងក្នុងវង់ក្រចកជាមុនជានិច្ច!"
    ),
  ],
  "les-g10-math-06-p4": [
    ex(
      "ex-g10-math-06-p4-1",
      "សំណើទាញរក និងលក្ខខណ្ឌចាំបាច់-គ្រប់គ្រាន់",
      "Implication & Contrapositive Drill",
      "ចំពោះ P: «ABCD ជាការេ» និង Q: «ABCD ជាចតុកោណកែង» (P ⇒ Q)។ តើ P ជាលក្ខខណ្ឌអ្វីសម្រាប់ Q?",
      "Let P: 'ABCD is a square' and Q: 'ABCD is a rectangle' (P ⇒ Q). Classify condition P for Q:",
      "P ⇒ Q: P = គ្រប់គ្រាន់ | Q = ចាំបាច់",
      [
        ["P ជាលក្ខខណ្ឌគ្រប់គ្រាន់សម្រាប់ Q (មិនចាំបាច់ទេ ព្រោះចតុកោណកែងមិនចាំបាច់ជាការេ)", "P is sufficient (not necessary) for Q"],
        ["P ជាលក្ខខណ្ឌចាំបាច់ និងគ្រប់គ្រាន់ (⇔)", "Necessary and sufficient"],
        ["Q ⇒ P ពិតជានិច្ច", "Q ⇒ P always holds"],
        ["គ្មានទំនាក់ទំនងទេ", "No relation"],
      ],
      "ការេគ្រប់អង្គសុទ្ធជាចតុកោណកែង (P ⇒ Q ពិត), តែចតុកោណកែងខ្លះមិនមែនការេទេ (Q ⇒ P មិនពិត) ⇒ P គ្រប់គ្រាន់សម្រាប់ Q។",
      "All squares are rectangles (sufficient), though not all rectangles are squares.",
      "P ⇒ Q៖ ក្បាលព្រួញ P ជា «គ្រប់គ្រាន់», ចុងព្រួញ Q ជា «ចាំបាច់»!"
    ),
  ],
  "les-g10-math-06-p5": [
    ex(
      "ex-g10-math-06-p5-1",
      "ដោះស្រាយចំណោទវ៉ែនជំពូកទី ១",
      "Unit 1 Venn Survey Synthesis",
      "ក្រុមហ៊ុនមួយសម្ភាសបេក្ខជន 80 នាក់៖ 52 នាក់ចេះ Python, 46 នាក់ចេះ Excel និង 8 នាក់មិនចេះទាំងពីរ។ តើប៉ុន្មាននាក់ចេះ «ទាំង Python និង Excel»?",
      "Among 80 applicants, 52 know Python, 46 know Excel, and 8 know neither. How many know BOTH?",
      "n(P ∪ E) = N − Neither | n(P ∩ E) = n(P)+n(E)−n(P∪E)",
      [
        ["26 នាក់", "26 applicants"],
        ["18 នាក់", "18 applicants"],
        ["98 នាក់", "98 applicants"],
        ["72 នាក់", "72 applicants"],
      ],
      "n(P ∪ E) = 80 − 8 = 72; n(P ∩ E) = 52 + 46 − 72 = 98 − 72 = 26 នាក់។",
      "72 know at least one; 52 + 46 − 72 = 26 know both.",
      "ដកអ្នកមិនចេះទាំងពីរចេញពីចំនួនសរុបមុនសិន!"
    ),
  ],
  "les-g10-math-11": [
    ex(
      "ex-g10-math-11-1",
      "វិភាគឌីសគ្រីមីណង់ Δ តាមប៉ារ៉ាម៉ែត្រ",
      "Discriminant Parameter Analysis",
      "រកតម្លៃ k ដើម្បីឱ្យ x² − 6x + k − 1 = 0 មានឫស ២ ផ្សេងគ្នា៖",
      "Find k so x² − 6x + (k − 1) = 0 has two distinct real roots:",
      "Δ > 0 (ឬ Δ' > 0)",
      [
        ["k < 10", "k < 10"],
        ["k > 10", "k > 10"],
        ["k ≤ 10", "k ≤ 10"],
        ["k = 10", "k = 10"],
      ],
      "Δ' = (-3)² − 1(k − 1) = 9 − k + 1 = 10 − k > 0 ⇔ k < 10។",
      "Δ' = 10 − k > 0 simplifies to k < 10.",
      "កុំភ្លេចសញ្ញាដកមុខវង់ក្រចក -(k − 1) = -k + 1!"
    ),
  ],
  "les-g10-math-11-p1": [
    ex(
      "ex-g10-math-11-p1-1",
      "ប្រើ Δ' និងលក្ខណៈ a − b + c = 0",
      "Reduced Δ' & Coefficient Shortcuts",
      "ដោះស្រាយសមីការ 2x² + 5x + 3 = 0 ដោយវិធីកាត់៖",
      "Solve 2x² + 5x + 3 = 0 quickly via coefficient shortcut:",
      "a − b + c = 0 ⇒ x₁ = -1, x₂ = -c/a",
      [
        ["x₁ = -1, x₂ = -3/2", "x₁ = -1, x₂ = -3/2"],
        ["x₁ = 1, x₂ = 3/2", "x₁ = 1, x₂ = 3/2"],
        ["x₁ = -1, x₂ = 3/2", "x₁ = -1, x₂ = 3/2"],
        ["x₁ = 1, x₂ = -3/2", "x₁ = 1, x₂ = -3/2"],
      ],
      "ដោយ 2 − 5 + 3 = 0 នោះ x₁ = -1 និង x₂ = -3/2។",
      "a − b + c = 2 − 5 + 3 = 0 yields x₁ = -1 and x₂ = -3/2.",
      "សាកល្បង a ± b + c = 0 មុនគណនា Δ ជានិច្ច!"
    ),
  ],
  "les-g10-math-11-p2": [
    ex(
      "ex-g10-quad-1",
      "ដោះស្រាយសមីការដឺក្រេទី ២ តាម Δ",
      "Solving Quadratic Equation via Δ",
      "ចូរដោះស្រាយសមីការដឺក្រេទី ២ ៖ 2x² − 7x + 3 = 0",
      "Solve the quadratic equation: 2x² − 7x + 3 = 0",
      "\\Delta = b^2 - 4ac, \\quad x = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}",
      [
        ["x₁ = 3, x₂ = 1/2", "x₁ = 3, x₂ = 1/2"],
        ["x₁ = -3, x₂ = -1/2", "x₁ = -3, x₂ = -1/2"],
        ["x₁ = 7, x₂ = 2", "x₁ = 7, x₂ = 2"],
        ["សមីការគ្មានឫសក្នុង ℝ", "No real roots"],
      ],
      "Δ = (-7)² − 4(2)(3) = 49 − 24 = 25 ⇒ x₁ = (7+5)/4 = 3, x₂ = (7−5)/4 = 1/2។",
      "Δ = 25 ⇒ x = (7 ± 5)/4 ⇒ 3 and 1/2.",
      "(-7)² ចេញវិជ្ជមាន +49 ជានិច្ច!"
    ),
  ],
  "les-g10-math-12": [
    ex(
      "ex-g10-math-12-1",
      "គណនាកន្សោមឆ្លុះដោយទ្រឹស្តីបទវ្យែត",
      "Symmetric Expression Evaluation via Vieta",
      "បើ x₁, x₂ ជាឫសនៃ 2x² − 6x + 3 = 0 គណនា x₁²x₂ + x₁x₂² និង 1/x₁ + 1/x₂៖",
      "Given roots x₁, x₂ of 2x² − 6x + 3 = 0, compute x₁²x₂ + x₁x₂² and 1/x₁ + 1/x₂:",
      "S = 3, P = 3/2 | ចាប់ x₁x₂ ជាកត្តា",
      [
        ["x₁²x₂ + x₁x₂² = 9/2 • 1/x₁ + 1/x₂ = 2", "x₁²x₂ + x₁x₂² = 9/2 • 1/x₁ + 1/x₂ = 2"],
        ["x₁²x₂ + x₁x₂² = 6 • 1/x₁ + 1/x₂ = 1/2", "x₁²x₂ + x₁x₂² = 6 • 1/x₁ + 1/x₂ = 1/2"],
        ["x₁²x₂ + x₁x₂² = -9/2 • 1/x₁ + 1/x₂ = -2", "x₁²x₂ + x₁x₂² = -9/2 • 1/x₁ + 1/x₂ = -2"],
        ["9 និង 3", "9 and 3"],
      ],
      "x₁²x₂ + x₁x₂² = x₁x₂(x₁ + x₂) = P·S = (3/2)(3) = 9/2; 1/x₁ + 1/x₂ = S/P = 3/(3/2) = 2។",
      "P·S = (3/2)(3) = 9/2 and S/P = 3/(3/2) = 2.",
      "ចាប់ x₁x₂ ជាកត្តារួមភ្លាម កន្សោមក្លាយជា P·S!"
    ),
  ],
  "les-g10-math-12-p1": [
    ex(
      "ex-g10-vieta-1",
      "បង្កើតសមីការដឺក្រេទី ២ ពី S និង P",
      "Forming Quadratic Equation from S & P",
      "បង្កើតសមីការដឺក្រេទី ២ ដែលមានផលបូកឫស S = 7 និងផលគុណឫស P = 12៖",
      "Form a quadratic equation with root sum S = 7 and product P = 12:",
      "X^2 - SX + P = 0",
      [
        ["X² − 7X + 12 = 0", "X² − 7X + 12 = 0"],
        ["X² + 7X + 12 = 0", "X² + 7X + 12 = 0"],
        ["X² − 12X + 7 = 0", "X² − 12X + 7 = 0"],
        ["X² + 7X − 12 = 0", "X² + 7X − 12 = 0"],
      ],
      "ជំនួស S = 7, P = 12 ចូល X² − SX + P = 0 បាន X² − 7X + 12 = 0 (ឫស 3 និង 4)។",
      "Substituting S = 7, P = 12 produces X² − 7X + 12 = 0.",
      "ដកផលបូក បូកផលគុណ (X² − SX + P = 0)!"
    ),
  ],
  "les-g10-math-05": [
    ex(
      "ex-g10-math-05-1",
      "វិភាគសញ្ញាត្រីធាដឺក្រេទី ២ និងវិសមីការ",
      "Quadratic Inequality Sign Drill",
      "ដោះស្រាយវិសមីការ 2x² − 5x + 2 ≤ 0៖",
      "Solve 2x² − 5x + 2 ≤ 0:",
      "ក្នុងផ្ទុយ — ក្រៅដូច (a = 2 > 0)",
      [
        ["x ∈ [1/2, 2]", "x ∈ [1/2, 2]"],
        ["x ∈ (1/2, 2)", "x ∈ (1/2, 2)"],
        ["x ∈ (-∞, 1/2] ∪ [2, +∞)", "x ∈ (-∞, 1/2] ∪ [2, +∞)"],
        ["x ∈ [-2, -1/2]", "x ∈ [-2, -1/2]"],
      ],
      "ឫសនៃ 2x² − 5x + 2 = 0 គឺ 1/2 និង 2។ ត្រូវការ ≤ 0 (ផ្ទុយពី a > 0) ⇒ [1/2, 2]។",
      "Roots 1/2 and 2 with a = +2 give ≤ 0 on closed interval [1/2, 2].",
      "ប្រយ័ត្នសញ្ញា ≤ ប្រើវង់ក្រចកបិទ [ ]!"
    ),
  ],
  "les-g10-math-05-p1": [
    ex(
      "ex-g10-ineq-1",
      "វិសមីការដឺក្រេទី ២ និងសនិទាន",
      "Quadratic & Rational Inequalities",
      "ដោះស្រាយវិសមីការ (x − 2)(x − 3) > 0 ⇔ x² − 5x + 6 > 0៖",
      "Solve x² − 5x + 6 > 0:",
      "ax^2 + bx + c > 0",
      [
        ["x ∈ (-∞, 2) ∪ (3, +∞)", "x ∈ (-∞, 2) ∪ (3, +∞)"],
        ["x ∈ [2, 3]", "x ∈ [2, 3]"],
        ["x ∈ (2, 3)", "x ∈ (2, 3)"],
        ["x ∈ (-∞, +∞)", "x ∈ (-∞, +∞)"],
      ],
      "ឫស 2, 3; a = 1 > 0 ⇒ សញ្ញាវិជ្ជមាន > 0 នៅក្រៅចន្លោះឫស (-∞, 2) ∪ (3, +∞)។",
      "Roots 2, 3 and a > 0 put positive values outside (2, 3).",
      "ក្រៅដូចសញ្ញា a, ក្នុងចន្លោះឫសផ្ទុយសញ្ញា a!"
    ),
  ],

  // Unit 3: Parabolas (6)
  "les-g10-math-01": [
    ex(
      "ex-g10-math-01-1",
      "គណនាកំពូល អ័ក្សឆ្លុះ និងអថេរភាព",
      "Parabola Vertex & Monotonicity",
      "ចំពោះ f(x) = -2x² + 8x − 3, រកកំពូល S និងចន្លោះអនុគមន៍កើន៖",
      "For f(x) = -2x² + 8x − 3, find vertex S and the interval of increase:",
      "x_S = -b/(2a) | a = -2 < 0",
      [
        ["S(2, 5) • កើនលើ (-∞, 2)", "S(2, 5) • increasing on (-∞, 2)"],
        ["S(2, 5) • កើនលើ (2, +∞)", "S(2, 5) • increasing on (2, +∞)"],
        ["S(-2, -27) • កើនលើ (-∞, -2)", "S(-2, -27) • increasing on (-∞, -2)"],
        ["S(2, -3) • ចុះជានិច្ច", "S(2, -3) • always decreasing"],
      ],
      "x_S = -8/(-4) = 2, y_S = -2(4) + 16 − 3 = 5 ⇒ S(2, 5)។ ដោយ a = -2 < 0 ប៉ារ៉ាបូលកើនលើ (-∞, 2) រួចចុះ។",
      "Vertex S(2, 5) opens downward, so f rises on (-∞, 2).",
      "a < 0៖ ឡើងមុនកំពូល រួចចុះក្រោយកំពូល!"
    ),
  ],
  "les-g10-math-07": [
    ex(
      "ex-g10-math-07-1",
      "បំប្លែងជាទម្រង់កាណូនិច",
      "Canonical Vertex Form Drill",
      "សរសេរ y = 2x² − 12x + 23 ជាទម្រង់កាណូនិច a(x − α)² + β៖",
      "Rewrite y = 2x² − 12x + 23 in canonical form a(x − α)² + β:",
      "y = a(x - \\alpha)^2 + \\beta",
      [
        ["2(x − 3)² + 5", "2(x − 3)² + 5"],
        ["2(x − 3)² + 23", "2(x − 3)² + 23"],
        ["2(x − 6)² − 13", "2(x − 6)² − 13"],
        ["2(x + 3)² + 5", "2(x + 3)² + 5"],
      ],
      "2(x² − 6x) + 23 = 2[(x−3)² − 9] + 23 = 2(x − 3)² − 18 + 23 = 2(x − 3)² + 5។",
      "Completing the square yields 2(x − 3)² + 5.",
      "កំពូល S(3, 5): អប្បបរមាស្មើ 5!"
    ),
  ],
  "les-g10-math-07-p1": [
    ex(
      "ex-g10-math-07-p1-1",
      "តម្លៃអតិបរមា-អប្បបរមាលើចន្លោះកំណត់",
      "Closed-Interval Extrema Drill",
      "រកតម្លៃអតិបរមា និងអប្បបរមានៃ f(x) = x² − 6x + 10 លើចន្លោះ [1, 4]៖",
      "Find Max and Min of f(x) = x² − 6x + 10 on [1, 4]:",
      "Compare f(a), f(b) and f(x_S) if x_S ∈ [a, b]",
      [
        ["Min = 1 (ត្រង់ x = 3), Max = 5 (ត្រង់ x = 1)", "Min = 1 (at x = 3), Max = 5 (at x = 1)"],
        ["Min = 2, Max = 5", "Min = 2, Max = 5"],
        ["Min = 1, Max = 2", "Min = 1, Max = 2"],
        ["Min = 5, Max = 10", "Min = 5, Max = 10"],
      ],
      "x_S = 3 ∈ [1, 4]: f(3) = 9 − 18 + 10 = 1 (Min); f(1) = 1 − 6 + 10 = 5 (Max); f(4) = 16 − 24 + 10 = 2។",
      "Evaluating vertex f(3)=1 and endpoints f(1)=5, f(4)=2 gives Min = 1, Max = 5.",
      "ត្រួតពិនិត្យទាំងចុងចន្លោះ និងកំពូល!"
    ),
  ],
  "les-g10-math-07-p2": [
    ex(
      "ex-g10-parabola-1",
      "កំណត់កូអរដោនេកំពូលប៉ារ៉ាបូល",
      "Coordinates of Parabola Vertex",
      "រកកូអរដោនេកំពូល S(x₀, y₀) នៃប៉ារ៉ាបូល y = x² − 4x + 3៖",
      "Find vertex coordinates S(x₀, y₀) of y = x² − 4x + 3:",
      "x_0 = -\\frac{b}{2a}, \\quad y_0 = f(x_0)",
      [
        ["S(2, -1)", "S(2, -1)"],
        ["S(-2, 1)", "S(-2, 1)"],
        ["S(4, 3)", "S(4, 3)"],
        ["S(2, 3)", "S(2, 3)"],
      ],
      "x₀ = 4/2 = 2 និង y₀ = 2² − 4(2) + 3 = -1 ⇒ S(2, -1)។",
      "x₀ = 2 and y₀ = -1 give S(2, -1).",
      "បន្ទាត់ឆ្លុះ x = -b/(2a) ជានិច្ច!"
    ),
  ],
  "les-g10-math-13": [
    ex(
      "ex-g10-math-13-1",
      "ទីតាំងធៀបប៉ារ៉ាបូល និងបន្ទាត់",
      "Parabola-Line Tangency Drill",
      "រកប៉ារ៉ាម៉ែត្រ p ដើម្បីឱ្យបន្ទាត់ y = -2x + p ប៉ះប៉ារ៉ាបូល y = x² − 4x + 5៖",
      "Find p so line y = -2x + p touches parabola y = x² − 4x + 5 tangentially:",
      "ax^2 + (b - m)x + (c - p) = 0,\\; \\Delta = 0",
      [
        ["p = 4", "p = 4"],
        ["p = 5", "p = 5"],
        ["p = -4", "p = -4"],
        ["p = 1", "p = 1"],
      ],
      "x² − 4x + 5 = -2x + p ⇔ x² − 2x + (5 − p) = 0 ⇒ Δ' = 1 − (5 − p) = 0 ⇒ p = 4។",
      "Setting Δ' = 0 in x² − 2x + (5 − p) = 0 gives p = 4.",
      "ប៉ះគ្នា ⇔ Δ = 0 (ឫសឌុប ១)!"
    ),
  ],
  "les-g10-math-13-p1": [
    ex(
      "ex-g10-math-13-p1-1",
      "ចំណោទបរមាផ្ទៃក្រឡារបង",
      "Fencing Area Optimization",
      "មានរបងប្រវែង 80 m ព័ទ្ធដីចតុកោណកែងទាំង ៤ ជ្រុង។ រកវិមាត្រដើម្បីឱ្យផ្ទៃក្រឡាធំបំផុត៖",
      "With 80 m perimeter for a full 4-sided rectangle, find maximum area:",
      "S(x) = x(40 − x) = -x² + 40x",
      [
        ["ការេ 20 m × 20 m ⇒ S_max = 400 m²", "20 m × 20 m square ⇒ S_max = 400 m²"],
        ["10 m × 30 m ⇒ S_max = 300 m²", "10 m × 30 m ⇒ 300 m²"],
        ["25 m × 15 m ⇒ S_max = 375 m²", "25 m × 15 m ⇒ 375 m²"],
        ["40 m × 40 m ⇒ 1600 m²", "40 m × 40 m ⇒ 1600 m²"],
      ],
      "កន្លះបរិមាត្រ x + y = 40 ⇒ S(x) = -x² + 40x; កំពូល x = 20 m ⇒ y = 20 m ⇒ S_max = 400 m²។",
      "Semi-perimeter 40 maximizes area when sides equal 20 m × 20 m = 400 m².",
      "បរិមាត្រថេរ ការេតែងមានផ្ទៃក្រឡាធំជាងគេ!"
    ),
  ],

  // Unit 4: Vectors & Lines (6)
  "les-g10-math-02": [
    ex(
      "ex-g10-math-02-1",
      "កូលីនេអ៊ែរ និងទីប្រជុំទម្ងន់",
      "Vector Collinearity & Midpoint Drill",
      "គេឱ្យ A(-2, 1), B(4, 5) និង v = (3, m)។ រកចំណុចកណ្តាល I នៃ AB និងរក m ឱ្យ v ∥ AB៖",
      "For A(-2, 1), B(4, 5), and v = (3, m), find midpoint I of AB and m so v ∥ AB:",
      "I = (A+B)/2 | xy' - x'y = 0",
      [
        ["I(1, 3) • m = 2", "I(1, 3) • m = 2"],
        ["I(2, 4) • m = 6", "I(2, 4) • m = 6"],
        ["I(1, 3) • m = -2", "I(1, 3) • m = -2"],
        ["I(3, 2) • m = 4", "I(3, 2) • m = 4"],
      ],
      "I = ((-2+4)/2, (1+5)/2) = (1, 3); AB = (6, 4) = 2(3, 2) ⇒ m = 2។",
      "Midpoint averages coordinates to (1, 3); AB = (6, 4) = 2(3, m) gives m = 2.",
      "AB = (6, 4) កូលីនេអ៊ែរ (3, 2)!"
    ),
  ],
  "les-g10-math-14": [
    ex(
      "ex-g10-math-14-1",
      "គណនាមុំតាមផលគុណស្កាលែ",
      "Angle via Dot Product",
      "គណនាមុំ θ រវាង u = (1, √3) និង v = (2, 0)៖",
      "Find angle θ between u = (1, √3) and v = (2, 0):",
      "\\cos\\theta = \\frac{\\vec{u} \\cdot \\vec{v}}{||\\vec{u}|| \\cdot ||\\vec{v}||}",
      [
        ["60°", "60°"],
        ["30°", "30°"],
        ["45°", "45°"],
        ["90°", "90°"],
      ],
      "u·v = 2, ||u|| = √(1 + 3) = 2, ||v|| = 2 ⇒ cos θ = 2 / (2·2) = 1/2 ⇒ θ = 60°។",
      "cos θ = 2 / (2·2) = 1/2 yields θ = 60°.",
      "||u|| = √(1 + 3) = 2!"
    ),
  ],
  "les-g10-math-14-p1": [
    ex(
      "ex-g10-vector-1",
      "លក្ខខណ្ឌកែងគ្នានៃវ៉ិចទ័រពីរ",
      "Orthogonality of Two 2D Vectors",
      "គេឱ្យ u = (3, -2) និង v = (4, m)។ រក m ដើម្បីឱ្យ u ⊥ v៖",
      "Given u = (3, -2) and v = (4, m), find m such that u ⊥ v:",
      "\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0",
      [
        ["m = 6", "m = 6"],
        ["m = -6", "m = -6"],
        ["m = 4", "m = 4"],
        ["m = 0", "m = 0"],
      ],
      "(3)(4) + (-2)(m) = 0 ⇒ 12 − 2m = 0 ⇒ m = 6។",
      "12 − 2m = 0 gives m = 6.",
      "វ៉ិចទ័រកែងគ្នា ផលគុណស្កាលែស្មើ 0!"
    ),
  ],
  "les-g10-math-04": [
    ex(
      "ex-g10-math-04-1",
      "សមីការបន្ទាត់ និងចម្ងាយពីចំណុច",
      "Line Equation & Point Distance",
      "រកសមីការបន្ទាត់កាត់ A(2, 1) មានវ៉ិចទ័រណរម៉ាល់ n = (3, 4), រួចរកចម្ងាយពី O(0, 0) ទៅបន្ទាត់នោះ៖",
      "Find line through A(2, 1) with normal n = (3, 4), then compute distance from origin O(0, 0):",
      "3(x−2) + 4(y−1) = 0 | d = |c|/√(a²+b²)",
      [
        ["3x + 4y − 10 = 0 • d = 2", "3x + 4y − 10 = 0 • d = 2"],
        ["3x + 4y + 10 = 0 • d = 2", "3x + 4y + 10 = 0 • d = 2"],
        ["4x − 3y − 5 = 0 • d = 1", "4x − 3y − 5 = 0 • d = 1"],
        ["3x + 4y − 10 = 0 • d = 10", "3x + 4y − 10 = 0 • d = 10"],
      ],
      "3(x−2) + 4(y−1) = 0 ⇔ 3x + 4y − 10 = 0; ចម្ងាយ d(O, D) = |-10| / 5 = 2។",
      "3x + 4y − 10 = 0 sits at distance 10/5 = 2 from O.",
      "ដាក់តម្លៃដាច់ខាត |-10| = 10 ចែកនឹង √(3²+4²) = 5!"
    ),
  ],
  "les-g10-math-15": [
    ex(
      "ex-g10-math-15-1",
      "មុំ និងប្រសព្វរវាងបន្ទាត់ពីរ",
      "Two-Line Intersection & Angle",
      "គណនាមុំស្រួច α រវាង (D₁): √3 x + y − 1 = 0 និង (D₂): y = 0 (អ័ក្ស Ox)៖",
      "Find acute angle α between (D₁): √3 x + y − 1 = 0 and the x-axis (y = 0):",
      "\\cos\\alpha = \\frac{|n_1 \\cdot n_2|}{||n_1|| ||n_2||}",
      [
        ["α = 60° (cos α = 1/2)", "α = 60° (cos α = 1/2)"],
        ["α = 30° (cos α = √3/2)", "α = 30° (cos α = √3/2)"],
        ["α = 45°", "α = 45°"],
        ["α = 90°", "α = 90°"],
      ],
      "n₁ = (√3, 1), n₂ = (0, 1) ⇒ cos α = |0 + 1| / (2 · 1) = 1/2 ⇒ α = 60°។",
      "cos α = 1 / 2 gives α = 60°.",
      "ពិនិត្យ y = -√3 x + 1 មានមេគុណប្រាប់ទិស -√3 (បង្កើតមុំ 60° នឹង Ox)!"
    ),
  ],
  "les-g10-math-15-p1": [
    ex(
      "ex-g10-math-15-p1-1",
      "វិញ្ញាសាអនុវត្តធរណីមាត្រប្លង់",
      "Analytic Geometry Unit 4 Synthesis",
      "រកបន្ទាត់ (Δ) កាត់តាម A(2, 3) និងកែងនឹងបន្ទាត់ (D): x − 2y + 4 = 0៖",
      "Find line (Δ) passing through A(2, 3) perpendicular to x − 2y + 4 = 0:",
      "Δ ⊥ D ⇒ u_D = (2, 1) ជាណរម៉ាល់ Δ",
      [
        ["2x + y − 7 = 0", "2x + y − 7 = 0"],
        ["x − 2y + 4 = 0", "x − 2y + 4 = 0"],
        ["2x − y − 1 = 0", "2x − y − 1 = 0"],
        ["x + 2y − 8 = 0", "x + 2y − 8 = 0"],
      ],
      "ណរម៉ាល់ D គឺ (1, -2) ⇒ ណរម៉ាល់ Δ គឺ (2, 1) ⇒ 2(x − 2) + 1(y − 3) = 0 ⇔ 2x + y − 7 = 0។",
      "Normal (2, 1) at (2, 3) gives 2x + y − 7 = 0.",
      "ត្រួតពិនិត្យ៖ 1(2) + (-2)(1) = 0 និង 2(2)+3−7 = 0!"
    ),
  ],

  // Unit 5: Trigonometry (5)
  "les-g10-math-03": [
    ex(
      "ex-g10-math-03-1",
      "រូបមន្តបូក-ដកមុំត្រីកោណមាត្រ",
      "Addition Formula Drill",
      "ប្រើ 105° = 60° + 45° គណនាតម្លៃពិតនៃ cos 105°៖",
      "Compute exact cos 105° using 60° + 45°:",
      "cos(a+b) = cos a cos b - sin a sin b",
      [
        ["(√2 − √6)/4", "(√2 − √6)/4"],
        ["(√6 + √2)/4", "(√6 + √2)/4"],
        ["(√6 − √2)/4", "(√6 − √2)/4"],
        ["-(√6 + √2)/4", "-(√6 + √2)/4"],
      ],
      "cos 60° cos 45° − sin 60° sin 45° = (1/2)(√2/2) − (√3/2)(√2/2) = (√2 − √6)/4 < 0 (កាដ្រង់ ២)។",
      "(1/2)(√2/2) − (√3/2)(√2/2) = (√2 − √6)/4 (negative in Q2).",
      "cos 105° ត្រូវតែអវិជ្ជមាន ព្រោះ 105° ស្ថិតក្នុងកាដ្រង់ទី ២!"
    ),
  ],
  "les-g10-math-16": [
    ex(
      "ex-g10-math-16-1",
      "រូបមន្តមុំទ្វេ និងបន្ថយដឺក្រេ",
      "Double Angle & Power Reduction",
      "បើ sin a = -5/13 និង π < a < 3π/2 (cos a = -12/13), គណនា sin(2a) និង cos(2a)៖",
      "Given sin a = -5/13 in Quadrant III (cos a = -12/13), find sin(2a) and cos(2a):",
      "sin 2a = 2 sin a cos a | cos 2a = 1 − 2sin²a",
      [
        ["sin 2a = 120/169 • cos 2a = 119/169", "sin 2a = 120/169 • cos 2a = 119/169"],
        ["sin 2a = -120/169 • cos 2a = -119/169", "sin 2a = -120/169 • cos 2a = -119/169"],
        ["sin 2a = 60/169 • cos 2a = 144/169", "sin 2a = 60/169 • cos 2a = 144/169"],
        ["sin 2a = 120/169 • cos 2a = -119/169", "sin 2a = 120/169 • cos 2a = -119/169"],
      ],
      "sin 2a = 2(-5/13)(-12/13) = +120/169; cos 2a = 1 − 2(25/169) = 119/169។",
      "Product of two negatives gives +120/169; 1 − 50/169 = 119/169.",
      "ផ្ទៀងផ្ទាត់ 120² + 119² = 14400 + 14161 = 28561 = 169²!"
    ),
  ],
  "les-g10-math-17": [
    ex(
      "ex-g10-math-17-1",
      "ដោះស្រាយត្រីកោណតាមស៊ីនុស-កូស៊ីនុស",
      "Law of Cosines & Sines Application",
      "ត្រីកោណ ABC មាន b = 2, c = √6 + √2 ឬ បែបសាមញ្ញ៖ b = 4, c = 4√3, A = 30°។ រកជ្រុង a៖",
      "In triangle ABC with b = 4, c = 4√3, and ∠A = 30°, calculate side a:",
      "a^2 = b^2 + c^2 - 2bc\\cos A",
      [
        ["a = 4 (ត្រីកោណសមបាត!)", "a = 4 (isosceles!)"],
        ["a = 4√3", "a = 4√3"],
        ["a = 8", "a = 8"],
        ["a = √40", "a = √40"],
      ],
      "a² = 16 + 48 − 2(4)(4√3)(√3/2) = 64 − 48 = 16 ⇒ a = 4។",
      "a² = 16 + 48 − 48 = 16 ⇒ a = 4.",
      "ជាត្រីកោណមុំ 30°–30°–120° ដែល b = a = 4 និង c = 4√3!"
    ),
  ],
  "les-g10-math-17-p1": [
    ex(
      "ex-g10-math-17-p1-1",
      "ផ្ទៃក្រឡាហេរ៉ុង និងកាំ r, R",
      "Heron Area, Inradius & Circumradius Drill",
      "ត្រីកោណមានជ្រុង a = 7, b = 8, c = 9។ គណនាផ្ទៃក្រឡា S តាមរូបមន្តហេរ៉ុង៖",
      "Compute area S of a 7-8-9 triangle via Heron's formula:",
      "p = (a+b+c)/2,\\; S = \\sqrt{p(p-a)(p-b)(p-c)}",
      [
        ["S = 12√5", "S = 12√5"],
        ["S = 24√5", "S = 24√5"],
        ["S = 12", "S = 12"],
        ["S = 36", "S = 36"],
      ],
      "p = (7+8+9)/2 = 12 ⇒ S = √[12(5)(4)(3)] = √(144 × 5) = 12√5។",
      "p = 12 gives √(12 · 5 · 4 · 3) = √720 = 12√5.",
      "រៀបជាក្រុមការេ 12 × (4 × 3) = 12²!"
    ),
  ],
  "les-g10-math-u5-exam": [
    ex(
      "ex-g10-math-u5-exam-1",
      "វិញ្ញាសាសំយោគត្រីកោណមាត្រ",
      "Unit 5 Trig Synthesis Problem",
      "ត្រីកោណ ABC មាន a = 5, b = 6, c = 7។ គណនា cos C និងរកថាតើមុំ C ស្រួចឬទាល៖",
      "For triangle sides 5, 6, 7, find cos C and determine if ∠C is acute or obtuse:",
      "cos C = (a² + b² − c²)/(2ab)",
      [
        ["cos C = 1/5 > 0 (មុំស្រួច)", "cos C = 1/5 > 0 (acute)"],
        ["cos C = -1/5 < 0 (មុំទាល)", "cos C = -1/5 < 0 (obtuse)"],
        ["cos C = 0 (មុំកែង)", "cos C = 0 (right)"],
        ["cos C = 1/2 (60°)", "cos C = 1/2 (60°)"],
      ],
      "cos C = (25 + 36 − 49) / (2·5·6) = 12 / 60 = 1/5 > 0 ⇒ ត្រីកោណមុំស្រួចទាំង ៣!",
      "12 / 60 = 1/5 > 0 means even the largest angle C is acute.",
      "5² + 6² = 61 > 49 = 7² ⇒ មុំស្រួច!"
    ),
  ],

  // Unit 6: Statistics & Capstone (4)
  "les-g10-math-18": [
    ex(
      "ex-g10-math-18-1",
      "គណនាមធ្យម មេដ្យាន ម៉ូត នៃតារាង",
      "Central Tendency Summary Drill",
      "ទិន្នន័យតម្លៃ 9 លេខ៖ {2, 4, 4, 5, 7, 8, 9, 10, 14}។ កំណត់ Mo, Me និង x̄៖",
      "For {2, 4, 4, 5, 7, 8, 9, 10, 14} (N = 9), find Mo, Me, and x̄:",
      "N = 9 សេស ⇒ មេដ្យាននៅទីតាំងទី 5",
      [
        ["Mo = 4, Me = 7, x̄ = 7", "Mo = 4, Me = 7, x̄ = 7"],
        ["Mo = 2, Me = 7, x̄ = 8", "Mo = 2, Me = 7, x̄ = 8"],
        ["Mo = 4, Me = 8, x̄ = 7", "Mo = 4, Me = 8, x̄ = 7"],
        ["Mo = 7, Me = 7, x̄ = 63", "Mo = 7, Me = 7, x̄ = 63"],
      ],
      "4 លេចច្រើនជាងគេ (2 ដង) ⇒ Mo = 4; តម្លៃទី 5 គឺ 7 ⇒ Me = 7; ផលបូក = 63 ⇒ x̄ = 63/9 = 7។",
      "Mo = 4 (freq 2), 5th entry Me = 7, and sum 63/9 gives x̄ = 7.",
      "តម្រៀបទិន្នន័យពីតូចទៅធំមុនរកមេដ្យាន!"
    ),
  ],
  "les-g10-math-18-p1": [
    ex(
      "ex-g10-math-18-p1-1",
      "គណនាវ៉ារ្យ៉ង់តាមរូបមន្តប្រសិទ្ធភាព",
      "Shortcut Variance Calculation",
      "សិស្ស 4 នាក់មានតម្លៃ {1, 3, 5, 7}។ គណនាវ៉ារ្យ៉ង់ V និងគម្លាតស្តង់ដារ σ៖",
      "Compute variance V and standard deviation σ of {1, 3, 5, 7}:",
      "V = \\frac{\\sum x_i^2}{N} - \\bar{x}^2",
      [
        ["V = 5, σ = √5", "V = 5, σ = √5"],
        ["V = 20, σ = 2√5", "V = 20, σ = 2√5"],
        ["V = 4, σ = 2", "V = 4, σ = 2"],
        ["V = 2.5, σ = √2.5", "V = 2.5, σ = √2.5"],
      ],
      "x̄ = 4; (1+9+25+49)/4 − 4² = 84/4 − 16 = 21 − 16 = 5 ⇒ σ = √5។",
      "(84/4) − 16 = 21 − 16 = 5 yields σ = √5.",
      "រូបមន្ត ∑x_i²/N − x̄² ជួយកាត់បន្ថយលេខទសភាគពេលមធ្យមមិនមែនចំនួនគត់!"
    ),
  ],
  "les-g10-math-18-p2": [
    ex(
      "ex-g10-math-18-p2-1",
      "តារាងប្រេកង់ មធ្យម និងគម្លាតស្តង់ដារ",
      "Frequency Distribution Variance Drill",
      "ទិន្នន័យតារាង៖ x=10 (n=1), x=14 (n=2), x=18 (n=1) (N = 4)។ គណនា x̄, V, σ៖",
      "For frequency data x=10 (1), x=14 (2), x=18 (1) (N=4), compute x̄, V, σ:",
      "V = \\frac{\\sum n_i(x_i - \\bar{x})^2}{N}",
      [
        ["x̄ = 14, V = 8, σ = 2√2", "x̄ = 14, V = 8, σ = 2√2"],
        ["x̄ = 14, V = 16, σ = 4", "x̄ = 14, V = 16, σ = 4"],
        ["x̄ = 14, V = 4, σ = 2", "x̄ = 14, V = 4, σ = 2"],
        ["x̄ = 15, V = 8, σ = 2√2", "x̄ = 15, V = 8, σ = 2√2"],
      ],
      "x̄ = 56/4 = 14; V = [1(-4)² + 2(0)² + 1(4)²]/4 = 32/4 = 8 ⇒ σ = √8 = 2√2។",
      "Weighted sum gives x̄ = 14 and V = (16 + 0 + 16)/4 = 8.",
      "កុំភ្លេចគុណប្រេកង់ n_i នឹង (x_i − x̄)²!"
    ),
  ],
  "les-g10-math-u6-exam": [
    ex(
      "ex-g10-math-u6-exam-1",
      "វិញ្ញាសាសមាសថ្នាក់ទី ១០",
      "Grade 10 Final Multi-Topic Synthesis",
      "ដោះស្រាយ ២ សំណួរសំខាន់៖ (១) ចម្ងាយពី M(1, -1) ទៅបន្ទាត់ 4x − 3y − 2 = 0, (២) កំពូលប៉ារ៉ាបូល y = x² − 2x + 5៖",
      "Solve two final items: (1) distance from M(1, -1) to 4x − 3y − 2 = 0; (2) vertex S of y = x² − 2x + 5:",
      "d = |ax₀+by₀+c|/√(a²+b²) | S(-b/2a, f(x_S))",
      [
        ["d = 1 • S(1, 4)", "d = 1 • S(1, 4)"],
        ["d = 5 • S(1, 4)", "d = 5 • S(1, 4)"],
        ["d = 1 • S(-1, 8)", "d = 1 • S(-1, 8)"],
        ["d = 9/5 • S(2, 5)", "d = 9/5 • S(2, 5)"],
      ],
      "d = |4(1) − 3(-1) − 2| / √(16+9) = |4+3−2|/5 = 5/5 = 1; កំពូល x_S = 1, y_S = 1−2+5 = 4 ⇒ S(1, 4)។",
      "Distance = 5/5 = 1, and vertex is S(1, 4).",
      "ត្រួតពិនិត្យសញ្ញាដកក្នុង -3(-1) = +3 និង x_S = -(-2)/2 = +1!"
    ),
  ],
  "les-g10-math-19": [
    ex(
      "ex-g10-math-19-1",
      "ទ្រឹស្តីបទសំណល់",
      "Remainder Theorem",
      "រកតម្លៃ $m$ ដើម្បីឱ្យ $P(x) = x^3 - 3x + m$ ចែកដាច់នឹង $(x - 2)$ ៖",
      "Find m so that P(x) = x³ - 3x + m is divisible by (x - 2):",
      "P(2) = 0",
      [
        ["m = -2", "m = -2"],
        ["m = 2", "m = 2"],
        ["m = 14", "m = 14"],
        ["m = -14", "m = -14"],
      ],
      "$P(2) = 8 - 6 + m = 0 \\implies m = -2$។",
      "P(2) = 8 - 6 + m = 0 ⇒ m = -2.",
      "ចែកដាច់នឹង $(x - 2)$ លុះត្រាតែ $P(2) = 0$!"
    ),
  ],
  "les-g10-math-20": [
    ex(
      "ex-g10-math-20-1",
      "សមីការរង្វង់",
      "Circle Equation",
      "សរសេរសមីការរង្វង់ផ្ចិត $I(-1, 4)$ កាំ $R = 5$ ៖",
      "Equation of circle centered at I(-1, 4) with radius 5:",
      "(x - a)^2 + (y - b)^2 = R^2",
      [
        ["(x + 1)² + (y - 4)² = 25", "(x + 1)² + (y - 4)² = 25"],
        ["(x - 1)² + (y + 4)² = 25", "(x - 1)² + (y + 4)² = 25"],
        ["(x + 1)² + (y - 4)² = 5", "(x + 1)² + (y - 4)² = 5"],
        ["(x - 1)² + (y - 4)² = 25", "(x - 1)² + (y - 4)² = 25"],
      ],
      "$(x - (-1))^2 + (y - 4)^2 = 5^2 \\implies (x + 1)^2 + (y - 4)^2 = 25$។",
      "(x + 1)² + (y - 4)² = 25.",
      "កុំភ្លេចលើកកាំជាការេ $R^2 = 25$!"
    ),
  ],
  "les-g10-math-21": [
    ex(
      "ex-g10-math-21-1",
      "បន្សំ vs ចម្លាស់",
      "Combinations vs Permutations",
      "មានសិស្ស ៦ នាក់។ តើមានប៉ុន្មានរបៀបដើម្បីជ្រើសរើសប្រធាន ១ និងអនុប្រធាន ១?",
      "From 6 students, how many ways to pick 1 president and 1 vice-president?",
      "A_6^2 = 6 \\times 5",
      [
        ["30", "30"],
        ["15", "15"],
        ["12", "12"],
        ["36", "36"],
      ],
      "តំណែងខុសគ្នា (គិតលំដាប់) $\\implies A_6^2 = 6 \\times 5 = 30$ (15 ជាបន្សំមិនគិតតំណែង)។",
      "Order matters (distinct roles) ⇒ 6 × 5 = 30.",
      "តំណែងខុសគ្នាប្រើចម្លាស់ $A_n^k$!"
    ),
  ],
  "les-g10-math-22": [
    ex(
      "ex-g10-math-22-1",
      "បំលែងចាំង",
      "Dilation",
      "បំលែងចាំងផ្ចិត $O$ មេគុណ $k = -2$ នាំចំណុច $B(3, -1)$ ទៅណា?",
      "Dilation centered at O with k = -2 maps B(3, -1) to:",
      "(x', y') = (kx, ky)",
      [
        ["(-6, 2)", "(-6, 2)"],
        ["(6, -2)", "(6, -2)"],
        ["(1, -3)", "(1, -3)"],
        ["(-6, -2)", "(-6, -2)"],
      ],
      "$x' = -2(3) = -6, y' = -2(-1) = 2 \\implies (-6, 2)$។",
      "(-2×3, -2×(-1)) = (-6, 2).",
      "គុណកូអរដោនេទាំងពីរនឹង $k$!"
    ),
  ],
  "les-g10-math-23": [
    ex(
      "ex-g10-math-23-1",
      "ភាពកែងក្នុងលំហ",
      "Orthogonality in Space",
      "ក្នុងគូប $ABCD.A'B'C'D'$ តើទ្រនុង $BB'$ កែងនឹងប្លង់ណា?",
      "In cube ABCD.A'B'C'D', edge BB' is perpendicular to which plane?",
      "BB' \\perp BA, \\quad BB' \\perp BC",
      [
        ["(ABCD)", "(ABCD)"],
        ["(ABB'A')", "(ABB'A')"],
        ["(BCC'B')", "(BCC'B')"],
        ["(BDD'B')", "(BDD'B')"],
      ],
      "$BB'$ កែងនឹងបន្ទាត់កាត់គ្នា $BA$ និង $BC$ ក្នុងប្លង់ $(ABCD)$ $\\implies BB' \\perp (ABCD)$។",
      "BB' is perpendicular to BA and BC in plane (ABCD).",
      "កែងនឹងបន្ទាត់កាត់គ្នា ២ ក្នុងប្លង់!"
    ),
  ],
};

export function getG10MathInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_MATH_EXERCISES[lessonId];
}
