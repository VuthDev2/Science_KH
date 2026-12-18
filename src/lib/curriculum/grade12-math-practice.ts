import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_MATH_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-math-11": chk(
    "g12m11-chk",
    "\u178f\u17be\u179a\u17b6\u1784\u178e\u17b6\u1781\u17b6\u1784\u1780\u17d2\u179a\u17c4\u1798\u1787\u17b6\u179a\u17b6\u1784\u1798\u17b7\u1793\u1780\u17c6\u178e\u178f\u17cb (Indeterminate Form) \u1780\u17d2\u1793\u17bb\u1784\u1782\u178e\u17b7\u178f\u179c\u17b7\u1791\u17d2\u1799\u17b6\u179c\u17b7\u1797\u17b6\u1782\u1790\u17d2\u1793\u17b6\u1780\u17cb\u1791\u17b8 \u17e1\u17e2?",
    "Which of the following is a classic indeterminate form in calculus?",
    [
      ["0/0", "0/0"],
      ["0/1", "0/1"],
      ["1/0", "1/0"],
      ["∞ + ∞", "\u221e + \u221e"],
    ],
    "\u179a\u17b6\u1784 [0/0], [\u221e/\u221e], [\u221e - \u221e], [0 \u00d7 \u221e] \u1787\u17b6\u179a\u17b6\u1784\u1798\u17b7\u1793\u1780\u17c6\u178e\u178f\u17cb\u178a\u17c2\u179b\u1791\u17b6\u1798\u1791\u17b6\u179a\u1780\u17b6\u179a\u179f\u1798\u17d2\u179a\u17bd\u179b \u17ac\u1782\u17bb\u178e\u1780\u1793\u17d2\u179f\u17c4\u1798\u1780\u17c6\u1794\u17d2\u179b\u17c1!",
    "Forms 0/0, \u221e/\u221e, \u221e-\u221e, and 0\u00d7\u221e are indeterminate forms requiring algebraic transformation."
  ),

  "les-g12-math-11-p1": chk(
    "g12m11p1-chk",
    "\u1796\u17c1\u179b\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f\u1793\u17c3\u1794\u17d2\u179a\u1797\u17b6\u1782\u1796\u17a0\u17bb\u1792\u17b6\u1780\u17b6\u179b\u178e\u17b6 x -> \u221e \u178f\u17be\u1782\u17c1\u178f\u17d2\u179a\u17bc\u179c\u1796\u17b7\u1793\u17b7\u178f\u17d2\u1799\u17a2\u17d2\u179c\u17b8\u1798\u17bb\u1793\u1782\u17c1?",
    "When evaluating the limit of a rational polynomial ratio at infinity, what should be inspected first?",
    [
      ["ដឺក្រេខ្ពស់បំផុតនៃភាគយក និងភាគបែង", "Highest degrees of numerator and denominator"],
      ["តួថេរចុងក្រោយ", "Constant term"],
      ["ផលគុណនៃឫស", "Product of roots"],
      ["តម្លៃដេរីវេ", "Derivatives"],
    ],
    "\u1794\u17be\u178a\u17ba\u1780\u17d2\u179a\u17c1\u179f\u17d2\u1798\u17be\u1782\u17d2\u1793\u17b6 \u179b\u17b8\u1798\u17b8\u178f\u179f\u17d2\u1798\u17be\u1795\u179b\u1792\u17c0\u1794\u1798\u17c1\u1782\u17bb\u178e\u179f\u17d2\u179c\u17d0\u1799\u1782\u17bb\u178e\u1781\u17d2\u1796\u179f\u17cb\u1794\u17c6\u1795\u17bb\u178f!",
    "If degrees are equal, the limit is the ratio of leading coefficients."
  ),

  "les-g12-math-11-p2": chk(
    "g12m11p2-chk",
    "\u178f\u17be\u178f\u1798\u17d2\u179b\u17c3\u1793\u17c3 lim_{x->0} (sin 3x)/(3x) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "What is the value of lim_{x->0} (sin 3x)/(3x)?",
    [
      ["1", "1"],
      ["3", "3"],
      ["0", "0"],
      ["1/3", "1/3"],
    ],
    "\u178f\u17b6\u1798\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1782\u17d2\u179a\u17b9\u17c7 lim_{u->0} (sin u)/u = 1 \u1787\u17b6\u1793\u17b7\u1785\u17d2\u1785!",
    "By standard identity lim_{u->0} (sin u)/u = 1."
  ),

  "les-g12-math-12": chk(
    "g12m12-chk",
    "\u178f\u17be\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd f(x) \u1787\u17b6\u1794\u17cb\u178f\u17d2\u179a\u1784\u17cb x = a \u179b\u17bb\u17c7\u178f\u17d2\u179a\u17b6\u178f\u17c2\u179b\u1780\u17d2\u1781\u1781\u178e\u17d2\u178c\u178e\u17b6\u178f\u17d2\u179a\u17bc\u179c\u1794\u17b6\u1793\u1795\u17d2\u1791\u17c0\u1784\u1795\u17d2\u1791\u17b6\u178f\u17cb?",
    "A function f(x) is continuous at x = a if and only if:",
    [
      ["lim_{x->a} f(x) = f(a)", "lim_{x->a} f(x) = f(a)"],
      ["f(a) = 0", "f(a) = 0"],
      ["f'(a) = 0", "f'(a) = 0"],
      ["lim_{x->a} f(x) = +∞", "lim_{x->a} f(x) = +\u221e"],
    ],
    "\u1797\u17b6\u1796\u1787\u17b6\u1794\u17cb\u1791\u17b6\u1798\u1791\u17b6\u179a\u17b1\u17d2\u1799\u179b\u17b8\u1798\u17b8\u178f\u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u178f\u1798\u17d2\u179b\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u178f\u17d2\u179a\u1784\u17cb\u1785\u17c6\u178e\u17bb\u1785\u1793\u17c4\u17c7!",
    "Continuity requires the limit to equal the function value at that point."
  ),

  "les-g12-math-12-p1": chk(
    "g12m12p1-chk",
    "\u1794\u17be f \u1787\u17b6\u1794\u17cb\u179b\u17be [1, 3] \u17a0\u17be\u1799 f(1) = -4 \u1793\u17b7\u1784 f(3) = 5 \u178f\u17be\u179f\u1798\u17b8\u1780\u17b6\u179a f(x) = 0 \u1798\u17b6\u1793\u17ab\u179f\u179b\u17be (1, 3) \u17ac\u1791\u17c1?",
    "If f is continuous on [1, 3] with f(1) = -4 and f(3) = 5, does f(x) = 0 have a root in (1, 3)?",
    [
      ["មានយ៉ាងហោចណាស់ឫសមួយ តាមទ្រឹស្តីបទតម្លៃកណ្តាល", "At least one root exists by IVT"],
      ["គ្មានឫសទេ", "No root exists"],
      ["មានឫសតែត្រង់ x = 2", "Root is strictly at x = 2"],
      ["មិនអាចសន្និដ្ឋានបាន", "Inconclusive"],
    ],
    "\u178a\u17c4\u1799 f(1) \u00b7 f(3) = -20 < 0 \u178f\u17b6\u1798 IVT \u179f\u1798\u17b8\u1780\u17b6\u179a\u1798\u17b6\u1793\u17ab\u179f c \u2208 (1, 3) \u1799\u17c9\u17b6\u1784\u178f\u17b7\u1785\u1798\u17bd\u1799!",
    "Opposite signs across a continuous interval guarantee at least one root by IVT."
  ),

  "les-g12-math-13": chk(
    "g12m13-chk",
    "\u178f\u17be\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u178e\u17b6\u1787\u17b6\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1788\u179a\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd f(x) = (3x - 1)/(x - 2)?",
    "Which line is the vertical asymptote of f(x) = (3x - 1)/(x - 2)?",
    [
      ["x = 2", "x = 2"],
      ["y = 3", "y = 3"],
      ["x = -2", "x = -2"],
      ["y = 2", "y = 2"],
    ],
    "\u1797\u17b6\u1782\u1794\u17c2\u1784\u179f\u17bc\u1793\u17d2\u1799\u178f\u17d2\u179a\u1784\u17cb x = 2 \u1793\u17b7\u1784\u179b\u17b8\u1798\u17b8\u178f\u179f\u17d2\u1798\u17be \u00b1\u221e \u1793\u17b6\u17c6\u17b1\u17d2\u1799 x = 2 \u1787\u17b6\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1788\u179a!",
    "The denominator vanishes at x = 2 with infinite limits, making x = 2 the vertical asymptote."
  ),

  "les-g12-math-13-p1": chk(
    "g12m13p1-chk",
    "\u1794\u17be lim_{x->+\u221e} [f(x) - (2x + 1)] = 0 \u178f\u17be\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb y = 2x + 1 \u1787\u17b6\u17a2\u17d2\u179c\u17b8\u1793\u17c3\u1780\u17d2\u179a\u17b6\u1794?",
    "If lim_{x->+\u221e} [f(x) - (2x + 1)] = 0, what is line y = 2x + 1 relative to the curve?",
    [
      ["អាស៊ីមតូតទ្រេត (Oblique Asymptote)", "Oblique Asymptote"],
      ["អាស៊ីមតូតដេក", "Horizontal Asymptote"],
      ["អាស៊ីមតូតឈរ", "Vertical Asymptote"],
      ["បន្ទាត់ប៉ះ", "Tangent line"],
    ],
    "\u178f\u17b6\u1798\u1793\u17b7\u1799\u1798\u1793\u17d0\u1799 \u1794\u17be lim [f(x) - (ax + b)] = 0 \u1793\u17c4\u17c7 y = ax + b \u1787\u17b6\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1791\u17d2\u179a\u17c1\u178f!",
    "By definition, lim [f(x) - (ax + b)] = 0 makes y = ax + b an oblique asymptote."
  ),

  "les-g12-math-14": chk(
    "g12m14-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u178a\u17c1\u179a\u17b8\u179c\u17c1\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u1794\u178e\u17d2\u178f\u17b6\u1780\u17cb [f(u)]' \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u17a2\u17d2\u179c\u17b8?",
    "What is the chain rule formula for the derivative of a composite function [f(u)]'?",
    [
      ["u' · f'(u)", "u' \u00b7 f'(u)"],
      ["f'(u)", "f'(u)"],
      ["u · f'(u)", "u \u00b7 f'(u)"],
      ["f'(u')", "f'(u')"],
    ],
    "\u179c\u17b7\u1792\u17b6\u1793\u1781\u17d2\u179f\u17c2\u179f\u1784\u17d2\u179c\u17b6\u1780\u17cb (Chain Rule)\u17d6 [f(u)]' = u' \u00b7 f'(u)!",
    "Chain rule: derivative of outer function times derivative of inner function: u' \u00b7 f'(u)."
  ),

  "les-g12-math-14-p1": chk(
    "g12m14p1-chk",
    "\u178f\u17be\u178a\u17c1\u179a\u17b8\u179c\u17c1\u1793\u17c3 f(x) = e^(5x) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u17a2\u17d2\u179c\u17b8?",
    "What is the derivative of f(x) = e^(5x)?",
    [
      ["5 e^(5x)", "5 e^(5x)"],
      ["e^(5x)", "e^(5x)"],
      ["(1/5) e^(5x)", "(1/5) e^(5x)"],
      ["5x e^(5x)", "5x e^(5x)"],
    ],
    "(e^u)' = u' e^u \u1793\u17b6\u17c6\u17b1\u17d2\u1799 (e^(5x))' = 5 e^(5x)!",
    "Using (e^u)' = u' e^u gives 5 e^(5x)."
  ),

  "les-g12-math-15": chk(
    "g12m15-chk",
    "\u1794\u17be f'(x) > 0 \u179b\u17be\u1785\u1793\u17d2\u179b\u17c4\u17c7 (a, b) \u178f\u17be f(x) \u1798\u17b6\u1793\u179b\u1780\u17d2\u1781\u178e\u17c8\u178a\u17bc\u1785\u1798\u17d2\u178f\u17c1\u1785\u179b\u17be\u1785\u1793\u17d2\u179b\u17c4\u17c7\u1793\u17c4\u17c7?",
    "If f'(x) > 0 on (a, b), how does f(x) behave on that interval?",
    [
      ["f ជាអនុគមន៍កើនដាច់ខាត", "f is strictly increasing"],
      ["f ជាអនុគមន៍ចុះដាច់ខាត", "f is strictly decreasing"],
      ["f ជាអនុគមន៍ថេរ", "f is constant"],
      ["f មានតម្លៃអវិជ្ជមាន", "f is negative"],
    ],
    "\u178a\u17c1\u179a\u17b8\u179c\u17c1\u179c\u17b7\u1787\u17d2\u1787\u1798\u17b6\u1793 f'(x) > 0 \u1794\u1789\u17d2\u1787\u17b6\u1780\u17cb\u1790\u17b6\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u1780\u17be\u1793\u178a\u17b6\u1785\u17cb\u1781\u17b6\u178f\u179b\u17be\u1785\u1793\u17d2\u179b\u17c4\u17c7\u1793\u17c4\u17c7!",
    "A positive derivative f'(x) > 0 implies strictly increasing behavior."
  ),

  "les-g12-math-15-p1": chk(
    "g12m15p1-chk",
    "\u1785\u17c6\u178e\u17bb\u1785 x0 \u1787\u17b6\u1785\u17c6\u178e\u17bb\u1785\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6\u1792\u17c0\u1794\u1793\u17c3 f(x) \u1780\u17b6\u179b\u178e\u17b6 f'(x0) = 0 \u17a0\u17be\u1799 f'(x) \u1794\u17d2\u178f\u17bc\u179a\u179f\u1789\u17d2\u1789\u17b6\u1796\u17b8\u17d6",
    "Point x0 is a local minimum if f'(x0) = 0 and f'(x) changes sign from:",
    [
      ["អវិជ្ជមាន (-) ទៅវិជ្ជមាន (+)", "Negative (-) to positive (+)"],
      ["វិជ្ជមាន (+) ទៅអវិជ្ជមាន (-)", "Positive (+) to negative (-)"],
      ["មិនប្តូរសញ្ញាទេ", "No sign change"],
      ["វិជ្ជមានជានិច្ច", "Always positive"],
    ],
    "\u178a\u17c1\u179a\u17b8\u179c\u17c1\u1794\u17d2\u178f\u17bc\u179a\u1796\u17b8 (-) \u1798\u1780 (+) \u1794\u1789\u17d2\u1787\u17b6\u1780\u17cb\u1790\u17b6\u1781\u17d2\u179f\u17c2\u1780\u17c4\u1784\u1785\u17bb\u17c7\u178a\u179b\u17cb\u1794\u17b6\u178f\u179a\u17bd\u1785\u17a1\u17be\u1784\u179c\u17b7\u1789 \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u1787\u17b6\u1785\u17c6\u178e\u17bb\u1785\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6!",
    "Sign change of f' from negative to positive establishes a local minimum."
  ),

  "les-g12-math-16": chk(
    "g12m16-chk",
    "\u178f\u17be\u178a\u17c2\u1793\u1780\u17c6\u178e\u178f\u17cb\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd f(x) = ln(2x - 4) \u1782\u17ba\u1787\u17b6\u1785\u1793\u17d2\u179b\u17c4\u17c7\u178e\u17b6?",
    "What is the domain of f(x) = ln(2x - 4)?",
    [
      ["(2, +∞)", "(2, +\u221e)"],
      ["[2, +∞)", "[2, +\u221e)"],
      ["R", "R"],
      ["(0, +∞)", "(0, +\u221e)"],
    ],
    "\u179b\u17c4\u1780\u17b6\u179a\u17b8\u178f\u1780\u17c6\u178e\u178f\u17cb\u1794\u17b6\u1793\u1780\u17b6\u179b\u178e\u17b6\u1780\u1793\u17d2\u179f\u17c4\u1798\u1781\u17b6\u1784\u1780\u17d2\u1793\u17bb\u1784\u179c\u17b7\u1787\u17d2\u1787\u1798\u17b6\u1793\u178a\u17b6\u1785\u17cb\u1781\u17b6\u178f\u17d6 2x - 4 > 0 => 2x > 4 => x > 2!",
    "Natural logarithm requires argument strictly positive: 2x - 4 > 0 => x > 2."
  ),

  "les-g12-math-16-p1": chk(
    "g12m16p1-chk",
    "\u178f\u17be\u1785\u17c6\u178e\u17bb\u1785 I(a, b) \u1787\u17b6\u1795\u17d2\u1785\u17b7\u178f\u1786\u17d2\u179b\u17bb\u17c7\u1793\u17c3\u1780\u17d2\u179a\u17b6\u1794 f(x) \u179b\u17bb\u17c7\u178f\u17d2\u179a\u17b6\u178f\u17c2\u179b\u1780\u17d2\u1781\u1781\u178e\u17d2\u178c\u178e\u17b6\u178f\u17d2\u179a\u17bc\u179c\u1794\u17b6\u1793\u1794\u17c6\u1796\u17c1\u1789?",
    "Point I(a, b) is a center of symmetry of curve f(x) if and only if:",
    [
      ["f(2a - x) + f(x) = 2b", "f(2a - x) + f(x) = 2b"],
      ["f(a - x) = f(a + x)", "f(a - x) = f(a + x)"],
      ["f'(a) = b", "f'(a) = b"],
      ["f(a) = b", "f(a) = b"],
    ],
    "\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1795\u17d2\u1785\u17b7\u178f\u1786\u17d2\u179b\u17bb\u17c7\u17d6 f(2a - x) + f(x) = 2b \u1785\u17c6\u1796\u17c4\u17c7\u1782\u17d2\u179a\u1794\u17cb x \u1780\u17d2\u1793\u17bb\u1784\u178a\u17c2\u1793!",
    "Symmetry center criterion: f(2a - x) + f(x) = 2b."
  ),

  "les-g12-math-01": chk(
    "g12m01-chk",
    "\u178f\u17be\u1796\u17d2\u179a\u17b8\u1798\u17b8\u1791\u17b8\u179c\u1793\u17c3 f(x) = 1 / (2x + 1) \u1782\u17ba\u17a2\u17d2\u179c\u17b8 \u1785\u17c6\u1796\u17c4\u17c7 x > -1/2?",
    "What is the primitive of f(x) = 1 / (2x + 1) for x > -1/2?",
    [
      ["(1/2) ln(2x + 1) + C", "(1/2) ln(2x + 1) + C"],
      ["ln(2x + 1) + C", "ln(2x + 1) + C"],
      ["2 ln(2x + 1) + C", "2 ln(2x + 1) + C"],
      ["-1 / (2x + 1)² + C", "-1 / (2x + 1)\u00b2 + C"],
    ],
    "\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f \u222b [u'/u] = ln|u| \u1793\u17b6\u17c6\u17b1\u17d2\u1799 \u222b [1/(2x+1)] dx = (1/2) ln(2x + 1) + C!",
    "Using \u222b (u'/u) dx = ln|u| gives (1/2) ln(2x + 1) + C."
  ),

  "les-g12-math-06": chk(
    "g12m06-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1782\u178e\u1793\u17b6\u1798\u17b6\u178c\u179f\u17bc\u179b\u17b8\u178f\u1794\u1784\u17d2\u179c\u17b7\u179b\u1787\u17bb\u17c6\u179c\u17b7\u1789\u17a2\u17d0\u1780\u17d2\u179f Ox \u179b\u17be [a, b] \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the volume formula for revolving y = f(x) about the x-axis on [a, b]?",
    [
      ["V = π ∫_a^b [f(x)]² dx", "V = \u03c0 \u222b_a^b [f(x)]\u00b2 dx"],
      ["V = ∫_a^b [f(x)]² dx", "V = \u222b_a^b [f(x)]\u00b2 dx"],
      ["V = 2π ∫_a^b f(x) dx", "V = 2\u03c0 \u222b_a^b f(x) dx"],
      ["V = π ∫_a^b f(x) dx", "V = \u03c0 \u222b_a^b f(x) dx"],
    ],
    "\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1794\u1793\u17d2\u1791\u17c7\u178c\u17b8\u179f\u1794\u1784\u17d2\u179c\u17b7\u179b\u1787\u17bb\u17c6\u179c\u17b7\u1789 Ox \u1782\u17ba V = \u03c0 \u222b_a^b [f(x)]\u00b2 dx!",
    "Revolving around x-axis: V = \u03c0 \u222b_a^b [f(x)]\u00b2 dx."
  ),

  "les-g12-math-17": chk(
    "g12m17-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u178a\u17c4\u1799\u1795\u17d2\u1793\u17c2\u1780\u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the integration by parts formula?",
    [
      ["∫ u dv = uv - ∫ v du", "\u222b u dv = uv - \u222b v du"],
      ["∫ u dv = uv + ∫ v du", "\u222b u dv = uv + \u222b v du"],
      ["∫ u dv = u'v - uv'", "\u222b u dv = u'v - uv'"],
      ["∫ u dv = u du · v dv", "\u222b u dv = u du \u00b7 v dv"],
    ],
    "\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u178a\u17c4\u1799\u1795\u17d2\u1793\u17c2\u1780\u17d6 \u222b u dv = uv - \u222b v du!",
    "Integration by parts formula: \u222b u dv = uv - \u222b v du."
  ),

  "les-g12-math-17-p1": chk(
    "g12m17p1-chk",
    "\u1796\u17c1\u179b\u1792\u17d2\u179c\u17be\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u178a\u17c4\u1799\u1794\u17d2\u178f\u17bc\u179a\u17a2\u1790\u17c1\u179a u = g(x) \u179b\u17be\u1785\u1793\u17d2\u179b\u17c4\u17c7 [a, b] \u178f\u17be\u178f\u17d2\u179a\u17bc\u179c\u1792\u17d2\u179c\u17be\u17a2\u17d2\u179c\u17b8\u1785\u17c6\u1796\u17c4\u17c7\u1782\u17c4\u179b?",
    "When applying u-substitution u = g(x) to a definite integral on [a, b], what must be done to the bounds?",
    [
      ["ប្តូរគោលទៅជា g(a) និង g(b)", "Change bounds to g(a) and g(b)"],
      ["រក្សាគោល a និង b ដដែល", "Keep bounds a and b unchanged"],
      ["គុណគោលនឹង 2", "Multiply bounds by 2"],
      ["ប្តូរតែគោលលើ", "Change only upper bound"],
    ],
    "\u1796\u17c1\u179b\u1794\u17d2\u178f\u17bc\u179a\u17a2\u1790\u17c1\u179a \u178f\u17d2\u179a\u17bc\u179c\u1794\u17d2\u178f\u17bc\u179a\u1782\u17c4\u179b\u1796\u17b8 x \u1791\u17c5 u \u1782\u17ba g(a) \u1793\u17b7\u1784 g(b)!",
    "Bounds must be transformed: x=a => u=g(a) and x=b => u=g(b)."
  ),

  "les-g12-math-17-p2": chk(
    "g12m17p2-chk",
    "\u178f\u17be\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u179c\u178a\u17d2\u178f (Cyclic Integral) \u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u178f\u17b6\u1798\u179c\u17b7\u1792\u17b8\u178e\u17b6?",
    "How is a cyclic integral evaluated?",
    [
      ["ធ្វើអាំងតេក្រាលដោយផ្នែកពីរដង រួចដោះស្រាយសមីការពិជគណិតរក I", "Integrate by parts twice and solve algebraically for I"],
      ["ប្តូរអថេរ 3 ដង", "Substitute three times"],
      ["ប្រើរូបមន្តដេរីវេ", "Use derivative rules"],
      ["មិនអាចគណនាបាន", "Cannot be solved"],
    ],
    "\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u178a\u17c4\u1799\u1795\u17d2\u1793\u17c2\u1780 \u17e2 \u178a\u1784 \u1794\u1784\u17d2\u1780\u17be\u178f\u178f\u17bd -I \u1793\u17b6\u17c6\u17b1\u17d2\u1799 2I = f(x) => I = f(x)/2!",
    "Integrating by parts twice yields an algebraic equation: 2I = f(x) => I = f(x)/2."
  ),

  "les-g12-math-17-p3": chk(
    "g12m17p3-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6\u1781\u178e\u17d2\u178c\u178a\u17c4\u1799\u1781\u17d2\u179f\u17c2\u1780\u17c4\u1784\u1796\u17b8\u179a f(x) \u2265 g(x) \u179b\u17be [a, b] \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the area formula between two curves f(x) \u2265 g(x) on [a, b]?",
    [
      ["S = ∫_a^b [f(x) - g(x)] dx", "S = \u222b_a^b [f(x) - g(x)] dx"],
      ["S = ∫_a^b [f(x) + g(x)] dx", "S = \u222b_a^b [f(x) + g(x)] dx"],
      ["S = ∫_a^b f(x) · g(x) dx", "S = \u222b_a^b f(x) \u00b7 g(x) dx"],
      ["S = π ∫_a^b [f(x) - g(x)]² dx", "S = \u03c0 \u222b_a^b [f(x) - g(x)]\u00b2 dx"],
    ],
    "\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6\u1781\u178e\u17d2\u178c\u178a\u17c4\u1799\u1781\u17d2\u179f\u17c2\u1780\u17c4\u1784\u1796\u17b8\u179a\u17d6 S = \u222b_a^b [f(x) - g(x)] dx (\u1780\u17c4\u1784\u179b\u17be \u178a\u1780 \u1780\u17c4\u1784\u1780\u17d2\u179a\u17c4\u1798)!",
    "Area between two curves: S = \u222b_a^b [f(x) - g(x)] dx."
  ),

  "les-g12-math-03": chk(
    "g12m03-chk",
    "\u178f\u17be\u1785\u1798\u17d2\u179b\u17be\u1799\u1791\u17bc\u1791\u17c5\u1793\u17c3\u179f\u1798\u17b8\u1780\u17b6\u179a y' + 2y = 0 \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the general solution of y' + 2y = 0?",
    [
      ["y = C e^(-2x)", "y = C e^(-2x)"],
      ["y = C e^(2x)", "y = C e^(2x)"],
      ["y = -2x + C", "y = -2x + C"],
      ["y = C e^(-x/2)", "y = C e^(-x/2)"],
    ],
    "y' + ay = 0 \u1798\u17b6\u1793\u1785\u1798\u17d2\u179b\u17be\u1799 y = C e^(-ax)\u17d4 \u178a\u17c4\u1799 a = 2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 y = C e^(-2x)!",
    "y' + ay = 0 has solution y = C e^(-ax); here a = 2 => y = C e^(-2x)."
  ),

  "les-g12-math-07": chk(
    "g12m07-chk",
    "\u179f\u1798\u17b8\u1780\u17b6\u179a r\u00b2 - 7r + 12 = 0 \u1798\u17b6\u1793\u17ab\u179f r1 = 3, r2 = 4\u17d4 \u178f\u17be\u1785\u1798\u17d2\u179b\u17be\u1799\u1791\u17bc\u1791\u17c5\u1793\u17c3 y'' - 7y' + 12y = 0 \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "Characteristic equation has roots r1 = 3, r2 = 4. What is the general solution of y'' - 7y' + 12y = 0?",
    [
      ["y = C1 e^(3x) + C2 e^(4x)", "y = C1 e^(3x) + C2 e^(4x)"],
      ["y = (C1 x + C2) e^(3x)", "y = (C1 x + C2) e^(3x)"],
      ["y = C1 cos 3x + C2 sin 4x", "y = C1 cos 3x + C2 sin 4x"],
      ["y = C1 e^(-3x) + C2 e^(-4x)", "y = C1 e^(-3x) + C2 e^(-4x)"],
    ],
    "\u1780\u179a\u178e\u17b8\u17ab\u179f\u1796\u17b7\u178f\u1796\u17b8\u179a\u1795\u17d2\u179f\u17c1\u1784\u1782\u17d2\u1793\u17b6\u17d6 y = C1 e^(r1 x) + C2 e^(r2 x) = C1 e^(3x) + C2 e^(4x)!",
    "Two distinct real roots yield y = C1 e^(3x) + C2 e^(4x)."
  ),

  "les-g12-math-18": chk(
    "g12m18-chk",
    "\u178f\u17be\u1785\u1798\u17d2\u179b\u17be\u1799\u178a\u17c4\u1799\u17a1\u17c2\u1780 yp \u1793\u17c3\u179f\u1798\u17b8\u1780\u17b6\u179a y'' - 4y = 8 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "What is the particular solution yp of y'' - 4y = 8?",
    [
      ["yp = -2", "yp = -2"],
      ["yp = 2", "yp = 2"],
      ["yp = -4", "yp = -4"],
      ["yp = 8", "yp = 8"],
    ],
    "\u178f\u17b6\u1784 yp = A => -4A = 8 => A = -2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 yp = -2!",
    "Constant solution: -4A = 8 => A = -2."
  ),

  "les-g12-math-18-p1": chk(
    "g12m18p1-chk",
    "\u179f\u1798\u17b8\u1780\u17b6\u179a\u179f\u1798\u17d2\u1782\u17b6\u179b\u17cb r\u00b2 + 1 = 0 \u1798\u17b6\u1793\u17ab\u179f r = \u00b1i (\u03b1 = 0, \u03b2 = 1)\u17d4 \u178f\u17be\u1785\u1798\u17d2\u179b\u17be\u1799\u1791\u17bc\u1791\u17c5\u1793\u17c3 y'' + y = 0 \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "Characteristic roots are r = \u00b1i. What is the general solution of y'' + y = 0?",
    [
      ["y = C1 cos x + C2 sin x", "y = C1 cos x + C2 sin x"],
      ["y = C1 e^x + C2 e^(-x)", "y = C1 e^x + C2 e^(-x)"],
      ["y = (C1 x + C2) e^x", "y = (C1 x + C2) e^x"],
      ["y = C1 cos x", "y = C1 cos x"],
    ],
    "\u1780\u179a\u178e\u17b8\u17ab\u179f\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785 \u03b1 \u00b1 i\u03b2 \u1787\u17b6\u1798\u17bd\u1799 \u03b1 = 0, \u03b2 = 1 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 y = C1 cos x + C2 sin x!",
    "Roots \u00b1i yield undamped harmonic oscillation y = C1 cos x + C2 sin x."
  ),

  "les-g12-math-18-p2": chk(
    "g12m18p2-chk",
    "\u1794\u17be f(x) = 5 e^(3x) \u17a0\u17be\u1799 r = 3 \u1798\u17b7\u1793\u1798\u17c2\u1793\u1787\u17b6\u17ab\u179f\u179f\u1798\u17d2\u1782\u17b6\u179b\u17cb \u178f\u17be yp \u178f\u17d2\u179a\u17bc\u179c\u178f\u17b6\u1784\u1791\u1798\u17d2\u179a\u1784\u17cb\u178e\u17b6?",
    "If f(x) = 5 e^(3x) and r = 3 is not a characteristic root, what form is yp?",
    [
      ["yp = A e^(3x)", "yp = A e^(3x)"],
      ["yp = A x e^(3x)", "yp = A x e^(3x)"],
      ["yp = A x² e^(3x)", "yp = A x\u00b2 e^(3x)"],
      ["yp = (Ax + B) e^(3x)", "yp = (Ax + B) e^(3x)"],
    ],
    "\u178a\u17c4\u1799 r = 3 \u1798\u17b7\u1793\u1798\u17c2\u1793\u1787\u17b6\u17ab\u179f\u179f\u1798\u17d2\u1782\u17b6\u179b\u17cb \u1791\u1798\u17d2\u179a\u1784\u17cb\u1785\u1798\u17d2\u179b\u17be\u1799\u178a\u17c4\u1799\u17a1\u17c2\u1780\u1782\u17ba yp = A e^(3x)!",
    "Since 3 is not a root, yp takes the standard form A e^(3x)."
  ),

  "les-g12-math-18-p3": chk(
    "g12m18p3-chk",
    "\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17c6\u1794\u17c2\u1780\u179c\u17b7\u1791\u17d2\u1799\u17bb\u179f\u1780\u1798\u17d2\u1798 dN/dt = -\u03bb N \u1798\u17b6\u1793\u1785\u1798\u17d2\u179b\u17be\u1799 N(t) = N0 e^(-\u03bbt)\u17d4 \u178f\u17be\u1780\u1793\u17d2\u179b\u17c7\u1787\u17b8\u179c\u17b7\u178f T1/2 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u17a2\u17d2\u179c\u17b8?",
    "Radioactive decay law is N(t) = N0 e^(-\u03bbt). What is the half-life T1/2?",
    [
      ["T1/2 = ln 2 / λ", "T1/2 = ln 2 / \u03bb"],
      ["T1/2 = λ / ln 2", "T1/2 = \u03bb / ln 2"],
      ["T1/2 = 1 / (2λ)", "T1/2 = 1 / (2\u03bb)"],
      ["T1/2 = 2 / λ", "T1/2 = 2 / \u03bb"],
    ],
    "N0 e^(-\u03bb T1/2) = N0 / 2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 T1/2 = ln 2 / \u03bb \u2248 0.693 / \u03bb!",
    "Half-life relation: T1/2 = ln 2 / \u03bb."
  ),

  "les-g12-math-02": chk(
    "g12m02-chk",
    "\u1794\u17be z = a + bi \u178f\u17be\u1798\u17c9\u17bc\u178c\u17bb\u179b |z| \u1782\u178e\u1793\u17b6\u178f\u17b6\u1798\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u178e\u17b6?",
    "What is the modulus formula |z| for z = a + bi?",
    [
      ["|z| = √(a² + b²)", "|z| = \u221a(a\u00b2 + b\u00b2)"],
      ["|z| = a² + b²", "|z| = a\u00b2 + b\u00b2"],
      ["|z| = a + b", "|z| = a + b"],
      ["|z| = √(a² - b²)", "|z| = \u221a(a\u00b2 - b\u00b2)"],
    ],
    "\u1798\u17c9\u17bc\u178c\u17bb\u179b\u1793\u17c3\u1785\u17c6\u1793\u17bd\u1793\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785\u17d6 |z| = \u221a(a\u00b2 + b\u00b2) \u1787\u17b6\u1785\u1798\u17d2\u1784\u17b6\u1799\u1796\u17b8\u1782\u179b\u17cb\u178f\u1798\u17d2\u179a\u17bb\u1799 O \u1791\u17c5\u1785\u17c6\u178e\u17bb\u1785 M(a, b)!",
    "Modulus is the Euclidean distance from origin: |z| = \u221a(a\u00b2 + b\u00b2)."
  ),

  "les-g12-math-08": chk(
    "g12m08-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u178a\u17ba\u1798\u17d0\u179a (De Moivre's Theorem) \u179f\u1798\u17d2\u179a\u17b6\u1794\u17cb [cos \u03b8 + i sin \u03b8]\u207f \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is De Moivre's theorem for [cos \u03b8 + i sin \u03b8]\u207f?",
    [
      ["cos(nθ) + i sin(nθ)", "cos(n\u03b8) + i sin(n\u03b8)"],
      ["cosⁿ θ + i sinⁿ θ", "cos\u207f \u03b8 + i sin\u207f \u03b8"],
      ["n cos θ + i n sin θ", "n cos \u03b8 + i n sin \u03b8"],
      ["cos(θ/n) + i sin(θ/n)", "cos(\u03b8/n) + i sin(\u03b8/n)"],
    ],
    "\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u178a\u17ba\u1798\u17d0\u179a\u17d6 (cos \u03b8 + i sin \u03b8)\u207f = cos(n\u03b8) + i sin(n\u03b8)!",
    "De Moivre identity: (cos \u03b8 + i sin \u03b8)\u207f = cos(n\u03b8) + i sin(n\u03b8)."
  ),

  "les-g12-math-19": chk(
    "g12m19-chk",
    "\u178f\u17be\u179f\u1798\u17b8\u1780\u17b6\u179a z\u00b2 + 9 = 0 \u1798\u17b6\u1793\u17ab\u179f\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793\u1780\u17d2\u1793\u17bb\u1784\u179f\u17c6\u178e\u17bb\u17c6\u1785\u17c6\u1793\u17bd\u1793\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785 C?",
    "How many roots does z\u00b2 + 9 = 0 have in C?",
    [
      ["មាន ២ ឫសគឺ z = 3i និង z = -3i", "Two roots: z = 3i and z = -3i"],
      ["គ្មានឫសទេ", "No roots"],
      ["មានតែមួយឫសគឺ z = 3", "One root: z = 3"],
      ["មាន ៤ ឫស", "Four roots"],
    ],
    "z\u00b2 = -9 = (3i)\u00b2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 z = \u00b13i \u1798\u17b6\u1793\u17ab\u179f\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785 \u17e2 \u1787\u17b6\u1785\u17c6\u1793\u17bd\u1793\u1793\u17b7\u1798\u17d2\u1798\u17b7\u178f\u179f\u17bb\u1791\u17d2\u1792!",
    "z\u00b2 = -9 => z = \u00b13i."
  ),

  "les-g12-math-19-p1": chk(
    "g12m19p1-chk",
    "\u178f\u17b6\u1798\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u178a\u17ba\u1798\u17d0\u179a [cos(\u03c0/4) + i sin(\u03c0/4)]\u2074 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "By De Moivre's theorem, what does [cos(\u03c0/4) + i sin(\u03c0/4)]\u2074 evaluate to?",
    [
      ["-1", "-1"],
      ["1", "1"],
      ["i", "i"],
      ["0", "0"],
    ],
    "cos(4 \u00b7 \u03c0/4) + i sin(4 \u00b7 \u03c0/4) = cos \u03c0 + i sin \u03c0 = -1 + 0 = -1!",
    "cos \u03c0 + i sin \u03c0 = -1."
  ),

  "les-g12-math-19-p2": chk(
    "g12m19p2-chk",
    "\u178f\u17be\u1795\u179b\u1794\u17bc\u1780\u1793\u17c3\u17ab\u179f\u1782\u17bc\u1794\u1791\u17b6\u17c6\u1784 \u17e3 \u1793\u17c3 1 (1 + \u03c9 + \u03c9\u00b2) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "What is the sum of the three cube roots of unity 1 + \u03c9 + \u03c9\u00b2?",
    [
      ["0", "0"],
      ["1", "1"],
      ["3", "3"],
      ["-1", "-1"],
    ],
    "\u17ab\u179f\u1782\u17bc\u1794\u1793\u17c3 1 \u1795\u17d2\u1791\u17c0\u1784\u1795\u17d2\u1791\u17b6\u178f\u17cb z\u00b2 + z + 1 = 0 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 1 + \u03c9 + \u03c9\u00b2 = 0 \u1787\u17b6\u1793\u17b7\u1785\u17d2\u1785!",
    "Cube roots of unity satisfy 1 + \u03c9 + \u03c9\u00b2 = 0."
  ),

  "les-g12-math-19-p3": chk(
    "g12m19p3-chk",
    "\u1794\u17be (zC - zA)/(zB - zA) = 3 (\u1785\u17c6\u1793\u17bd\u1793\u1796\u17b7\u178f) \u178f\u17be\u1785\u17c6\u178e\u17bb\u1785 A, B, C \u1798\u17b6\u1793\u179b\u1780\u17d2\u1781\u178e\u17c8\u1792\u179a\u178e\u17b8\u1798\u17b6\u178f\u17d2\u179a\u178a\u17bc\u1785\u1798\u17d2\u178f\u17c1\u1785?",
    "If (zC - zA)/(zB - zA) = 3 (pure real), what is the geometric relationship among A, B, C?",
    [
      ["A, B, C រួមបន្ទាត់គ្នា (Collinear)", "A, B, C are collinear"],
      ["AB កែងនឹង AC", "AB is perpendicular to AC"],
      ["ABC ជាត្រីកោណសម័ង្ស", "ABC is equilateral"],
      ["A ជាចំណុចកណ្តាលនៃ BC", "A is midpoint of BC"],
    ],
    "\u1795\u179b\u1792\u17c0\u1794\u1787\u17b6\u1785\u17c6\u1793\u17bd\u1793\u1796\u17b7\u178f \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u1798\u17bb\u17c6\u179f\u17d2\u1798\u17be 0 \u17ac \u03c0 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 A, B, C \u179a\u17bd\u1798\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1782\u17d2\u1793\u17b6!",
    "A real affix ratio implies an angle of 0 or \u03c0, proving collinearity."
  ),

  "les-g12-math-05": chk(
    "g12m05-chk",
    "\u178f\u17be\u1794\u1793\u17d2\u179f\u17c6 C_6^2 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "What is the value of combination C_6^2?",
    [
      ["15", "15"],
      ["30", "30"],
      ["12", "12"],
      ["36", "36"],
    ],
    "C_6^2 = (6 \u00d7 5) / (2 \u00d7 1) = 30 / 2 = 15!",
    "C(6, 2) = (6 \u00d7 5)/2 = 15."
  ),

  "les-g12-math-10": chk(
    "g12m10-chk",
    "\u1794\u17be\u17a2\u1790\u17c1\u179a X \u1798\u17b6\u1793 E(X) = 5 \u178f\u17be E(2X - 3) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "If E(X) = 5, what is E(2X - 3)?",
    [
      ["7", "7"],
      ["10", "10"],
      ["4", "4"],
      ["13", "13"],
    ],
    "\u179b\u1780\u17d2\u1781\u178e\u17c8\u179b\u17b8\u1793\u17c1\u17a2\u17ca\u17c2\u179a\u17d6 E(2X - 3) = 2 E(X) - 3 = 2(5) - 3 = 10 - 3 = 7!",
    "E(2X - 3) = 2(5) - 3 = 7."
  ),

  "les-g12-math-20": chk(
    "g12m20-chk",
    "\u178f\u17be\u179a\u17bc\u1794\u1798\u1793\u17d2\u178f\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1798\u17b6\u1793\u179b\u1780\u17d2\u1781\u1781\u178e\u17d2\u178c P(A|B) \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the conditional probability formula P(A|B)?",
    [
      ["P(A ∩ B) / P(B)", "P(A \u2229 B) / P(B)"],
      ["P(A ∩ B) / P(A)", "P(A \u2229 B) / P(A)"],
      ["P(A) · P(B)", "P(A) \u00b7 P(B)"],
      ["P(A) / P(B)", "P(A) / P(B)"],
    ],
    "\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794 A \u178a\u17c4\u1799\u178a\u17b9\u1784\u1790\u17b6 B \u1794\u17b6\u1793\u1780\u17be\u178f\u17a1\u17be\u1784\u17d6 P(A|B) = P(A \u2229 B) / P(B)!",
    "Conditional probability: P(A|B) = P(A \u2229 B) / P(B)."
  ),

  "les-g12-math-20-p1": chk(
    "g12m20p1-chk",
    "\u1785\u17b6\u1794\u17cb\u1794\u17b6\u179b\u17cb \u17e2 \u1782\u17d2\u179a\u17b6\u1794\u17cb\u1798\u17d2\u178f\u1784\u1798\u17bd\u1799\u17d7\u178a\u17c4\u1799\u1798\u17b7\u1793\u178a\u17b6\u1780\u17cb\u1785\u17bc\u179b\u179c\u17b7\u1789\u1796\u17b8\u1790\u1784\u17cb (\u179f \u17e4, \u1781\u17d2\u1798\u17c5 \u17e6)\u17d4 \u178f\u17be\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1782\u17d2\u179a\u17b6\u1794\u17cb\u1791\u17b8\u1798\u17bd\u1799\u179f \u1793\u17b7\u1784\u1782\u17d2\u179a\u17b6\u1794\u17cb\u1791\u17b8\u1796\u17b8\u179a\u1781\u17d2\u1798\u17c5\u179f\u17d2\u1798\u17be\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "Draw 2 balls sequentially without replacement (4W, 6B). What is P(W1 \u2229 B2)?",
    [
      ["(4/10) × (6/9) = 24/90 = 4/15", "(4/10) \u00d7 (6/9) = 24/90 = 4/15"],
      ["(4/10) × (6/10) = 24/100", "(4/10) \u00d7 (6/10) = 24/100"],
      ["4/10", "4/10"],
      ["6/9", "6/9"],
    ],
    "\u179b\u17be\u1780\u1791\u17b8\u1798\u17bd\u1799 P(W1) = 4/10; \u179b\u17be\u1780\u1791\u17b8\u1796\u17b8\u179a\u1793\u17c5\u179f\u179b\u17cb \u17e9 \u1782\u17d2\u179a\u17b6\u1794\u17cb\u178a\u17c2\u179b\u1798\u17b6\u1793\u1781\u17d2\u1798\u17c5 \u17e6 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 P(B2|W1) = 6/9 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 P = (4/10)(6/9) = 4/15!",
    "Sequential probability: (4/10)(6/9) = 24/90 = 4/15."
  ),

  "les-g12-math-20-p2": chk(
    "g12m20p2-chk",
    "\u1794\u17be V(X) = 4 \u178f\u17be\u1782\u1798\u17d2\u179b\u17b6\u178f\u179f\u17d2\u178f\u1784\u17cb\u178a\u17b6\u179a \u03c3(X) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "If V(X) = 4, what is the standard deviation \u03c3(X)?",
    [
      ["σ(X) = 2", "\u03c3(X) = 2"],
      ["σ(X) = 16", "\u03c3(X) = 16"],
      ["σ(X) = 4", "\u03c3(X) = 4"],
      ["σ(X) = 1", "\u03c3(X) = 1"],
    ],
    "\u1782\u1798\u17d2\u179b\u17b6\u178f\u179f\u17d2\u178f\u1784\u17cb\u178a\u17b6\u179a\u1787\u17b6\u17ab\u179f\u1780\u17b6\u179a\u17c1\u1793\u17c3\u179c\u17c9\u17b6\u179a\u17d2\u1799\u17c9\u1784\u17cb\u17d6 \u03c3(X) = \u221aV(X) = \u221a4 = 2!",
    "Standard deviation is \u221aV(X) = \u221a4 = 2."
  ),

  "les-g12-math-20-p3": chk(
    "g12m20p3-chk",
    "\u1794\u17be X ~ B(10, 0.3) \u178f\u17be\u179f\u1784\u17d2\u1783\u17b9\u1798\u1782\u178e\u17b7\u178f E(X) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "If X ~ B(10, 0.3), what is expected value E(X)?",
    [
      ["E(X) = 10 × 0.3 = 3", "E(X) = 10 \u00d7 0.3 = 3"],
      ["E(X) = 0.3", "E(X) = 0.3"],
      ["E(X) = 2.1", "E(X) = 2.1"],
      ["E(X) = 7", "E(X) = 7"],
    ],
    "\u179f\u1784\u17d2\u1783\u17b9\u1798\u1782\u178e\u17b7\u178f\u1793\u17c3\u1791\u17d2\u179c\u17c1\u1792\u17b6 E(X) = np = 10 \u00d7 0.3 = 3!",
    "Binomial expectation: E(X) = np = 10 \u00d7 0.3 = 3."
  ),

  "les-g12-math-04": chk(
    "g12m04-chk",
    "\u178f\u17be\u1795\u179b\u1782\u17bb\u178e\u179f\u17d2\u1780\u17b6\u179b\u17c2\u1793\u17c3\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a u\u20d7(1, 2, 3) \u1793\u17b7\u1784 v\u20d7(4, -1, 2) \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u1794\u17c9\u17bb\u1793\u17d2\u1798\u17b6\u1793?",
    "What is the scalar dot product of u\u20d7(1, 2, 3) and v\u20d7(4, -1, 2)?",
    [
      ["8", "8"],
      ["6", "6"],
      ["10", "10"],
      ["0", "0"],
    ],
    "u\u20d7 \u00b7 v\u20d7 = 1(4) + 2(-1) + 3(2) = 4 - 2 + 6 = 8!",
    "u\u20d7 \u00b7 v\u20d7 = 4 - 2 + 6 = 8."
  ),

  "les-g12-math-09": chk(
    "g12m09-chk",
    "\u178f\u17be\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17d2\u179b\u1784\u17cb\u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 A(1, 2, 3) \u1798\u17b6\u1793\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a\u178e\u179a\u1798\u17c9\u17b6\u179b\u17cb n\u20d7(2, -1, 1) \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the plane equation through A(1, 2, 3) with normal n\u20d7(2, -1, 1)?",
    [
      ["2x - y + z - 3 = 0", "2x - y + z - 3 = 0"],
      ["2x - y + z + 3 = 0", "2x - y + z + 3 = 0"],
      ["2x + y + z - 7 = 0", "2x + y + z - 7 = 0"],
      ["x + 2y + 3z - 3 = 0", "x + 2y + 3z - 3 = 0"],
    ],
    "2(x - 1) - 1(y - 2) + 1(z - 3) = 0 => 2x - 2 - y + 2 + z - 3 = 0 => 2x - y + z - 3 = 0!",
    "2(x - 1) - (y - 2) + (z - 3) = 0 => 2x - y + z - 3 = 0."
  ),

  "les-g12-math-21": chk(
    "g12m21-chk",
    "\u1794\u17be u\u20d7 = (1, 0, 0) \u1793\u17b7\u1784 v\u20d7 = (0, 1, 0) \u178f\u17be\u1795\u179b\u1782\u17bb\u178e\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a u\u20d7 \u00d7 v\u20d7 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u17a2\u17d2\u179c\u17b8?",
    "If u\u20d7 = (1, 0, 0) and v\u20d7 = (0, 1, 0), what is the cross product u\u20d7 \u00d7 v\u20d7?",
    [
      ["k⃗ = (0, 0, 1)", "k\u20d7 = (0, 0, 1)"],
      ["-k⃗ = (0, 0, -1)", "-k\u20d7 = (0, 0, -1)"],
      ["0⃗ = (0, 0, 0)", "0\u20d7 = (0, 0, 0)"],
      ["1", "1"],
    ],
    "i\u20d7 \u00d7 j\u20d7 = k\u20d7 = (0, 0, 1) \u178f\u17b6\u1798\u179c\u17b7\u1792\u17b6\u1793\u178a\u17c3\u179f\u17d2\u178f\u17b6\u17c6!",
    "i\u20d7 \u00d7 j\u20d7 = k\u20d7 = (0, 0, 1) by right-hand rule."
  ),

  "les-g12-math-21-p1": chk(
    "g12m21p1-chk",
    "\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17d2\u179b\u1784\u17cb\u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 \u17e3 \u1785\u17c6\u178e\u17bb\u1785 A, B, C \u1798\u17b6\u1793\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a\u178e\u179a\u1798\u17c9\u17b6\u179b\u17cb n\u20d7 \u179f\u17d2\u1798\u17be\u1793\u17b9\u1784\u17a2\u17d2\u179c\u17b8?",
    "What is the normal vector n\u20d7 of the plane determined by 3 points A, B, C?",
    [
      ["n⃗ = AB⃗ × AC⃗", "n\u20d7 = AB\u20d7 \u00d7 AC\u20d7"],
      ["n⃗ = AB⃗ · AC⃗", "n\u20d7 = AB\u20d7 \u00b7 AC\u20d7"],
      ["n⃗ = AB⃗ + AC⃗", "n\u20d7 = AB\u20d7 + AC\u20d7"],
      ["n⃗ = (AB⃗ + AC⃗)/2", "n\u20d7 = (AB\u20d7 + AC\u20d7)/2"],
    ],
    "\u1795\u179b\u1782\u17bb\u178e\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a AB\u20d7 \u00d7 AC\u20d7 \u1780\u17c2\u1784\u1793\u17b9\u1784\u1794\u17d2\u179b\u1784\u17cb (ABC) \u178a\u17bc\u1785\u17d2\u1793\u17c1\u17c7\u179c\u17b6\u1787\u17b6\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a\u178e\u179a\u1798\u17c9\u17b6\u179b\u17cb!",
    "AB\u20d7 \u00d7 AC\u20d7 is perpendicular to plane (ABC)."
  ),

  "les-g12-math-21-p2": chk(
    "g12m21p2-chk",
    "\u178f\u17be\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 A(x0, y0, z0) \u1798\u17b6\u1793\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a\u1794\u17d2\u179a\u17b6\u1794\u17cb\u1791\u17b7\u179f u\u20d7 = (a, b, c) \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What are the parametric equations of the line through A with direction u\u20d7?",
    [
      ["x = x0 + at, y = y0 + bt, z = z0 + ct", "x = x0 + at, y = y0 + bt, z = z0 + ct"],
      ["ax + by + cz + d = 0", "ax + by + cz + d = 0"],
      ["x = a + x0 t, y = b + y0 t, z = c + z0 t", "x = a + x0 t, y = b + y0 t, z = c + z0 t"],
      ["x - x0 = y - y0 = z - z0", "x - x0 = y - y0 = z - z0"],
    ],
    "\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17c9\u17b6\u179a\u17c9\u17b6\u1798\u17c9\u17c2\u178f\u17d2\u179a\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u17d6 x = x0 + at, y = y0 + bt, z = z0 + ct (t \u2208 R)!",
    "Parametric line equations: x = x0 + at, y = y0 + bt, z = z0 + ct."
  ),

  "les-g12-math-21-p3": chk(
    "g12m21p3-chk",
    "\u178f\u17be\u179f\u1798\u17b8\u1780\u17b6\u179a\u179f\u17d2\u179c\u17ca\u17c2\u179a\u1795\u17d2\u1785\u17b7\u178f I(1, 2, 3) \u1793\u17b7\u1784\u1780\u17b6\u17c6 R = 4 \u1782\u17ba\u17a2\u17d2\u179c\u17b8?",
    "What is the equation of sphere with center I(1, 2, 3) and radius R = 4?",
    [
      ["(x - 1)² + (y - 2)² + (z - 3)² = 16", "(x - 1)\u00b2 + (y - 2)\u00b2 + (z - 3)\u00b2 = 16"],
      ["(x - 1)² + (y - 2)² + (z - 3)² = 4", "(x - 1)\u00b2 + (y - 2)\u00b2 + (z - 3)\u00b2 = 4"],
      ["(x + 1)² + (y + 2)² + (z + 3)² = 16", "(x + 1)\u00b2 + (y + 2)\u00b2 + (z + 3)\u00b2 = 16"],
      ["x² + y² + z² = 16", "x\u00b2 + y\u00b2 + z\u00b2 = 16"],
    ],
    "\u179f\u1798\u17b8\u1780\u17b6\u179a\u179f\u17d2\u179c\u17ca\u17c2\u179a\u17d6 (x - a)\u00b2 + (y - b)\u00b2 + (z - c)\u00b2 = R\u00b2 = 4\u00b2 = 16!",
    "Standard sphere equation: (x - 1)\u00b2 + (y - 2)\u00b2 + (z - 3)\u00b2 = 16."
  ),

  "les-g12-math-22": chk(
    "g12m22-chk",
    "ប៉ារាបូល y² = 12x មានកំណុំ F និងបន្ទាត់ប្រាប់ទិសជាអ្វី?",
    "For the parabola y² = 12x, what are the focus F and directrix?",
    [
      ["F(3, 0), x = -3", "F(3, 0), x = -3"],
      ["F(0, 3), y = -3", "F(0, 3), y = -3"],
      ["F(12, 0), x = -12", "F(12, 0), x = -12"],
      ["F(-3, 0), x = 3", "F(-3, 0), x = 3"],
    ],
    "4p = 12 => p = 3 ដូចនេះ F(3, 0) និងបន្ទាត់ប្រាប់ទិស x = -3។",
    "4p = 12 gives p = 3, so F(3, 0) and directrix x = -3."
  ),

  "les-g12-math-23": chk(
    "g12m23-chk",
    "អេលីប x²/25 + y²/9 = 1 មានចម្ងាយកំណុំ c និងអិចសង់ទ្រីស៊ីតេ e ស្មើប៉ុន្មាន?",
    "For ellipse x²/25 + y²/9 = 1, what are focal distance c and eccentricity e?",
    [
      ["c = 4, e = 4/5", "c = 4, e = 4/5"],
      ["c = 16, e = 16/25", "c = 16, e = 16/25"],
      ["c = √34, e = √34/5", "c = √34, e = √34/5"],
      ["c = 3, e = 3/5", "c = 3, e = 3/5"],
    ],
    "c² = a² - b² = 25 - 9 = 16 => c = 4 និង e = c/a = 4/5។",
    "c² = 25 - 9 = 16 => c = 4 and e = c/a = 4/5."
  ),

  "les-g12-math-24": chk(
    "g12m24-chk",
    "អ៊ីពែបូល x²/9 - y²/16 = 1 មានសមីការអាស៊ីមតូតទ្រេតជាអ្វី?",
    "What are the asymptotes of the hyperbola x²/9 - y²/16 = 1?",
    [
      ["y = ±(4/3)x", "y = ±(4/3)x"],
      ["y = ±(3/4)x", "y = ±(3/4)x"],
      ["y = ±(16/9)x", "y = ±(16/9)x"],
      ["y = ±(5/3)x", "y = ±(5/3)x"],
    ],
    "a = 3, b = 4 => អាស៊ីមតូត y = ±(b/a)x = ±(4/3)x។",
    "With a = 3 and b = 4, asymptotes are y = ±(b/a)x = ±(4/3)x."
  ),

  "les-g12-math-25": chk(
    "g12m25-chk",
    "បន្ទាត់តម្រែតម្រង់លីនេអ៊ែរតែងតែកាត់តាមចំណុចណាមួយជានិច្ច?",
    "Which point does the least-squares regression line always pass through?",
    [
      ["ចំណុចមធ្យម G(x̄, ȳ)", "Mean point G(x̄, ȳ)"],
      ["គល់អ័ក្ស O(0, 0)", "Origin O(0, 0)"],
      ["ចំណុចអតិបរមា (x_max, y_max)", "Maximum point (x_max, y_max)"],
      ["ចំណុច (1, 1)", "Point (1, 1)"],
    ],
    "បន្ទាត់តម្រែតម្រង់ y = ax + b តែងតែកាត់តាមចំណុចមធ្យម G(x̄, ȳ)។",
    "The regression line y = ax + b always passes through G(x̄, ȳ)."
  ),

  "les-g12-math-26": chk(
    "g12m26-chk",
    "បើ Cov(x, y) = 12 និង V(x) = 4 តើមេគុណប្រាប់ទិស a នៃបន្ទាត់តម្រែតម្រង់ y = ax + b ស្មើប៉ុន្មាន?",
    "If Cov(x, y) = 12 and V(x) = 4, what is the regression slope a?",
    [
      ["a = 3", "a = 3"],
      ["a = 48", "a = 48"],
      ["a = 1/3", "a = 1/3"],
      ["a = 8", "a = 8"],
    ],
    "a = Cov(x, y) / V(x) = 12 / 4 = 3។",
    "a = Cov(x, y) / V(x) = 12 / 4 = 3."
  ),

};

const RAW_G12_MATH_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-math-11": [
    ex(
      "ex-g12-math-11-1",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f\u179a\u17b6\u1784 0/0 \u178f\u17b6\u1798\u1780\u1793\u17d2\u179f\u17c4\u1798\u1780\u17c6\u1794\u17d2\u179b\u17c1",
      "Conjugate Radical Limit Drill",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f L = lim_{x->2} (\u221a(x + 2) - 2)/(x - 2)\u17d4",
      "Evaluate the limit L = lim_{x->2} (\u221a(x + 2) - 2)/(x - 2).",
      "L = \\lim_{x \\to 2} \\frac{(\\sqrt{x+2}-2)(\\sqrt{x+2}+2)}{(x-2)(\\sqrt{x+2}+2)} = \\lim_{x \\to 2} \\frac{1}{\\sqrt{x+2}+2}",
      [
        ["L = 1/4 = 0.25", "L = 1/4 = 0.25"],
        ["L = 1/2", "L = 1/2"],
        ["L = 0", "L = 0"],
        ["L = 1", "L = 1"],
      ],
      "\u1782\u17bb\u178e\u1780\u1793\u17d2\u179f\u17c4\u1798\u1780\u17c6\u1794\u17d2\u179b\u17c1\u17d6 \u1797\u17b6\u1782\u1799\u1780\u1794\u17b6\u1793 x + 2 - 4 = x - 2 \u179f\u1798\u17d2\u179a\u17bd\u179b\u1797\u17b6\u1782\u1794\u17c2\u1784\u1793\u17c5\u179f\u179b\u17cb 1 / (\u221a(2+2) + 2) = 1/4!",
      "Conjugate gives 1 / (\u221a(x+2) + 2) = 1/4.",
      "\u1782\u17bb\u178e\u1780\u1793\u17d2\u179f\u17c4\u1798\u1780\u17c6\u1794\u17d2\u179b\u17c1 (\u221a(x+2)+2)!"
    ),
  ],

  "les-g12-math-11-p1": [
    ex(
      "ex-g12-math-11-p1-1",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f\u1795\u179b\u1792\u17c0\u1794\u1796\u17a0\u17bb\u1792\u17b6\u1793\u17c5\u17a2\u1793\u1793\u17d2\u178f",
      "Polynomial Limit Ratio at Infinity Drill",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f L = lim_{x->+\u221e} (4x\u00b2 - 5x + 1)/(2x\u00b2 + 7x - 3)\u17d4",
      "Evaluate L = lim_{x->+\u221e} (4x\u00b2 - 5x + 1)/(2x\u00b2 + 7x - 3).",
      "L = \\lim_{x \\to +\\infty} \\frac{4x^2}{2x^2} = \\frac{4}{2} = 2",
      [
        ["L = 2", "L = 2"],
        ["L = 4", "L = 4"],
        ["L = 0", "L = 0"],
        ["L = +∞", "L = +\u221e"],
      ],
      "\u1797\u17b6\u1782\u1799\u1780 \u1793\u17b7\u1784\u1797\u17b6\u1782\u1794\u17c2\u1784\u1798\u17b6\u1793\u178a\u17ba\u1780\u17d2\u179a\u17c1 \u17e2 \u178a\u17bc\u1785\u1782\u17d2\u1793\u17b6 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 L = 4/2 = 2!",
      "Both polynomials have degree 2; L = 4/2 = 2.",
      "\u1791\u17b6\u1789\u1799\u1780\u1795\u179b\u1792\u17c0\u1794\u1798\u17c1\u1782\u17bb\u178e 4/2 = 2!"
    ),
  ],

  "les-g12-math-11-p2": [
    ex(
      "ex-g12-math-11-p2-1",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e\u1798\u17b6\u178f\u17d2\u179a\u1794\u17b6\u1780\u17cb\u178c\u17bb\u1794",
      "Trigonometric Limit Identity Drill",
      "\u1782\u178e\u1793\u17b6\u179b\u17b8\u1798\u17b8\u178f L = lim_{x->0} (1 - cos 6x)/x\u00b2\u17d4",
      "Evaluate L = lim_{x->0} (1 - cos 6x)/x\u00b2.",
      "L = \\lim_{x \\to 0} \\frac{2\\sin^2(3x)}{x^2} = 2 \\times 3^2 \\times \\lim_{x \\to 0} \\left(\\frac{\\sin 3x}{3x}\\right)^2",
      [
        ["L = 18", "L = 18"],
        ["L = 36", "L = 36"],
        ["L = 6", "L = 6"],
        ["L = 3", "L = 3"],
      ],
      "1 - cos 6x = 2 sin\u00b2(3x) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 L = 2 \u00b7 3\u00b2 \u00b7 (1)\u00b2 = 2 \u00d7 9 = 18!",
      "1 - cos 6x = 2 sin\u00b2(3x); L = 2(9)(1) = 18.",
      "1 - cos u = 2 sin\u00b2(u/2) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 2 \u00d7 3\u00b2 = 18!"
    ),
  ],

  "les-g12-math-12": [
    ex(
      "ex-g12-math-12-1",
      "\u179a\u1780\u1794\u17c9\u17b6\u179a\u17c9\u17b6\u1798\u17c9\u17c2\u178f\u17d2\u179a m \u178a\u17be\u1798\u17d2\u1794\u17b8\u17b1\u17d2\u1799\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u1787\u17b6\u1794\u17cb",
      "Parameter Determination for Continuity Drill",
      "\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd f(x) = (x\u00b2 - 9)/(x - 3) \u1794\u17be x \u2260 3 \u1793\u17b7\u1784 f(3) = 2m + 2\u17d4 \u179a\u1780 m \u178a\u17be\u1798\u17d2\u1794\u17b8\u17b1\u17d2\u1799 f \u1787\u17b6\u1794\u17cb\u178f\u17d2\u179a\u1784\u17cb x = 3\u17d4",
      "Let f(x) = (x\u00b2 - 9)/(x - 3) for x \u2260 3 and f(3) = 2m + 2. Find m so that f is continuous at x = 3.",
      "\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3} = \\lim_{x \\to 3} (x + 3) = 6 = f(3) = 2m + 2",
      [
        ["m = 2", "m = 2"],
        ["m = 3", "m = 3"],
        ["m = 6", "m = 6"],
        ["m = 4", "m = 4"],
      ],
      "lim_{x->3} (x + 3) = 6 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 2m + 2 = 6 => 2m = 4 => m = 2!",
      "Limit is 6 => 2m + 2 = 6 => m = 2.",
      "2m + 2 = 6 => m = 2!"
    ),
  ],

  "les-g12-math-12-p1": [
    ex(
      "ex-g12-math-12-p1-1",
      "\u17a2\u1793\u17bb\u179c\u178f\u17d2\u178f\u1791\u17d2\u179a\u17b9\u179f\u17d2\u178f\u17b8\u1794\u1791\u178f\u1798\u17d2\u179b\u17c3\u1780\u178e\u17d2\u178f\u17b6\u179b IVT \u1794\u1784\u17d2\u17a0\u17b6\u1789\u17a2\u178f\u17d2\u1790\u17b7\u1797\u17b6\u1796\u17ab\u179f",
      "IVT Root Existence Proof Drill",
      "\u1794\u1784\u17d2\u17a0\u17b6\u1789\u1790\u17b6\u179f\u1798\u17b8\u1780\u17b6\u179a x\u00b3 + 2x - 5 = 0 \u1798\u17b6\u1793\u17ab\u179f\u1780\u17d2\u1793\u17bb\u1784\u1785\u1793\u17d2\u179b\u17c4\u17c7 (1, 2)\u17d4 \u1782\u178e\u1793\u17b6\u178f\u1798\u17d2\u179b\u17c3 f(1) \u1793\u17b7\u1784 f(2)\u17d4",
      "Prove x\u00b3 + 2x - 5 = 0 has a root in (1, 2). Compute f(1) and f(2).",
      "f(1) = 1 + 2 - 5 = -2 < 0, \\quad f(2) = 8 + 4 - 5 = 7 > 0 \\implies f(1)f(2) < 0",
      [
        ["f(1) = -2 < 0, f(2) = 7 > 0 (មានឫសលើ (1, 2))", "f(1) = -2 < 0, f(2) = 7 > 0 (root exists in (1, 2))"],
        ["f(1) = 2, f(2) = 7", "f(1) = 2, f(2) = 7"],
        ["f(1) = -2, f(2) = -7", "f(1) = -2, f(2) = -7"],
        ["f(1) = 0, f(2) = 5", "f(1) = 0, f(2) = 5"],
      ],
      "f(1) = -2 < 0 \u1793\u17b7\u1784 f(2) = 7 > 0 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 f(1)\u00b7f(2) < 0 \u178f\u17b6\u1798 IVT \u1798\u17b6\u1793\u17ab\u179f\u179b\u17be (1, 2)!",
      "f(1) = -2 and f(2) = 7 change sign, confirming a root in (1, 2).",
      "f(1) = -2 < 0 \u1793\u17b7\u1784 f(2) = 7 > 0!"
    ),
  ],

  "les-g12-math-13": [
    ex(
      "ex-g12-math-13-1",
      "\u179a\u1780\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u178a\u17c1\u1780 \u1793\u17b7\u1784\u1788\u179a\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u179f\u1793\u17b7\u1791\u17b6\u1793",
      "Asymptotes Determination Drill",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1788\u179a \u1793\u17b7\u1784\u178a\u17c1\u1780\u1793\u17c3\u1780\u17d2\u179a\u17b6\u1794\u178f\u17c6\u178e\u17b6\u1784 f(x) = (4x + 1)/(2x - 6)\u17d4",
      "Find the vertical and horizontal asymptotes of f(x) = (4x + 1)/(2x - 6).",
      "\\text{VA: } 2x - 6 = 0 \\implies x = 3; \\quad \\text{HA: } y = \\lim_{x \\to \\pm\\infty} \\frac{4x+1}{2x-6} = \\frac{4}{2} = 2",
      [
        ["VA: x = 3, HA: y = 2", "VA: x = 3, HA: y = 2"],
        ["VA: x = 6, HA: y = 4", "VA: x = 6, HA: y = 4"],
        ["VA: x = -3, HA: y = -2", "VA: x = -3, HA: y = -2"],
        ["VA: y = 2, HA: x = 3", "VA: y = 2, HA: x = 3"],
      ],
      "\u1797\u17b6\u1782\u1794\u17c2\u1784\u179f\u17d2\u1798\u17be 0 \u178f\u17d2\u179a\u1784\u17cb x = 3 (VA); \u179b\u17b8\u1798\u17b8\u178f\u1793\u17c5\u17a2\u1793\u1793\u17d2\u178f\u179f\u17d2\u1798\u17be 4/2 = 2 (HA: y = 2)!",
      "Denominator zero at x = 3 (VA); ratio of leading coefficients 4/2 = 2 (HA: y = 2).",
      "x = 3 \u1793\u17b7\u1784 y = 2!"
    ),
  ],

  "les-g12-math-13-p1": [
    ex(
      "ex-g12-math-13-p1-1",
      "\u179a\u1780\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1791\u17d2\u179a\u17c1\u178f\u178f\u17b6\u1798\u179c\u17b7\u1792\u17b8\u1785\u17c2\u1780\u1796\u17a0\u17bb\u1792\u17b6",
      "Oblique Asymptote via Polynomial Division Drill",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1791\u17d2\u179a\u17c1\u178f\u1793\u17c3 f(x) = (2x\u00b2 + 5x - 1)/(x + 1)\u17d4",
      "Find the oblique asymptote equation for f(x) = (2x\u00b2 + 5x - 1)/(x + 1).",
      "f(x) = 2x + 3 - \\frac{4}{x + 1} \\implies y = 2x + 3",
      [
        ["y = 2x + 3", "y = 2x + 3"],
        ["y = 2x + 5", "y = 2x + 5"],
        ["y = 2x - 3", "y = 2x - 3"],
        ["y = x + 3", "y = x + 3"],
      ],
      "\u1785\u17c2\u1780 (2x\u00b2 + 5x - 1) \u1793\u17b9\u1784 (x + 1) \u1794\u17b6\u1793\u1795\u179b\u1785\u17c2\u1780 2x + 3 \u1793\u17b7\u1784\u179f\u17c6\u178e\u179b\u17cb -4 \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u17a2\u17b6\u179f\u17ca\u17b8\u1798\u178f\u17bc\u178f\u1791\u17d2\u179a\u17c1\u178f\u1782\u17ba y = 2x + 3!",
      "Dividing gives quotient 2x + 3 and remainder -4; hence y = 2x + 3 is the oblique asymptote.",
      "y = 2x + 3!"
    ),
  ],

  "les-g12-math-14": [
    ex(
      "ex-g12-math-14-1",
      "\u1782\u178e\u1793\u17b6\u178a\u17c1\u179a\u17b8\u179c\u17c1\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u179f\u17d2\u179c\u17d0\u1799\u1782\u17bb\u178e\u1794\u178e\u17d2\u178f\u17b6\u1780\u17cb",
      "Composite Power Rule Drill",
      "\u1782\u178e\u1793\u17b6\u178a\u17c1\u179a\u17b8\u179c\u17c1\u1793\u17c3 f(x) = (3x\u00b2 - 2x + 1)\u2074\u17d4",
      "Compute the derivative of f(x) = (3x\u00b2 - 2x + 1)\u2074.",
      "f'(x) = 4(3x^2 - 2x + 1)^3 \\cdot (3x^2 - 2x + 1)' = 4(6x - 2)(3x^2 - 2x + 1)^3 = 8(3x - 1)(3x^2 - 2x + 1)^3",
      [
        ["f'(x) = 8(3x - 1)(3x² - 2x + 1)³", "f'(x) = 8(3x - 1)(3x\u00b2 - 2x + 1)\u00b3"],
        ["f'(x) = 4(6x - 2)³", "f'(x) = 4(6x - 2)\u00b3"],
        ["f'(x) = (6x - 2)(3x² - 2x + 1)⁴", "f'(x) = (6x - 2)(3x\u00b2 - 2x + 1)\u2074"],
        ["f'(x) = 12x(3x² - 2x + 1)³", "f'(x) = 12x(3x\u00b2 - 2x + 1)\u00b3"],
      ],
      "f'(x) = 4(6x - 2)(3x\u00b2 - 2x + 1)\u00b3 = 8(3x - 1)(3x\u00b2 - 2x + 1)\u00b3!",
      "By chain rule: 4(6x - 2)(3x\u00b2 - 2x + 1)\u00b3 = 8(3x - 1)(3x\u00b2 - 2x + 1)\u00b3.",
      "f'(x) = 4u'u\u00b3!"
    ),
  ],

  "les-g12-math-14-p1": [
    ex(
      "ex-g12-math-14-p1-1",
      "\u1782\u178e\u1793\u17b6\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1794\u17c9\u17c7\u1780\u17d2\u179a\u17b6\u1794 (Tangent Line)",
      "Tangent Line Calculation Drill",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1794\u17c9\u17c7\u1791\u17c5\u1793\u17b9\u1784\u1780\u17d2\u179a\u17b6\u1794 y = x\u00b3 - 3x + 1 \u178f\u17d2\u179a\u1784\u17cb x0 = 2 (y0 = 3)\u17d4",
      "Find the tangent line equation to y = x\u00b3 - 3x + 1 at x0 = 2.",
      "y' = 3x^2 - 3 \\implies y'(2) = 3(4) - 3 = 9; \\quad y - 3 = 9(x - 2) \\implies y = 9x - 15",
      [
        ["y = 9x - 15", "y = 9x - 15"],
        ["y = 9x + 15", "y = 9x + 15"],
        ["y = 3x - 3", "y = 3x - 3"],
        ["y = 9x - 3", "y = 9x - 3"],
      ],
      "\u1798\u17c1\u1782\u17bb\u178e\u1794\u17d2\u179a\u17b6\u1794\u17cb\u1791\u17b7\u179f m = f'(2) = 12 - 3 = 9; y - 3 = 9(x - 2) => y = 9x - 18 + 3 = 9x - 15!",
      "Slope is f'(2) = 9; equation is y - 3 = 9(x - 2) => y = 9x - 15.",
      "y = 9x - 15!"
    ),
  ],

  "les-g12-math-15": [
    ex(
      "ex-g12-math-15-1",
      "\u179f\u17d2\u179c\u17c2\u1784\u179a\u1780\u1794\u179a\u1798\u17b6\u1792\u17c0\u1794 \u1793\u17b7\u1784\u178f\u17b6\u179a\u17b6\u1784\u17a2\u1790\u17c1\u179a\u1797\u17b6\u1796",
      "Local Extrema Determination Drill",
      "\u179a\u1780\u1785\u17c6\u178e\u17bb\u1785\u17a2\u178f\u17b7\u1794\u179a\u1798\u17b6 \u1793\u17b7\u1784\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6\u1793\u17c3 f(x) = 2x\u00b3 - 6x + 3\u17d4",
      "Find the local maximum and minimum coordinates of f(x) = 2x\u00b3 - 6x + 3.",
      "f'(x) = 6x^2 - 6 = 6(x-1)(x+1) = 0 \\implies x = \\pm 1; \\quad f(-1) = 7, \\; f(1) = -1",
      [
        ["អតិបរមា (-1, 7), អប្បបរមា (1, -1)", "Local max (-1, 7), local min (1, -1)"],
        ["អតិបរមា (1, -1), អប្បបរមា (-1, 7)", "Local max (1, -1), local min (-1, 7)"],
        ["អតិបរមា (0, 3)", "Local max (0, 3)"],
        ["គ្មានបរមាទេ", "No extrema"],
      ],
      "f'(x) = 6(x\u00b2 - 1) = 0 => x = \u00b11\u17d4 f(-1) = -2 + 6 + 3 = 7 (\u17a2\u178f\u17b7\u1794\u179a\u1798\u17b6); f(1) = 2 - 6 + 3 = -1 (\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6)!",
      "f' changes from + to - at x=-1 (max at (-1, 7)) and from - to + at x=1 (min at (1, -1)).",
      "(-1, 7) \u1793\u17b7\u1784 (1, -1)!"
    ),
  ],

  "les-g12-math-15-p1": [
    ex(
      "ex-g12-math-15-p1-1",
      "\u179a\u1780\u1785\u17c6\u178e\u17bb\u1785\u179a\u1794\u178f\u17cb\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u178a\u17ba\u1780\u17d2\u179a\u17c1\u1791\u17b8 \u17e3",
      "Inflection Point Coordinates Drill",
      "\u179a\u1780\u1780\u17bc\u17a2\u179a\u178a\u17c4\u1793\u17c1\u1785\u17c6\u178e\u17bb\u1785\u179a\u1794\u178f\u17cb I \u1793\u17c3\u1780\u17d2\u179a\u17b6\u1794 f(x) = x\u00b3 - 3x\u00b2 + 4\u17d4",
      "Find the inflection point I of f(x) = x\u00b3 - 3x\u00b2 + 4.",
      "f'(x) = 3x^2 - 6x, \\quad f''(x) = 6x - 6 = 0 \\implies x = 1; \\quad f(1) = 1 - 3 + 4 = 2",
      [
        ["I(1, 2)", "I(1, 2)"],
        ["I(0, 4)", "I(0, 4)"],
        ["I(2, 0)", "I(2, 0)"],
        ["I(-1, 0)", "I(-1, 0)"],
      ],
      "f''(x) = 6x - 6 = 0 => x = 1\u17d4 f(1) = 1 - 3 + 4 = 2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u1785\u17c6\u178e\u17bb\u1785\u179a\u1794\u178f\u17cb\u1782\u17ba I(1, 2)!",
      "f''(x) = 6x - 6 = 0 => x = 1; f(1) = 2, so inflection point is I(1, 2).",
      "I(1, 2)!"
    ),
  ],

  "les-g12-math-16": [
    ex(
      "ex-g12-math-16-1",
      "\u179f\u17b7\u1780\u17d2\u179f\u17b6\u1794\u179a\u1798\u17b6\u1793\u17c3\u17a2\u1793\u17bb\u1782\u1798\u1793\u17cd\u179b\u17c4\u1780\u17b6\u179a\u17b8\u178f x - ln x",
      "Logarithmic Function Study Drill",
      "\u179a\u1780\u1785\u17c6\u178e\u17bb\u1785\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6\u1793\u17c3 f(x) = x - ln x \u1785\u17c6\u1796\u17c4\u17c7 x > 0\u17d4",
      "Find the local minimum point of f(x) = x - ln x for x > 0.",
      "f'(x) = 1 - \\frac{1}{x} = \\frac{x - 1}{x} = 0 \\implies x = 1; \\quad f(1) = 1 - \\ln 1 = 1",
      [
        ["S(1, 1)", "S(1, 1)"],
        ["S(e, e - 1)", "S(e, e - 1)"],
        ["S(0, 0)", "S(0, 0)"],
        ["គ្មានបរមា", "No minimum"],
      ],
      "f'(x) = 1 - 1/x = 0 => x = 1\u17d4 f(1) = 1 - 0 = 1 \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u1785\u17c6\u178e\u17bb\u1785\u17a2\u1794\u17d2\u1794\u1794\u179a\u1798\u17b6\u1782\u17ba S(1, 1)!",
      "f'(x) = (x - 1)/x = 0 gives x = 1; f(1) = 1, so S(1, 1) is minimum.",
      "S(1, 1)!"
    ),
  ],

  "les-g12-math-16-p1": [
    ex(
      "ex-g12-math-16-p1-1",
      "\u179c\u17b7\u1789\u17d2\u1789\u17b6\u179f\u17b6\u1794\u17b6\u1780\u17cb\u178c\u17bb\u1794 \u17d6 \u179f\u17b7\u1780\u17d2\u179f\u17b6 \u1793\u17b7\u1784\u179f\u1784\u17cb\u1780\u17d2\u179a\u17b6\u1794 (x - 1)e^x",
      "Bac II Curve Sketching Synthesis Drill",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1794\u17c9\u17c7\u1791\u17c5\u1793\u17b9\u1784 y = (x - 1)e^x \u178f\u17d2\u179a\u1784\u17cb\u1785\u17c6\u178e\u17bb\u1785\u1794\u17d2\u179a\u179f\u1796\u17d2\u179c\u1787\u17b6\u1798\u17bd\u1799\u17a2\u17d0\u1780\u17d2\u179f Ox (x0 = 1)\u17d4",
      "Find the tangent line to y = (x - 1)e^x at its x-intercept (x0 = 1).",
      "y' = e^x + (x - 1)e^x = x e^x \\implies y'(1) = 1 \\cdot e^1 = e; \\quad y - 0 = e(x - 1) \\implies y = ex - e",
      [
        ["y = ex - e", "y = ex - e"],
        ["y = ex + e", "y = ex + e"],
        ["y = x - 1", "y = x - 1"],
        ["y = e x", "y = e x"],
      ],
      "y0 = 0; y' = x e^x => m = y'(1) = e\u17d4 \u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1794\u17c9\u17c7\u17d6 y - 0 = e(x - 1) => y = ex - e!",
      "At x0 = 1, y0 = 0, slope m = e => y = e(x - 1) = ex - e.",
      "y = ex - e!"
    ),
  ],

  "les-g12-math-01": [
    ex(
      "ex-g12-math-01-1",
      "\u1782\u178e\u1793\u17b6\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u1780\u17c6\u178e\u178f\u17cb\u1796\u17a0\u17bb\u1792\u17b6",
      "Definite Polynomial Integral Drill",
      "\u1782\u178e\u1793\u17b6 I = \u222b_1^3 (3x\u00b2 - 4x + 2) dx\u17d4",
      "Evaluate I = \u222b_1^3 (3x\u00b2 - 4x + 2) dx.",
      "I = [x^3 - 2x^2 + 2x]_1^3 = (27 - 18 + 6) - (1 - 2 + 2) = 15 - 1 = 14",
      [
        ["I = 14", "I = 14"],
        ["I = 15", "I = 15"],
        ["I = 16", "I = 16"],
        ["I = 12", "I = 12"],
      ],
      "F(3) = 27 - 18 + 6 = 15; F(1) = 1 - 2 + 2 = 1 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 I = 15 - 1 = 14!",
      "F(3) = 15, F(1) = 1 => I = 14.",
      "I = 14!"
    ),
  ],

  "les-g12-math-06": [
    ex(
      "ex-g12-math-06-1",
      "\u1782\u178e\u1793\u17b6\u1798\u17b6\u178c\u179f\u17bc\u179b\u17b8\u178f\u1794\u1784\u17d2\u179c\u17b7\u179b\u1793\u17c3 y = e^x",
      "Solid of Revolution Volume of y = e^x Drill",
      "\u1782\u178e\u1793\u17b6\u1798\u17b6\u178c\u179f\u17bc\u179b\u17b8\u178f\u1794\u1784\u17d2\u179c\u17b7\u179b\u1794\u17b6\u1793\u1796\u17b8\u1780\u17b6\u179a\u1794\u1784\u17d2\u179c\u17b7\u179b y = e^x \u1787\u17bb\u17c6\u179c\u17b7\u1789\u17a2\u17d0\u1780\u17d2\u179f Ox \u1796\u17b8 x = 0 \u178a\u179b\u17cb x = 1\u17d4",
      "Compute the volume of the solid generated by revolving y = e^x about the x-axis from x = 0 to x = 1.",
      "V = \\pi \\int_0^1 (e^x)^2 dx = \\pi \\int_0^1 e^{2x} dx = \\pi \\left[\\frac{e^{2x}}{2}\\right]_0^1 = \\frac{\\pi(e^2 - 1)}{2}",
      [
        ["V = π(e² - 1) / 2", "V = \u03c0(e\u00b2 - 1) / 2"],
        ["V = π(e² - 1)", "V = \u03c0(e\u00b2 - 1)"],
        ["V = π e²", "V = \u03c0 e\u00b2"],
        ["V = 2π(e² - 1)", "V = 2\u03c0(e\u00b2 - 1)"],
      ],
      "V = \u03c0 \u222b_0^1 e^(2x) dx = \u03c0 [e^(2x)/2]_0^1 = \u03c0(e\u00b2 - 1)/2!",
      "V = \u03c0 [e^(2x)/2]_0^1 = \u03c0(e\u00b2 - 1)/2.",
      "V = \u03c0(e\u00b2 - 1)/2!"
    ),
  ],

  "les-g12-math-17": [
    ex(
      "ex-g12-math-17-1",
      "\u1782\u178e\u1793\u17b6\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u178a\u17c4\u1799\u1795\u17d2\u1793\u17c2\u1780 x \u00b7 e^(2x)",
      "Integration by Parts Drill",
      "\u1782\u178e\u1793\u17b6 I = \u222b x e^(2x) dx\u17d4",
      "Evaluate I = \u222b x e^(2x) dx by parts.",
      "u = x, \\; dv = e^{2x}dx \\implies I = \\frac{x e^{2x}}{2} - \\int \\frac{e^{2x}}{2} dx = \\frac{(2x - 1)e^{2x}}{4} + C",
      [
        ["(2x - 1)e^(2x) / 4 + C", "(2x - 1)e^(2x) / 4 + C"],
        ["(x - 1)e^(2x) / 2 + C", "(x - 1)e^(2x) / 2 + C"],
        ["x² e^(2x) / 4 + C", "x\u00b2 e^(2x) / 4 + C"],
        ["(2x + 1)e^(2x) / 4 + C", "(2x + 1)e^(2x) / 4 + C"],
      ],
      "I = x e^(2x)/2 - e^(2x)/4 + C = (2x - 1)e^(2x)/4 + C!",
      "I = (x/2)e^(2x) - (1/4)e^(2x) + C = (2x - 1)e^(2x)/4 + C.",
      "(2x - 1)e^(2x)/4 + C!"
    ),
  ],

  "les-g12-math-17-p1": [
    ex(
      "ex-g12-math-17-p1-1",
      "\u1782\u178e\u1793\u17b6\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u1794\u17d2\u178f\u17bc\u179a\u17a2\u1790\u17c1\u179a u = x\u00b2 + 1",
      "U-Substitution Definite Integral Drill",
      "\u1782\u178e\u1793\u17b6 I = \u222b_0^1 2x (x\u00b2 + 1)\u00b3 dx\u17d4",
      "Evaluate I = \u222b_0^1 2x (x\u00b2 + 1)\u00b3 dx.",
      "u = x^2 + 1, \\; du = 2x dx; \\quad x=0 \\to u=1, \\; x=1 \\to u=2; \\quad I = \\int_1^2 u^3 du = \\left[\\frac{u^4}{4}\\right]_1^2 = \\frac{16 - 1}{4} = \\frac{15}{4}",
      [
        ["I = 15/4 = 3.75", "I = 15/4 = 3.75"],
        ["I = 16/4 = 4", "I = 16/4 = 4"],
        ["I = 7/2", "I = 7/2"],
        ["I = 15/2", "I = 15/2"],
      ],
      "u = 1 \u178a\u179b\u17cb u = 2\u17d6 [u\u2074/4]_1^2 = (16 - 1)/4 = 15/4!",
      "With u from 1 to 2: (16 - 1)/4 = 15/4.",
      "I = 15/4!"
    ),
  ],

  "les-g12-math-17-p2": [
    ex(
      "ex-g12-math-17-p2-1",
      "\u1782\u178e\u1793\u17b6\u17a2\u17b6\u17c6\u1784\u178f\u17c1\u1780\u17d2\u179a\u17b6\u179b\u179c\u178a\u17d2\u178f \u222b e^x sin x dx",
      "Cyclic Integral Drill",
      "\u1782\u178e\u1793\u17b6 I = \u222b_0^\u03c0 e^x sin x dx\u17d4",
      "Evaluate the cyclic integral I = \u222b_0^\u03c0 e^x sin x dx.",
      "I = \\left[\\frac{e^x(\\sin x - \\cos x)}{2}\\right]_0^\\pi = \\frac{e^\\pi(0 - (-1)) - e^0(0 - 1)}{2} = \\frac{e^\\pi + 1}{2}",
      [
        ["I = (e^π + 1) / 2", "I = (e^\u03c0 + 1) / 2"],
        ["I = (e^π - 1) / 2", "I = (e^\u03c0 - 1) / 2"],
        ["I = e^π / 2", "I = e^\u03c0 / 2"],
        ["I = e^π + 1", "I = e^\u03c0 + 1"],
      ],
      "I = [e^x(sin x - cos x)/2]_0^\u03c0 = [e^\u03c0(1) - 1(-1)]/2 = (e^\u03c0 + 1)/2!",
      "[e^\u03c0(1) - (-1)]/2 = (e^\u03c0 + 1)/2.",
      "I = (e^\u03c0 + 1)/2!"
    ),
  ],

  "les-g12-math-17-p3": [
    ex(
      "ex-g12-math-17-p3-1",
      "\u1782\u178e\u1793\u17b6\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6\u1781\u178e\u17d2\u178c\u178a\u17c4\u1799 y = 2x - x\u00b2 \u1793\u17b7\u1784 y = 0",
      "Parabolic Bounded Area Drill",
      "\u1782\u178e\u1793\u17b6\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6\u1781\u178e\u17d2\u178c\u178a\u17c4\u1799\u1794\u17c9\u17b6\u179a\u17c9\u17b6\u1794\u17bc\u179b y = 2x - x\u00b2 \u1793\u17b7\u1784\u17a2\u17d0\u1780\u17d2\u179f Ox (y = 0)\u17d4",
      "Calculate the area enclosed by parabola y = 2x - x\u00b2 and the x-axis.",
      "2x - x^2 = 0 \\implies x = 0, \\; x = 2; \\quad S = \\int_0^2 (2x - x^2) dx = [x^2 - x^3/3]_0^2 = 4 - 8/3 = 4/3",
      [
        ["S = 4/3 ឯកតាផ្ទៃ", "S = 4/3 u.a."],
        ["S = 2/3 ឯកតាផ្ទៃ", "S = 2/3 u.a."],
        ["S = 8/3 ឯកតាផ្ទៃ", "S = 8/3 u.a."],
        ["S = 2 ឯកតាផ្ទៃ", "S = 2 u.a."],
      ],
      "S = \u222b_0^2 (2x - x\u00b2) dx = [x\u00b2 - x\u00b3/3]_0^2 = 4 - 8/3 = 4/3 \u17af\u1780\u178f\u17b6\u1795\u17d2\u1791\u17c3!",
      "S = [x\u00b2 - x\u00b3/3]_0^2 = 4 - 8/3 = 4/3.",
      "S = 4/3!"
    ),
  ],

  "les-g12-math-03": [
    ex(
      "ex-g12-math-03-1",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a\u178c\u17b8\u1795\u17c1\u179a\u17c9\u1784\u17cb\u179f\u17d2\u1799\u17c2\u179b\u179b\u17c6\u178a\u17b6\u1794\u17cb \u17e1",
      "First-Order Linear ODE Drill",
      "\u179a\u1780\u1785\u1798\u17d2\u179b\u17be\u1799\u1796\u17b7\u179f\u17c1\u179f\u1793\u17c3 y' + 3y = 6 \u178a\u17c4\u1799\u178a\u17b9\u1784\u1790\u17b6 y(0) = 4\u17d4",
      "Find the specific solution of y' + 3y = 6 with y(0) = 4.",
      "y = C e^{-3x} + \\frac{6}{3} = C e^{-3x} + 2; \\quad y(0) = C + 2 = 4 \\implies C = 2 \\implies y = 2e^{-3x} + 2",
      [
        ["y = 2 e^(-3x) + 2", "y = 2 e^(-3x) + 2"],
        ["y = 4 e^(-3x) + 2", "y = 4 e^(-3x) + 2"],
        ["y = 2 e^(3x) + 2", "y = 2 e^(3x) + 2"],
        ["y = e^(-3x) + 3", "y = e^(-3x) + 3"],
      ],
      "y = C e^(-3x) + 2\u17d4 y(0) = C + 2 = 4 => C = 2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 y = 2 e^(-3x) + 2!",
      "y = C e^(-3x) + 2; C + 2 = 4 => C = 2 => y = 2 e^(-3x) + 2.",
      "y = 2 e^(-3x) + 2!"
    ),
  ],

  "les-g12-math-07": [
    ex(
      "ex-g12-math-07-1",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a\u178c\u17b8\u1795\u17c1\u179a\u17c9\u1784\u17cb\u179f\u17d2\u1799\u17c2\u179b\u179b\u17c6\u178a\u17b6\u1794\u17cb \u17e2 \u17a2\u17bc\u1798\u17c9\u17bc\u179f\u17c2\u1793",
      "Second-Order Homogeneous ODE Drill",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799 y'' - 6y' + 9y = 0\u17d4",
      "Solve y'' - 6y' + 9y = 0.",
      "r^2 - 6r + 9 = (r - 3)^2 = 0 \\implies r_0 = 3 \\; (\\text{double root}) \\implies y = (C_1 x + C_2)e^{3x}",
      [
        ["y = (C1 x + C2) e^(3x)", "y = (C1 x + C2) e^(3x)"],
        ["y = C1 e^(3x) + C2 e^(-3x)", "y = C1 e^(3x) + C2 e^(-3x)"],
        ["y = C1 e^(3x)", "y = C1 e^(3x)"],
        ["y = C1 cos 3x + C2 sin 3x", "y = C1 cos 3x + C2 sin 3x"],
      ],
      "(r - 3)\u00b2 = 0 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 r0 = 3 \u1787\u17b6\u17ab\u179f\u178c\u17bb\u1794 \u178a\u17bc\u1785\u1793\u17c1\u17c7 y = (C1 x + C2) e^(3x)!",
      "Repeated root r0 = 3 gives y = (C1 x + C2) e^(3x).",
      "y = (C1 x + C2) e^(3x)!"
    ),
  ],

  "les-g12-math-18": [
    ex(
      "ex-g12-math-18-1",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a\u179b\u17c6\u178a\u17b6\u1794\u17cb \u17e2 \u1798\u17b7\u1793\u17a2\u17bc\u1798\u17c9\u17bc\u179f\u17c2\u1793",
      "Second-Order Non-Homogeneous ODE Drill",
      "\u179a\u1780\u1785\u1798\u17d2\u179b\u17be\u1799\u1791\u17bc\u1791\u17c5\u1793\u17c3 y'' - 4y = 8\u17d4",
      "Find the general solution of y'' - 4y = 8.",
      "r^2 - 4 = 0 \\implies r = \\pm 2; \\quad y_h = C_1 e^{2x} + C_2 e^{-2x}; \\quad y_p = -2 \\implies y = C_1 e^{2x} + C_2 e^{-2x} - 2",
      [
        ["y = C1 e^(2x) + C2 e^(-2x) - 2", "y = C1 e^(2x) + C2 e^(-2x) - 2"],
        ["y = C1 e^(2x) + C2 e^(-2x) + 2", "y = C1 e^(2x) + C2 e^(-2x) + 2"],
        ["y = (C1 x + C2) e^(2x) - 2", "y = (C1 x + C2) e^(2x) - 2"],
        ["y = C1 cos 2x + C2 sin 2x - 2", "y = C1 cos 2x + C2 sin 2x - 2"],
      ],
      "yh = C1 e^(2x) + C2 e^(-2x) \u1793\u17b7\u1784 yp = -2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 y = C1 e^(2x) + C2 e^(-2x) - 2!",
      "General solution is y = yh + yp = C1 e^(2x) + C2 e^(-2x) - 2.",
      "y = C1 e^(2x) + C2 e^(-2x) - 2!"
    ),
  ],

  "les-g12-math-18-p1": [
    ex(
      "ex-g12-math-18-p1-1",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a\u179b\u17c6\u1799\u17c4\u179b\u1798\u17b6\u1793\u179b\u1780\u17d2\u1781\u1781\u178e\u17d2\u178c\u178a\u17be\u1798",
      "Harmonic Oscillator IVP Drill",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799 y'' + 9y = 0 \u178a\u17c4\u1799\u178a\u17b9\u1784\u1790\u17b6 y(0) = 4 \u1793\u17b7\u1784 y'(0) = 0\u17d4",
      "Solve y'' + 9y = 0 given y(0) = 4 and y'(0) = 0.",
      "y = C_1 \\cos 3x + C_2 \\sin 3x; \\quad y(0) = C_1 = 4; \\quad y'(0) = 3C_2 = 0 \\implies C_2 = 0 \\implies y = 4 \\cos 3x",
      [
        ["y = 4 cos 3x", "y = 4 cos 3x"],
        ["y = 4 sin 3x", "y = 4 sin 3x"],
        ["y = 2 cos 3x", "y = 2 cos 3x"],
        ["y = 4 e^(3x)", "y = 4 e^(3x)"],
      ],
      "y = C1 cos 3x + C2 sin 3x\u17d4 y(0) = C1 = 4; y'(0) = 3C2 = 0 => C2 = 0 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 y = 4 cos 3x!",
      "y = 4 cos 3x.",
      "y = 4 cos 3x!"
    ),
  ],

  "les-g12-math-18-p2": [
    ex(
      "ex-g12-math-18-p2-1",
      "\u179a\u1780\u1785\u1798\u17d2\u179b\u17be\u1799\u178a\u17c4\u1799\u17a1\u17c2\u1780 yp \u1793\u17c3 y'' + y = e^(2x)",
      "Particular Solution yp Drill",
      "\u179a\u1780\u1785\u1798\u17d2\u179b\u17be\u1799\u178a\u17c4\u1799\u17a1\u17c2\u1780 yp \u1793\u17c3\u179f\u1798\u17b8\u1780\u17b6\u179a y'' + y = 5 e^(2x)\u17d4",
      "Find particular solution yp of y'' + y = 5 e^(2x).",
      "y_p = A e^{2x} \\implies y_p'' = 4A e^{2x}; \\quad 4A e^{2x} + A e^{2x} = 5A e^{2x} = 5 e^{2x} \\implies A = 1 \\implies y_p = e^{2x}",
      [
        ["yp = e^(2x)", "yp = e^(2x)"],
        ["yp = 5 e^(2x)", "yp = 5 e^(2x)"],
        ["yp = (1/5) e^(2x)", "yp = (1/5) e^(2x)"],
        ["yp = 2 e^(2x)", "yp = 2 e^(2x)"],
      ],
      "yp = A e^(2x) => (4 + 1)A = 5 => 5A = 5 => A = 1 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 yp = e^(2x)!",
      "5A = 5 => A = 1 => yp = e^(2x).",
      "yp = e^(2x)!"
    ),
  ],

  "les-g12-math-18-p3": [
    ex(
      "ex-g12-math-18-p3-1",
      "\u1782\u178e\u1793\u17b6\u1780\u1793\u17d2\u179b\u17c7\u1787\u17b8\u179c\u17b7\u178f\u1794\u17c6\u1794\u17c2\u1780\u179c\u17b7\u1791\u17d2\u1799\u17bb\u179f\u1780\u1798\u17d2\u1798",
      "Radioactive Half-Life Calculation Drill",
      "\u179f\u17b6\u179a\u1792\u17b6\u178f\u17bb\u179c\u17b7\u1791\u17d2\u1799\u17bb\u179f\u1780\u1798\u17d2\u1798\u1798\u17bd\u1799\u1798\u17b6\u1793\u1790\u17c1\u179a\u179c\u17b7\u1791\u17d2\u1799\u17bb\u179f\u1780\u1798\u17d2\u1798 \u03bb = 0.035 \u1790\u17d2\u1784\u17c3\u207b\u00b9\u17d4 \u1799\u1780 ln 2 \u2248 0.70 \u1785\u17bc\u179a\u1782\u178e\u1793\u17b6\u1780\u1793\u17d2\u179b\u17c7\u1787\u17b8\u179c\u17b7\u178f T1/2 \u1782\u17b7\u178f\u1787\u17b6\u1790\u17d2\u1784\u17c3\u17d4",
      "A radioisotope has decay constant \u03bb = 0.035 day\u207b\u00b9. Taking ln 2 \u2248 0.70, calculate half-life T1/2 in days.",
      "T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.70}{0.035} = 20\\text{ \u1790\u17d2\u1784\u17c3}",
      [
        ["T1/2 = 20 ថ្ងៃ", "T1/2 = 20 days"],
        ["T1/2 = 10 ថ្ងៃ", "T1/2 = 10 days"],
        ["T1/2 = 35 ថ្ងៃ", "T1/2 = 35 days"],
        ["T1/2 = 50 ថ្ងៃ", "T1/2 = 50 days"],
      ],
      "T1/2 = 0.70 / 0.035 = 20 \u1790\u17d2\u1784\u17c3!",
      "T1/2 = 0.70 / 0.035 = 20 days.",
      "T1/2 = 20 \u1790\u17d2\u1784\u17c3!"
    ),
  ],

  "les-g12-math-02": [
    ex(
      "ex-g12-math-02-1",
      "\u1782\u178e\u1793\u17b6\u1798\u17c9\u17bc\u178c\u17bb\u179b \u1793\u17b7\u1784\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785\u1786\u17d2\u179b\u17b6\u179f\u17cb",
      "Modulus and Conjugate Drill",
      "\u1785\u17c6\u1796\u17c4\u17c7 z = 4 - 3i \u1782\u178e\u1793\u17b6\u1798\u17c9\u17bc\u178c\u17bb\u179b |z| \u1793\u17b7\u1784\u179f\u179a\u179f\u17c1\u179a\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785\u1786\u17d2\u179b\u17b6\u179f\u17cb z\u0304\u17d4",
      "For z = 4 - 3i, calculate |z| and state conjugate z\u0304.",
      "|z| = \\sqrt{4^2 + (-3)^2} = \\sqrt{16 + 9} = 5; \\quad \\bar{z} = 4 + 3i",
      [
        ["|z| = 5, z̄ = 4 + 3i", "|z| = 5, z\u0304 = 4 + 3i"],
        ["|z| = 25, z̄ = 4 + 3i", "|z| = 25, z\u0304 = 4 + 3i"],
        ["|z| = 5, z̄ = -4 + 3i", "|z| = 5, z\u0304 = -4 + 3i"],
        ["|z| = 7, z̄ = 4 - 3i", "|z| = 7, z\u0304 = 4 - 3i"],
      ],
      "|z| = \u221a(16 + 9) = 5; z\u0304 = 4 + 3i!",
      "|z| = 5 and z\u0304 = 4 + 3i.",
      "|z| = 5, z\u0304 = 4 + 3i!"
    ),
  ],

  "les-g12-math-08": [
    ex(
      "ex-g12-math-08-1",
      "\u179f\u179a\u179f\u17c1\u179a\u1787\u17b6\u1791\u1798\u17d2\u179a\u1784\u17cb\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e\u1798\u17b6\u178f\u17d2\u179a",
      "Trigonometric Form Conversion Drill",
      "\u179f\u179a\u179f\u17c1\u179a z = 1 + i\u221a3 \u1787\u17b6\u1791\u1798\u17d2\u179a\u1784\u17cb\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e\u1798\u17b6\u178f\u17d2\u179a r(cos \u03b8 + i sin \u03b8)\u17d4",
      "Convert z = 1 + i\u221a3 to trigonometric form.",
      "r = \\sqrt{1^2 + (\\sqrt{3})^2} = 2; \\quad \\cos \\theta = 1/2, \\; \\sin \\theta = \\sqrt{3}/2 \\implies \\theta = \\pi/3 \\implies z = 2(\\cos(\\pi/3) + i\\sin(\\pi/3))",
      [
        ["z = 2[cos(π/3) + i sin(π/3)]", "z = 2[cos(\u03c0/3) + i sin(\u03c0/3)]"],
        ["z = 2[cos(π/6) + i sin(π/6)]", "z = 2[cos(\u03c0/6) + i sin(\u03c0/6)]"],
        ["z = 4[cos(π/3) + i sin(π/3)]", "z = 4[cos(\u03c0/3) + i sin(\u03c0/3)]"],
        ["z = √3[cos(π/3) + i sin(π/3)]", "z = \u221a3[cos(\u03c0/3) + i sin(\u03c0/3)]"],
      ],
      "r = \u221a(1 + 3) = 2; \u03b8 = \u03c0/3 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 z = 2(cos(\u03c0/3) + i sin(\u03c0/3))!",
      "r = 2, \u03b8 = \u03c0/3 => z = 2[cos(\u03c0/3) + i sin(\u03c0/3)].",
      "z = 2[cos(\u03c0/3) + i sin(\u03c0/3)]!"
    ),
  ],

  "les-g12-math-19": [
    ex(
      "ex-g12-math-19-1",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a\u178a\u17ba\u1780\u17d2\u179a\u17c1\u1791\u17b8 \u17e2 \u1798\u17b6\u1793 \u0394 < 0 \u1780\u17d2\u1793\u17bb\u1784 C",
      "Quadratic Equation with Complex Roots Drill",
      "\u178a\u17c4\u17c7\u179f\u17d2\u179a\u17b6\u1799\u179f\u1798\u17b8\u1780\u17b6\u179a z\u00b2 - 4z + 13 = 0 \u1780\u17d2\u1793\u17bb\u1784 C\u17d4",
      "Solve z\u00b2 - 4z + 13 = 0 in C.",
      "\\Delta' = (-2)^2 - 13 = 4 - 13 = -9 = (3i)^2 \\implies z = 2 \\pm 3i",
      [
        ["z = 2 + 3i ឬ z = 2 - 3i", "z = 2 + 3i or z = 2 - 3i"],
        ["z = 4 ± 3i", "z = 4 \u00b1 3i"],
        ["z = 2 ± 9i", "z = 2 \u00b1 9i"],
        ["z = -2 ± 3i", "z = -2 \u00b1 3i"],
      ],
      "\u0394' = 4 - 13 = -9 = (3i)\u00b2 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 z = 2 \u00b1 3i!",
      "\u0394' = -9 = (3i)\u00b2 => z = 2 \u00b1 3i.",
      "z = 2 \u00b1 3i!"
    ),
  ],

  "les-g12-math-19-p1": [
    ex(
      "ex-g12-math-19-p1-1",
      "\u1782\u178e\u1793\u17b6\u179f\u17d2\u179c\u17d0\u1799\u1782\u17bb\u178e\u1781\u17d2\u1796\u179f\u17cb\u1793\u17c3\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785\u178f\u17b6\u1798\u178a\u17ba\u1798\u17d0\u179a",
      "High Power of Complex Number Drill",
      "\u1782\u178e\u1793\u17b6\u178f\u1798\u17d2\u179b\u17c3\u1793\u17c3 z\u00b9\u00b2 \u178a\u17c4\u1799\u178a\u17b9\u1784\u1790\u17b6 z = \u221a3 + i\u17d4",
      "Calculate z\u00b9\u00b2 given z = \u221a3 + i.",
      "z = 2 e^{i \\pi/6} \\implies z^{12} = 2^{12} e^{i 12\\pi/6} = 4096 e^{i 2\\pi} = 4096(1) = 4096",
      [
        ["4096", "4096"],
        ["-4096", "-4096"],
        ["2048", "2048"],
        ["4096 i", "4096 i"],
      ],
      "z = 2(cos \u03c0/6 + i sin \u03c0/6) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 z\u00b9\u00b2 = 2\u00b9\u00b2 (cos 2\u03c0 + i sin 2\u03c0) = 4096(1) = 4096!",
      "z\u00b9\u00b2 = 2\u00b9\u00b2 (cos 2\u03c0 + i sin 2\u03c0) = 4096.",
      "4096!"
    ),
  ],

  "les-g12-math-19-p2": [
    ex(
      "ex-g12-math-19-p2-1",
      "\u179f\u17d2\u179c\u17c2\u1784\u179a\u1780\u17ab\u179f\u1780\u17b6\u179a\u17c1\u1793\u17c3\u1785\u17c6\u1793\u17bd\u1793\u1780\u17bb\u17c6\u1795\u17d2\u179b\u17b7\u1785 x + yi",
      "Square Roots of Complex Number Drill",
      "\u179a\u1780\u17ab\u179f\u1780\u17b6\u179a\u17c1\u1793\u17c3 z = -3 + 4i \u1780\u17d2\u1793\u17bb\u1784\u1791\u1798\u17d2\u179a\u1784\u17cb x + yi\u17d4",
      "Find the square roots of z = -3 + 4i in algebraic form x + yi.",
      "x^2 - y^2 = -3, \\; x^2 + y^2 = \\sqrt{9+16} = 5 \\implies 2x^2 = 2 \\implies x = \\pm 1, \\; y = \\pm 2; \\; 2xy = 4 > 0 \\implies \\pm(1 + 2i)",
      [
        ["±(1 + 2i)", "\u00b1(1 + 2i)"],
        ["±(2 + i)", "\u00b1(2 + i)"],
        ["±(1 - 2i)", "\u00b1(1 - 2i)"],
        ["±(2 - i)", "\u00b1(2 - i)"],
      ],
      "x\u00b2 - y\u00b2 = -3 \u1793\u17b7\u1784 x\u00b2 + y\u00b2 = 5 => x\u00b2 = 1 => x = \u00b11, y = \u00b12 (\u1787\u17b6\u1798\u17bd\u1799 xy > 0) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 \u00b1(1 + 2i)!",
      "x = \u00b11, y = \u00b12 with same sign => \u00b1(1 + 2i).",
      "\u00b1(1 + 2i)!"
    ),
  ],

  "les-g12-math-19-p3": [
    ex(
      "ex-g12-math-19-p3-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u179c\u17c2\u1784\u17a2\u1784\u17d2\u1780\u178f\u17cb \u1793\u17b7\u1784\u1794\u17d2\u179a\u1797\u17c1\u1791\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e\u178f\u17b6\u1798\u17a2\u17b6\u17a0\u17d2\u179c\u17b8\u1785",
      "Complex Geometric Distance and Angle Drill",
      "\u1785\u17c6\u178e\u17bb\u1785 A(1 + i), B(3 + i), C(1 + 3i)\u17d4 \u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u179c\u17c2\u1784 AB, AC \u1793\u17b7\u1784\u1798\u17bb\u17c6 A\u17d4",
      "Points A(1+i), B(3+i), C(1+3i). Find lengths AB, AC and angle A.",
      "z_B - z_A = 2 \\implies AB = 2; \\quad z_C - z_A = 2i \\implies AC = 2; \\quad \\frac{z_C - z_A}{z_B - z_A} = \\frac{2i}{2} = i \\implies \\text{\u1798\u17bb\u17c6 } A = 90^\\circ",
      [
        ["AB = AC = 2, ត្រីកោណកែងសមបាតត្រង់ A", "AB = AC = 2, right isosceles triangle at A"],
        ["AB = 2, AC = 3, ត្រីកោណកែង", "AB = 2, AC = 3, right triangle"],
        ["AB = AC = 4, ត្រីកោណសម័ង្ស", "AB = AC = 4, equilateral triangle"],
        ["AB = 1, AC = 1", "AB = 1, AC = 1"],
      ],
      "AB = |2| = 2; AC = |2i| = 2; \u1795\u179b\u1792\u17c0\u1794 = i (arg = \u03c0/2) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 ABC \u1787\u17b6\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e\u1780\u17c2\u1784\u179f\u1798\u1794\u17b6\u178f\u178f\u17d2\u179a\u1784\u17cb A!",
      "AB = AC = 2, ratio is i => right isosceles triangle at vertex A.",
      "AB = AC = 2, \u1780\u17c2\u1784\u179f\u1798\u1794\u17b6\u178f\u178f\u17d2\u179a\u1784\u17cb A!"
    ),
  ],

  "les-g12-math-05": [
    ex(
      "ex-g12-math-05-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1785\u17b6\u1794\u17cb\u1794\u17b6\u179b\u17cb\u1796\u17d2\u179a\u1798\u1782\u17d2\u1793\u17b6",
      "Simultaneous Draw Probability Drill",
      "\u1780\u17d2\u1793\u17bb\u1784\u1790\u1784\u17cb\u1798\u17b6\u1793\u1794\u17b6\u179b\u17cb\u1780\u17d2\u179a\u17a0\u1798 \u17e3 \u1793\u17b7\u1784\u1794\u17b6\u179b\u17cb\u1781\u17c0\u179c \u17e5 (\u179f\u179a\u17bb\u1794 \u17e8)\u17d4 \u1785\u17b6\u1794\u17cb\u1799\u1780\u1794\u17b6\u179b\u17cb \u17e2 \u1796\u17d2\u179a\u1798\u1782\u17d2\u1793\u17b6\u17d4 \u179a\u1780\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1785\u17b6\u1794\u17cb\u1794\u17b6\u1793\u1794\u17b6\u179b\u17cb\u1780\u17d2\u179a\u17a0\u1798\u1791\u17b6\u17c6\u1784 \u17e2\u17d4",
      "An urn contains 3 red and 5 blue balls. Two balls are drawn simultaneously. Find P(both red).",
      "n(\\Omega) = C_8^2 = \\frac{8 \\times 7}{2} = 28; \\quad n(R) = C_3^2 = 3 \\implies P = \\frac{3}{28}",
      [
        ["P = 3/28", "P = 3/28"],
        ["P = 3/8", "P = 3/8"],
        ["P = 6/56 = 3/28", "P = 3/28"],
        ["P = 1/28", "P = 1/28"],
      ],
      "n(\u03a9) = C_8^2 = 28; n(2R) = C_3^2 = 3 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 P = 3/28!",
      "Total C(8, 2) = 28; favorable C(3, 2) = 3 => P = 3/28.",
      "P = 3/28!"
    ),
  ],

  "les-g12-math-10": [
    ex(
      "ex-g12-math-10-1",
      "\u1782\u178e\u1793\u17b6\u179f\u1784\u17d2\u1783\u17b9\u1798\u1782\u178e\u17b7\u178f E(X) \u1793\u17b7\u1784\u179c\u17c9\u17b6\u179a\u17d2\u1799\u17c9\u1784\u17cb V(X)",
      "Expected Value and Variance Drill",
      "X \u1798\u17b6\u1793\u178f\u17b6\u179a\u17b6\u1784\u17d6 X = 0 (p = 0.3), X = 1 (p = 0.4), X = 2 (p = 0.3)\u17d4 \u1782\u178e\u1793\u17b6 E(X) \u1793\u17b7\u1784 V(X)\u17d4",
      "X takes 0 (p=0.3), 1 (p=0.4), 2 (p=0.3). Compute E(X) and V(X).",
      "E(X) = 0(0.3) + 1(0.4) + 2(0.3) = 1.0; \\quad E(X^2) = 0 + 1(0.4) + 4(0.3) = 1.6 \\implies V(X) = 1.6 - 1.0^2 = 0.6",
      [
        ["E(X) = 1.0, V(X) = 0.6", "E(X) = 1.0, V(X) = 0.6"],
        ["E(X) = 1.0, V(X) = 1.6", "E(X) = 1.0, V(X) = 1.6"],
        ["E(X) = 1.2, V(X) = 0.6", "E(X) = 1.2, V(X) = 0.6"],
        ["E(X) = 0.8, V(X) = 0.4", "E(X) = 0.8, V(X) = 0.4"],
      ],
      "E(X) = 0.4 + 0.6 = 1.0; E(X\u00b2) = 0.4 + 1.2 = 1.6 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 V(X) = 1.6 - 1.0 = 0.6!",
      "E(X) = 1.0, E(X\u00b2) = 1.6 => V(X) = 0.6.",
      "E(X) = 1.0, V(X) = 0.6!"
    ),
  ],

  "les-g12-math-20": [
    ex(
      "ex-g12-math-20-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u179b\u1780\u17d2\u1781\u1781\u178e\u17d2\u178c\u1787\u17b6\u1780\u17cb\u179f\u17d2\u178f\u17c2\u1784",
      "Conditional Probability Drill",
      "\u178a\u17b9\u1784\u1790\u17b6 P(A) = 0.6, P(B) = 0.5 \u1793\u17b7\u1784 P(A \u2229 B) = 0.3\u17d4 \u1782\u178e\u1793\u17b6 P(A|B) \u1793\u17b7\u1784 P(B|A)\u17d4",
      "Given P(A) = 0.6, P(B) = 0.5, and P(A \u2229 B) = 0.3, find P(A|B) and P(B|A).",
      "P(A|B) = \\frac{0.3}{0.5} = 0.6, \\quad P(B|A) = \\frac{0.3}{0.6} = 0.5",
      [
        ["P(A|B) = 0.60, P(B|A) = 0.50", "P(A|B) = 0.60, P(B|A) = 0.50"],
        ["P(A|B) = 0.50, P(B|A) = 0.60", "P(A|B) = 0.50, P(B|A) = 0.60"],
        ["P(A|B) = 0.30, P(B|A) = 0.30", "P(A|B) = 0.30, P(B|A) = 0.30"],
        ["P(A|B) = 0.80, P(B|A) = 0.50", "P(A|B) = 0.80, P(B|A) = 0.50"],
      ],
      "P(A|B) = 0.3 / 0.5 = 0.6; P(B|A) = 0.3 / 0.6 = 0.5!",
      "P(A|B) = 0.3/0.5 = 0.6; P(B|A) = 0.3/0.6 = 0.5.",
      "P(A|B) = 0.6, P(B|A) = 0.5!"
    ),
  ],

  "les-g12-math-20-p1": [
    ex(
      "ex-g12-math-20-p1-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u178f\u17b6\u1798\u178a\u17d2\u1799\u17b6\u1780\u17d2\u179a\u17b6\u1798\u178a\u17be\u1798\u1788\u17be \u1793\u17b7\u1784\u1794\u17c1\u1799\u17c1\u179f",
      "Tree Diagram and Bayes Drill",
      "\u179a\u17c4\u1784\u1785\u1780\u17d2\u179a\u1798\u17bd\u1799\u1798\u17b6\u1793\u1798\u17c9\u17b6\u179f\u17ca\u17b8\u1793 A \u1795\u179b\u17b7\u178f 60% (\u1781\u17bc\u1785 2%) \u1793\u17b7\u1784\u1798\u17c9\u17b6\u179f\u17ca\u17b8\u1793 B \u1795\u179b\u17b7\u178f 40% (\u1781\u17bc\u1785 3%)\u17d4 \u179a\u1780\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u178a\u17c2\u179b\u1795\u179b\u17b7\u178f\u1795\u179b\u1798\u17bd\u1799\u179a\u17be\u179f\u178a\u17c4\u1799\u1785\u17c3\u178a\u1793\u17d2\u1799\u1787\u17b6\u1795\u179b\u17b7\u178f\u1795\u179b\u1781\u17bc\u1785 (D)\u17d4",
      "Factory has machine A producing 60% (defect 2%) and machine B producing 40% (defect 3%). Find P(D).",
      "P(D) = P(A)P(D|A) + P(B)P(D|B) = (0.60)(0.02) + (0.40)(0.03) = 0.012 + 0.012 = 0.024",
      [
        ["P(D) = 0.024 = 2.4%", "P(D) = 0.024 = 2.4%"],
        ["P(D) = 0.050 = 5.0%", "P(D) = 0.050 = 5.0%"],
        ["P(D) = 0.012 = 1.2%", "P(D) = 0.012 = 1.2%"],
        ["P(D) = 0.030 = 3.0%", "P(D) = 0.030 = 3.0%"],
      ],
      "P(D) = 0.60(0.02) + 0.40(0.03) = 0.012 + 0.012 = 0.024 = 2.4%!",
      "Total probability: 0.6(0.02) + 0.4(0.03) = 0.024.",
      "P(D) = 0.024!"
    ),
  ],

  "les-g12-math-20-p2": [
    ex(
      "ex-g12-math-20-p2-1",
      "\u179b\u17d2\u1794\u17c2\u1784\u1797\u17d2\u1793\u17b6\u179b\u17cb\u1799\u17bb\u178f\u17d2\u178f\u17b7\u1792\u1798\u17cc (Fair Game Analysis)",
      "Fair Game Expectation Drill",
      "\u17a2\u17d2\u1793\u1780\u179b\u17c1\u1784\u1785\u17c6\u178e\u17b6\u1799 1000 \u179a\u17c0\u179b\u1791\u17b7\u1789\u179f\u17c6\u1794\u17bb\u178f\u17d2\u179a\u1798\u17bd\u1799\u17d4 \u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1788\u17d2\u1793\u17c7 5000 \u179a\u17c0\u179b\u1782\u17ba 0.1, \u1788\u17d2\u1793\u17c7 2000 \u179a\u17c0\u179b\u1782\u17ba 0.3, \u1798\u17b7\u1793\u1788\u17d2\u1793\u17c7\u179f\u17c4\u17c7\u1782\u17ba 0.6\u17d4 \u178f\u17b6\u1784 X \u1787\u17b6\u1794\u17d2\u179a\u17b6\u1780\u17cb\u1785\u17c6\u178e\u17c1\u1789\u179f\u17bb\u1791\u17d2\u1792\u17d4 \u1782\u178e\u1793\u17b6 E(X)\u17d4",
      "Ticket costs 1000 Riel. Wins 5000 (p=0.1), 2000 (p=0.3), 0 (p=0.6). Let X be net profit. Compute E(X).",
      "E(\\text{\u179a\u1784\u17d2\u179c\u17b6\u1793\u17cb}) = 5000(0.1) + 2000(0.3) + 0(0.6) = 500 + 600 = 1100; \\quad E(X) = 1100 - 1000 = +100\\text{ \u179a\u17c0\u179b}",
      [
        ["E(X) = +100 រៀល (អ្នកលេងចំណេញជាមធ្យម)", "E(X) = +100 Riel (player profits on average)"],
        ["E(X) = -100 រៀល (ខាត)", "E(X) = -100 Riel (loss)"],
        ["E(X) = 0 រៀល (យុត្តិធម៌)", "E(X) = 0 Riel (fair)"],
        ["E(X) = +500 រៀល", "E(X) = +500 Riel"],
      ],
      "E(\u179a\u1784\u17d2\u179c\u17b6\u1793\u17cb) = 500 + 600 = 1100 \u179a\u17c0\u179b\u17d4 \u178a\u1780\u1790\u17d2\u179b\u17c3\u179f\u17c6\u1794\u17bb\u178f\u17d2\u179a 1000 \u179a\u17c0\u179b \u1793\u17b6\u17c6\u17b1\u17d2\u1799 E(X) = +100 \u179a\u17c0\u179b!",
      "E(gain) = 1100 - 1000 = +100 Riel.",
      "E(X) = +100 \u179a\u17c0\u179b!"
    ),
  ],

  "les-g12-math-20-p3": [
    ex(
      "ex-g12-math-20-p3-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1794\u17c6\u178e\u17c2\u1784\u1785\u17c2\u1780\u1791\u17d2\u179c\u17c1\u1792\u17b6 B(n, p)",
      "Binomial Distribution Drill",
      "\u1794\u17c4\u17c7\u1782\u17d2\u179a\u17b6\u1794\u17cb\u17a1\u17bb\u1780\u17a1\u17b6\u1780\u17cb \u17e6 \u1782\u17d2\u179a\u17b6\u1794\u17cb (n = 6)\u17d4 \u179a\u1780\u1794\u17d2\u179a\u17bc\u1794\u17b6\u1794\u1785\u17c1\u1789\u179b\u17c1\u1781 \u17e6 \u1785\u17c6\u1793\u17bd\u1793 \u17e2 \u178a\u1784 (X = 2) \u178a\u17c4\u1799\u178a\u17b9\u1784\u1790\u17b6 p = 1/6\u17d4",
      "Roll a die 6 times. Find probability of getting two 6s (X = 2) with p = 1/6.",
      "P(X = 2) = C_6^2 \\left(\\frac{1}{6}\\right)^2 \\left(\\frac{5}{6}\\right)^4 = 15 \\times \\frac{1}{36} \\times \\frac{625}{1296} = \\frac{3125}{15552} \\approx 0.2009",
      [
        ["P(X = 2) = 15 · (1/6)²(5/6)⁴ ≈ 0.201", "P(X = 2) = 15 \u00b7 (1/6)\u00b2(5/6)\u2074 \u2248 0.201"],
        ["P(X = 2) = 6 · (1/6)² ≈ 0.167", "P(X = 2) = 6 \u00b7 (1/6)\u00b2 \u2248 0.167"],
        ["P(X = 2) = (1/6)² = 1/36", "P(X = 2) = (1/6)\u00b2 = 1/36"],
        ["P(X = 2) = 0.500", "P(X = 2) = 0.500"],
      ],
      "C_6^2 = 15; P = 15 \u00d7 (1/36) \u00d7 (625/1296) = 3125 / 15552 \u2248 0.201 (\u1794\u17d2\u179a\u17a0\u17c2\u179b \u17e2\u17e0.\u17e1%)!",
      "P(X = 2) = 15(1/36)(625/1296) \u2248 0.201.",
      "P(X = 2) \u2248 0.201!"
    ),
  ],

  "les-g12-math-04": [
    ex(
      "ex-g12-math-04-1",
      "\u1782\u178e\u1793\u17b6\u1794\u17d2\u179a\u179c\u17c2\u1784\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a \u1793\u17b7\u1784\u1795\u179b\u1782\u17bb\u178e\u179f\u17d2\u1780\u17b6\u179b\u17c2",
      "Vector Magnitude and Dot Product Drill",
      "\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a u\u20d7 = (3, 0, 4) \u1793\u17b7\u1784 v\u20d7 = (0, 5, 0)\u17d4 \u1782\u178e\u1793\u17b6 ||u\u20d7||, ||v\u20d7|| \u1793\u17b7\u1784 u\u20d7 \u00b7 v\u20d7\u17d4",
      "Vectors u\u20d7 = (3, 0, 4) and v\u20d7 = (0, 5, 0). Find ||u\u20d7||, ||v\u20d7||, and u\u20d7 \u00b7 v\u20d7.",
      "||u\u20d7|| = \\sqrt{3^2 + 4^2} = 5; \\quad ||v\u20d7|| = 5; \\quad u\u20d7 \\cdot v\u20d7 = 3(0) + 0(5) + 4(0) = 0 \\implies u\u20d7 \\perp v\u20d7",
      [
        ["||u⃗|| = 5, ||v⃗|| = 5, u⃗ · v⃗ = 0 (កែងគ្នា)", "||u\u20d7|| = 5, ||v\u20d7|| = 5, u\u20d7 \u00b7 v\u20d7 = 0 (orthogonal)"],
        ["||u⃗|| = 7, ||v⃗|| = 5, u⃗ · v⃗ = 15", "||u\u20d7|| = 7, ||v\u20d7|| = 5, u\u20d7 \u00b7 v\u20d7 = 15"],
        ["||u⃗|| = 25, ||v⃗|| = 25, u⃗ · v⃗ = 0", "||u\u20d7|| = 25, ||v\u20d7|| = 25, u\u20d7 \u00b7 v\u20d7 = 0"],
        ["||u⃗|| = 5, ||v⃗|| = 5, u⃗ · v⃗ = 10", "||u\u20d7|| = 5, ||v\u20d7|| = 5, u\u20d7 \u00b7 v\u20d7 = 10"],
      ],
      "||u\u20d7|| = 5, ||v\u20d7|| = 5, u\u20d7 \u00b7 v\u20d7 = 0 \u1794\u1789\u17d2\u1787\u17b6\u1780\u17cb\u1790\u17b6 u\u20d7 \u1780\u17c2\u1784\u1793\u17b9\u1784 v\u20d7!",
      "||u\u20d7|| = 5, ||v\u20d7|| = 5, dot product = 0 (orthogonal).",
      "||u\u20d7|| = 5, ||v\u20d7|| = 5, u\u20d7 \u00b7 v\u20d7 = 0!"
    ),
  ],

  "les-g12-math-09": [
    ex(
      "ex-g12-math-09-1",
      "\u1782\u178e\u1793\u17b6\u1785\u1798\u17d2\u1784\u17b6\u1799\u1796\u17b8\u1785\u17c6\u178e\u17bb\u1785\u1791\u17c5\u1794\u17d2\u179b\u1784\u17cb",
      "Point-to-Plane Distance Drill",
      "\u1782\u178e\u1793\u17b6\u1785\u1798\u17d2\u1784\u17b6\u1799\u1796\u17b8\u1785\u17c6\u178e\u17bb\u1785 A(2, 1, -1) \u1791\u17c5\u1794\u17d2\u179b\u1784\u17cb (P): 2x - 2y + z + 5 = 0\u17d4",
      "Calculate the distance from point A(2, 1, -1) to plane (P): 2x - 2y + z + 5 = 0.",
      "d(A, P) = \\frac{|2(2) - 2(1) + 1(-1) + 5|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|4 - 2 - 1 + 5|}{\\sqrt{9}} = \\frac{6}{3} = 2",
      [
        ["d = 2", "d = 2"],
        ["d = 6", "d = 6"],
        ["d = 3", "d = 3"],
        ["d = 1", "d = 1"],
      ],
      "d = |4 - 2 - 1 + 5| / \u221a9 = 6 / 3 = 2!",
      "Numerator is 6, denominator is 3 => d = 6/3 = 2.",
      "d = 2!"
    ),
  ],

  "les-g12-math-21": [
    ex(
      "ex-g12-math-21-1",
      "\u1782\u178e\u1793\u17b6\u1795\u179b\u1782\u17bb\u178e\u179c\u17c9\u17b7\u1785\u1791\u17d0\u179a \u1793\u17b7\u1784\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e",
      "Cross Product and Triangle Area Drill",
      "\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e ABC \u1798\u17b6\u1793 AB\u20d7 = (2, 1, 0) \u1793\u17b7\u1784 AC\u20d7 = (0, 2, 2)\u17d4 \u1782\u178e\u1793\u17b6 AB\u20d7 \u00d7 AC\u20d7 \u1793\u17b7\u1784\u1795\u17d2\u1791\u17c3\u1780\u17d2\u179a\u17a1\u17b6 S \u1793\u17c3\u178f\u17d2\u179a\u17b8\u1780\u17c4\u178e ABC\u17d4",
      "Triangle ABC has AB = (2, 1, 0) and AC = (0, 2, 2). Compute AB \u00d7 AC and area S.",
      "AB\u20d7 \\times AC\u20d7 = (1(2)-0, \\; 0-2(2), \\; 2(2)-0) = (2, -4, 4); \\quad ||AB \\times AC|| = \\sqrt{4+16+16} = 6 \\implies S = 6/2 = 3",
      [
        ["AB⃗ × AC⃗ = (2, -4, 4), S = 3 ឯកតាផ្ទៃ", "AB \u00d7 AC = (2, -4, 4), S = 3 u.a."],
        ["AB⃗ × AC⃗ = (2, 4, 4), S = 6", "AB \u00d7 AC = (2, 4, 4), S = 6"],
        ["AB⃗ × AC⃗ = (1, -2, 2), S = 3", "AB \u00d7 AC = (1, -2, 2), S = 3"],
        ["AB⃗ × AC⃗ = (2, -4, 4), S = 6", "AB \u00d7 AC = (2, -4, 4), S = 6"],
      ],
      "AB\u20d7 \u00d7 AC\u20d7 = (2, -4, 4); ||AB \u00d7 AC|| = \u221a36 = 6 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 S = 6/2 = 3 \u17af\u1780\u178f\u17b6\u1795\u17d2\u1791\u17c3!",
      "Norm is 6; area S = 6/2 = 3.",
      "AB\u20d7 \u00d7 AC\u20d7 = (2, -4, 4), S = 3!"
    ),
  ],

  "les-g12-math-21-p1": [
    ex(
      "ex-g12-math-21-p1-1",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17d2\u179b\u1784\u17cb\u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 \u17e3 \u1785\u17c6\u178e\u17bb\u1785 A, B, C",
      "Plane Equation from 3 Points Drill",
      "\u179a\u1780\u179f\u1798\u17b8\u1780\u17b6\u179a\u1794\u17d2\u179b\u1784\u17cb\u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 A(1, 0, 0), B(0, 1, 0), C(0, 0, 1)\u17d4",
      "Find the plane equation passing through A(1, 0, 0), B(0, 1, 0), C(0, 0, 1).",
      "\\frac{x}{1} + \\frac{y}{1} + \\frac{z}{1} = 1 \\implies x + y + z - 1 = 0",
      [
        ["x + y + z - 1 = 0", "x + y + z - 1 = 0"],
        ["x + y + z + 1 = 0", "x + y + z + 1 = 0"],
        ["x - y + z - 1 = 0", "x - y + z - 1 = 0"],
        ["2x + y + z - 1 = 0", "2x + y + z - 1 = 0"],
      ],
      "\u179f\u1798\u17b8\u1780\u17b6\u179a\u1785\u17c6\u178e\u17b6\u178f\u17cb\u1780\u17b6\u178f\u17cb\u17a2\u17d0\u1780\u17d2\u179f\u17d6 x/1 + y/1 + z/1 = 1 => x + y + z - 1 = 0!",
      "Intercept form: x/1 + y/1 + z/1 = 1 => x + y + z - 1 = 0.",
      "x + y + z - 1 = 0!"
    ),
  ],

  "les-g12-math-21-p2": [
    ex(
      "ex-g12-math-21-p2-1",
      "\u1782\u178e\u1793\u17b6\u1785\u1798\u17d2\u1784\u17b6\u1799\u1796\u17b8\u1785\u17c6\u178e\u17bb\u1785\u1791\u17c5\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb\u1780\u17d2\u1793\u17bb\u1784\u179b\u17c6\u17a0",
      "Point-to-Line Distance in 3D Space Drill",
      "\u1782\u178e\u1793\u17b6\u1785\u1798\u17d2\u1784\u17b6\u1799\u1796\u17b8\u1785\u17c6\u178e\u17bb\u1785 M(1, 0, 1) \u1791\u17c5\u1794\u1793\u17d2\u1791\u17b6\u178f\u17cb (\u0394) \u1780\u17b6\u178f\u17cb\u178f\u17b6\u1798 O(0, 0, 0) \u1798\u17b6\u1793 u\u20d7 = (0, 0, 1) (\u17a2\u17d0\u1780\u17d2\u179f Oz)\u17d4",
      "Find the distance from M(1, 0, 1) to the z-axis (\u0394) through O with u\u20d7 = (0, 0, 1).",
      "OM\u20d7 = (1, 0, 1); \\quad OM\u20d7 \\times u\u20d7 = (0, -1, 0) \\implies ||OM \\times u|| = 1; \\quad d = \\frac{1}{1} = 1",
      [
        ["d = 1", "d = 1"],
        ["d = 2", "d = 2"],
        ["d = √2", "d = \u221a2"],
        ["d = 0", "d = 0"],
      ],
      "OM\u20d7 \u00d7 u\u20d7 = (0, -1, 0) \u1793\u17b6\u17c6\u17b1\u17d2\u1799 ||OM \u00d7 u|| = 1; ||u|| = 1 \u1793\u17b6\u17c6\u17b1\u17d2\u1799 d = 1/1 = 1!",
      "Distance from (1, 0, 1) to z-axis is \u221a(x\u00b2 + y\u00b2) = \u221a(1\u00b2 + 0\u00b2) = 1.",
      "d = 1!"
    ),
  ],

  "les-g12-math-21-p3": [
    ex(
      "ex-g12-math-21-p3-1",
      "\u179a\u1780\u1795\u17d2\u1785\u17b7\u178f \u1780\u17b6\u17c6 \u1793\u17b7\u1784\u1795\u17d2\u1791\u17c0\u1784\u1795\u17d2\u1791\u17b6\u178f\u17cb\u1794\u17d2\u179b\u1784\u17cb\u1794\u17c9\u17c7\u179f\u17d2\u179c\u17ca\u17c2\u179a",
      "Sphere Center, Radius, and Tangent Plane Drill",
      "\u179f\u17d2\u179c\u17ca\u17c2\u179a (S): x\u00b2 + y\u00b2 + z\u00b2 - 2x - 4y + 6z + 5 = 0\u17d4 \u179a\u1780\u1795\u17d2\u1785\u17b7\u178f I, \u1780\u17b6\u17c6 R \u1793\u17b7\u1784\u1796\u17b7\u1793\u17b7\u178f\u17d2\u1799\u1790\u17b6\u1794\u17d2\u179b\u1784\u17cb (P): z = 1 \u1794\u17c9\u17c7\u179f\u17d2\u179c\u17ca\u17c2\u179a\u17ac\u1791\u17c1 (\u1785\u1798\u17d2\u1784\u17b6\u1799 d)\u17d4",
      "Sphere x\u00b2 + y\u00b2 + z\u00b2 - 2x - 4y + 6z + 5 = 0. Find center I, radius R, and test tangency with plane z = 1.",
      "a=1, b=2, c=-3; \\; R = \\sqrt{1+4+9-5} = \\sqrt{9} = 3; \\quad d(I, P) = |-3 - 1| = 4 > R \\implies \\text{\u1798\u17b7\u1793\u1794\u17c9\u17c7}",
      [
        ["I(1, 2, -3), R = 3, d = 4 > R (ប្លង់មិនកាត់ស្វ៊ែរ)", "I(1, 2, -3), R = 3, d = 4 > R (disjoint)"],
        ["I(1, 2, -3), R = 3, d = 3 (ប៉ះស្វ៊ែរ)", "I(1, 2, -3), R = 3, d = 3 (tangent)"],
        ["I(-1, -2, 3), R = 9, d = 2", "I(-1, -2, 3), R = 9, d = 2"],
        ["I(1, 2, 3), R = 3, d = 4", "I(1, 2, 3), R = 3, d = 4"],
      ],
      "\u1795\u17d2\u1785\u17b7\u178f I(1, 2, -3); R = \u221a(1 + 4 + 9 - 5) = 3; \u1785\u1798\u17d2\u1784\u17b6\u1799\u1791\u17c5\u1794\u17d2\u179b\u1784\u17cb z = 1 \u1782\u17ba d = |-3 - 1| = 4 > R \u1793\u17b6\u17c6\u17b1\u17d2\u1799\u1794\u17d2\u179b\u1784\u17cb\u1798\u17b7\u1793\u1794\u17c9\u17c7\u179f\u17d2\u179c\u17ca\u17c2\u179a\u1791\u17c1!",
      "I(1, 2, -3), R = 3; d(I, z=1) = |-3 - 1| = 4 > 3 => disjoint.",
      "I(1, 2, -3), R = 3, d = 4 > R!"
    ),
  ],

  "les-g12-math-22": [
    ex(
      "ex-g12-math-22-1",
      "រកសមីការប៉ារាបូលពីកំណុំ និងបន្ទាត់ប្រាប់ទិស",
      "Parabola Equation from Focus & Directrix",
      "រកសមីការប៉ារាបូលកំពូល S(1, 2) និងកំណុំ F(1, 5)។",
      "Find the parabola with vertex S(1, 2) and focus F(1, 5).",
      "p = 5 - 2 = 3 \\implies (x - 1)^2 = 12(y - 2)",
      [
        ["(x - 1)² = 12(y - 2)", "(x - 1)² = 12(y - 2)"],
        ["(y - 2)² = 12(x - 1)", "(y - 2)² = 12(x - 1)"],
        ["(x - 1)² = 3(y - 2)", "(x - 1)² = 3(y - 2)"],
        ["(x + 1)² = 12(y + 2)", "(x + 1)² = 12(y + 2)"],
      ],
      "អ័ក្សឆ្លុះឈរ ដោយ p = 5 - 2 = 3 ដូចនេះ 4p = 12 => (x - 1)² = 12(y - 2)។",
      "Vertical axis with p = 3 => (x - 1)² = 12(y - 2).",
      "(x - 1)² = 12(y - 2)!"
    ),
  ],

  "les-g12-math-23": [
    ex(
      "ex-g12-math-23-1",
      "គណនាកំណុំ និងអិចសង់ទ្រីស៊ីតេនៃអេលីប",
      "Ellipse Foci & Eccentricity Drill",
      "អេលីប 9x² + 25y² = 225។ រកកំណុំ F₁, F₂ និងអិចសង់ទ្រីស៊ីតេ e។",
      "Given ellipse 9x² + 25y² = 225, find foci F₁, F₂ and eccentricity e.",
      "\\frac{x^2}{25} + \\frac{y^2}{9} = 1 \\implies a=5, b=3, c=4, e=\\frac{4}{5}",
      [
        ["F(±4, 0), e = 4/5", "F(±4, 0), e = 4/5"],
        ["F(0, ±4), e = 4/5", "F(0, ±4), e = 4/5"],
        ["F(±5, 0), e = 3/5", "F(±5, 0), e = 3/5"],
        ["F(±4, 0), e = 5/4", "F(±4, 0), e = 5/4"],
      ],
      "ចែកនឹង 225 បាន x²/25 + y²/9 = 1 => a = 5, b = 3 => c = 4, F(±4, 0), e = 4/5។",
      "Dividing by 225 gives a=5, b=3, c=4, foci (±4, 0), and e = 4/5.",
      "F(±4, 0), e = 4/5!"
    ),
  ],

  "les-g12-math-24": [
    ex(
      "ex-g12-math-24-1",
      "កំណុំ និងអាស៊ីមតូតនៃអ៊ីពែបូល",
      "Hyperbola Foci & Asymptotes Drill",
      "អ៊ីពែបូល x²/36 - y²/64 = 1។ រកចម្ងាយកំណុំ c និងអិចសង់ទ្រីស៊ីតេ e។",
      "Given hyperbola x²/36 - y²/64 = 1, find focal distance c and eccentricity e.",
      "c = \\sqrt{36 + 64} = 10, \\quad e = \\frac{10}{6} = \\frac{5}{3}",
      [
        ["c = 10, e = 5/3", "c = 10, e = 5/3"],
        ["c = √28, e = √28/6", "c = √28, e = √28/6"],
        ["c = 10, e = 3/5", "c = 10, e = 3/5"],
        ["c = 100, e = 5/3", "c = 100, e = 5/3"],
      ],
      "c² = a² + b² = 36 + 64 = 100 => c = 10 និង e = c/a = 10/6 = 5/3។",
      "c² = 36 + 64 = 100 => c = 10 and e = 10/6 = 5/3.",
      "c = 10, e = 5/3!"
    ),
  ],

  "les-g12-math-25": [
    ex(
      "ex-g12-math-25-1",
      "គណនាចំណុចមធ្យម G(x̄, ȳ) និង Cov(x, y)",
      "Mean Point & Covariance Drill",
      "ស៊េរីពីរអថេរ៖ (1, 2), (2, 4), (3, 6)។ គណនា G(x̄, ȳ) និង Cov(x, y)។",
      "For points (1, 2), (2, 4), (3, 6), find G(x̄, ȳ) and Cov(x, y).",
      "\\bar{x} = 2, \\; \\bar{y} = 4; \\quad \\operatorname{Cov}(x,y) = \\frac{2+8+18}{3} - 2(4) = \\frac{28}{3} - 8 = \\frac{4}{3}",
      [
        ["G(2, 4), Cov = 4/3", "G(2, 4), Cov = 4/3"],
        ["G(2, 4), Cov = 28/3", "G(2, 4), Cov = 28/3"],
        ["G(3, 6), Cov = 4/3", "G(3, 6), Cov = 4/3"],
        ["G(2, 4), Cov = 2/3", "G(2, 4), Cov = 2/3"],
      ],
      "x̄ = (1+2+3)/3 = 2, ȳ = (2+4+6)/3 = 4; Cov = (2+8+18)/3 - 8 = 4/3។",
      "x̄ = 2, ȳ = 4, and Cov = 28/3 - 8 = 4/3.",
      "G(2, 4), Cov = 4/3!"
    ),
  ],

  "les-g12-math-26": [
    ex(
      "ex-g12-math-26-1",
      "រកសមីការបន្ទាត់តម្រែតម្រង់ y = ax + b",
      "Least-Squares Regression Line Drill",
      "គេមាន x̄ = 3, ȳ = 8, V(x) = 2 និង Cov(x, y) = 6។ រកសមីការបន្ទាត់តម្រែតម្រង់ y = ax + b។",
      "Given x̄ = 3, ȳ = 8, V(x) = 2, and Cov(x, y) = 6, find y = ax + b.",
      "a = \\frac{6}{2} = 3; \\quad b = 8 - 3(3) = -1 \\implies y = 3x - 1",
      [
        ["y = 3x - 1", "y = 3x - 1"],
        ["y = 3x + 1", "y = 3x + 1"],
        ["y = (1/3)x + 7", "y = (1/3)x + 7"],
        ["y = 3x + 8", "y = 3x + 8"],
      ],
      "a = Cov(x,y)/V(x) = 6/2 = 3 និង b = ȳ - ax̄ = 8 - 9 = -1 => y = 3x - 1។",
      "a = 6/2 = 3 and b = 8 - 3(3) = -1 => y = 3x - 1.",
      "y = 3x - 1!"
    ),
  ],

};

export function getG12MathInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_MATH_EXERCISES[lessonId];
}
