import { CuratedLesson, SUBJECT_METADATA } from "./types";

export const GRADE_10_LESSONS: CuratedLesson[] = [
  // ============================================================================
  // GRADE 10 — MATHEMATICS (គណិតវិទ្យា)
  // ============================================================================
  {
    id: "les-g10-math-01",
    grade: 10,
    sort_order: 1,
    title_km: "អនុគមន៍ដឺក្រេទី២ ប៉ារ៉ាបូល និងអថេរភាព",
    title_en: "Quadratic Functions & Parabola Geometry",
    summary_km: "ទម្រង់ y = ax² + bx + c កំពូលប៉ារ៉ាបូល (-b/2a, -Δ/4a) អ័ក្សឆ្លុះ និងតារាងអថេរភាព",
    summary_en: "Parabola vertex form, axis of symmetry x = -b/2a, concavity, and quadratic variation tables",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
- កំណត់កំពូល $S$ អ័ក្សឆ្លុះ និងទិសដៅភាពកោងនៃប៉ារ៉ាបូល $y = ax^2 + bx + c$ ($a \\neq 0$)។
- សង់តារាងអថេរភាព និងរកតម្លៃអតិបរមា/អប្បបរមានៃអនុគមន៍ដឺក្រេទី ២។

## ២. កំពូល និងអ័ក្សឆ្លុះ
$$f(x) = ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a},\\quad \\Delta = b^2 - 4ac$$
- **កំពូល $S$៖** $S\\left(-\\frac{b}{2a},\\,-\\frac{\\Delta}{4a}\\right)$ និង **អ័ក្សឆ្លុះ៖** $x = -\\frac{b}{2a}$។

## ៣. ទិសដៅភាពកោង និងអថេរភាព
- **បើ $a > 0$៖** ប៉ារ៉ាបូលផ្ងារឡើងលើ (ចុះលើ $(-\\infty, x_S)$, កើនលើ $(x_S, +\\infty)$) $\\implies$ មាន $y_{\\min}$។
- **បើ $a < 0$៖** ប៉ារ៉ាបូលផ្កាប់ចុះក្រោម (កើនលើ $(-\\infty, x_S)$, ចុះលើ $(x_S, +\\infty)$) $\\implies$ មាន $y_{\\max}$។

## ៤. ឧទាហរណ៍គណនា
ចំពោះ $y = 2x^2 - 8x + 5$: $x_S = -\\frac{-8}{2(2)} = 2$, $y_S = 2(4) - 16 + 5 = -3 \\implies S(2, -3)$ ជាចំណុចអប្បបរមា។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡង
1. ត្រូវពិនិត្យសញ្ញាដកមុខ $\\frac{b}{2a}$ ជានិច្ច; ការគណនា $y_S = f(x_S)$ លឿនជាងការប្រើ $-\\frac{\\Delta}{4a}$ ពេល $x_S$ ជាចំនួនគត់។
2. អ័ក្សឆ្លុះគឺជាបន្ទាត់ឈរ $x = x_S$ មិនមែន $y = y_S$ ទេ។`,
    body_en: `## Quadratic Functions & Variation Tables
Vertex $S(-b/2a, -\\Delta/4a)$, vertical symmetry axis $x = -b/2a$, and concavity governed by leading coefficient $a$.`,
  },
  {
    id: "les-g10-math-02",
    grade: 10,
    sort_order: 2,
    title_km: "វ៉ិចទ័រក្នុងប្លង់ ប្រមាណវិធី និងផលគុណស្កាលែ",
    title_en: "Vectors in the Plane, Collinearity & Dot Product",
    summary_km: "កូអរដោនេវ៉ិចទ័រ ផលបូក-ដក ប្រវែងវ៉ិចទ័រ និងផលគុណស្កាលែ u · v = xx' + yy'",
    summary_en: "Vector coordinates, scalar multiplication, collinearity determinant, norm, and orthogonal dot product",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-02" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
- គណនាកូអរដោនេ $\\overrightarrow{AB} = (x_B - x_A, y_B - y_A)$, ប្រវែង $\\|\\vec{u}\\|$ និងចំណុចកណ្តាលអង្កត់។
- អនុវត្តលក្ខខណ្ឌវ៉ិចទ័រកូលីនេអ៊ែរ និង **ផលគុណស្កាលែ**។

## ២. ប្រមាណវិធីកូអរដោនេ និងកូលីនេអ៊ែរ
ចំពោះ $\\vec{u} = (x, y)$ និង $\\vec{v} = (x', y')$:
- $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$, ចំណុចកណ្តាល $I = \\left(\\frac{x_A+x_B}{2}, \\frac{y_A+y_B}{2}\\right)$។
- **កូលីនេអ៊ែរ (ស្របគ្នា):** $\\vec{u} \\parallel \\vec{v} \\iff xy' - x'y = 0$។

## ៣. ផលគុណស្កាលែ និងលក្ខខណ្ឌកែងគ្នា
$$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\cdot \\|\\vec{v}\\| \\cos(\\theta) = x x' + y y'$$
- **លក្ខខណ្ឌកែងគ្នា:** $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0 \\iff xx' + yy' = 0$។

## ៤. ឧទាហរណ៍គណនា
$\A(1,2), B(4,6) \\implies \\overrightarrow{AB} = (3, 4),\\; \\|\\overrightarrow{AB}\\| = \\sqrt{3^2+4^2} = 5$។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡង
1. **កូលីនេអ៊ែរ** ប្រើផលដកកែងខ្វែង $xy' - x'y = 0$; រីឯ **កែងគ្នា** ប្រើផលបូកគុណ $xx' + yy' = 0$ — កុំច្រឡំគ្នា!
2. កូអរដោនេ $\\overrightarrow{AB}$ ត្រូវយក **ចុងដកគល់** ($B - A$) ជានិច្ច។`,
    body_en: `## Vectors, Collinearity & Dot Product
Compute $\\overrightarrow{AB} = (x_B - x_A, y_B - y_A)$, collinearity $xy' - x'y = 0$, norm $\\sqrt{x^2 + y^2}$, and orthogonality $xx' + yy' = 0$.`,
  },
  {
    id: "les-g10-math-03",
    grade: 10,
    sort_order: 3,
    title_km: "ត្រីកោណមាត្រកម្រិតខ្ពស់ និងរូបមន្តបូក-ដកមុំ",
    title_en: "Advanced Trigonometry & Addition Formulas",
    summary_km: "រូបមន្តបូក-ដក cos(a ± b), sin(a ± b), tan(a ± b) និងការគណនាមុំមិនពិសេសដូចជា 15°, 75°",
    summary_en: "Angle sum/difference identities for cos, sin, and tan used to compute exact values at 15°, 75°, and 105°",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-03" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
- ចងចាំ និងអនុវត្ត **រូបមន្តបូក-ដកមុំ** របស់ $\\cos, \\sin, \\tan$។
- គណនាតម្លៃពិតប្រាកដនៃមុំមិនពិសេស ($15^\\circ = 45^\\circ - 30^\\circ$, $75^\\circ = 45^\\circ + 30^\\circ$)។

## ២. រូបមន្តបូក-ដកត្រីកោណមាត្រ
- $\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$
- $\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$ (សញ្ញាផ្ទុយ!)
- $\\sin(a + b) = \\sin a \\cos b + \\cos a \\sin b$
- $\\sin(a - b) = \\sin a \\cos b - \\cos a \\sin b$
- $\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b}$

## ៣. តម្លៃមុំគ្រឹះក្នុងត្រីកោណពិសេស
$\\sin 30^\\circ = \\frac{1}{2},\\; \\sin 45^\\circ = \\frac{\\sqrt{2}}{2},\\; \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$; $\\cos 0^\\circ=1,\\; \\cos 90^\\circ=0$។

## ៤. ឧទាហរណ៍គណនា
$$\\sin 75^\\circ = \\sin(45^\\circ + 30^\\circ) = \\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2} = \\frac{\\sqrt{6}+\\sqrt{2}}{4}$$

## ៥. ចំណុចសំខាន់ចងចាំប្រឡង
1. ក្នុងរូបមន្ត $\\cos(a \\pm b)$ សញ្ញាកណ្តាល **បញ្ច្រាស** ($+$ ក្លាយជា $-$, $-$ ក្លាយជា $+$)។
2. $\\sin(a+b) \\neq \\sin a + \\sin b$ ដាច់ខាត!`,
    body_en: `## Addition Identities
Derive exact values at $15^\\circ$ and $75^\\circ$ using $\\sin(a \\pm b)$, $\\cos(a \\pm b)$ (sign reversal), and $\\tan(a \\pm b)$.`,
  },
  {
    id: "les-g10-math-04",
    grade: 10,
    sort_order: 4,
    title_km: "សមីការបន្ទាត់ និងចម្ងាយពីចំណុចទៅបន្ទាត់",
    title_en: "Linear Equations & Point-to-Line Distance",
    summary_km: "សមីការទូទៅ ax + by + c = 0 វ៉ិចទ័រប្រាប់ទិស វ៉ិចទ័រណរម៉ាល់ និងរូបមន្តចម្ងាយ d",
    summary_en: "Cartesian line forms, normal vector (a, b), direction vector (-b, a), and perpendicular distance d",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-04" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
- សរសេរសមីការបន្ទាត់ពីចំណុច + វ៉ិចទ័រណរម៉ាល់ ឬប្រាប់ទិស។
- គណនា **ចម្ងាយពីចំណុច $M_0(x_0, y_0)$ ទៅបន្ទាត់** និងប្រើក្នុងធរណីមាត្ររង្វង់/ត្រីកោណ។

## ២. វ៉ិចទ័រណរម៉ាល់ និងប្រាប់ទិសនៃ $ax + by + c = 0$
- **វ៉ិចទ័រណរម៉ាល់ (កែងបន្ទាត់):** $\\vec{n} = (a, b) \\implies a(x - x_0) + b(y - y_0) = 0$។
- **វ៉ិចទ័រប្រាប់ទិស (ស្របបន្ទាត់):** $\\vec{u} = (-b, a)$ (មេគុណប្រាប់ទិស $k = -\\frac{a}{b}$)។

## ៣. រូបមន្តចម្ងាយពីចំណុចទៅបន្ទាត់
$$d(M_0, \\Delta) = \\frac{|a x_0 + b y_0 + c|}{\\sqrt{a^2 + b^2}}$$

## ៤. ឧទាហរណ៍គណនា
ចម្ងាយពី $A(1, -2)$ ទៅ $(D): 3x - 4y + 5 = 0$:
$$d = \\frac{|3(1) - 4(-2) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|3 + 8 + 5|}{5} = \\frac{16}{5} = 3.2$$

## ៥. ចំណុចសំខាន់ចងចាំប្រឡង
1. ត្រូវបម្លែងបន្ទាត់ទៅទម្រង់ **ទូទៅ $ax + by + c = 0$** (អង្គស្តាំស្មើ 0) មុនជំនួសចូលរូបមន្តចម្ងាយ។
2. កុំភ្លេចតម្លៃដាច់ខាត $|\\dots|$ នៅភាគយក ព្រោះចម្ងាយមិនអវិជ្ជមានឡើយ។`,
    body_en: `## Line Equations & Point-to-Line Distance
Convert lines to $ax + by + c = 0$ so normal $\\vec{n} = (a,b)$ and distance $d = |ax_0 + by_0 + c|/\\sqrt{a^2+b^2}$ apply directly.`,
  },
  {
    id: "les-g10-math-05",
    grade: 10,
    sort_order: 5,
    title_km: "វិសមីការដឺក្រេទី២ និងតារាងសញ្ញាត្រីធា",
    title_en: "Quadratic Inequalities & Trinomial Sign Analysis",
    summary_km: "សញ្ញានៃត្រីធាដឺក្រេទី២ ax² + bx + c ករណី Δ > 0, Δ = 0, Δ < 0 និងវិធាន «ក្នុងផ្ទុយ ក្រៅដូច»",
    summary_en: "Complete trinomial sign theory across Δ > 0 ('opposite inside, same outside'), Δ = 0, and Δ < 0",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-05" },
    body_km: `## ១. គោលបំណងមេរៀន (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
- កំណត់សញ្ញានៃត្រីធាដឺក្រេទី ២ $f(x) = ax^2 + bx + c$ ($a \\neq 0$) គ្រប់ករណី $\\Delta$។
- ដោះស្រាយវិសមីការដឺក្រេទី ២ ជាសំណុំចន្លោះ។

## ២. ទ្រឹស្តីបទសញ្ញានៃត្រីធាដឺក្រេទី ២
1. **ករណី $\\Delta > 0$ (មានឫស $x_1 < x_2$):** ក្នុងចន្លោះឫស $(x_1, x_2)$ សញ្ញា **ផ្ទុយពី $a$**; ក្រៅចន្លោះឫស សញ្ញា **ដូច $a$** (*«ក្នុងផ្ទុយ — ក្រៅដូច»*)។
2. **ករណី $\\Delta = 0$ (ឫសឌុប $x_0 = -\\frac{b}{2a}$):** មានសញ្ញា **ដូច $a$ ជានិច្ច** លើកលែងត្រង់ $x_0$ ដែល $f(x_0) = 0$។
3. **ករណី $\\Delta < 0$ (គ្មានឫសពិត):** មានសញ្ញា **ដូច $a$ ជានិច្ច** គ្រប់ $x \\in \\mathbb{R}$។

## ៣. ឧទាហរណ៍គណនា
ដោះស្រាយ $-x^2 + 4x - 5 < 0$: $\\Delta = 16 - 20 = -4 < 0$, $a = -1 < 0 \\implies f(x) < 0$ ពិត **គ្រប់ $x \\in \\mathbb{R}$**!

## ៤. ការប្រយ័ត្នសញ្ញាវិសមីការ $\\ge, \\le$ vs $>, <$
ចំពោះ $>, <$ ប្រើវង់ក្រចកបើក $(x_1, x_2)$; ចំពោះ $\\ge, \\le$ ប្រើវង់ក្រចកបិទ $[x_1, x_2]$។

## ៥. ចំណុចសំខាន់ចងចាំប្រឡង
1. នៅពេល $\\Delta < 0$ កុំសន្មតភ្លាមថាគ្មានចម្លើយ! ត្រូវមើលសញ្ញា $a$ ធៀបនឹងទិសវិសមីការ (អាចជា $\\mathbb{R}$ ឬ $\\emptyset$)។
2. «ក្នុងផ្ទុយ — ក្រៅដូច» អនុវត្តចំពោះករណី $\\Delta > 0$។`,
    body_en: `## Quadratic Trinomial Sign Laws
Case $\\Delta > 0$: opposite sign to $a$ between roots, same outside. Cases $\\Delta = 0$ and $\\Delta < 0$: check whether sign matches $a$ to distinguish $\\mathbb{R}$ vs $\\emptyset$.`,
  },

  // ============================================================================
  // GRADE 10 — PHYSICS (រូបវិទ្យា)
  // ============================================================================
  {
    id: "les-g10-phys-01",
    grade: 10,
    sort_order: 2,
    title_km: "ស៊ីនេម៉ាទិច ៖ ចលនាត្រង់ស្មើ និងប្រែប្រួលស្មើ (v = at + v₀)",
    title_en: "Kinematics: Uniform & Uniformly Accelerated Linear Motion",
    summary_km: "MoEYS មេរៀនទី ១ ៖ ល្បឿនមធ្យម-ខណៈ សំទុះ a = Δv/Δt សមីការល្បឿន v = at + v₀ និងសមីការពេល x = ½at² + v₀t + x₀",
    summary_en: "Instantaneous/average velocity, constant acceleration a = Δv/Δt, v = at + v0, and quadratic displacement x(t)",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ១)
- បែងចែក **ចម្ងាយចរ ($d$)** vs **បម្លាស់ទី ($\\Delta x = x - x_0$)**, និង **ល្បឿនស្មើ** vs **សំទុះថេរ ($a$)**។
- ដោះស្រាយសមីការចលនាត្រង់ប្រែប្រួលស្មើ **($v = at + v_0,\\ x = \\frac{1}{2}at^2 + v_0t + x_0$)**។

## ២. រូបមន្តស្នូល (Core Kinematics Formulas)
1. **សំទុះមធ្យម និងខណៈ (Acceleration $a$):**
   $$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t - t_0} \\quad (\\text{m/s}^2)$$
   - $a > 0$ (និង $a \\cdot v > 0$) $\\implies$ ចលនាស្ទុះ; $a \\cdot v < 0 \\implies$ ចលនាយឺត។
2. **សមីការចលនាត្រង់ស្មើ ($a = 0$):** $x = vt + x_0$ (គិតខ្នាត SI៖ $1\\text{ m/s} = 3.6\\text{ km/h}$)។
3. **សមីការចលនាត្រង់ប្រែប្រួលស្មើ ($a = \\text{const}$):**
   - ល្បឿន៖ $$v = at + v_0$$
   - ចម្ងាយចរតាមពេល៖ $$x = \\frac{1}{2}at^2 + v_0 t + x_0$$

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** បម្លែង $72\\text{ km/h} \\div 3.6 = 20\\text{ m/s}$។ រថយន្តរត់ថេរ $20\\text{ m/s}$ ក្នុង $15\\text{ s}$ ចរបាន $d = 20 \\times 15 = 300\\text{ m}$។
- **Medium:** ម៉ូតូចេញដំណើរពីស្ងៀម ($v_0 = 0$) ដោយសំទុះ $a = 2\\text{ m/s}^2$ រយៈពេល $6\\text{ s}$ → $v = 2(6) = 12\\text{ m/s}$, $x = \\frac{1}{2}(2)(6)^2 = 36\\text{ m}$។
- **Advanced:** រថយន្តកំពុងបើក $v_0 = 20\\text{ m/s}$ ចាប់ហ្វ្រាំងបន្ថយល្បឿនដោយ $a = -4\\text{ m/s}^2$។ ពេលឈប់ ($v = 0$)៖ $0 = -4t + 20 \\implies t = 5\\text{ s}$, ចម្ងាយឈប់ $x = \\frac{1}{2}(-4)(25) + 20(5) = 50\\text{ m}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចបម្លែង $\\text{km/h} \\rightarrow \\text{m/s}$:** មុនជំនួសចូលរូបមន្តជាមួយ $a\\ (\\text{m/s}^2)$ ឬ $t\\ (\\text{s})$ ត្រូវចែកល្បឿន $\\text{km/h}$ នឹង $3.6$ ជានិច្ច!
- **សញ្ញា $a$ ពេលចាប់ហ្វ្រាំង៖** បើល្បឿនថយ ត្រូវដាក់សញ្ញា $a$ ផ្ទុយពី $v_0$ ($a < 0$ ពេល $v_0 > 0$)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Transport & Safety)
ប្រើគណនាចម្ងាយឈប់សុវត្ថិភាពលើផ្លូវជាតិ និងបច្ចេកទេសបើកបរក្នុងលក្ខខណ្ឌផ្លូវសើម។`,
    body_en: `## Linear Kinematics (MoEYS Ch. 1)
Covers displacement vs distance, unit conversion (3.6 factor), acceleration sign in braking, velocity v = at + v0, and position x = 1/2 at² + v0t + x0.`,
  },
  {
    id: "les-g10-phys-02",
    grade: 10,
    sort_order: 6,
    title_km: "ច្បាប់ញូតុនទាំង ៣ នៃចលនា (ΣF = ma)",
    title_en: "Newton's Three Laws of Motion",
    summary_km: "MoEYS មេរៀនទី ២ ៖ ច្បាប់ទី១ (និចលភាព) ច្បាប់ទី២ (ΣF = ma) ច្បាប់ទី៣ (សកម្មភាព-ប្រតិកម្ម) និងទម្ងន់ P = mg",
    summary_en: "Inertia law, net-force dynamics ΣF = ma, action-reaction pairs acting on distinct bodies, and weight vs mass",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ២)
- អនុវត្តច្បាប់ញូតុនទី ១, ទី ២ និងទី ៣ ដើម្បីគណនាកម្លាំងផ្គួប សំទុះ និងប្រតិកម្មកែង។
- បែងចែកឱ្យច្បាស់រវាង **ម៉ាស ($m$, kg)** និង **ទម្ងន់ ($P = mg$, N)** ព្រមទាំងគូសដ្យាក្រាមកម្លាំង (FBD)។

## ២. ក្បួនគ្រឹះឌីណាមិចញូតុន
1. **ច្បាប់ទី ១ (និចលភាព — Law of Inertia):**
   $$\\sum \\vec{F} = \\vec{0} \\iff \\vec{v} = \\text{ថេរ (នៅស្ងៀម ឬចលនាត្រង់ស្មើ)}$$
2. **ច្បាប់ទី ២ (គោលការណ៍គ្រឹះឌីណាមិច):**
   $$\\sum \\vec{F} = m \\cdot \\vec{a} \\implies a = \\frac{F_{\\text{ផ្គួប}}}{m}$$
   - ខ្នាត៖ $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$។
3. **ច្បាប់ទី ៣ (សកម្មភាព និងប្រតិកម្ម):**
   $$\\vec{F}_{A/B} = -\\vec{F}_{B/A}$$
   - កើតមានជាគូ **លើអង្គធាតុពីរផ្សេងគ្នា** ($A$ លើ $B$ និង $B$ លើ $A$) — ដូច្នេះ **មិនលុបគ្នាចោលលើអង្គធាតុតែមួយទេ!**

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** វត្ថុម៉ាស $m = 5\\text{ kg}$ រងកម្លាំងផ្គួប $20\\text{ N}$ → សំទុះ $a = 20 / 5 = 4\\text{ m/s}^2$។
- **Medium:** មនុស្សម៉ាស $60\\text{ kg}$ លើផែនដី ($g = 9.8\\text{ m/s}^2$) មានទម្ងន់ $P = 60 \\times 9.8 = 588\\text{ N}$។ បើទៅឋានព្រះចន្ទ ($g' = 1.6\\text{ m/s}^2$), ម៉ាសនៅតែ $60\\text{ kg}$ តែទម្ងន់ត្រឹម $96\\text{ N}$។
- **Advanced (ជណ្ដើរយន្ត Elevator):** មនុស្ស $m = 50\\text{ kg}$ ក្នុងជណ្ដើរយន្តស្ទុះឡើងលើដោយ $a = 2\\text{ m/s}^2$ ($g = 10$)៖ $N - mg = ma \\implies N = m(g + a) = 50(12) = 600\\text{ N}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំគូកម្លាំងតុល្យភាពលើវត្ថុតែមួយ ថាជាច្បាប់ទី ៣ ញូតុន៖** $N$ និង $P$ លើសៀវភៅលើតុគឺលើ **វត្ថុតែមួយ** (លំនឹងច្បាប់ទី ១) ចំណែកច្បាប់ទី ៣ គឺកម្លាំងសៀវភៅសង្កត់តុ vs តុទ្រសៀវភៅ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Vehicle Safety & Aerospace)
ខ្សែក្រវាត់សុវត្ថិភាពទប់អ្នកបើកបរប្រឆាំងនិចលភាពពេលហ្វ្រាំងបន្ទាន់ និងកម្លាំងរុញរ៉ុក្កែតតាមច្បាប់ទី ៣ ញូតុន។`,
    body_en: `## Newton's Three Laws (MoEYS Ch. 2)
Contrasts balanced forces (1st law) vs action-reaction on distinct objects (3rd law), solves ΣF = ma including elevator normal force, and differentiates mass vs weight.`,
  },
  {
    id: "les-g10-phys-03",
    grade: 10,
    sort_order: 7,
    title_km: "កម្លាំងកកិត (f = μN) និងច្បាប់ទំនាញសកល (F = G m₁m₂/r²)",
    title_en: "Friction Forces & Newton's Universal Gravitation",
    summary_km: "MoEYS មេរៀនទី ២ ៖ កកិតទប់ f_s ≤ μ_s N, កកិតរអិល f_k = μ_k N និងច្បាប់ទំនាញសកល F = G m₁m₂/r²",
    summary_en: "Static vs kinetic friction f = μN, inverse-square universal gravitation, and planetary field intensity g = GM/r²",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនា **កម្លាំងកកិតទប់ ($f_s$)** និង **កម្លាំងកកិតរអិល ($f_k = \\mu_k N$)** ក្នុងចលនាផ្ដេក។
- អនុវត្ត **ច្បាប់ទំនាញសកលញូតុន** និងសមាមាត្រច្រាសការេ $\\frac{1}{r^2}$ សម្រាប់ភពនិងផ្កាយរណប។

## ២. រូបមន្តស្នូល (Core Formulas)
1. **កម្លាំងកកិត (Friction Force):**
   - កកិតទប់អតិបរមា៖ $f_{s,\\max} = \\mu_s \\cdot N$ (ជាទូទៅ $\\mu_s > \\mu_k$)។
   - កកិតរអិល៖ $$f_k = \\mu_k \\cdot N$$ (លើផ្ទៃរាបផ្ដេក $N = mg \\implies f_k = \\mu_k m g$, មានទិសដៅ **ផ្ទុយពីចលនា** ជានិច្ច)។
2. **ច្បាប់ទំនាញសកល (Universal Gravitation):**
   $$F = G \\cdot \\frac{m_1 m_2}{r^2} \\quad \\left(G \\approx 6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2\\right)$$
   - សំទុះទំនាញលើផ្ទៃភពម៉ាស $M$, កាំ $R$៖ $$g = \\frac{GM}{R^2}$$។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** កេសម៉ាស $10\\text{ kg}$ ($g = 10\\text{ m/s}^2 \\implies N = 100\\text{ N}$) រអិលលើផ្ទៃមាន $\\mu_k = 0.2$ → $f_k = 0.2 \\times 100 = 20\\text{ N}$។
- **Medium:** អូសកេស $10\\text{ kg}$ ដោយកម្លាំងផ្ដេក $F = 50\\text{ N}$ ទប់ដោយ $f_k = 20\\text{ N}$ → សំទុះ $a = \\frac{50 - 20}{10} = 3\\text{ m/s}^2$។
- **Advanced (Inverse-Square Law):** ប្រសិនបើចម្ងាយ $r$ រវាងភព ២ កើន **២ ដង** ($r' = 2r$), កម្លាំងទំនាញថយនៅ $\\frac{F}{2^2} = \\mathbf{\\frac{F}{4}}$ (បើ $r$ កើន ៣ ដង ថយនៅ $1/9$)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចលើក $r$ ជាការេ ($r^2$):** ក្នុងទំនាញសកល $r$ គឺចម្ងាយពី **ផ្ចិតទៅផ្ចិត** ហើយត្រូវលើកជា $r^2$!
- **សន្មត $N = mg$ ជានិច្ច៖** ពេលកម្លាំងទាញបញ្ឆិតឡើងលើ ឬលើប្លង់ទ្រេត $N \\neq mg$ ទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Engineering & Orbital Mechanics)
សំបកកង់ឡានបង្កើនកកិតដើម្បីជៀសវាងរអិល ឯវិស្វកររចនាគន្លងផ្កាយរណបផ្អែកលើច្បាប់ $F = G m_1 m_2/r^2$។`,
    body_en: `## Friction & Universal Gravitation (MoEYS Ch. 2)
Contrasts static vs kinetic friction (f = μN), resolves net horizontal dynamics, and applies inverse-square gravitation and planetary g = GM/R².`,
  },
  {
    id: "les-g10-phys-04",
    grade: 10,
    sort_order: 11,
    title_km: "ការងារមេកានិច អានុភាព ថាមពលស៊ីនេទិច និងប៉ូតង់ស្យែល",
    title_en: "Mechanical Work, Power, Kinetic & Potential Energy",
    summary_km: "MoEYS មេរៀនទី ៣ ៖ ការងារ W = Fd cos θ អានុភាព P = W/t = Fv, Ek = ½mv², Ep = mgh និង ΔEk = ΣW",
    summary_en: "Computes directional work W = Fd cos θ, average/instantaneous power P = W/t = Fv, Ek, Ep, and work-energy theorem",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ៣)
- គណនា **ការងារមេកានិច ($W = Fd\\cos\\theta$)** (ការងារជំនួយ កម្លាំងធន់ និងការងារសូន្យ)។
- អនុវត្តរូបមន្ត **អានុភាព ($P$)**, **ថាមពលស៊ីនេទិច ($E_k$)**, **ប៉ូតង់ស្យែល ($E_p$)** និង **ទ្រឹស្តីបទថាមពលស៊ីនេទិច**។

## ២. រូបមន្តស្នូល (Core Energy & Power Equations)
1. **ការងារមេកានិច ($W$ — គិតជា J):**
   $$W = F \\cdot d \\cdot \\cos\\theta$$
   - $\\theta = 0^\\circ \\implies W = Fd > 0$ (កម្លាំងជួយចលនា); $\\theta = 90^\\circ \\implies W = 0$ (កម្លាំងកែង $N, P$ លើផ្លូវផ្ដេកមិនបង្កើតការងារ); $\\theta = 180^\\circ \\implies W = -f d < 0$ (កកិត)។
2. **អានុភាព (Power $P$ — គិតជា Watt, W):**
   $$P = \\frac{W}{t} = F \\cdot v \\quad (1\\text{ hp} \\approx 746\\text{ W})$$
3. **ថាមពលស៊ីនេទិច និងប៉ូតង់ស្យែលទំនាញ:**
   $$E_k = \\frac{1}{2}mv^2, \\qquad E_p = mgh$$
4. **ទ្រឹស្តីបទថាមពលស៊ីនេទិច (Work-Energy Theorem):**
   $$\\Delta E_k = E_{k2} - E_{k1} = \\frac{1}{2}mv_2^2 - \\frac{1}{2}mv_1^2 = \\sum W$$

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** អូសកេសដោយ $F = 40\\text{ N}$ ស្របទិសចលនាបាន $5\\text{ m}$ ក្នុង $4\\text{ s}$ → $W = 40 \\times 5 = 200\\text{ J}$, $P = 200/4 = 50\\text{ W}$។
- **Medium:** កម្លាំងអូស $100\\text{ N}$ បង្កើតមុំ $\\theta = 60^\\circ$ លើចម្ងាយ $10\\text{ m}$ → $W = 100(10)\\cos 60^\\circ = 500\\text{ J}$។
- **Advanced:** រថយន្ត $m = 1000\\text{ kg}$ បន្ថែមល្បឿនពី $0 \\rightarrow 10\\text{ m/s}$ → $\\sum W = \\Delta E_k = \\frac{1}{2}(1000)(10^2) - 0 = 50,000\\text{ J} = 50\\text{ kJ}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចកត្តា $\\cos\\theta$ ឬមុំកែង $90^\\circ$:** អ្នកយាមកាន់វ៉ាលីដើរលើផ្លូវផ្ដេក — កម្លាំងទ្រកែងនឹងទិសដើរ ដូច្នេះការងារ $W_N = 0$!
- **ច្រឡំសមាមាត្រ $E_k$ នឹងល្បឿន $v$:** បើល្បឿនកើន **២ ដង**, ថាមពលស៊ីនេទិចកើន $2^2 = \\mathbf{4}$ **ដង**!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Hydropower & Transport)
គណនាអានុភាពម៉ាស៊ីនបូមទឹក កង្ហារវារីអគ្គិសនី និងហេតុផលដែលល្បឿនបើកបរកើន ២ ដងបង្កើនចម្ងាយហ្វ្រាំង ៤ ដង។`,
    body_en: `## Work, Power & Energy Theorem (MoEYS Ch. 3)
Uses W = Fd cos θ (including zero perpendicular work), power P = W/t = Fv, quadratic velocity scaling of Ek, and ΔEk = ΣW.`,
  },
  {
    id: "les-g10-phys-05",
    grade: 10,
    sort_order: 12,
    title_km: "ច្បាប់រក្សាថាមពលមេកានិច (Em = Ek + Ep = const)",
    title_en: "Conservation of Mechanical Energy",
    summary_km: "MoEYS មេរៀនទី ៣ ៖ ថាមពលមេកានិចថេរ Em = Ek + Ep ក្នុងដែនអភិរក្ស និងការបាត់បង់ដោយកកិត W_កកិត = ΔEm",
    summary_en: "Conservation Em = Ek + Ep in conservative gravitational fields and non-conservative work-energy balance ΔEm = W_f",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ៣)
- អនុវត្ត **ច្បាប់រក្សាថាមពលមេកានិច ($E_{m1} = E_{m2}$)** ក្នុងការធ្លាក់សេរី ខ្សែរ៉ក ឬផ្លូវរអិលគ្មានកកិត។
- គណនាការបាត់បង់ថាមពលមេកានិចដោយកម្លាំងកកិត **($\\Delta E_m = E_{m2} - E_{m1} = W_{f}$)**។

## ២. ក្បួនគ្រឹះ និងរូបមន្តស្នូល
1. **ថាមពលមេកានិចសរុប (Total Mechanical Energy $E_m$):**
   $$E_m = E_k + E_p = \\frac{1}{2}mv^2 + mgh$$
2. **ពេលគ្មានកម្លាំងកកិត (Frictionless Conservative System):**
   $$\\frac{1}{2}mv_1^2 + mgh_1 = \\frac{1}{2}mv_2^2 + mgh_2$$
   - ទាញបានល្បឿនបាតដីពីកម្ពស់ $h$ (ពេលទម្លាក់ពីស្ងៀម $v_1 = 0$)៖ $$v = \\sqrt{2gh}$$ (**មិនអាស្រ័យនឹងម៉ាស $m$ ទេ!**)។
3. **ពេលមានកកិត/កម្លាំងមិនអភិរក្ស (With Friction):**
   $$E_{m2} - E_{m1} = W_{\\text{កកិត}} = -f_k \\cdot d < 0$$

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ដុំថ្មទម្លាក់ពីស្ងៀមនៅកម្ពស់ $h = 20\\text{ m}$ ($g = 10\\text{ m/s}^2$, គ្មានកកិតខ្យល់) → ល្បឿនដល់ដី $v = \\sqrt{2(10)(20)} = \\sqrt{400} = 20\\text{ m/s}$។
- **Medium:** វត្ថុម៉ាស $2\\text{ kg}$ បោះត្រង់ឡើងលើដោយ $v_0 = 10\\text{ m/s}$ ($g=10$) → កម្ពស់អតិបរមា $h_{\\max} = \\frac{v_0^2}{2g} = \\frac{100}{20} = 5\\text{ m}$។
- **Advanced:** ក្មេងម៉ាស $30\\text{ kg}$ រអិលចុះពីកម្ពស់ $5\\text{ m}$ ($E_{m1} = 30(10)(5) = 1500\\text{ J}$) មកដល់បាតមានល្បឿន $8\\text{ m/s}$ ($E_{k2} = \\frac{1}{2}(30)(64) = 960\\text{ J}$) → កកិតបំប្លែងជាកម្តៅ $Q_{\\text{កកិត}} = 1500 - 960 = 540\\text{ J}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **គិតថាវត្ថុធ្ងន់ធ្លាក់លឿនជាងវត្ថុស្រាលក្នុងសុញ្ញាកាស៖** ក្នុង $\\frac{1}{2}mv^2 = mgh$, ម៉ាស $m$ សម្រួលចោលទាំងសងខាង ដូច្នេះ $v = \\sqrt{2gh}$ ដូចគ្នា!

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Hydropower & Roller Coasters)
វារីអគ្គិសនីកម្ពុជា (ឧ. សេសានក្រោម ២ ឬកំចាយ) បំប្លែងថាមពលប៉ូតង់ស្យែលទឹកលើទំនប់ ($mgh$) ទៅជាថាមពលស៊ីនេទិចបង្វិលទួរប៊ីន។`,
    body_en: `## Conservation of Mechanical Energy (MoEYS Ch. 3)
Applies Em1 = Em2 (yielding mass-independent v = √2gh) and quantifies dissipative friction loss ΔEm = W_friction in real slides and hydropower.`,
  },

  // ============================================================================
  // GRADE 10 — CHEMISTRY (គីមីវិទ្យា)
  // ============================================================================
  {
    id: "les-g10-chem-01",
    grade: 10,
    sort_order: 1,
    title_km: "ទ្រឹស្ដីអាតូម ទម្រង់នុយក្លេអ៊ែរ (^A_Z X) និងអ៊ីសូតូប (MoEYS Ch. 1)",
    title_en: "Atomic Theory, Nuclear Notation & Isotopes",
    summary_km: "MoEYS មេរៀនទី ១ ៖ ការវិវត្តទ្រឹស្ដីអាតូម (Dalton → Rutherford → Bohr) ភាគល្អិត p, n, e អ៊ីយ៉ុង អ៊ីសូតូប និងម៉ាសអាតូមមធ្យម",
    summary_en: "Covers Dalton-Thomson-Rutherford-Bohr models, protons/neutrons/electrons, ion electron counting, and isotope weighted averages",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ១)
- សង្ខេបការវិវត្តនៃគំរូអាតូមពី **Dalton $\\rightarrow$ Thomson $\\rightarrow$ Rutherford (ណ្វៃយ៉ូ) $\\rightarrow$ Bohr**។
- គណនាចំនួន **ប្រូតុង ($p$), ណឺត្រុង ($n$), អេឡិចត្រុង ($e^-$)** ក្នុងអាតូមណឺត និងអ៊ីយ៉ុង ព្រមទាំងគណនា **ម៉ាសអាតូមមធ្យមនៃអ៊ីសូតូប**។

## ២. ក្បួនគ្រឹះ និងរូបមន្តស្នូល
1. **និមិត្តសញ្ញានុយក្លេអ៊ែរ៖** $$^A_Z X$$
   - $Z$ = លេខអាតូម = ចំនួនប្រូតុង ($p^+$) — កំណត់អត្តសញ្ញាណធាតុគីមី!
   - $A$ = លេខម៉ាស = ប្រូតុង + ណឺត្រុង ($A = Z + N \\implies N = A - Z$)។
   - អាតូមណឺត៖ ចំនួន $e^- = Z$; កាចុង $X^{n+}$៖ $e^- = Z - n$; អានីយ៉ុង $X^{n-}$៖ $e^- = Z + n$។
2. **អ៊ីសូតូប (Isotopes) និងម៉ាសអាតូមមធ្យម៖**
   - អ៊ីសូតូបជាអាតូមនៃធាតុតែមួយ ($Z$ ដូចគ្នា) តែខុសចំនួនណឺត្រុង ($A$ ខុសគ្នា), ឧ. $^{12}_6\\text{C},\\ ^{14}_6\\text{C}$ និង $^{35}_{17}\\text{Cl},\\ ^{37}_{17}\\text{Cl}$។
   - ម៉ាសអាតូមមធ្យម៖ $$\\overline{M} = \\frac{M_1 x_1 + M_2 x_2}{100}$$ ($x_1 + x_2 = 100\\%$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** $^{23}_{11}\\text{Na}$ មាន $p = 11$, $e^- = 11$, $N = 23 - 11 = 12$ ណឺត្រុង។
- **Medium:** អ៊ីយ៉ុង $^{27}_{13}\\text{Al}^{3+}$ មាន $p = 13$, $N = 14$, ប៉ុន្តែបោះបង់ $3e^- \\implies e^- = 13 - 3 = 10$។ ចំណែក $^{16}_{8}\\text{O}^{2-}$ មាន $e^- = 8 + 2 = 10$។
- **Advanced (Isotope Average):** ក្លរធម្មជាតិមាន $^{35}\\text{Cl}$ ($75\\%$) និង $^{37}\\text{Cl}$ ($25\\%$) → $\\overline{M} = \\frac{35(75) + 37(25)}{100} = 35.5\\text{ amu}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំសញ្ញាបូកដកអេឡិចត្រុងលើអ៊ីយ៉ុង៖** កាចុង $X^{2+}$ មានបន្ទុក $+2$ ព្រោះវា **បាត់បង់** $2e^-$ ($Z - 2$), មិនមែនបន្ថែម $2e^-$ ទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ប្រើអ៊ីសូតូបវិទ្យុសកម្ម $^{14}\\text{C}$ កំណត់អាយុកាលវត្ថុបុរាណអង្គរ និង $^{60}\\text{Co}$ ក្នុងវេជ្ជសាស្ត្រព្យាបាលជំងឺ។`,
    body_en: `## Atomic Theory, Nuclear Symbols & Isotopes (MoEYS Ch. 1)
Traces atomic models from Dalton to Bohr, counts p/n/e in neutral atoms vs ions, and computes weighted isotopic atomic mass.`,
  },
  {
    id: "les-g10-chem-02",
    grade: 10,
    sort_order: 3,
    title_km: "តារាងខួបនៃធាតុគីមី ច្បាប់ Mendeleev និងបម្រែបម្រួលតាមក្រុម-ខួប (Ch. 2)",
    title_en: "Periodic Table, Mendeleev Law & Group Properties",
    summary_km: "MoEYS មេរៀនទី ២ ៖ កំណត់ខួប-ក្រុមពីកម្រងអេឡិចត្រុង លោហៈអាល់កាឡាំង (IA) អាឡូសែន (VIIA) កាំអាតូម IE និងអេឡិចត្រូអវិជ្ជមាន",
    summary_en: "Locates period and group from electron shells, contrasts Group IA vs VIIA reactivity, and maps radius, ionization energy, and EN trends",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ២)
- កំណត់ទីតាំងធាតុ (**ខួប Period** និង **ក្រុម Group**) ដោយផ្អែកលើលេខអាតូម $Z$ និងកម្រងអេឡិចត្រុង។
- បកស្រាយបម្រែបម្រួល **កាំអាតូម, ថាមពលអ៊ីយ៉ុងកម្ម (IE), អេឡិចត្រូអវិជ្ជមាន (EN)** និងប្រៀបធៀប **លោហៈអាល់កាឡាំង (IA)** vs **អាឡូសែន (VIIA)**។

## ២. ក្បួនគ្រឹះតារាងខួប (Periodic Rules)
1. **ទំនាក់ទំនងកម្រងអេឡិចត្រុង $\\leftrightarrow$ តារាងខួប:**
   - **លេខខួប (Period 1–7)** = ចំនួនស្រទាប់មេអេឡិចត្រុងធំបំផុត ($n_{\\max}$)។
   - **លេខក្រុម A (Group IA–VIIIA)** = ចំនួនអេឡិចត្រុងវ៉ាឡង់នៅស្រទាប់ក្រៅបំផុត ($ns + np$)។
2. **បម្រែបម្រួលតាមខួប (ឆ្វេង $\\rightarrow$ ស្តាំ) និងតាមក្រុម (លើ $\\rightarrow$ ក្រោម):**
   - **កាំអាតូម ($r$):** ថយពីឆ្វេង $\\rightarrow$ ស្តាំ (បន្ទុកណ្វៃយ៉ូទាញខ្លាំង); កើនពីលើ $\\rightarrow$ ក្រោម (បន្ថែមស្រទាប់ថ្មី)។
   - **ថាមពលអ៊ីយ៉ុងកម្ម (IE) និងអេឡិចត្រូអវិជ្ជមាន (EN):** កើនពីឆ្វេង $\\rightarrow$ ស្តាំ និងថយពីលើ $\\rightarrow$ ក្រោម (ធាតុ $\\text{F}$ មាន $\\text{EN} = 4.0$ ខ្ពស់បំផុត; ឧស្ម័នកម្រ VIIIA ឆ្អែតមិនចាប់អេឡិចត្រុងងាយទេ)។
3. **សកម្មភាពគីមីតាមក្រុម:**
   - **ក្រុម IA (Li, Na, K):** លោហៈទន់ មាន $1e^-$ វ៉ាឡង់ ប្រតិកម្មខ្លាំងនឹងទឹកកើត $\\text{H}_2$ (សកម្មភាពកើនពី Li $\\rightarrow$ K)។
   - **ក្រុម VIIA (F, Cl, Br, I):** អលោហៈមាន $7e^-$ វ៉ាឡង់ ចាប់ $1e^-$ (សកម្មភាពថយពី F $\\rightarrow$ I)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ធាតុ $^{12}\\text{Mg}$ ($1s^2 2s^2 2p^6 3s^2$) មាន $3$ ស្រទាប់ ($n=3$) និង $2e^-$ វ៉ាឡង់ $\\implies$ **ខួបទី ៣, ក្រុម IIA**។
- **Medium:** $^{17}\\text{Cl}$ ($...3s^2 3p^5$) ស្ថិតក្នុង **ខួបទី ៣, ក្រុម VIIA ($2+5=7$)**។
- **Advanced (Reactivity Contrast):** ហេតុអ្វី $\\text{K}$ ($Z=19$) ឆេះជាមួយទឹកខ្លាំងជាង $\\text{Na}$ ($Z=11$)? ព្រោះ $\\text{K}$ មានកាំធំជាង អេឡិចត្រុងវ៉ាឡង់នៅឆ្ងាយណ្វៃយ៉ូងាយបោះបង់! ចំណែក $\\text{F}$ ($Z=9$) តូចជិតណ្វៃយ៉ូទាញអេឡិចត្រុងខ្លាំងជាង $\\text{Br}$!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចថាទំនោរសកម្មភាពលោហៈ IA និងអលោហៈ VIIA ដើរបញ្ច្រាសគ្នាតាមក្រុម៖** លោហៈ IA កាន់តែសកម្មពេលចុះក្រោម (ងាយបោះ $e^-$); អលោហៈ VIIA កាន់តែសកម្មពេលឡើងលើ (ងាយចាប់ $e^-$)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ប្រើលក្ខណៈអ៊ីយ៉ុង IA ក្នុងថ្មលីចូម (Li-ion batteries), ហាឡូសែន $\\text{Cl}_2$ សម្លាប់មេរោគទឹកស្អាត និង $\\text{I}$ ក្នុងអំបិលអ៊ីយ៉ូត។`,
    body_en: `## Periodic Table & Trends (MoEYS Ch. 2)
Connects valence orbital configuration to period/group placement and explains opposing reactivity directions down Group IA metals vs Group VIIA halogens.`,
  },
  {
    id: "les-g10-chem-03",
    grade: 10,
    sort_order: 6,
    title_km: "សម្ព័ន្ធគីមី ៖ សម្ព័ន្ធអ៊ីយ៉ុង កូវ៉ាឡង់ប៉ូលែ-មិនប៉ូលែ និងរូបមន្តឡឺវីស",
    title_en: "Chemical Bonding: Ionic, Polar Covalent & Lewis Diagrams",
    summary_km: "MoEYS មេរៀនទី ៣ ៖ ក្បួន Octet សម្ព័ន្ធអ៊ីយ៉ុង (ΔEN > 1.7) សម្ព័ន្ធកូវ៉ាឡង់ទោល-ទ្វេ-ត្រី ប៉ូលែ vs មិនប៉ូលែ និងគំនូសឡឺវីស",
    summary_en: "Applies the octet rule to distinguish ionic transfer vs covalent sharing, draws Lewis dot structures, and tests bond polarity via ΔEN",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ៣)
- ពន្យល់ **ក្បួន Octet ($8e^-$)** និងបែងចែក **សម្ព័ន្ធអ៊ីយ៉ុង** vs **សម្ព័ន្ធកូវ៉ាឡង់ប៉ូលែ / មិនប៉ូលែ** ដោយប្រើ $\\Delta \\text{EN}$។
- គូស **រូបមន្តឡឺវីស (Lewis Electron Dot)** សម្រាប់ម៉ូលេគុល $\\text{H}_2\\text{O},\\ \\text{CO}_2,\\ \\text{NH}_3,\\ \\text{N}_2,\\ \\text{CH}_4$។

## ២. ក្បួនគ្រឹះសម្ព័ន្ធគីមី
1. **សម្ព័ន្ធអ៊ីយ៉ុង (Ionic Bond):** កើតពីការ **ផ្ទេរអេឡិចត្រុង** រវាងលោហៈ (បោះ $e^- \\rightarrow$ កាចុង $+$) និងអលោហៈ (ទទួល $e^- \\rightarrow$ អានីយ៉ុង $-$), $\\Delta \\text{EN} > 1.7$ (ឧ. $\\text{NaCl},\\ \\text{MgO},\\ \\text{CaF}_2$)។
2. **សម្ព័ន្ធកូវ៉ាឡង់ (Covalent Bond):** កើតពីការ **ដាក់អេឡិចត្រុងរួមគ្នា** រវាងអលោហៈ-អលោហៈ ($\\Delta \\text{EN} < 1.7$)៖
   - **ទោល** ($1$ គូ $e^-$: $\\text{H–H},\\ \\text{Cl–Cl}$), **ទ្វេ** ($2$ គូ: $\\text{O=O},\\ \\text{O=C=O}$), **ត្រី** ($3$ គូ: $\\text{N}\\equiv\\text{N}$)។
   - **កូវ៉ាឡង់មិនប៉ូលែ ($\\Delta \\text{EN} \\approx 0$–$0.4$):** អាតូមដូចគ្នា ($\\text{Cl}_2, \\text{O}_2$) ឬម៉ូលេគុលស៊ីមេទ្រី ($\\text{CH}_4, \\text{CO}_2$)។
   - **កូវ៉ាឡង់ប៉ូលែ ($0.4 < \\Delta \\text{EN} < 1.7$):** ម្ខាងទាញ $e^-$ ខ្លាំងជាងបង្កើត $\\delta^+,\\ \\delta^-$ (ឧ. $\\text{H}^{\\delta+}\\text{–Cl}^{\\delta-}$, និងម៉ូលេគុលទឹក $\\text{H}_2\\text{O}$ រាងកោង!)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** $\\text{Mg}$ (ក្រុម IIA, $2e^-$) + $\\text{Cl}$ (VIIA, $7e^-$) $\\rightarrow \\text{MgCl}_2$ (សម្ព័ន្ធអ៊ីយ៉ុង ដោយអាតូម $\\text{Mg}$ ផ្ទេរ $1e^-$ ឱ្យ $\\text{Cl}$ នីមួយៗ)។
- **Medium:** ក្នុងរូបមន្តឡឺវីសនៃ $\\text{N}_2$ ($Z=7$, $5e^-$ វ៉ាឡង់/អាតូម)៖ ត្រូវចែករំលែក $3$ គូអេឡិចត្រុងបង្កើត **សម្ព័ន្ធត្រី ($:N\\equiv N:$)** ដើម្បីគ្រប់ $8e^-$។
- **Advanced (Polarity Trap):** ហេតុអ្វី $\\text{CO}_2$ ($\\text{O=C=O}$) ជា **ម៉ូលេគុលមិនប៉ូលែ** ទាំងសម្ព័ន្ធ $\\text{C=O}$ ប៉ូលែ? ព្រោះទម្រង់ត្រង់ $180^\\circ$ ស៊ីមេទ្រីធ្វើឱ្យឌីប៉ូលទាំង ២ លុបគ្នាស្មើ $0$! ខុសពី $\\text{H}_2\\text{O}$ រាងកោង ($104.5^\\circ$) ដែលមានប៉ូលខ្លាំង!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំលក្ខខណ្ឌក្បួន Octet សម្រាប់ $\\text{H}_2$:** អ៊ីដ្រូសែន ($\\text{H}$) ឆ្អែតត្រឹម $2e^-$ (ក្បួន Duet ដូច $\\text{He}$) មិនមែន $8e^-$ ទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ភាពប៉ូលែនៃទឹក ($\\text{H}_2\\text{O}$) ជួយរំលាយអំបិលនិងសារធាតុចិញ្ចឹមក្នុងឈាម ឯភាពមិនប៉ូលែនៃប្រេងធ្វើឱ្យប្រេងមិនរលាយក្នុងទឹក។`,
    body_en: `## Chemical Bonding & Lewis Dot Structures (MoEYS Ch. 3)
Compares electron-transfer ionic bonding against polar/nonpolar covalent sharing, single/double/triple bonds, and molecular dipole symmetry.`,
  },
  {
    id: "les-g10-chem-04",
    grade: 10,
    sort_order: 11,
    title_km: "ប្រតិកម្មអុកស៊ីដូរេដុកកម្ម លេខអុកស៊ីតកម្ម (N.O) និងតុល្យភាពអេឡិចត្រុង",
    title_en: "Redox Reactions, Oxidation States & Balancing",
    summary_km: "MoEYS មេរៀនរេដុក ៖ គណនាលេខអុកស៊ីតកម្ម N.O បែងចែកអុកស៊ីតករ-រេដុករ (OIL RIG) និងវិធីថ្លឹងសមីការដោយផ្លាស់ប្តូរអេឡិចត្រុង",
    summary_en: "Determines oxidation states systematically, distinguishes oxidants vs reductants, and balances redox equations via half-reactions",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនា **លេខអុកស៊ីតកម្ម (Oxidation Number — N.O)** នៃធាតុក្នុងអាតូម អ៊ីយ៉ុង និងសមាសធាតុ។
- បែងចែក **រេដុករ (Reductant — បាត់បង់ $e^-$)** vs **អុកស៊ីតករ (Oxidant — ចាប់យក $e^-$)** និងថ្លឹងសមីការអុកស៊ីដូរេដុក។

## ២. ក្បួនគ្រឹះលេខអុកស៊ីតកម្ម និងរេដុក
1. **ក្បួនកំណត់ N.O (តាមលំដាប់អាទិភាព):**
   - អង្គធាតុទោល ($\\text{Fe},\\ \\text{O}_2,\\ \\text{Cl}_2$)៖ $\\text{N.O} = 0$។
   - អ៊ីយ៉ុងម៉ូណូអាតូម ($\\text{Na}^+,\\ \\text{Cl}^-$)៖ $\\text{N.O} =$ បន្ទុកអ៊ីយ៉ុង ($+1, -1$)។
   - $\\text{F} = -1$ ជានិច្ច; លោហៈ IA $= +1$, IIA $= +2$; $\\text{H} = +1$ (លើកលែងអ៊ីដ្រួលោហៈ $-1$); $\\text{O} = -2$ (លើកលែង $\\text{H}_2\\text{O}_2$ ដែល $\\text{O} = -1$)។
   - ផលបូក $\\sum \\text{N.O}$ ក្នុងម៉ូលេគុលណឺត $= 0$; ក្នុងអ៊ីយ៉ុងប៉ូលីអាតូម $=$ បន្ទុកអ៊ីយ៉ុង។
2. **OIL RIG (Oxidation Is Loss, Reduction Is Gain):**
   - **អុកស៊ីតកម្ម (Oxidation):** បោះបង់ $e^-$ $\\implies$ N.O **កើនឡើង** (អ្នកបោះបង់ $e^-$ គឺ **រេដុករ**!)។
   - **រេដុកកម្ម (Reduction):** ចាប់យក $e^-$ $\\implies$ N.O **ថយចុះ** (អ្នកចាប់ $e^-$ គឺ **អុកស៊ីតករ**!)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** រក $\\text{N.O}$ នៃ $\\text{S}$ ក្នុង $\\text{H}_2\\text{SO}_4$៖ $2(+1) + x + 4(-2) = 0 \\implies x = +6$។
- **Medium:** ក្នុង $\\text{MnO}_4^-$៖ $x + 4(-2) = -1 \\implies \\text{N.O}(\\text{Mn}) = +7$។
- **Advanced (Redox Balancing):** $\\text{Cu} + 2\\text{Ag}^+ \\rightarrow \\text{Cu}^{2+} + 2\\text{Ag}$៖
  - $\\text{Cu} \\rightarrow \\text{Cu}^{2+} + 2e^-$ (N.O $0 \\rightarrow +2$ កើន $\\implies$ រេដុករ រងអុកស៊ីតកម្ម)។
  - $2\\text{Ag}^+ + 2e^- \\rightarrow 2\\text{Ag}$ (N.O $+1 \\rightarrow 0$ ថយ $\\implies$ អុកស៊ីតករ រងរេដុកកម្ម)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ច្រឡំ «រេដុករ» ជាអ្នករងរេដុកកម្ម៖** ខុស! **រេដុករ (Reducing agent)** ជាអ្នកផ្តល់ $e^-$ ឱ្យគេរងរេដុកកម្ម ឯខ្លួនវាផ្ទាល់រង **អុកស៊ីតកម្ម** (N.O កើន)!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ការច្រែះដែក, ថ្មពិលអាគុយរថយន្ត និងការដកហូតលោហៈពីរ៉ែសុទ្ធតែជាប្រតិកម្មអុកស៊ីដូរេដុកកម្ម។`,
    body_en: `## Oxidation States & Redox Balancing
Determines N.O step-by-step (including H2O2 and polyatomic ions), resolves oxidant vs reductant terminology, and matches electron transfer.`,
  },
  {
    id: "les-g10-chem-05",
    grade: 10,
    sort_order: 10,
    title_km: "សូលុយស្យុង កំហាប់ម៉ូល (C = n/V) និងរូបមន្តពង្រាវ (C₁V₁ = C₂V₂)",
    title_en: "Molar Solutions, Molarity & Dilution Laws",
    summary_km: "MoEYS សូលុយស្យុង ៖ សារធាតុរលាយ-ធាតុរំលាយ កំហាប់ជាភាគរយ C% កំហាប់ម៉ូល C = n/V និងរូបមន្តពង្រាវ-លាយ C₁V₁ = C₂V₂",
    summary_en: "Computes mass percent concentration, molarity C = n/V, dilution C1V1 = C2V2 (accounting for added water volume ΔV), and solution mixing",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- គណនា **កំហាប់ម៉ូល ($C_M = \\frac{n}{V}$)**, **កំហាប់ភាគរយ ($C\\% = \\frac{m_{\\text{រលាយ}}}{m_{\\text{សូលុយស្យុង}}} \\times 100\\%$)** និងបំប្លែងខ្នាត $V$ ($\\text{mL} \\leftrightarrow \\text{L}$)।
- អនុវត្ត **ច្បាប់ពង្រាវ ($C_1 V_1 = C_2 V_2$)** និងរកមាឌទឹកត្រូវបន្ថែម **($V_{\\text{ទឹក}} = V_2 - V_1$)**។

## ២. រូបមន្តស្នូល (Core Solution Formulas)
1. **កំហាប់ម៉ូល (Molarity):**
   $$C = \\frac{n}{V} = \\frac{m}{M \\cdot V} \\quad (\\text{mol/L ឬ M})$$
   ($V$ ត្រូវតែគិតជា **លីត្រ $\\text{L}$**! $1000\\text{ mL} = 1\\text{ L}$)។
2. **ច្បាប់ពង្រាវ (Dilution Law — $n_{\\text{ដើម}} = n_{\\text{ក្រោយ}}$):**
   $$C_1 \\cdot V_1 = C_2 \\cdot V_2 \\qquad \\text{និង} \\qquad V_{\\text{ទឹកបន្ថែម}} = V_2 - V_1$$
3. **ការលាយសូលុយស្យុង ២ នៃសារធាតុដូចគ្នា៖**
   $$C_{\\text{ល្បាយ}} = \\frac{C_1 V_1 + C_2 V_2}{V_1 + V_2}$$

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** រំលាយ $\\text{NaOH}$ $4\\text{ g}$ ($M = 40\\text{ g/mol} \\implies n = 0.1\\text{ mol}$) ក្នុងទឹកបាន $500\\text{ mL} = 0.5\\text{ L}$ → $C = \\frac{0.1}{0.5} = 0.2\\text{ M}$។
- **Medium:** យកសូលុយស្យុង $\\text{HCl}$ $2\\text{ M}$ មាឌ $100\\text{ mL}$ ពង្រាវរហូតមាឌសរុប $400\\text{ mL}$ → $C_2 = \\frac{2 \\times 100}{400} = 0.5\\text{ M}$។
- **Advanced (Added Water Trap):** ដើម្បីពង្រាវ $\\text{NaCl}$ $3\\text{ M}$ មាឌ $200\\text{ mL}$ ឱ្យសល់ $1\\text{ M}$ → មាឌចុង $V_2 = \\frac{3 \\times 200}{1} = 600\\text{ mL}$ $\\implies$ **មាឌទឹកត្រូវបន្ថែម $= 600 - 200 = 400\\text{ mL}$** (មិនមែន $600\\text{ mL}$ ទេ!)។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ភ្លេចបម្លែង $\\text{mL} \\rightarrow \\text{L}$ ក្នុង $C = n/V$:** ចំពោះ $C_1 V_1 = C_2 V_2$ អាចទុក $V$ ជា $\\text{mL}$ ទាំងសងខាងបាន តែក្នុង $n = C \\cdot V$ ត្រូវតែបម្លែង $V$ ជា **លីត្រ (L)**!
- **ច្រឡំ $V_2$ ជាមាឌទឹកបន្ថែម!** $V_{\\text{ទឹក}} = V_2 - V_1$។

## ៥. ការអនុវត្តក្នុងមន្ទីរពិសោធន៍ និងឱសថសាស្ត្រ
ការពង្រាវថ្នាំពេទ្យ សេរ៉ូមប្រៃ $0.9\\%$ និងការរៀបចំសូលុយស្យុងស្តង់ដាសម្រាប់ពិសោធន៍អត្រាកម្ម។`,
    body_en: `## Molar Solutions & Dilution (C = n/V)
Computes molarity in L, performs dilution calculations accounting for added water ΔV = V2 - V1, and blends matching solute concentrations.`,
  },

  // ============================================================================
  // GRADE 10 — BIOLOGY (ជីវវិទ្យា)
  // ============================================================================
  {
    id: "les-g10-bio-01",
    grade: 10,
    sort_order: 1,
    title_km: "ម៉ាក្រូម៉ូលេគុលជីវសាស្ត្រ ៖ គ្លុយស៊ីត លីពីដ ប្រូតេអ៊ីន និងអាស៊ីតនុយក្លេអ៊ិច",
    title_en: "Biological Macromolecules: Monomers, Polymers & Nutrition",
    summary_km: "MoEYS មេរៀនទី ១ ៖ ម៉ូណូមែ-ប៉ូលីមែ សម្ព័ន្ធប៉ិបទីត អាស៊ីតអាមីណេ ខ្លាញ់ឆ្អែត-មិនឆ្អែត និងនុយក្លេអូទីត (DNA/RNA)",
    summary_en: "Explains dehydration synthesis & hydrolysis across carbohydrates, lipids, proteins (20 amino acids), and nucleic acids",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ១)
- បែងចែក **ម៉ូណូមែ (Monomer)**, **ប៉ូលីមែ (Polymer)** និងប្រតិកម្ម **ដកទឹកសំយោគ (Dehydration Synthesis)** vs **អ៊ីដ្រូលីស (Hydrolysis)**។
- ប្រៀបធៀបរចនាសម្ព័ន្ធ និងមុខងារនៃ **គ្លុយស៊ីត, លីពីដ, ប្រូតេអ៊ីន** និង **អាស៊ីតនុយក្លេអ៊ិច**។

## ២. ម៉ាក្រូម៉ូលេគុលទាំង ៤ នៃជីវិត
1. **កាបូអ៊ីដ្រាត / គ្លុយស៊ីត ($\\text{C, H, O}$ សមាមាត្រ $1:2:1$)៖** ម៉ូណូមែគឺ **ម៉ូណូសាការីត** (គ្លុយកូស $\\text{C}_6\\text{H}_{12}\\text{O}_6$); ប៉ូលីមែ៖ អាមីដុង (ស្តុករុក្ខជាតិ), គ្លីកូសែន (ស្តុកថ្លើមសត្វ), សែលុយឡូស (ភ្នាសកោសិការុក្ខជាតិ)។
2. **លីពីដ / ខ្លាញ់ (Hydrophobic មិនរលាយទឹក)៖** ផ្សំពី **គ្លីសេរ៉ូល $1$ + អាស៊ីតខ្លាញ់ $3$** (ទ្រីគ្លីសេរីដ), ផូស្វូលីពីដ (ភ្នាសកោសិកា) និងស្តេរ៉ូអ៊ីត។
3. **ប្រូតេអ៊ីន ($\\text{C, H, O, N, S}$)៖** ម៉ូណូមែគឺ **អាស៊ីតអាមីណេ $20$ ប្រភេទ** ភ្ជាប់ដោយ **សម្ព័ន្ធប៉ិបទីត** $\\rightarrow$ អង់ស៊ីម អង់ទីករ អ័រម៉ូន អេម៉ូក្លូប៊ីន។
4. **អាស៊ីតនុយក្លេអ៊ិច (DNA & RNA)៖** ម៉ូណូមែគឺ **នុយក្លេអូទីត** (ស្ករ $5\\text{C}$ + ផូស្វាត + បាសអាសូត $\\text{A, T/U, C, G}$), ផ្ទុកនិងបញ្ជូនព័ត៌មានពន្ធុ។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ម្សៅអង្ករសម្បូរ **អាមីដុង** (ប៉ូលីមែគ្លុយកូស); សាច់ត្រី-ស៊ុតសម្បូរ **ប្រូតេអ៊ីន** (អាស៊ីតអាមីណេ)។
- **Medium:** ការតភ្ជាប់អាស៊ីតអាមីណេ $n$ គ្រាប់បង្កើតសម្ព័ន្ធប៉ិបទីត $n - 1$ និងបញ្ចេញទឹក $n - 1$ ម៉ូលេគុល។
- **Advanced:** **ផូស្វូលីពីដ** មានក្បាលផូស្វាត **ចូលចិត្តទឹក (Hydrophilic)** និងកន្ទុយអាស៊ីតខ្លាញ់ **ខ្លាចទឹក (Hydrophobic)** ទើបតម្រៀបជា **ស្រទាប់ទ្វេភ្នាសកោសិកា** ដោយស្វ័យប្រវត្តិ!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **គិតថាលីពីដជាប៉ូលីមែពិតប្រាកដដូចប្រូតេអ៊ីន៖** ខ្លាញ់ផ្សំពីគ្លីសេរ៉ូល + អាស៊ីតខ្លាញ់ មិនមែនខ្សែច្រវាក់ម៉ូណូមែដូចគ្នាវែងអន្លាយទេ!

## ៥. ការអនុវត្តក្នុងសុខភាព និងអាហារូបត្ថម្ភ
រៀបចំរបបអាហារតុល្យភាព (បាយ-បន្លែ-សាច់-ត្រី) និងដឹងពីគ្រោះថ្នាក់នៃខ្លាញ់ឆ្អែតច្រើនហួសហេតុលើសរសៃឈាមបេះដូង។`,
    body_en: `## Biological Macromolecules (MoEYS Ch. 1)
Details monomers, dehydration/hydrolysis, starch/glycogen/cellulose storage vs structure, phospholipid amphipathicity, peptides, and nucleotides.`,
  },
  {
    id: "les-g10-bio-02",
    grade: 10,
    sort_order: 2,
    title_km: "អង់ស៊ីម កាតាលីករជីវសាស្ត្រ (Lock-and-Key) និងឥទ្ធិពល T / pH",
    title_en: "Enzyme Catalysis, Active Sites & Environmental Control",
    summary_km: "MoEYS មេរៀនទី ២ ៖ បន្ថយថាមពលសកម្មកម្ម តំបន់សកម្ម សោ-កូនសោ vs Induced-Fit ការខូចទ្រង់ទ្រាយ (Denaturation) និងឧបសគ្គប្រកួត",
    summary_en: "Shows activation energy lowering, substrate specificity, denaturation thresholds for pepsin vs amylase, and competitive inhibition",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ២)
- ពន្យល់របៀបដែល **អង់ស៊ីម** ពន្លឿនប្រតិកម្មជីវគីមីដោយ **បន្ថយថាមពលសកម្មកម្ម ($E_a$)** ដោយមិនត្រូវបានបំផ្លាញឡើយ។
- វិភាគឥទ្ធិពល **សីតុណ្ហភាព, $\\text{pH}$, កំហាប់ស្រទាប់ខាងក្រោម** និង **សារធាតុបង្អាក់ (Inhibitors)** លើល្បឿនអង់ស៊ីម។

## ២. ក្បួនគ្រឹះយន្តការអង់ស៊ីម
1. **លក្ខណៈអង់ស៊ីម៖** ភាគច្រើនជា **ប្រូតេអ៊ីន 3D** មាន **តំបន់សកម្ម (Active Site)** ជាក់លាក់សម្រាប់ **ស្រទាប់ខាងក្រោម (Substrate)** ($E + S \\rightleftharpoons ES \\rightarrow E + P$)។
2. **សីតុណ្ហភាព ($T$)៖**
   - កើនដល់សីតុណ្ហភាពល្អបំផុត (មនុស្ស $\\approx 37^\\circ\\text{C}$) $\\implies$ ល្បឿនកើនអតិបរមា។
   - ក្តៅខ្លាំងលើស $45$–$55^\\circ\\text{C}$ $\\implies$ **ខូចទ្រង់ទ្រាយ 3D អចិន្ត្រៃយ៍ (Denaturation)** ឈប់ធ្វើការ! (ឯត្រជាក់ $0^\\circ\\text{C}$ គ្រាន់តែ «សំងំយឺត» ពេលកម្តៅមកវិញដំណើរការធម្មតា!)។
3. **$\\text{pH}$ ល្អបំផុត (Optimum pH)៖** អាមីឡាសទឹកមាត់ $\\text{pH} \\approx 7$, ប៉ិបស៊ីនក្រពះ $\\text{pH} \\approx 2$ (អាស៊ីតខ្លាំង), ទ្រីបស៊ីនពោះវៀនតូច $\\text{pH} \\approx 8$។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** អាមីឡាសបំបែកតែម្សៅអាមីដុង មិនបំបែកប្រូតេអ៊ីនឬខ្លាញ់ទេ (ភាពជាក់លាក់ Substrate Specificity)។
- **Medium:** ពេលប៉ិបស៊ីនក្រពះធ្លាក់ចូលពោះវៀនតូច ($\\text{pH} = 8$) វាអស់សកម្មភាព ព្រោះ $\\text{pH}$ ខ្ពស់ខុសពី $\\text{pH} = 2$ បង្ក Denaturation។
- **Advanced (Inhibition):** **សារធាតុបង្អាក់ប្រកួត (Competitive Inhibitor)** មានរាងស្រដៀងស្រទាប់ខាងក្រោមដណ្ដើមចូល Active Site (អាចជម្នះបានដោយថែម $[S]$ ច្រើន); ឯ **Non-competitive** ភ្ជាប់កន្លែងផ្សេងប្តូររាងតំបន់សកម្ម!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **គិតថាការបង្កក $0^\\circ\\text{C}$ បំផ្លាញអង់ស៊ីមដូចកម្តៅ $70^\\circ\\text{C}$:** ខុស! ត្រជាក់ត្រឹមបន្ថយចលនាម៉ូលេគុល (Inactivation បណ្តោះអាសន្ន) ចំណែកកម្តៅខ្ពស់ផ្តាច់សម្ព័ន្ធប្រូតេអ៊ីន **បាត់បង់មុខងារជាអចិន្ត្រៃយ៍**។

## ៥. ការអនុវត្តក្នុងជីវិតពិត (Medicine & Food Industry)
ម្សៅសាប៊ូជីវសាស្ត្រលាងស្នាមប្រឡាក់នៅទឹកត្រជាក់-ក្តៅឧណ្ហៗ, ការផលិតទឹកត្រី-ប្រហុក និងការព្យាបាលគ្រុនក្តៅខ្ពស់លើស $41^\\circ\\text{C}$ ដើម្បីការពារអង់ស៊ីមខួរក្បាល។`,
    body_en: `## Enzymes & Catalysis (MoEYS Ch. 2)
Examines Ea lowering, reversible cold slowing vs irreversible thermal denaturation, digestive pH optima (pepsin pH 2 vs trypsin pH 8), and inhibition modes.`,
  },
  {
    id: "les-g10-bio-03",
    grade: 10,
    sort_order: 10,
    title_km: "មេតាបូលីសកោសិកា ៖ ATP ដង្ហើមកោសិកាប្រើ O₂ និង fermentation",
    title_en: "Cellular Respiration: ATP, Aerobic Pathway & Fermentation",
    summary_km: "MoEYS មេរៀនទី ៣.២ ៖ វដ្ត ATP/ADP គ្លីកូលីស វដ្ត Krebs ច្រវាក់ដឹកជញ្ជូន e⁻ (36–38 ATP) និងដង្ហើមគ្មាន O₂ (ឡាក់ទិច/អាល់កុល)",
    summary_en: "Traces ATP phosphorylation, glycolysis in cytosol, mitochondrial Krebs + ETC (~36-38 ATP), and lactic/alcoholic fermentation (2 ATP)",
    xp_reward: 46,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ៣.២)
- ពន្យល់យន្តការផ្តល់ថាមពលនៃ **$\\text{ATP} \\rightleftharpoons \\text{ADP} + \\text{P}_i$**។
- ប្រៀបធៀបជំហាន **ដង្ហើមកោសិកាប្រើ $\\text{O}_2$ (Aerobic)** និង **ការឡើងមេគ្មាន $\\text{O}_2$ (Fermentation)** លើទីតាំង និងទិន្នផល ATP។

## ២. ក្បួនគ្រឹះដង្ហើមកោសិកា
1. **សមីការសរុបដង្ហើមប្រើ $\\text{O}_2$:**
   $$\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 36\\text{–}38\\text{ ATP}$$
2. **ដំណាក់កាលទាំង ៣ (3 Stages of Aerobic Respiration):**
   - **គ្លីកូលីស (Glycolysis — ក្នុងស៊ីតូសូល គ្មាន $\\text{O}_2$)៖** គ្លុយកូស ($6\\text{C}$) $\\rightarrow 2$ ពីរុយវ៉ាត ($3\\text{C}$) + **$2\\text{ ATP}$** + $2\\text{ NADH}$។
   - **វដ្ត Krebs (ម៉ាទ្រីសមីតូកុងឌ្រី)៖** បំបែកពីរុយវ៉ាតបញ្ចេញ $\\text{CO}_2$ + $2\\text{ ATP}$ + $\\text{NADH}/\\text{FADH}_2$។
   - **ច្រវាក់ដឹកជញ្ជូនអេឡិចត្រុង ETC (ភ្នាសក្នុងមីតូកុងឌ្រី)៖** $\\text{O}_2$ ជាអ្នកទទួល $e^-$ ចុងក្រោយបង្កើត $\\text{H}_2\\text{O}$ និង **$32$–$34\\text{ ATP}$**!
3. **ដង្ហើមគ្មាន $\\text{O}_2$ (Fermentation — ស៊ីតូសូល, សរុបត្រឹម $2\\text{ ATP}$)៖**
   - **ឡើងមេអាល់កុល (មេដំបែស្រា Yeast)៖** គ្លុយកូស $\\rightarrow 2\\text{ C}_2\\text{H}_5\\text{OH} + 2\\text{ CO}_2 + 2\\text{ ATP}$ (ប្រើធ្វើនំប៉័ងប៉ោង)។
   - **ឡើងមេឡាក់ទិច (សាច់ដុំមនុស្សពេលរត់ខ្លាំងខ្វះ $\\text{O}_2$)៖** គ្លុយកូស $\\rightarrow 2$ អាស៊ីតឡាក់ទិច $+ 2\\text{ ATP}$ (គ្មាន $\\text{CO}_2$ ទេ — បណ្តាលឱ្យរមួលសាច់ដុំ)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** មីតូកុងឌ្រីជា «រោងចក្រថាមពល» ផលិត ATP ច្រើនជាងស៊ីតូសូលជិត ១៨ ដង។
- **Medium:** គ្លីកូលីសកើតឡើងដូចគ្នាទាំងក្នុងដង្ហើមមាន $\\text{O}_2$ និងគ្មាន $\\text{O}_2$!
- **Advanced (Final Electron Acceptor):** ហេតុអ្វីកង្វះអុកស៊ីសែន ($\\text{O}_2$) បង្អាក់វដ្ត Krebs និង ETC ភ្លាម? ព្រោះ $\\text{O}_2$ ជាអ្នកទទួលអេឡិចត្រុងចុងក្រោយ — បើគ្មាន $\\text{O}_2$ ទេ ច្រវាក់ ETC ស្ទះ បង្ខំឱ្យកោសិកាប្ដូរទៅ Fermentation បង្កើតបានត្រឹម $2\\text{ ATP}$!

## ៤. ការអនុវត្តក្នុងជីវិតពិត (Sports & Cambodian Food Science)
កីឡាករដកដង្ហើមញាប់ក្រោយរត់លឿន (Oxygen Debt) ដើម្បីបំបែកអាស៊ីតឡាក់ទិច; ឯការផលិតនំប៉័ង ទឹកខ្មេះ និងស្រាប្រពៃណីប្រើ Fermentation មេដំបែ។`,
    body_en: `## Cellular Respiration & Fermentation (MoEYS Ch. 3.2)
Compares ATP yield and locations of glycolysis, Krebs cycle, ETC (O2 as terminal electron acceptor), and lactic vs alcoholic fermentation.`,
  },
  {
    id: "les-g10-bio-04",
    grade: 10,
    sort_order: 13,
    title_km: "វដ្តកោសិកា (G₁, S, G₂) និងការបែងចែកកោសិកាមីតូស (2n → 2n)",
    title_en: "Cell Cycle & Mitotic Cell Division",
    summary_km: "វដ្តកោសិកា អាំងទែផាស (G1, ការចម្លង DNA ក្នុង S, G2) ដំណាក់កាលមីតូសទាំង ៤ (PMAT) និងស៊ីតូគីណេស (Cytokinesis)",
    summary_en: "Covers interphase G1/S/G2 DNA replication, 4 mitotic stages (Prophase-Metaphase-Anaphase-Telophase), and plant vs animal cytokinesis",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- រៀបរាប់ដំណាក់កាល **អាំងទែផាស ($G_1, S, G_2$)** ដែលមានពេលវេលាយូរបំផុត ($\\approx 90\\%$) នៃវដ្តកោសិកា។
- វិភាគដំណាក់កាល **មីតូស (PMAT)** និងភាពខុសគ្នានៃ **ការចែកស៊ីតូប្លាស (Cytokinesis)** ក្នុងកោសិកាសត្វ vs រុក្ខជាតិ។

## ២. ក្បួនគ្រឹះវដ្តកោសិកា និងមីតូស ($2n \\rightarrow 2n$)
1. **អាំងទែផាស (Interphase):**
   - **$G_1$:** កោសិកាលូតលាស់ សំយោគប្រូតេអ៊ីន-អង្គប្រណិត។
   - **$S$ (Synthesis):** **ចម្លងទ្វេ $\\text{DNA}$** (បរិមាណ DNA កើនពី $2C \\rightarrow 4C$ ខណៈចំនួនក្រូម៉ូសូមរាប់តាមសង់ត្រូមែនៅ $2n$ ដដែល!)។
   - **$G_2$:** រៀបចំចុងក្រោយសម្រាប់បែងចែក។
2. **មីតូស ៤ ដំណាក់កាល (PMAT):**
   - **P (Prophase):** ក្រូម៉ាទីនកកខាប់ជាក្រូម៉ូសូមទ្វេ (2 Sister Chromatids), ភ្នាសណ្វៃយ៉ូរលាយ។
   - **M (Metaphase):** ក្រូម៉ូសូមតម្រង់ជួរត្រង់ **ប្លង់អេក្វាទ័រកណ្ដាល** (ល្អបំផុតសម្រាប់រាប់-ថត Karyotype!)។
   - **A (Anaphase):** សង់ត្រូមែដាច់ចែក **ក្រូម៉ាទីតបងប្អូន (Sister Chromatids)** រត់ទៅប៉ូលផ្ទុយគ្នា (ខណៈនេះចំនួនក្រូម៉ូសូមបណ្តោះអាសន្នក្លាយជា $4n$!)។
   - **T (Telophase):** បង្កើតភ្នាសណ្វៃយ៉ូ $2$ ថ្មី, ក្រូម៉ូសូមរលាយវិញ។
3. **ស៊ីតូគីណេស (Cytokinesis):**
   - **កោសិកាសត្វ៖** រួមផ្នត់ចង្អូរភ្នាសកោសិកា (Cleavage Furrow) ចូលក្នុង។
   - **កោសិការុក្ខជាតិ៖** បង្កើត **បន្ទះកោសិកា (Cell Plate)** ពីកណ្ដាលចេញក្រៅដោយភ្នាសរឹងសែលុយឡូស។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** មនុស្សមាន $2n = 46$ ក្រូម៉ូសូម; ក្រោយមីតូស ១ ដង បានកោសិកាកូន **$2$** ដែលនីមួយៗមាន **$2n = 46$** ដូចមេបេះបិទ!
- **Medium:** កន្លែងសំខាន់នៃការចម្លង DNA គឺវគ្គ **$S$** នៃអាំងទែផាស (មិនមែនប្រូផាសទេ!)។
- **Advanced (Cancer Link):** ជំងឺមហារីកកើតឡើងពេលកោសិកាបាត់បង់ការត្រួតពិនិត្យ **Checkpoints ($G_1/G_2$)** ក្នុងវដ្តកោសិកា បណ្តាលឱ្យមីតូសបែកខ្លួនឥតឈប់ឈរ!

## ៤. ការអនុវត្តក្នុងជីវិតពិត
ការផ្សះមុខរបួសស្បែក ការលូតលាស់កំពស់ និងការព្យាបាលមហារីកដោយថ្នាំបង្អាក់ការបង្កើតត្រយ៉ូងអាក្រូម៉ាទិច (Spindle fibers)។`,
    body_en: `## Cell Cycle & Mitosis (2n → 2n)
Tracks interphase DNA synthesis (S phase), PMAT chromosomal movement, animal cleavage furrow vs plant cell plate, and cell-cycle checkpoint failure.`,
  },
  {
    id: "les-g10-bio-05",
    grade: 10,
    sort_order: 14,
    title_km: "មេយ៉ូស (2n → n) ក្រូស៊ីងអូវ័រ និងការបង្កើតកាម៉ែត",
    title_en: "Meiosis (2n → n), Crossing-Over & Gametogenesis",
    summary_km: "ការបែងចែកកាត់បន្ថយ មេយ៉ូស I (បំបែកគូអូម៉ូឡូក + Crossing-over ប្រូផាស I) និង មេយ៉ូស II (បំបែកក្រូម៉ាទីត) → ៤ កាម៉ែត n",
    summary_en: "Traces Meiosis I homologous separation & Prophase I crossing-over, Meiosis II sister separation, and 4 haploid gametes",
    xp_reward: 48,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives)
- បំបែកភាពខុសគ្នារវាង **មេយ៉ូស I (Reductional $2n \\rightarrow n$)** និង **មេយ៉ូស II (Equational ដូចមីតូស)**។
- ពន្យល់ប្រភពនៃ **បំរែបំរួលពន្ធុ (Genetic Diversity)** តាមរយៈ **Crossing-over** និង **ការតម្រៀបដោយឯករាជ្យ**។

## ២. ក្បួនគ្រឹះមេយ៉ូស ($1$ កោសិកា $2n \\rightarrow 4$ កាម៉ែត $n$)
1. **មេយ៉ូស I (បំបែកក្រូម៉ូសូមអូម៉ូឡូក — Homologous Chromosomes):**
   - **ប្រូផាស I:** គូក្រូម៉ូសូមអូម៉ូឡូកចាប់គូ (Tetrad / ៤ ក្រូម៉ាទីត) និងធ្វើ **ក្រូស៊ីងអូវ័រ (Crossing-over — ប្តូរផ្នែក DNA គ្នា)**!
   - **មេតាផាស I:** តម្រៀបជា **២ ជួរ (Tetrad Pairs)** នៅប្លង់អេក្វាទ័រ (តម្រៀបឯករាជ្យ Independent Assortment)។
   - **អាណាផាស I:** **គូអូម៉ូឡូកបែកចេញពីគ្នា** (ក្រូម៉ាទីតបងប្អូន **នៅជាប់សង់ត្រូមែ** ដដែល!) $\\implies$ កោសិកាកូនក្លាយជា **$n$** (អាប្លូអ៊ីត)!
2. **មេយ៉ូស II (បំបែកក្រូម៉ាទីតបងប្អូន — ដូចមីតូស)៖**
   - ក្នុង **អាណាផាស II** សង់ត្រូមែផ្តាច់ **ក្រូម៉ាទីតបងប្អូន** បង្កើតបាន **កាម៉ែត $4$** ខុសៗគ្នា មាន $n$ ក្រូម៉ូសូម។
3. **ការបង្កើតកាម៉ែត (Gametogenesis):**
   - បុរស (ស្ពែម៉ាតូសែនេស)៖ $1$ កោសិកា $2n \\rightarrow \\mathbf{4}$ **ស្ពែម៉ាតូសូអ៊ីត ($n$)** មានមុខងារទាំង ៤។
   - នារី (អូវ៉ូសែនេស)៖ $1$ កោសិកា $2n \\rightarrow \\mathbf{1}$ **អូវុលធំ ($n$)** + $3$ គ្លូប៊ុលប៉ូលែ (រលាយ) ដើម្បីរក្សាស៊ីតូប្លាសចិញ្ចឹមអំប្រ៊ីយ៉ុង!

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** កោសិកាមនុស្ស $2n = 46 \\xrightarrow{\\text{មេយ៉ូស}} 4$ កាម៉ែត មាន $n = 23$ ក្រូម៉ូសូមក្នុងកាម៉ែតនីមួយៗ។
- **Medium:** **ក្រូស៊ីងអូវ័រ** កើតឡើងតែក្នុង **ប្រូផាស I** នៃមេយ៉ូសប៉ុណ្ណោះ (មិនកើតក្នុងមីតូស ឬប្រូផាស II ទេ!)។
- **Advanced (Nondisjunction Trap):** ប្រសិនបើគូក្រូម៉ូសូមទី $21$ មិនបែកចេញពីគ្នាក្នុងអាណាផាស I (Nondisjunction), កាម៉ែតអាចទទួល $n+1 = 24$ ក្រូម៉ូសូម — ពេលបង្កកំណើតបង្កើតជំងឺ Trisomy 21 (Down Syndrome, $47$ ក្រូម៉ូសូម)!

## ៤. ការអនុវត្តក្នុងជីវិតពិត
មូលហេតុដែលបងប្អូនបង្កើតខុសរូបរាងពីគ្នា និងការរក្សាលេខក្រូម៉ូសូម $2n$ ឱ្យថេរពីជំនាន់មួយទៅជំនាន់មួយក្រោយការបង្កកំណើត ($n + n = 2n$)។`,
    body_en: `## Meiosis & Gametogenesis (MoEYS Ch. 1.3)
Separates Meiosis I (homolog separation + Prophase I crossing-over) from Meiosis II (sister separation), spermatogenesis vs oogenesis, and nondisjunction.`,
  },

  // ============================================================================
  // GRADE 10 — EARTH SCIENCE (ផែនដីវិទ្យា) — MoEYS Aligned Base Modules
  // ============================================================================
  {
    id: "les-g10-earth-01",
    grade: 10,
    sort_order: 1,
    title_km: "ភូមិសាស្ត្ររូបវិទ្យា ៖ បន្ទះតិចតូនិចកម្រិតខ្ពស់ និងតំបន់ Subduction",
    title_en: "Advanced Lithospheric Plate Tectonics & Subduction",
    summary_km: "ព្រំដែនបន្ទះទាំង ៣ យន្តការ Slab Pull តំបន់រុញច្រានក្រោម និងក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក",
    summary_en: "Divergent, convergent, and transform boundaries; slab pull & ridge push; Mariana Trench 11 km subduction zones",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g10-earth-01" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- បែងចែកលក្ខណៈភូមិសាស្ត្រ និងកម្លាំងជំរុញនៅតាមព្រំដែនបន្ទះតិចតូនិចទាំង ៣ ប្រភេទ (ឃ្លាតគ្នា បុកគ្នា និងរអិលកាត់)។
- ពន្យល់ពីមូលហេតុដែលបន្ទះមហាសមុទ្របាសាល់ស្តើងតែងមុជក្រោមបន្ទះទ្វីបក្រានីតនៅតំបន់ **Subduction Zone**។

## ២. ក្បួនគ្រឹះ និងយន្តការចលនាបន្ទះតិចតូនិច
1. **សមាសភាព និងដង់ស៊ីតេសំបកផែនដី៖**
   - **បន្ទះមហាសមុទ្រ (Oceanic Crust — Basalt):** ស្តើង ($5\\text{–}10\\text{ km}$) ប៉ុន្តែ **ដង់ស៊ីតេធ្ងន់** ($\\rho \\approx 3.0\\text{ g/cm}^3$)។
   - **បន្ទះទ្វីប (Continental Crust — Granite):** ក្រាស់ ($30\\text{–}70\\text{ km}$) ប៉ុន្តែ **ដង់ស៊ីតេស្រាល** ($\\rho \\approx 2.7\\text{ g/cm}^3$)។
2. **ព្រំដែនបន្ទះទាំង ៣ (Plate Boundaries):**
   - **ព្រំដែនឃ្លាតគ្នា (Divergent):** ម៉ាក់ម៉ាងើបឡើងបង្កើត **ជួរភ្នំកណ្តាលមហាសមុទ្រ** (ឧ. Mid-Atlantic Ridge, សមុទ្រក្រហម)។
   - **ព្រំដែនបុកគ្នា (Convergent):**
     - *មហាសមុទ្រ + ទ្វីប ឬ មហាសមុទ្រ + មហាសមុទ្រ:* បន្ទះធ្ងន់មុជចុះក្រោម (**Subduction**) បង្កើត **រណ្តៅសមុទ្រជ្រៅ** (ម៉ារីយ៉ាណា $\\approx 11\\text{ km}$) និង **ក្រវាត់ភ្នំភ្លើង**។
     - *ទ្វីប + ទ្វីប:* ដង់ស៊ីតេស្រាលដូចគ្នា មិនមុជចុះក្រោមទេ — រុញលើកកម្ពស់ជាជួរភ្នំខ្ពស់ (**ភ្នំហិម៉ាឡៃ**)។
   - **ព្រំដែនរអិលកាត់ (Transform):** រអិលប៉ះគ្នាផ្ដេក (ឧ. កំហុស San Andreas) — រញ្ជួយដីខ្លាំង តែ **គ្មានភ្នំភ្លើង**។
3. **ម៉ាស៊ីនជំរុញ (Driving Engines):** កម្លាំងទាញចុះពីបន្ទះត្រជាក់ (**Slab Pull** — ធំបំផុត) + **Ridge Push** + ចរន្តកុងវ៉ិចស្យុងក្នុងអាស្ទេណូស្វែ ($2\\text{–}10\\text{ cm/ឆ្នាំ}$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ប្រសិនបើបន្ទះតិចតូនិចរំកិលល្បឿន $5\\text{ cm/ឆ្នាំ}$, ក្នុង $1\\text{ លានឆ្នាំ}$ វាផ្លាស់ទី $5\\text{ cm} \\times 10^6 = 50\\text{ km}$។
- **Medium:** ហេតុអ្វីក្រវាត់ភ្លើងប៉ាស៊ីហ្វិក (Ring of Fire) មានភ្នំភ្លើង និងរញ្ជួយដីជ្រៅ? ព្រោះបន្ទះប៉ាស៊ីហ្វិករងការរុញមុជចូលក្រោម (**Subduction**) ជុំវិញគែមមហាសមុទ្រ រំលាយថ្មបញ្ចេញម៉ាក់ម៉ាសម្បូរទឹកនិងឧស្ម័ន។
- **Advanced:** ការប៉ះទង្គិចទ្វីបឥណ្ឌា និងអឺរ៉ាស៊ីជា Convergent ទ្វីប-ទ្វីប បង្កើតខ្ពង់រាបទីបេ និងជួរភ្នំហិម៉ាឡៃ ដោយសារគ្មានបន្ទះណាមានដង់ស៊ីតេខ្ពស់ល្មមមុជចុះដល់អាវផែនដីជ្រៅ។

## ៤. កំហុសជួបប្រទះញឹកញាប់ (Common Misconceptions)
- **កុំភាន់ច្រឡំ៖** បន្ទះមហាសមុទ្រស្តើងជាង **ប៉ុន្តែធ្ងន់ជាង (ដង់ស៊ីតេខ្ពស់ជាង)** បន្ទះទ្វីប — ដូច្នេះបន្ទះមហាសមុទ្រតែងមុជក្រោមបន្ទះទ្វីបជានិច្ច មិនមែនដោយសារកម្រាស់ទេ។

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ទោះកម្ពុជាស្ថិតនៅកណ្តាលផ្ទាំងស៊ុនដា (Sunda Plate) ឆ្ងាយពីតំបន់ Subduction ក៏ដោយ ការតាមដានរលករញ្ជួយដីនិងព្យុះស៊ូណាមីនៅតំបន់សមុទ្រចិនខាងត្បូង-អាស៊ីអាគ្នេយ៍មានសារៈសំខាន់សម្រាប់ការព្រមានគ្រោះធម្មជាតិ។`,
    body_en: `## Physical Geology & Lithospheric Plate Tectonics (MoEYS G10 Ch. 1)
Explains basalt vs granite crust density, divergent/convergent/transform boundary landforms, slab pull & mantle convection, and Southeast Asia Sunda Plate context.`,
  },
  {
    id: "les-g10-earth-02",
    grade: 10,
    sort_order: 2,
    title_km: "រចនាសម្ព័ន្ធភូគព្ភសាស្ត្រ ៖ ផ្នត់ និងកំហុស (Folds & Faults)",
    title_en: "Geological Structures: Anticlines, Synclines & Faults",
    summary_km: "កម្លាំងតានតឹង សង្កត់ និងកាត់; ផ្នត់អង់ទីគ្លីណាល់-ស៊ីងគ្លីណាល់; កំហុសធម្មតា ច្រាស និងរអិលកាត់",
    summary_en: "Compressional folds (anticline oil traps vs synclines) and brittle fault mechanics (normal, reverse/thrust, strike-slip)",
    xp_reward: 42,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g10-earth-02" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ១)
- បែងចែកកម្លាំងតិចតូនិច ៣ ប្រភេទ (**សង្កត់ Compression, ទាញទ្រុឌ Tension, កាត់ផ្ដេក Shear**) និងឥទ្ធិពលលើការខូចទ្រង់ទ្រាយថ្ម។
- កំណត់ប្រភេទ **ផ្នត់ (Anticline vs Syncline)** និង **កំហុស (Normal, Reverse, Strike-slip)** ព្រមទាំងអត្ថប្រយោជន៍ក្នុងការរកប្រេងកាត។

## ២. ក្បួនគ្រឹះ៖ ខូចទ្រង់ទ្រាយទន់ vs បាក់ស្រួយ
1. **ផ្នត់ (Ductile Folds — ថ្មក្តៅជ្រៅ ទទួលសង្កត់យឺតៗ):**
   - **អង់ទីគ្លីណាល់ (Anticline — រាង A ប៉ោងឡើង):** ស្រទាប់ **ចាស់ជាងគេស្ថិតនៅស្នូលកណ្តាល**! សំខាន់ណាស់ក្នុងឧស្សាហកម្មប្រេងកាត ព្រោះប្រេង និងឧស្ម័នស្រាលអណ្តែតទៅប្រមូលផ្តុំក្រោម **ដំបូលថ្មឥតជ្រាប** នៃអង់ទីគ្លីណាល់។
   - **ស៊ីងគ្លីណាល់ (Syncline — រាងស្នូក S ទ្រុឌចុះ):** ស្រទាប់ **ថ្មីជាងគេស្ថិតនៅកណ្តាល** ជារឿយៗក្លាយជាអាងស្តុកទឹកក្រោមដី។
2. **កំហុស (Brittle Faults — ថ្មរឹងត្រជាក់ជិតផ្ទៃដី បាក់រអិលតាមប្លង់បាក់):**
   - **កំហុសធម្មតា (Normal Fault):** កើតពី **កម្លាំងទាញញែក (Tension)** នៅព្រំដែនឃ្លាតគ្នា $\\implies$ ផ្នែកព្យួរ (**Hanging Wall**) **ធ្លាក់ចុះក្រោម** (បង្កើតជ្រលង Rift ឬ Grabens ដូចនៅឈូងសមុទ្រថៃ)។
   - **កំហុសច្រាស (Reverse / Thrust Fault):** កើតពី **កម្លាំងសង្កត់ (Compression)** នៅព្រំដែនបុកគ្នា $\\implies$ **Hanging Wall រុញឡើងលើ** (បង្កើតជួរភ្នំ)។
   - **កំហុសរអិលកាត់ (Strike-Slip Fault):** កើតពី **កម្លាំងកាត់ផ្ដេក (Shear)** រអិលឆ្វេង-ស្តាំ (ឧ. San Andreas Fault)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ថ្មពត់កោងរលកនៅតំបន់ក្តៅជ្រៅជា **ផ្នត់**; ថ្មប្រេះបាក់ដាច់ផ្លាស់ទីភ្លាមៗបង្ករញ្ជួយដីជា **កំហុស**។
- **Medium:** ក្រុមហ៊ុនរុករកប្រេងជួបស្រទាប់ថ្មប៉ោងឡើងលើ (**Anticline**), ប្រេង និងឧស្ម័នស្ថិតនៅចំណុចកំពូលលើទឹកប្រៃ ក្រោមដំបូលថ្មឥតជ្រាប (Caprock)។
- **Advanced:** ប្រសិនបើវិស្វករភូគព្ភសាស្ត្រឃើញស្រទាប់ថ្មភក់ចាស់នៅ Hanging Wall ស្ថិត **ពីលើ** ស្រទាប់ថ្មថ្មីនៃ Footwall នោះវាជា **កំហុសច្រាស (Reverse Fault)** កើតពីកម្លាំងសង្កត់ផ្តេក។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំច្រឡំ **កំហុសធម្មតា (ទាញញែក -> ពង្រីកដី)** ជាមួយ **កំហុសច្រាស (សង្កត់ -> បង្រួមដី)**។

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ការស្ទង់មើល **អង់ទីគ្លីណាល់** និងជ្រលងកំហុស Graben គឺជាជំហានដំបូងក្នុងការរុករកអាងប្រេងកាតនៅតំបន់ **អប្សរា (Block A)** ឈូងសមុទ្រកម្ពុជា និងការសិក្សាសុវត្ថិភាពគ្រឹះទំនប់វារីអគ្គិសនី។`,
    body_en: `## Geological Folds & Faults (MoEYS G10 Ch. 1)
Connects compressional, tensional, and shear stresses to anticlines (hydrocarbon traps), synclines, normal grabens, reverse thrusts, and strike-slip faults.`,
  },
  {
    id: "les-g10-earth-03",
    grade: 10,
    sort_order: 9,
    title_km: "ធារាសាស្ត្រ ជលសាស្រ្តទឹកក្រោមដី និងបញ្ហាអាសេនិច",
    title_en: "Hydrogeology, Aquifers & Mekong Arsenic Mitigation",
    summary_km: "ភាពផុយ ភាពជ្រាបទឹក ស្រទាប់ផ្ទុកទឹក Unconfined/Confined ការស្រូបទឹកហួសហេតុ និងការបន្សុទ្ធជាតិអាសេនិច",
    summary_en: "Porosity vs permeability, water table & confined artesian wells, drawdown cones, and Cambodian alluvial arsenic testing",
    xp_reward: 44,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g10-earth-03" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ៣)
- បែងចែកភាពខុសគ្នារវាង **ភាពផុយ (Porosity)** និង **ភាពជ្រាបទឹក (Permeability)** របស់ដី និងថ្ម។
- វិភាគរចនាសម្ព័ន្ធ **ស្រទាប់ផ្ទុកទឹកបើក (Unconfined)** vs **ស្រទាប់ផ្ទុកទឹកបិទជិត (Confined Artesian Aquifer)** និងវិធានការសុវត្ថិភាពប្រឆាំង **អាសេនិច ($As$)** នៅកម្ពុជា។

## ២. ក្បួនគ្រឹះជលសាស្ត្រទឹកក្រោមដី
1. **ភាពផុយ ($n$) vs ភាពជ្រាបទឹក ($k$)៖**
   - **ភាពផុយ (Porosity):** ភាគរយនៃប្រហោងទំនេរក្នុងថ្ម ($n = V_{\\text{void}}/V_{\\text{total}}$)។
   - **ភាពជ្រាបទឹក (Permeability):** សមត្ថភាពភ្ជាប់ប្រហោងឱ្យទឹកហូរឆ្លងកាត់ (ខ្សាច់-ក្រួសជ្រាបខ្លាំង = **Aquifer**; ដីឥដ្ឋផុយតែប្រហោងតូចជ្រាបទាបបំផុត = **Aquitard** ឬស្រទាប់ទប់ទឹក)។
2. **ប្រភេទស្រទាប់ផ្ទុកទឹក (Aquifers):**
   - **ស្រទាប់បើក (Unconfined Aquifer):** ទឹកភ្លៀងជ្រាបត្រង់ពីលើ កម្រិតទឹកខាងលើហៅ **Water Table** (ងាយរងការបំពុលពីផ្ទៃដី)។
   - **ស្រទាប់បិទជិត (Confined Aquifer):** ស្ថិតនៅចន្លោះស្រទាប់ដីឥដ្ឋឥតជ្រាប ២ ជាន់ — មាន **សម្ពាធធម្មជាតិ** ដែលអាចបាញ់ទឹកឡើងខ្ពស់ដោយខ្លួនឯងពេលខួងអណ្តូង (**Artesian Well**)។
3. **បញ្ហាជាតិអាសេនិច ($As$) តាមដងទន្លេមេគង្គកម្ពុជា៖**
   - ដីល្បាប់ Holocene នៅខេត្ត **កណ្តាល ព្រៃវែង កំពង់ចាម ត្បូងឃ្មុំ** ផ្ទុករ៉ែដែកអុកស៊ីតភ្ជាប់អាសេនិចធម្មជាតិ។ នៅជម្រៅ $20\\text{–}70\\text{ m}$ ដែលគ្មានអុកស៊ីសែន បាក់តេរីដុតបំផ្លាញសារធាតុសរីរាង្គបញ្ចេញ **អាសេនិចរលាយចូលទឹកអណ្តូងស្នប់** (ស្តង់ដារ WHO $\\le 10\\,\\mu\\text{g/L}$, ស្តង់ដារជាតិកម្ពុជា $\\le 50\\,\\mu\\text{g/L}$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ដីខ្សាច់ក្រួសល្អសម្រាប់ជីកអណ្តូងទឹក (Aquifer) ព្រោះមានទាំងភាពផុយ និងភាពជ្រាបទឹកខ្ពស់; ដីឥដ្ឋធ្វើជាស្រទាប់បាតទប់ទឹកមិនឱ្យលេចជ្រាប។
- **Medium:** ការបូមទឹកលើសកម្រិតលឿនជាងទឹកភ្លៀងជ្រាបបំពេញវិញ បង្កើតជា **កោណធ្លាក់ចុះ (Cone of Depression)** ធ្វើឱ្យអណ្តូងជិតខាងរីងស្ងួត ឬជ្រាបទឹកប្រៃនៅតំបន់ឆ្នេរ។
- **Advanced:** ហេតុអ្វីការ **ដាំទឹក** មិនអាចកម្ចាត់ជាតិអាសេនិចទេ? ព្រោះអាសេនិចជាធាតុគីមីមិនហើរ ($\\text{As}$) — ការដាំទឹកធ្វើឱ្យទឹកហើរអស់ខ្លះ បែរជា **បង្កើនកំហាប់អាសេនិចកាន់តែខ្ពស់**! ត្រូវប្រើអាងចម្រោះខ្សាច់-ដែក (Kanchan/BioSand) ឬប្រភពទឹកលើផ្ទៃដីដែលចម្រោះស្អាត។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំគិតថា **ដាំទឹកពុះ** សម្លាប់មេរោគហើយនឹងដកជាតិពុល **អាសេនិច ($As$)** ចេញដែរ — ដាំទឹកមិនអាចយកលោហៈធ្ងន់ចេញបានទេ!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ការលាបពណ៌សម្គាល់ក្បាលអណ្តូងស្នប់នៅតំបន់មេគង្គ និងការប្រើប្រព័ន្ធចម្រោះទឹកសហគមន៍ដើម្បីបង្ការជំងឺស្បែក និងមហារីកពីអាសេនិច។`,
    body_en: `## Hydrogeology, Aquifers & Mekong Arsenic (MoEYS G10 Ch. 3)
Compares porosity vs permeability, confined artesian vs unconfined aquifers, pumping drawdown cones, and why boiling fails to remove toxic arsenic ($As$) in Mekong tube wells.`,
  },
  {
    id: "les-g10-earth-04",
    grade: 10,
    sort_order: 14,
    title_km: "ប្រព័ន្ធអាកាសធាតុកម្ពុជា ៖ ខ្យល់មូសុងនិរតី ឦសាន ITCZ និង ENSO",
    title_en: "Cambodia Monsoon Climatology, ITCZ & El Niño",
    summary_km: "ភាពខុសគ្នាកម្តៅដី-សមុទ្រ ITCZ ខ្យល់មូសុងនិរតីរដូវវស្សា មូសុងឦសានរដូវប្រាំង និងផលប៉ះពាល់ El Niño",
    summary_en: "Land-sea differential heating, Intertropical Convergence Zone (ITCZ), SW wet (>80% rain) vs NE dry monsoons, and ENSO droughts",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g10-earth-04" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ៤)
- ពន្យល់យន្តការរូបវន្តដែលបង្កើត **ខ្យល់មូសុងនិរតី (រដូវវស្សា)** និង **ខ្យល់មូសុងឦសាន (រដូវប្រាំង)** នៅកម្ពុជា។
- វិភាគឥទ្ធិពលនៃជួរជួបគ្នាត្រូពិច (**ITCZ**) ជួរភ្នំក្រវាញ (Rain Shadow) និងបាតុភូត **El Niño / La Niña** លើកសិកម្មស្រូវ។

## ២. ក្បួនគ្រឹះយន្តការខ្យល់មូសុងកម្ពុជា
1. **គោលការណ៍កម្តៅខុសគ្នា (ដី vs មហាសមុទ្រ):** ដីឡើងក្តៅលឿន និងចុះត្រជាក់លឿនជាងទឹកសមុទ្រ — ដូច្នេះសម្ពាធអាកាសប្រែប្រួលតាមរដូវ។ ខ្យល់តែងបក់ពីតំបន់ **សម្ពាធខ្ពស់ (H)** ទៅ **សម្ពាធទាប (L)**។
2. **ខ្យល់មូសុងនិរតី (ឧសភា – តុលា | រដូវវស្សា):**
   - ផ្ទៃដីអាស៊ីក្តៅខ្លាំងបង្កើត **សម្ពាធទាប ($L$)**; មហាសមុទ្រឥណ្ឌា និងឈូងសមុទ្រថៃមានសម្ពាធខ្ពស់ជាង។
   - ខ្យល់បក់ពី **និរតី (SW)** នាំសំណើមពេញបរិបូរណ៍ និងការផ្លាស់ទីឡើងជើងនៃ **ITCZ** ផ្តល់ទឹកភ្លៀងជាង **$80\\%$** នៃទឹកភ្លៀងប្រចាំឆ្នាំ!
3. **ខ្យល់មូសុងឦសាន (វិច្ឆិកា – មេសា | រដូវប្រាំង):**
   - ទ្វីបអាស៊ីខាងជើង (ស៊ីបេរី-ចិន) ចុះត្រជាក់ខ្លាំងបង្កើត **សម្ពាធខ្ពស់ ($H$)**។
   - ខ្យល់ស្ងួតត្រជាក់បក់ពី **ឦសាន (NE)** ចុះមកតំបន់សម្ពាធទាបក្បែរអេក្វាទ័រ $\\implies$ មេឃស្រឡះ គ្មានភ្លៀង។
4. **ឥទ្ធិពលទីតាំងភ្នំ (Orographic Lift & Rain Shadow):** ខ្យល់សើម SW ប៉ះជួរភ្នំក្រវាញ-ដំរី ធ្វើឱ្យខេត្តកោះកុង-ព្រះសីហនុមានភ្លៀងធ្លាក់ច្រើនជាង $3,000\\text{ mm/ឆ្នាំ}$ ចំណែកតំបន់ខាងក្រោយភ្នំ (កំពង់ស្ពឺ-ភ្នំពេញ) ស្ងួតជាង ($1,300\\text{–}1,400\\text{ mm}$ — Rain Shadow)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** កម្ពុជាមានអាកាសធាតុត្រូពិចមូសុង ២ រដូវច្បាស់៖ វស្សា (មូសុងនិរតី) និងប្រាំង (មូសុងឦសាន)។
- **Medium:** ហេតុអ្វីខេត្តកោះកុងទទួលទឹកភ្លៀងស្ទើរទ្វេដងនៃខេត្តកំពង់ស្ពឺ? ព្រោះខ្យល់មូសុងនិរតីត្រូវបង្ខំងើបឡើងឆ្លង **ជួរភ្នំក្រវាញ** ទម្លាក់ភ្លៀងនៅភាគខាងលិចភ្នំ មុនពេលឆ្លងទៅខាងកើត។
- **Advanced (ENSO El Niño vs La Niña):** ក្នុងឆ្នាំ **El Niño** ទឹកសមុទ្រប៉ាស៊ីហ្វិកកណ្តាលក្តៅខុសប្រក្រតី ធ្វើឱ្យប្រព័ន្ធពពកភ្លៀងផ្លាស់ទីចេញពីអាស៊ីអាគ្នេយ៍ $\\implies$ កម្ពុជាប្រឈម **រាំងស្ងួត ក្តៅហួតហែង និងមូសុងមកយឺត**; ផ្ទុយទៅវិញ **La Niña** នាំភ្លៀងធ្លាក់ខ្លាំង និងគ្រោះទឹកជំនន់។

## ៤. កំហុសជួបប្រទះញឹកញាប់
- កុំច្រឡំថា **មូសុង** មានន័យថា "ភ្លៀងព្យុះ" — តាមពិត "មូសុង" (Monsoon) គឺជា **ការប្តូរទិសដៅខ្យល់តាមរដូវ** (រដូវវស្សាបក់ពីនិរតីសើម រដូវប្រាំងបក់ពីឦសានស្ងួត)។

## ៥. ការអនុវត្តក្នុងជីវិតពិត
កសិករខ្មែររៀបចំប្រតិទិនដាំដុះស្រូវវស្សា និងការប្រកាសព្យាករណ៍អាកាសធាតុមុនរដូវ El Niño ដើម្បីត្រៀមស្រះស្តុកទឹកកសិកម្ម។`,
    body_en: `## Cambodia Monsoon Climatology, ITCZ & ENSO (MoEYS G10 Ch. 4)
Analyses seasonal thermal reversal driving wet SW and dry NE monsoons, Cardamom Mountain rain shadows, and El Niño drought / La Niña flood cycles.`,
  },
  {
    id: "les-g10-earth-05",
    grade: 10,
    sort_order: 6,
    title_km: "ភូគព្ភប្រវត្តិ ផូស៊ីលណែនាំ និងអាយុកាលវិទ្យុសកម្ម",
    title_en: "Geologic Time Scale, Index Fossils & Radiometric Dating",
    summary_km: "ច្បាប់ជាន់លើ ស្រទាប់កាត់កាត់ ផូស៊ីលណែនាំ (Trilobite/Ammonite) មហាយុគភូមិសាស្ត្រ និងរូបមន្តពាក់កណ្តាលជីវិត",
    summary_en: "Stratigraphic principles (superposition, cross-cutting), index fossils, Paleozoic/Mesozoic/Cenozoic eras, and C-14/U-238 decay",
    xp_reward: 44,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.earth,
    quiz: { id: "quiz-g10-earth-05" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូក ២)
- អនុវត្តគោលការណ៍កំណត់ **អាយុកាលធៀប (Relative Age):** ច្បាប់ជាន់លើ, ច្បាប់កាត់ឆ្លង, និងផូស៊ីលណែនាំ។
- គណនា **អាយុកាលដាច់ខាត (Absolute Age)** ដោយប្រើពាក់កណ្តាលជីវិត ($T_{1/2}$) នៃអ៊ីសូតូបវិទ្យុសកម្ម ($^{14}\\text{C}$ និង $^{238}\\text{U}$/$^{40}\\text{K}$)។

## ២. ក្បួនគ្រឹះភូគព្ភប្រវត្តិ (Relative & Absolute Dating)
1. **អាយុកាលធៀប (Relative Chronology):**
   - **ច្បាប់ជាន់លើ (Superposition):** ក្នុងស្រទាប់ថ្មកម្ទេចកំណដែលមិនក្រឡាប់ ថ្មខាងក្រោម **ចាស់ជាង** ថ្មខាងលើ។
   - **ច្បាប់កាត់ឆ្លង (Cross-Cutting):** សរសៃម៉ាក់ម៉ា (Dyke) ឬប្លង់កំហុសដែលកាត់ស្រទាប់ថ្មណាមួយ ត្រូវតែ **ថ្មីជាង (ក្មេងជាង)** ស្រទាប់ថ្មទាំងនោះ!
   - **ផូស៊ីលណែនាំ (Index Fossils):** រស់នៅ **រយៈពេលខ្លី** តែរាយ **ទូលំទូលាយពេញពិភពលោក** (ឧ. Trilobite សម័យ Paleozoic, Ammonite សម័យ Mesozoic) ជួយផ្គូផ្គងអាយុស្រទាប់ថ្មឆ្លងទ្វីប។
2. **អាយុកាលដាច់ខាតតាមវិទ្យុសកម្ម (Radiometric Half-Life):**
   $$N(t) = N_0 \\left(\\frac{1}{2}\\right)^n \\qquad t = n \\times T_{1/2}$$
   - **កាបូន-១៤ ($^{14}\\text{C} \\rightarrow {}^{14}\\text{N}$):** $T_{1/2} = 5,730\\text{ ឆ្នាំ}$ — ប្រើបានចំពោះ **សំណល់សរីរាង្គ** (ឆ្អឹង ឈើ ធ្យូង) អាយុក្រោម $\\approx 50,000\\text{ ឆ្នាំ}$!
   - **ប៉ូតាស្យូម-៤០ ($^{40}\\text{K}$) ឬ អ៊ុយរ៉ាញ៉ូម-២៣៨ ($^{238}\\text{U}$):** ប្រើវាស់អាយុ **ថ្មភ្នំភ្លើង និងសិលាបុរាណ** រាប់លានទៅពាន់លានឆ្នាំ (អាយុផែនដី $\\approx 4.54\\text{ ពាន់លានឆ្នាំ}$)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ធ្យូងបុរាណមួយនៅសល់ $^{14}\\text{C}$ ចំនួន $25\\% = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2$ នៃតម្លៃដើម $\\implies n = 2$ ដង $T_{1/2} \\implies t = 2 \\times 5,730 = 11,460\\text{ ឆ្នាំ}$។
- **Medium:** ការវិភាគល្អាងស្ពាន (ខេត្តបាត់ដំបង) និងប្រាសាទសម័យមុនអង្គរប្រើ $^{14}\\text{C}$ លើធ្យូងនិងសំណល់ឆ្អឹង មិនអាចប្រើ $^{14}\\text{C}$ វាស់អាយុដាយណូស័រ ($66\\text{ លានឆ្នាំ}$) បានទេ ព្រោះ $^{14}\\text{C}$ រលាយអស់ស្ទើរតែសូន្យ!
- **Advanced:** ប្រសិនបើស្រទាប់ A នៅក្រោម B, B នៅក្រោម C, ហើយសរសៃម៉ាក់ម៉ា D កាត់ A និង B តែ **ត្រូវស្រទាប់ C គ្របលើមិនបែក** នោះលំដាប់ពីចាស់ទៅថ្មីគឺ **$A \\rightarrow B \\rightarrow D \\rightarrow C$**!

## ៤. កំហុសជួបប្រទះញឹកញាប់
- ក្រោយ $2$ ពាក់កណ្តាលជីវិត ($2 T_{1/2}$) **មិនមែនរលាយអស់ $100\\%$** ទេ — វានៅសល់ $\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$ ($25\\%$) ហើយកូនវិទ្យុសកម្មមាន $75\\%$!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
ការកំណត់អាយុថ្មកំបោរ និងធ្យូងបុរាណនៅកម្ពុជា (ល្អាងស្ពាន អង្គរបុរី) និងការស្វែងរកស្រទាប់ថ្មអាយុ Mesozoic-Cenozoic ដែលផ្ទុកប្រេងកាត និងធ្យូងថ្ម។`,
    body_en: `## Geologic Time, Superposition & Radiometric Dating (MoEYS G10 Ch. 2)
Applies relative dating laws (superposition, cross-cutting, index fossils) alongside $N = N_0 (1/2)^n$ radiometric half-life calculations and C-14 age ceiling.`,
  },

  // ============================================================================
  // ADDITIONAL OFFICIAL MOEYS NATIONAL CURRICULUM LESSONS (GRADE 10 COMPREHENSIVE)
  // ============================================================================

  {
    id: "les-g10-math-06",
    grade: 10,
    sort_order: 6,
    title_km: "សំណុំ និងប្រមាណវិធីលើសំណុំ",
    title_en: "Sets & Operations on Sets (Union, Intersection)",
    summary_km: "និយមន័យសំណុំ ប្រមាណវិធីប្រជុំ (A ∪ B) ប្រសព្វ (A ∩ B) ផលដក និងដ្យាក្រាមវ៉ែន (Venn)",
    summary_en: "Set theory fundamentals, union, intersection, set differences, complements, and Venn diagram analysis",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## ប្រមាណវិធីលើសំណុំ\n- **ប្រជុំ (Union) ៖** $A \\cup B = \\{x \\mid x \\in A \\text{ ឬ } x \\in B\\}$\n- **ប្រសព្វ (Intersection) ៖** $A \\cap B = \\{x \\mid x \\in A \\text{ និង } x \\in B\\}$\n- **រូបមន្តកាឌីណាល់ ៖** $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$",
    body_en: "## Set Theory\nCore set operations including union, intersection, and cardinal set inclusion-exclusion principles.",
  },

  {
    id: "les-g10-math-07",
    grade: 10,
    sort_order: 7,
    title_km: "ទម្រង់កាណូនិច កំពូល និងអ័ក្សឆ្លុះនៃប៉ារ៉ាបូល",
    title_en: "Canonical Form & Parabola Geometry",
    summary_km: "ទម្រង់កាណូនិច y = a(x - α)² + β កំពូល S(α, β) អ័ក្សឆ្លុះ x = α និងការសង់ក្រាបប៉ារ៉ាបូល",
    summary_en: "Canonical vertex form y = a(x - α)² + β, parabola orientation, symmetry axis x = α, and vertex coordinates",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-07" },
    body_km: "## ទម្រង់កាណូនិចនៃអនុគមន៍ដឺក្រេទី ២\n$$y = ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a}$$\n- កំពូលប៉ារ៉ាបូល ៖ $S\\left(-\\frac{b}{2a}, -\\frac{\\Delta}{4a}\\right)$\n- អ័ក្សឆ្លុះ ៖ $x = -\\frac{b}{2a}$\n- $a > 0 \\implies$ ប៉ារ៉ាបូលបែរភាពប៉ោងឡើងលើ (កំពូលជាចំណុចអប្បបរមា)\n- $a < 0 \\implies$ ប៉ារ៉ាបូលបែរភាពប៉ោងចុះក្រោម (កំពូលជាចំណុចអតិបរមា)",
    body_en: "## Parabola Characteristics\nVertex formula S(-b/2a, -Δ/4a), axis of symmetry x = -b/2a, and concavity orientation governed by leading coefficient a.",
  },

  {
    id: "les-g10-phys-06",
    grade: 10,
    sort_order: 3,
    title_km: "ការធ្លាក់សេរី ក្រាហ្វ (v-t) និងសមីការគ្មានពេល (v² - v₀² = 2ad)",
    title_en: "Free Fall, Velocity-Time Graphs & Time-Independent Kinematics",
    summary_km: "MoEYS មេរៀនទី ១ ៖ ការធ្លាក់សេរី g ≈ 9.8 m/s² សមីការ v² - v₀² = 2ad មេគុណប្រាប់ទិស និងក្រឡាផ្ទៃក្រោមក្រាហ្វ (v-t)",
    summary_en: "Vertical free-fall acceleration g = 9.8 m/s², time-independent v² - v0² = 2ad, and graphical slope/area calculus",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.physics,
    quiz: { id: "quiz-g10-phys-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS មេរៀនទី ១)
- ប្រើសមីការឯករាជ្យពីពេល **$v^2 - v_0^2 = 2ad$** និងដោះស្រាយ **ចលនាធ្លាក់សេរី ($a = g \\approx 9.8\\text{ m/s}^2$)** ក្នុងសុញ្ញាកាស។
- បកស្រាយ **ក្រាហ្វល្បឿនតាមពេល $(v - t)$** ដើម្បីរកសំទុះ (Slope) និងបម្លាស់ទី (Area)។

## ២. រូបមន្តស្នូល (Free Fall & Graph Rules)
1. **សមីការគ្មានពេល $t$:** $$v^2 - v_0^2 = 2a(x - x_0) = 2ad$$
2. **ចលនាធ្លាក់សេរី ($v_0 = 0$, $a = g \\approx 9.8\\text{ m/s}^2$ ឬ $10\\text{ m/s}^2$)៖**
   - ល្បឿនធ្លាក់៖ $v = g t$
   - កម្ពស់ធ្លាក់៖ $h = \\frac{1}{2}gt^2$
   - ទំនាក់ទំនងផ្ទាល់៖ $v = \\sqrt{2gh}$
   - ពេលបោះត្រង់ឡើងលើ ($a = -g$)៖ នៅកំពូលខ្ពស់បំផុត **$v = 0$** (ប៉ុន្តែសំទុះនៅតែ **$a = -g \\neq 0$**!) និង $h_{\\max} = \\frac{v_0^2}{2g}$។
3. **ការអានក្រាហ្វ $(v - t)$៖**
   - **មេគុណប្រាប់ទិស (Slope)** $= \\frac{\\Delta v}{\\Delta t} = a$ (សំទុះ)។
   - **ក្រឡាផ្ទៃក្រោមក្រាហ្វ (Area)** $= \\Delta x$ (បម្លាស់ទី)។

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** ទម្លាក់គ្រាប់ដែកពីស្ងៀមរយៈពេល $2\\text{ s}$ ($g = 10\\text{ m/s}^2$) → $v = 20\\text{ m/s}$, ធ្លាក់បាន $h = \\frac{1}{2}(10)(2^2) = 20\\text{ m}$។
- **Medium:** បោះបាល់ត្រង់ឡើងលើដោយ $v_0 = 30\\text{ m/s}$ ($g = 10$) → ឡើងដល់កំពូលក្នុង $t = 30/10 = 3\\text{ s}$, កម្ពស់អតិបរមា $h_{\\max} = \\frac{30^2}{2(10)} = 45\\text{ m}$។
- **Advanced (Graph Trap):** ក្នុងក្រាហ្វ $v(t)$ កើនត្រង់ពី $0 \\rightarrow 12\\text{ m/s}$ ក្នុង $0 \\rightarrow 4\\text{ s}$ រួចថេរ $12\\text{ m/s}$ រហូត $10\\text{ s}$ → $d = \\frac{1}{2}(4)(12) + (6)(12) = 24 + 72 = 96\\text{ m}$។

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **គិតថានៅកំពូលខ្ពស់បំផុតនៃការបោះឡើងលើ សំទុះ $a = 0$:** ខុស! ល្បឿន $v = 0$ តែទំនាញផែនដីនៅតែទាញចុះ ដូច្នេះ $a = g \\approx 9.8\\text{ m/s}^2$ ចុះក្រោមជានិច្ច!

## ៥. ការអនុវត្តក្នុងជីវិតពិត
វិភាគទិន្នន័យ GPS/Blackbox រថយន្តតាមក្រាហ្វល្បឿន-ពេល និងគណនាឆត្រយោង។`,
    body_en: `## Free Fall & Graphical Kinematics (MoEYS Ch. 1)
Connects v² - v0² = 2ad, non-zero gravitational acceleration at peak height, and slope/area interpretation of velocity-time plots.`,
  },

  {
    id: "les-g10-chem-06",
    grade: 10,
    sort_order: 2,
    title_km: "ការរៀបចំអេឡិចត្រុងក្នុងស្រទាប់ s, p, d, f (Aufbau, Pauli, Hund)",
    title_en: "Electron Configurations in Subshells s, p, d, f",
    summary_km: "MoEYS មេរៀនទី ១ ៖ លំដាប់ថាមពល Aufbau 4s < 3d ច្បាប់ Pauli ច្បាប់ Hund និងករណីពិសេស Cr (Z=24), Cu (Z=29)",
    summary_en: "Aufbau energy ordering (4s before 3d), Pauli exclusion pairs, Hund's maximum spin rule, and Cr/Cu half-full anomalies",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.chemistry,
    quiz: { id: "quiz-g10-chem-06" },
    body_km: `## ១. គោលបំណងមេរៀន (Learning Objectives — MoEYS ជំពូកទី ១)
- សរសេរ **កម្រងអេឡិចត្រុង ($1s, 2s, 2p, 3s, 3p, 4s, 3d \\dots$)** ដោយប្រើគោលការណ៍ **Aufbau, Pauli, Hund**។
- បកស្រាយករណីពិសេស **$\\text{Cr}\\ (Z=24)$** និង **$\\text{Cu}\\ (Z=29)$** ព្រមទាំងកំណត់ចំនួនអេឡិចត្រុងទោល (សេរី)។

## ២. ក្បួនគ្រឹះទាំង ៣ នៃការបំពេញអ័រប៊ីតាល់
1. **គោលការណ៍ Aufbau (ថាមពលទាប $\\rightarrow$ ខ្ពស់):**
   $$1s < 2s < 2p < 3s < 3p < \\mathbf{4s} < \\mathbf{3d} < 4p < 5s \\dots$$
   - សមត្ថភាពអតិបរមា៖ $s \\le 2e^-$, $p \\le 6e^-$, $d \\le 10e^-$, $f \\le 14e^-$។
2. **ច្បាប់ Pauli Exclusion:** ប្រអប់អ័រប៊ីតាល់ $1$ ផ្ទុកអេឡិចត្រុងអតិបរមា **$2$** ដែលមានទិសដៅស្ពីនផ្ទុយគ្នា ($\\uparrow\\downarrow$)។
3. **ច្បាប់ Hund:** ក្នុងស្រទាប់រងស្មើថាមពល ($p, d, f$) ត្រូវដាក់អេឡិចត្រុងទោលម្នាក់ $1$ ($\\uparrow\\ \\uparrow\\ \\uparrow$) ពេញគ្រប់ប្រអប់សិន មុននឹងចាប់គូ!

## ៣. ឧទាហរណ៍ពីងាយទៅកម្រិតខ្ពស់ (Basic → Medium → Advanced)
- **Basic:** អាតូម $^{11}\\text{Na}$៖ $1s^2 2s^2 2p^6 3s^1$ (ស្រទាប់ក្រៅមាន $1e^-$ វ៉ាឡង់)។
- **Medium:** $^{20}\\text{Ca}$៖ បំពេញ **$4s^2$** មុន $3d$ $\\implies 1s^2 2s^2 2p^6 3s^2 3p^6 4s^2$ (មិនមែន $3d^2$ ទេ!)។
- **Advanced (Stability Exceptions):** $\\text{Cr}\\ (Z=24) = [\\text{Ar}] 3d^5 4s^1$ (មិនមែន $3d^4 4s^2$) និង $\\text{Cu}\\ (Z=29) = [\\text{Ar}] 3d^{10} 4s^1$ ព្រោះស្រទាប់រង $d$ កន្លះឆ្អែត ($d^5$) និងឆ្អែតពេញ ($d^{10}$) មានស្ថិរភាពខ្ពស់!

## ៤. កំហុសឧស្សាហ៍ជួប (Common Pitfalls)
- **ពេលអ៊ីយ៉ុងកម្មលោហៈឆ្លង (ដក $e^-$)៖** ទោះបំពេញ $4s$ មុនក៏ដោយ ពេលបង្កើតកាចុង ($\\text{Fe}^{2+}, \\text{Cu}^{2+}$) ត្រូវដក $e^-$ ចេញពី **$4s$** មុន $3d$ ជានិច្ច!

## ៥. ការអនុវត្តក្នុងវិទ្យាសាស្ត្រសម្ភារៈ
អេឡិចត្រុងទោលក្នុង $3d$ (តាមច្បាប់ Hund) បង្កើតលក្ខណៈម៉ាញេទិចរបស់ដែក ($\\text{Fe}$) និងពណ៌ស្អាតនៃត្បូងប៉ៃលិន (Corundum + Cr/Ti)។`,
    body_en: `## Orbital Electron Configurations (Aufbau, Pauli, Hund)
Applies 4s-before-3d filling, spin pairing, Hund's multiplicity, Cr/Cu exceptions, and 4s-first transition metal ionization.`,
  },

  {
    id: "les-g10-bio-06",
    grade: 10,
    sort_order: 15,
    title_km: "ប្រៀបធៀបមីតូស vs មេយ៉ូស ការរាប់ក្រូម៉ូសូម (2n, DNA) និងតំណពូជ",
    title_en: "Mitosis vs Meiosis Synthesis, Chromosome Counting & Genetics Bridge",
    summary_km: "សំយោគជំពូក ៤ ៖ ប្រៀបធៀបមីតូស និងមេយ៉ូស គណនាចំនួនក្រូម៉ូសូម-ក្រូម៉ាទីត-DNA ក្នុងវដ្តកោសិកា និងច្បាប់ Mendel គ្រឹះ",
    summary_en: "Contrasts mitosis vs meiosis quantitatively across diploid/haploid stages, sister chromatids vs DNA content, and Mendelian alleles",
    xp_reward: 50,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-06" },
    body_km: `## ១. តារាងប្រៀបធៀប មីតូស និង មេយ៉ូស
| លក្ខណៈសម្គាល់ | មីតូស (Mitosis) | មេយ៉ូស (Meiosis) |
| :--- | :--- | :--- |
| **ទីតាំងកើត** | កោសិកាលូតលាស់ (Somatic) | កោសិកាបន្តពូជ (Germline) |
| **ចំនួនបែងចែក** | $1$ ដង | $2$ ដង (I & II) |
| **ចំនួនកោសិកាកូន** | $2$ កោសិកា | $4$ កាម៉ែត |
| **ក្រូម៉ូសូមលទ្ធផល** | $2n$ (ដូចមេបេះបិទ) | $n$ (ពាក់កណ្តាលមេ — អាប្លូអ៊ីត) |
| **Crossing-over** | គ្មាន | មាននៅ **ប្រូផាស I** |

## ២. ល្បិចរាប់ក្រូម៉ូសូម និងក្រូម៉ាទីត ($2n = 8$)
- នៅ **$G_1$:** $8$ ក្រូម៉ូសូមទោល ($8$ ក្រូម៉ាទីត)។
- នៅ **ក្រោយ $S$ / $G_2$ / មេតាផាសមីតូស:** នៅតែ **$8$ ក្រូម៉ូសូម** (ទ្វេ) ប៉ុន្តែមាន **$16$ ក្រូម៉ាទីត**!
- នៅ **អាណាផាសមីតូស:** សង់ត្រូមែបែក មាន **$16$ ក្រូម៉ូសូម** ($16$ ក្រូម៉ាទីត) មុនបែងចែកជា ២ កោសិកា $2n=8$ វិញ។

## ៣. ស្ពានទៅតំណពូជវិទ្យា (Genetics Bridge)
អាលែលជាក់លាក់ ($A/a$) ស្ថិតលើទីតាំង Locus ដូចគ្នានៃ **ក្រូម៉ូសូមអូម៉ូឡូក** — ការបំបែកគូអូម៉ូឡូកក្នុង **អាណាផាស I** បកស្រាយដោយផ្ទាល់នូវ **ច្បាប់បំបែកទី ១ របស់ Mendel**!`,
    body_en: `## Mitosis vs Meiosis & Genetics Bridge
Quantitative chromatid/DNA tracking across G1 → S → Anaphase alongside direct chromosomal proof of Mendel's Law of Segregation.`,
  },

  // ============================================================================
  // EXPANDED GRADE 10 ROADMAP — COMPREHENSIVE NATIONAL MOEYS CURRICULUM
  // Full 6–7 Lessons per Unit for Mastery & Real Calculation Practice
  // ============================================================================

  // --- UNIT 1: SETS & MATHEMATICAL LOGIC EXPANSIONS ---
  {
    id: "les-g10-math-06-p1",
    grade: 10,
    sort_order: 61,
    title_km: "ប្រមាណវិធីលើសំណុំ ៖ ប្រជុំ ប្រសព្វ ផលដក និងបំពេញ",
    title_en: "Operations on Sets: Union, Intersection, Difference & Complement",
    summary_km: "និយមន័យជាក់ស្តែងនៃ A ∪ B, A ∩ B, A \\ B និងសំណុំបំពេញ A' ជាមួយដ្យាក្រាមវ៉ែន",
    summary_en: "Set operations: union, intersection, set difference, and universe complement with Venn diagrams",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## ១. ប្រមាណវិធីគ្រឹះលើសំណុំ\n- **ប្រជុំ (Union) $A \\cup B$ ៖** សំណុំនៃធាតុទាំងអស់ដែលជារបស់ $A$ ឬជារបស់ $B$។\n- **ប្រសព្វ (Intersection) $A \\cap B$ ៖** សំណុំនៃធាតុរួមដែលជារបស់ $A$ ផង និងជារបស់ $B$ ផង។\n- **ផលដក (Difference) $A \\setminus B$ ៖** សំណុំនៃធាតុជារបស់ $A$ តែមិនជារបស់ $B$។\n- **សំណុំបំពេញ (Complement) $A'$ ឬ $C_E A$ ៖** សំណុំនៃធាតុក្នុងសំណុំសកល $E$ ដែលមិនជារបស់ $A$។\n\n## ២. លក្ខណៈដឺម៉កង់ (De Morgan's Laws)\n$$(A \\cup B)' = A' \\cap B', \\quad (A \\cap B)' = A' \\cup B'$$",
    body_en: "## Set Operations\nUnion, intersection, set differences, and complement sets along with De Morgan's fundamental dual laws.",
  },
  {
    id: "les-g10-math-06-p2",
    grade: 10,
    sort_order: 62,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ គណនាចំនួនធាតុក្នុងសំណុំ (Cardinality)",
    title_en: "Practice Lab: Cardinality & Venn Diagram Calculations",
    summary_km: "រូបមន្ត n(A ∪ B) = n(A) + n(B) - n(A ∩ B) និងការដោះស្រាយចំណោទសិស្សជាក់ស្តែង",
    summary_en: "Inclusion-exclusion formula and practical student survey Venn diagram problem solving",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## រូបមន្តកាឌីណាល់ (Cardinality Formulas)\nចំពោះសំណុំកំណត់ពីរ $A$ និង $B$ ៖\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$\nបើ $A \\cap B = \\emptyset$ (សំណុំដាច់គ្នា) នោះ ៖ $n(A \\cup B) = n(A) + n(B)$។\n\n> **លំហាត់គំរូ ៖** ក្នុងថ្នាក់រៀនមួយមានសិស្ស ៤០ នាក់។ សិស្ស ២៥ នាក់ចូលចិត្តគណិតវិទ្យា, ២០ នាក់ចូលចិត្តរូបវិទ្យា, និង ១០ នាក់ចូលចិត្តទាំងពីរមុខ។ តើមានសិស្សប៉ុន្មាននាក់ចូលចិត្តយ៉ាងហោចណាស់មួយមុខ?\n> **ដំណោះស្រាយ ៖**\n> $$n(M \\cup P) = n(M) + n(P) - n(M \\cap P) = 25 + 20 - 10 = 35 \\text{ នាក់}$$",
    body_en: "## Cardinality Practice\nInclusion-exclusion principle applied to two-set word problems and Venn diagram partitioning.",
  },
  {
    id: "les-g10-math-06-p3",
    grade: 10,
    sort_order: 63,
    title_km: "តក្កវិទ្យាគណិតវិទ្យា ៖ សំណើ និងតារាងតម្លៃសច្ចភាព",
    title_en: "Mathematical Logic: Propositions & Truth Tables",
    summary_km: "សញ្ញាណសំណើ ឈ្នាប់តក្កវិទ្យា ឈ្នាប់ «និង» (∧) «ឬ» (∨) បដិសេធ (¬) និងតារាងសច្ចភាព",
    summary_en: "Propositions, logical truth values (True/False), conjunction (AND), disjunction (OR), and negation tables",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## ១. និយមន័យសំណើ (Proposition)\nសំណើ គឺជាល្បះថ្លែងដែលពិត ឬមិនពិតតែមួយគត់ (មិនអាចទាំងពិតផង មិនពិតផង)។\n\n## ២. ឈ្នាប់តក្កវិទ្យាគ្រឹះ\n- **បដិសេធ (Negation) $\\neg P$ ៖** ពិតពេល $P$ មិនពិត, មិនពិតពេល $P$ ពិត។\n- **ឈ្នាប់ «និង» (Conjunction) $P \\land Q$ ៖** ពិតលុះត្រាតែ $P$ និង $Q$ ពិតទាំងពីរ។\n- **ឈ្នាប់ «ឬ» (Disjunction) $P \\lor Q$ ៖** ពិតបើមានយ៉ាងហោចណាស់សំណើមួយពិត។",
    body_en: "## Logic & Truth Tables\nTruth evaluations for basic logical connectives: NOT, AND, and OR with truth tables.",
  },
  {
    id: "les-g10-math-06-p4",
    grade: 10,
    sort_order: 64,
    title_km: "លក្ខខណ្ឌចាំបាច់ និងគ្រប់គ្រាន់ សំណើទាញរក និងសមមូល",
    title_en: "Conditional Statements: Implication & Logical Equivalence",
    summary_km: "សំណើ P ⇒ Q សំណើបញ្ច្រាស សំណើប្រឆាំង សមមូល P ⇔ Q និងលក្ខខណ្ឌចាំបាច់-គ្រប់គ្រាន់",
    summary_en: "Implication P => Q, converse, contrapositive, logical equivalence P <=> Q, and necessary/sufficient conditions",
    xp_reward: 50,
    estimated_minutes: 24,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## ១. សំណើទាញរក (Implication) $P \\implies Q$\nសំណើ $P \\implies Q$ មិនពិតតែមួយករណីគត់ គឺពេល $P$ ពិតតែ $Q$ មិនពិត។\n- $P$ ជាលក្ខខណ្ឌ **គ្រប់គ្រាន់** សម្រាប់ $Q$\n- $Q$ ជាលក្ខខណ្ឌ **ចាំបាច់** សម្រាប់ $P$\n\n## ២. សំណើប្រឆាំងពីសម្មតិកម្ម (Contrapositive)\nសំណើ $P \\implies Q$ មានតម្លៃសច្ចភាពស្មើនឹងសំណើប្រឆាំង $\\neg Q \\implies \\neg P$ ជានិច្ច។",
    body_en: "## Conditional Logic\nImplication truth tables, contrapositive equivalences, and logical definitions of necessary versus sufficient conditions.",
  },
  {
    id: "les-g10-math-06-p5",
    grade: 10,
    sort_order: 65,
    title_km: "វិញ្ញាសាអនុវត្តជំពូកទី ១ ៖ សំណុំ និងតក្កវិទ្យា",
    title_en: "Unit 1 Mastery Challenge: Sets & Mathematical Logic",
    summary_km: "លំហាត់សរុបជំពូកទី ១ ដ្យាក្រាមវ៉ែន ស្រាយបញ្ជាក់សំណើ និងតារាងសច្ចភាពស្មុគស្មាញ",
    summary_en: "Comprehensive problem set on set operations, Venn diagrams, logical proofs, and compound truth tables",
    xp_reward: 60,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-06" },
    body_km: "## វិញ្ញាសាជំពូកទី ១\nផ្នែកនេះរួមបញ្ចូលលំហាត់សរុបលើសំណុំ និងតក្កវិទ្យា ដើម្បីត្រៀមប្រឡងឆមាសទី ១ ថ្នាក់ទី ១០៖\n1. ការស្រាយបញ្ជាក់រូបមន្តដឺម៉កង់ដោយប្រើដ្យាក្រាមវ៉ែន\n2. ការបង្កើតតារាងសច្ចភាពសម្រាប់ $(P \\implies Q) \\land (Q \\implies R) \\implies (P \\implies R)$\n3. ការដោះស្រាយចំណោទសិស្សពហុសំណុំ",
    body_en: "## Unit 1 Mastery Exam\nSynthesis exam set covering multi-set operations, logical implication proofs, and transitivity theorems.",
  },

  // --- UNIT 2: QUADRATIC EQUATIONS & INEQUALITIES EXPANSIONS ---
  {
    id: "les-g10-math-11",
    grade: 10,
    sort_order: 110,
    title_km: "សមីការដឺក្រេទី ២ និងវិធីដោះស្រាយតាមឌីសគ្រីមីណង់ Δ",
    title_en: "Quadratic Equations & Discriminant Method (ax² + bx + c = 0)",
    summary_km: "ទម្រង់ទូទៅ ax² + bx + c = 0 ឌីសគ្រីមីណង់ Δ = b² - 4ac និងរូបមន្តឬស x = (-b ± √Δ)/(2a)",
    summary_en: "General form of quadratics, discriminant Δ = b² - 4ac analysis, and standard root evaluation formulas",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: "## ១. រូបមន្តឌីសគ្រីមីណង់ $\\Delta$\nចំពោះសមីការ $ax^2 + bx + c = 0$ ($a \\neq 0$) ៖\n$$\\Delta = b^2 - 4ac$$\n- **បើ $\\Delta > 0$ ៖** សមីការមានឫសពីរផ្សេងគ្នា ៖\n  $$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}, \\quad x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$\n- **បើ $\\Delta = 0$ ៖** សមីការមានឫសឌុប ៖\n  $$x_1 = x_2 = -\\frac{b}{2a}$$\n- **បើ $\\Delta < 0$ ៖** សមីការគ្មានឫសក្នុងសំណុំចំនួនពិត $\\mathbb{R}$ ឡើយ។",
    body_en: "## Discriminant Method\nRoot characterization based on discriminant Delta: two real roots (Delta > 0), one double root (Delta = 0), or no real roots (Delta < 0).",
  },
  {
    id: "les-g10-math-11-p1",
    grade: 10,
    sort_order: 111,
    title_km: "ឌីសគ្រីមីណង់សម្រួល Δ' និងវិធីដោះស្រាយកាត់",
    title_en: "Reduced Discriminant Δ' & Factoring Shortcuts",
    summary_km: "ករណីមេគុណ b = 2b' ប្រើ Δ' = b'² - ac និងរូបមន្តពិសេស a + b + c = 0, a - b + c = 0",
    summary_en: "Reduced discriminant formula Δ' = b'² - ac when b is even, and special root shortcuts when sum of coefficients is 0",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: "## ១. ឌីសគ្រីមីណង់សម្រួល $\\Delta'$\nពេលមេគុណ $b$ ជាចំនួនគូ តាង $b = 2b'$ (ឬ $b' = \\frac{b}{2}$) ៖\n$$\\Delta' = b'^2 - ac$$\n- បើ $\\Delta' > 0$ ៖ $x = \\frac{-b' \\pm \\sqrt{\\Delta'}}{a}$\n- បើ $\\Delta' = 0$ ៖ $x = -\\frac{b'}{a}$\n\n## ២. ករណីពិសេសរហ័ស\n- បើ $a + b + c = 0 \\implies x_1 = 1, \\quad x_2 = \\frac{c}{a}$\n- បើ $a - b + c = 0 \\implies x_1 = -1, \\quad x_2 = -\\frac{c}{a}$",
    body_en: "## Reduced Discriminant\nComputing roots when b is even using Delta' = b'^2 - ac, and rapid mental root identification when a + b + c = 0.",
  },
  {
    id: "les-g10-math-11-p2",
    grade: 10,
    sort_order: 112,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ គណនាឫសសមីការដឺក្រេទី ២",
    title_en: "Practice Lab: Solving Quadratic Equations by Delta & Vieta",
    summary_km: "លំហាត់គណនាជាក់ស្តែង វិធីជ្រើសរើស Δ ឬ Δ' និងការផ្ទៀងផ្ទាត់ឫស",
    summary_en: "Hands-on calculation lab solving quadratic equations using standard and reduced discriminant methods",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: "## លំហាត់គំរូជាក់ស្តែង\n### លំហាត់ទី ១\nដោះស្រាយសមីការ $2x^2 - 7x + 3 = 0$\n- $a = 2, b = -7, c = 3$\n- $\\Delta = (-7)^2 - 4(2)(3) = 49 - 24 = 25 = 5^2 > 0$\n- $x_1 = \\frac{7 - 5}{2(2)} = \\frac{2}{4} = \\frac{1}{2}$\n- $x_2 = \\frac{7 + 5}{4} = \\frac{12}{4} = 3$\n- ដូចនេះ សមីការមានឫសពីរ ៖ $x = \\frac{1}{2}$ ឬ $x = 3$។",
    body_en: "## Step-by-Step Practice\nDetailed worked examples solving quadratics with distinct rational and radical roots.",
  },
  {
    id: "les-g10-math-12",
    grade: 10,
    sort_order: 120,
    title_km: "រូបមន្តវ្យែត (Vieta) ៖ ផលបូក S និងផលគុណ P នៃឫស",
    title_en: "Vieta's Formulas: Sum & Product of Quadratic Roots",
    summary_km: "រូបមន្ត S = x1 + x2 = -b/a, P = x1 · x2 = c/a និងការគណនាកន្សោមឆ្លុះ x1² + x2²",
    summary_en: "Vieta's theorem relations: root sum S = -b/a, product P = c/a, and evaluating symmetric expressions",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: "## ១. ទ្រឹស្តីបទវ្យែត (Vieta's Theorem)\nបើ $x_1, x_2$ ជាឫសនៃសមីការ $ax^2 + bx + c = 0$ ($a \\neq 0$) នោះ ៖\n$$S = x_1 + x_2 = -\\frac{b}{a}, \\quad P = x_1 \\cdot x_2 = \\frac{c}{a}$$\n\n## ២. កន្សោមឆ្លុះសំខាន់ៗ\n$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P$$\n$$\\frac{1}{x_1} + \\frac{1}{x_2} = \\frac{x_1 + x_2}{x_1 x_2} = \\frac{S}{P}$$",
    body_en: "## Vieta's Theorem\nExpressions for the sum and product of quadratic roots and evaluating symmetric polynomial relations without explicitly solving.",
  },
  {
    id: "les-g10-math-12-p1",
    grade: 10,
    sort_order: 121,
    title_km: "ការបង្កើតសមីការដឺក្រេទី ២ តាមផលបូក S និងផលគុណ P",
    title_en: "Forming Quadratic Equations Given Sum & Product (x² - Sx + P = 0)",
    summary_km: "ទ្រឹស្តីបទស្វែងរកចំនួនពីរ x² - Sx + P = 0 លក្ខខណ្ឌមានចំនួនពិត S² - 4P ≥ 0",
    summary_en: "Reconstructing quadratic equations from root sums and products: x² - Sx + P = 0 when S² - 4P ≥ 0",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-01" },
    body_km: "## ទ្រឹស្តីបទបង្កើតសមីការ\nបើចំនួនពីរ $u$ និង $v$ មានផលបូក $S = u + v$ និងផលគុណ $P = u \\cdot v$ នោះ $u$ និង $v$ គឺជាឫសនៃសមីការ ៖\n$$X^2 - S X + P = 0$$\nលក្ខខណ្ឌដើម្បីឱ្យមានចំនួនពិត $u, v$ គឺ ៖ $S^2 - 4P \\ge 0$។\n\n> **លំហាត់គំរូ ៖** រកចំនួនពីរដែលមានផលបូកស្មើ $7$ និងផលគុណស្មើ $12$។\n> សមីការបង្កើត ៖ $X^2 - 7X + 12 = 0 \\implies (X - 3)(X - 4) = 0$\n> ដូចនេះ ចំនួនទាំងពីរនោះគឺ $3$ និង $4$។",
    body_en: "## Quadratic Reconstruction\nDetermining two unknowns from their known sum and product via the standard auxiliary equation X² - SX + P = 0.",
  },
  {
    id: "les-g10-math-05-p1",
    grade: 10,
    sort_order: 122,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ វិសមីការដឺក្រេទី ២ និងវិសមីការសនិទាន",
    title_en: "Practice Lab: Quadratic & Rational Fractional Inequalities",
    summary_km: "ការដោះស្រាយវិសមីការដឺក្រេទី ២ និងវិសមីការប្រភាគសនិទាន P(x)/Q(x) > 0 ដោយប្រើតារាងសញ្ញា",
    summary_en: "Hands-on sign table method solving quadratic inequalities and rational fractional inequalities",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-05" },
    body_km: "## វិធីសាស្ត្រតារាងសញ្ញាសម្រាប់វិសមីការ\n### ជំហានដោះស្រាយ ៖\n1. បម្លែងវិសមីការឱ្យអង្គម្ខាងស្មើ $0$ ៖ $f(x) > 0$ ឬ $f(x) \\le 0$\n2. រកឫសនៃកត្តានីមួយៗ (ភាគយក និងភាគបែង)\n3. គូសតារាងសញ្ញា និងអនុវត្តវិធានសញ្ញា\n4. សរសេរសំណុំដំណោះស្រាយជាចន្លោះ\n\n> **ឧទាហរណ៍ ៖** ដោះស្រាយ $x^2 - 5x + 6 > 0$\n> ឫស ៖ $x = 2, x = 3$។ មេគុណ $a = 1 > 0$។\n> តាមវិធាន «ក្នុងផ្ទុយ ក្រៅដូច» ៖ ចន្លោះខាងក្រៅឫសមានសញ្ញាវិជ្ជមាន $(+)$។\n> ដូចនេះ សំណុំដំណោះស្រាយគឺ ៖ $x \\in (-\\infty, 2) \\cup (3, +\\infty)$។",
    body_en: "## Sign Tables & Rational Inequalities\nStep-by-step methods for resolving polynomial and rational inequalities using interval test tables.",
  },

  // --- UNIT 3: QUADRATIC FUNCTIONS & PARABOLAS EXPANSIONS ---
  {
    id: "les-g10-math-07-p1",
    grade: 10,
    sort_order: 131,
    title_km: "កំពូល អ័ក្សឆ្លុះ និងតារាងអថេរភាពនៃប៉ារ៉ាបូល",
    title_en: "Parabola Symmetry, Extrema & Variation Tables",
    summary_km: "ការគណនាកំពូល S(-b/2a, -Δ/4a) អ័ក្សឆ្លុះ x = -b/2a និងការបង្កើតតារាងអថេរភាពកើន-ចុះ",
    summary_en: "Calculating parabola vertex coordinates, symmetry line, and constructing variation tables for extrema",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-07" },
    body_km: "## តារាងអថេរភាពនៃអនុគមន៍ដឺក្រេទី ២\n### ករណី $a > 0$ ៖\n- អនុគមន៍ចុះលើ $(-\\infty, -\\frac{b}{2a})$ និងកើនលើ $(-\\frac{b}{2a}, +\\infty)$\n- តម្លៃអប្បបរមាស្មើ $y_{min} = -\\frac{\\Delta}{4a}$ ត្រង់ $x = -\\frac{b}{2a}$\n\n### ករណី $a < 0$ ៖\n- អនុគមន៍កើនលើ $(-\\infty, -\\frac{b}{2a})$ និងចុះលើ $(-\\frac{b}{2a}, +\\infty)$\n- តម្លៃអតិបរមាស្មើ $y_{max} = -\\frac{\\Delta}{4a}$ ត្រង់ $x = -\\frac{b}{2a}$",
    body_en: "## Parabola Extrema\nMonotonicity direction and maximum/minimum value calculation determined by vertex S(-b/2a, -Δ/4a).",
  },
  {
    id: "les-g10-math-07-p2",
    grade: 10,
    sort_order: 132,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ ការសង់ក្រាបប៉ារ៉ាបូលក្នុងប្លង់កូអរដោនេ",
    title_en: "Practice Lab: Plotting Parabolas in the Cartesian Plane",
    summary_km: "ចំណុចពិសេស ៖ កំពូល ចំណុចប្រសព្វអ័ក្ស Ox, Oy និងការសង់ក្រាបប៉ារ៉ាបូលជាក់ស្តែង",
    summary_en: "Hands-on curve plotting: locating the vertex, Cartesian axis intercepts, and drawing symmetric parabolas",
    xp_reward: 50,
    estimated_minutes: 24,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-07" },
    body_km: "## ជំហានសង់ក្រាបប៉ារ៉ាបូល\n1. កំណត់កំពូល $S\\left(-\\frac{b}{2a}, -\\frac{\\Delta}{4a}\\right)$\n2. រកអ័ក្សឆ្លុះ $x = -\\frac{b}{2a}$\n3. រកប្រសព្វនឹងអ័ក្ស $Oy$ ៖ ជំនួស $x = 0 \\implies y = c$\n4. រកប្រសព្វនឹងអ័ក្ស $Ox$ ៖ ដោះស្រាយ $ax^2 + bx + c = 0$\n5. ជ្រើសរើសចំណុចជំនួយឆ្លុះគ្នាមួយចំនួន រួចគូសខ្សែប៉ារ៉ាបូលរលូន។",
    body_en: "## Plotting Cartesian Parabolas\nFive-step procedure to draw exact parabolic curves from quadratic equations.",
  },
  {
    id: "les-g10-math-13",
    grade: 10,
    sort_order: 133,
    title_km: "ទីតាំងធៀបរវាងប៉ារ៉ាបូល និងបន្ទាត់ត្រង់",
    title_en: "Relative Positions of a Parabola and a Straight Line",
    summary_km: "សមីការអាប់ស៊ីសប្រសព្វ កាត់គ្នា ២ ចំណុច ប៉ះគ្នា (បន្ទាត់ប៉ះ) ឬគ្មានចំណុចរួម",
    summary_en: "Intersection of parabola y = ax² + bx + c and line y = mx + p via discriminant analysis of the abscissa equation",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-07" },
    body_km: "## សមីការអាប់ស៊ីសនៃចំណុចប្រសព្វ\nចំពោះប៉ារ៉ាបូល $(P): y = ax^2 + bx + c$ និងបន្ទាត់ $(D): y = mx + p$ ៖\n$$ax^2 + bx + c = mx + p \\iff ax^2 + (b - m)x + (c - p) = 0$$\n- **$\\Delta > 0$ ៖** $(D)$ កាត់ $(P)$ ត្រង់ពីរចំណុចផ្សេងគ្នា\n- **$\\Delta = 0$ ៖** $(D)$ ប៉ះ $(P)$ ត្រង់មួយចំណុច (បន្ទាត់ប៉ះ)\n- **$\\Delta < 0$ ៖** $(D)$ និង $(P)$ គ្មានចំណុចរួមឡើយ",
    body_en: "## Parabola-Line Intersections\nDetermining geometric intersections: secant line (Delta > 0), tangent line (Delta = 0), or non-intersecting line (Delta < 0).",
  },
  {
    id: "les-g10-math-13-p1",
    grade: 10,
    sort_order: 134,
    title_km: "លំហាត់អនុវត្ត ៖ ចំណោទបរមាអតិបរមា និងអប្បបរមា",
    title_en: "Practice Lab: Real-World Optimization & Extrema Word Problems",
    summary_km: "ការអនុវត្តកំពូលប៉ារ៉ាបូលដោះស្រាយចំណោទផ្ទៃក្រឡាអតិបរមា និងចលនាគ្រាប់ផ្លោង",
    summary_en: "Real-world optimization problems: maximum rectangular enclosure area and parabolic projectile height",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-07" },
    body_km: "## ចំណោទគំរូអតិបរមា\n> **ចំណោទ ៖** កសិករម្នាក់មានរបងប្រវែង $40\\,\\text{m}$ ចង់ធ្វើរោងចតុកោណកែងជាប់ជញ្ជាំងថ្ម (មិនបាច់ធ្វើរបងជញ្ជាំងម្ខាង)។ រកវិមាត្រដើម្បីឱ្យបានផ្ទៃក្រឡាធំបំផុត។\n> **ដំណោះស្រាយ ៖**\n> តាងទទឹងស្មើ $x$ ($x > 0$) $\\implies$ បណ្តោយស្មើ $40 - 2x$។\n> ផ្ទៃក្រឡា ៖ $S(x) = x(40 - 2x) = -2x^2 + 40x$\n> មេគុណ $a = -2 < 0 \\implies S$ មានតម្លៃអតិបរមាត្រង់ ៖\n> $$x = -\\frac{b}{2a} = -\\frac{40}{2(-2)} = 10\\,\\text{m}$$\n> បណ្តោយស្មើ $40 - 2(10) = 20\\,\\text{m}$។\n> ផ្ទៃក្រឡាធំបំផុតគឺ ៖ $S_{max} = 10 \\times 20 = 200\\,\\text{m}^2$។",
    body_en: "## Optimization Word Problems\nApplying quadratic vertices to maximize geometry areas and model ballistic trajectory peaks.",
  },

  // --- UNIT 4: VECTORS IN THE PLANE & ANALYTIC GEOMETRY EXPANSIONS ---
  {
    id: "les-g10-math-14",
    grade: 10,
    sort_order: 140,
    title_km: "ផលគុណស្កាលែនៃវ៉ិចទ័រពីរ និងកន្សោមវិភាគ",
    title_en: "Scalar Dot Product & Geometric Angle Formula",
    summary_km: "និយមន័យ u · v = |u||v|cos θ រូបមន្តកូអរដោនេ u · v = xx' + yy' និងលក្ខណៈផលគុណស្កាលែ",
    summary_en: "Geometric dot product u · v = |u||v|cos θ, coordinate formula xx' + yy', and algebraic bilinearity properties",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-02" },
    body_km: "## ផលគុណស្កាលែ (Dot Product)\n### ១. និយមន័យធរណីមាត្រ ៖\n$$\\vec{u} \\cdot \\vec{v} = ||\\vec{u}|| \\cdot ||\\vec{v}|| \\cdot \\cos(\\theta)$$\n\n### ២. កន្សោមកូអរដោនេក្នុងតម្រុយអរតូណរម៉ាល់ ៖\nបើ $\\vec{u} = (x, y)$ និង $\\vec{v} = (x', y')$ នោះ ៖\n$$\\vec{u} \\cdot \\vec{v} = x x' + y y'$$\n\n### ៣. រូបមន្តគណនាមុំ $\\theta$ ៖\n$$\\cos(\\theta) = \\frac{\\vec{u} \\cdot \\vec{v}}{||\\vec{u}|| \\cdot ||\\vec{v}||} = \\frac{x x' + y y'}{\\sqrt{x^2 + y^2} \\cdot \\sqrt{x'^2 + y'^2}}$$",
    body_en: "## Dot Product Analysis\nGeometric angle calculation between 2D planar vectors and algebraic coordinate computation.",
  },
  {
    id: "les-g10-math-14-p1",
    grade: 10,
    sort_order: 141,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ លក្ខខណ្ឌកែង និងប្រវែងវ៉ិចទ័រ",
    title_en: "Practice Lab: Vector Orthogonality & Norm Calculations",
    summary_km: "អនុវត្ត u ⊥ v ⇔ xx' + yy' = 0 និងការគណនាចម្ងាយរវាងចំណុចពីរក្នុងប្លង់",
    summary_en: "Hands-on exercises applying the orthogonality condition u · v = 0 and distance between coordinates",
    xp_reward: 45,
    estimated_minutes: 20,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-02" },
    body_km: "## លំហាត់គំរូកែងគ្នា\n> **លំហាត់ ៖** គេឱ្យវ៉ិចទ័រ $\\vec{u} = (m, 3)$ និង $\\vec{v} = (2, -4)$។ រកតម្លៃ $m$ ដើម្បីឱ្យ $\\vec{u} \\perp \\vec{v}$។\n> **ដំណោះស្រាយ ៖**\n> $$\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$$\n> $$\\iff (m)(2) + (3)(-4) = 0$$\n> $$\\iff 2m - 12 = 0 \\implies 2m = 12 \\implies m = 6$$\n> ដូចនេះ តម្លៃ $m$ ដែលត្រូវរកគឺ $m = 6$។",
    body_en: "## Orthogonality Practice\nWorked calculations finding unknown vector coordinates given perpendicularity conditions.",
  },
  {
    id: "les-g10-math-15",
    grade: 10,
    sort_order: 150,
    title_km: "ទីតាំងធៀបនៃបន្ទាត់ពីរ និងមុំរវាងបន្ទាត់",
    title_en: "Relative Positions of Two Lines & Angle of Intersection",
    summary_km: "បន្ទាត់ស្របគ្នា បន្ទាត់កែងគ្នា ប្រសព្វគ្នា និងរូបមន្តគណនាមុំរវាងបន្ទាត់ពីរតាមវ៉ិចទ័រណរម៉ាល់",
    summary_en: "Parallel, perpendicular, and intersecting lines; acute angle formula between two lines via normal vectors",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-04" },
    body_km: "## មុំរវាងបន្ទាត់ពីរ\nចំពោះបន្ទាត់ពីរ $(D_1): a_1 x + b_1 y + c_1 = 0$ និង $(D_2): a_2 x + b_2 y + c_2 = 0$ ដែលមានវ៉ិចទ័រណរម៉ាល់រៀងគ្នា $\\vec{n}_1 = (a_1, b_1)$ និង $\\vec{n}_2 = (a_2, b_2)$ ៖\n$$\\cos(\\alpha) = \\frac{|a_1 a_2 + b_1 b_2|}{\\sqrt{a_1^2 + b_1^2} \\cdot \\sqrt{a_2^2 + b_2^2}}$$\n- $(D_1) \\perp (D_2) \\iff a_1 a_2 + b_1 b_2 = 0$\n- $(D_1) \\parallel (D_2) \\iff \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$",
    body_en: "## Angle Between Lines\nCalculating acute intersection angles between two planar lines using scalar products of normal vectors.",
  },
  {
    id: "les-g10-math-15-p1",
    grade: 10,
    sort_order: 151,
    title_km: "វិញ្ញាសាអនុវត្តជំពូកទី ៤ ៖ វ៉ិចទ័រ និងធរណីមាត្រវិភាគ",
    title_en: "Unit 4 Mastery Challenge: Vectors & Coordinate Geometry",
    summary_km: "លំហាត់សរុបវ៉ិចទ័រ ចម្ងាយពីចំណុចទៅបន្ទាត់ សមីការបន្ទាត់ និងផ្ទៃក្រឡាត្រីកោណ",
    summary_en: "Comprehensive problem set on vector dot products, normal vectors, distances, and analytic geometry",
    xp_reward: 60,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-04" },
    body_km: "## វិញ្ញាសាជំពូកទី ៤\nលំហាត់ត្រៀមប្រឡងឆមាស ៖\n1. គណនាចម្ងាយពីចំណុច $A(1, -2)$ ទៅបន្ទាត់ $3x - 4y + 5 = 0$\n2. រកសមីការបន្ទាត់កាត់តាមចំណុចមួយ និងកែងនឹងបន្ទាត់ដែលឱ្យ\n3. ស្រាយបញ្ជាក់លក្ខណៈត្រីកោណកែងដោយប្រើផលគុណស្កាលែ",
    body_en: "## Unit 4 Synthesis Exam\nIntegrated assessment on analytic line distances, perpendicular bisectors, and dot product properties.",
  },

  // --- UNIT 5: ADVANCED TRIGONOMETRY & GENERAL TRIANGLES EXPANSIONS ---
  {
    id: "les-g10-math-16",
    grade: 10,
    sort_order: 160,
    title_km: "រូបមន្តមុំទ្វេ sin 2a, cos 2a និងរូបមន្តបន្ថយដឺក្រេ",
    title_en: "Double-Angle Formulas & Power-Reduction Identities",
    summary_km: "រូបមន្ត sin 2a = 2 sin a cos a, cos 2a = cos²a - sin²a និងរូបមន្តបន្ថយដឺក្រេ cos²a = (1 + cos 2a)/2",
    summary_en: "Double-angle identities, power-reduction formulas, and tangent half-angle parameterizations",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-03" },
    body_km: "## រូបមន្តមុំទ្វេ និងបន្ថយដឺក្រេ\n### ១. មុំទ្វេ ៖\n$$\\sin(2a) = 2\\sin a \\cos a$$\n$$\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$$\n$$\\tan(2a) = \\frac{2\\tan a}{1 - \\tan^2 a}$$\n\n### ២. បន្ថយដឺក្រេ (Power-Reduction) ៖\n$$\\cos^2 a = \\frac{1 + \\cos(2a)}{2}, \\quad \\sin^2 a = \\frac{1 - \\cos(2a)}{2}$$",
    body_en: "## Double-Angle & Linearization\nStandard double-angle identities and power reduction techniques for simplifying trigonometric expressions.",
  },
  {
    id: "les-g10-math-17",
    grade: 10,
    sort_order: 170,
    title_km: "ទ្រឹស្តីបទស៊ីនុស និងកូស៊ីនុសក្នុងត្រីកោណទូទៅ",
    title_en: "Laws of Sines & Cosines in General Triangles",
    summary_km: "ទ្រឹស្តីបទស៊ីនុស a/sin A = b/sin B = c/sin C = 2R និងទ្រឹស្តីបទកូស៊ីនុស a² = b² + c² - 2bc cos A",
    summary_en: "Law of Sines with circumradius R, and Law of Cosines for resolving oblique triangles",
    xp_reward: 50,
    estimated_minutes: 24,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-03" },
    body_km: "## ១. ទ្រឹស្តីបទស៊ីនុស (Law of Sines)\nក្នុងត្រីកោណ $ABC$ ណាមួយ ៖\n$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$\nដែល $R$ ជាកាំរង្វង់ចារឹកក្រៅត្រីកោណ។\n\n## ២. ទ្រឹស្តីបទកូស៊ីនុស (Law of Cosines)\n$$a^2 = b^2 + c^2 - 2bc \\cos A$$\n$$b^2 = a^2 + c^2 - 2ac \\cos B$$\n$$c^2 = a^2 + b^2 - 2ab \\cos C$$",
    body_en: "## Laws of Sines & Cosines\nFundamental formulas connecting side lengths, angles, and circumradii in arbitrary triangles.",
  },
  {
    id: "les-g10-math-17-p1",
    grade: 10,
    sort_order: 171,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ គណនាផ្ទៃក្រឡាត្រីកោណ និងរូបមន្តហេរ៉ុង",
    title_en: "Practice Lab: Triangle Area Formulas & Heron's Formula",
    summary_km: "រូបមន្ត S = 1/2 ab sin C និងរូបមន្តហេរ៉ុង S = √(p(p-a)(p-b)(p-c)) ដែល p ជាកន្លះបរិមាត្រ",
    summary_en: "Calculating oblique triangle area using sine formulas and Heron's semi-perimeter formula",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-03" },
    body_km: "## រូបមន្តផ្ទៃក្រឡាត្រីកោណ\n1. **តាមស៊ីនុស ៖** $S = \\frac{1}{2}ab \\sin C = \\frac{1}{2}bc \\sin A = \\frac{1}{2}ac \\sin B$\n2. **រូបមន្តហេរ៉ុង (Heron's Formula) ៖**\n   $$S = \\sqrt{p(p - a)(p - b)(p - c)}$$\n   ដែល $p = \\frac{a + b + c}{2}$ ជាកន្លះបរិមាត្រ។\n\n> **លំហាត់គំរូ ៖** ត្រីកោណមួយមានជ្រុង $a = 5, b = 6, c = 7$។ គណនាផ្ទៃក្រឡា។\n> $p = \\frac{5 + 6 + 7}{2} = 9$\n> $S = \\sqrt{9(9 - 5)(9 - 6)(9 - 7)} = \\sqrt{9 \\times 4 \\times 3 \\times 2} = \\sqrt{216} = 6\\sqrt{6} \\approx 14.7$",
    body_en: "## Triangle Area Practice\nHeron's theorem and trigonometric area formulas applied to oblique triangle calculations.",
  },

  // --- UNIT 6: DESCRIPTIVE STATISTICS EXPANSIONS ---
  {
    id: "les-g10-math-18",
    grade: 10,
    sort_order: 180,
    title_km: "ស្ថិតិពិពណ៌នា ៖ មធ្យមនព្វន្ត មេដ្យាន និងម៉ូត",
    title_en: "Measures of Central Tendency: Mean, Median & Mode",
    summary_km: "ការគណនាមធ្យមនព្វន្ត x̄ មេដ្យាន Me និងម៉ូត Mo សម្រាប់ទិន្នន័យដាច់ និងទិន្នន័យចែកជាថ្នាក់",
    summary_en: "Calculating statistical mean, median, and mode for discrete and continuous grouped frequency data",
    xp_reward: 45,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-05" },
    body_km: "## រង្វាស់និន្នាការកណ្តាល\n1. **មធ្យមនព្វន្ត (Mean) ៖**\n   $$\\bar{x} = \\frac{\\sum_{i=1}^k n_i x_i}{N} = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_k x_k}{N}$$\n2. **មេដ្យាន (Median $Me$) ៖** តម្លៃទិន្នន័យដែលនៅចំកណ្តាលគេ បន្ទាប់ពីរៀបតាមលំដាប់កើន។\n3. **ម៉ូត (Mode $Mo$) ៖** តម្លៃទិន្នន័យណាដែលមានប្រេកង់ (ចំនួនដង) ច្រើនជាងគេបំផុត។",
    body_en: "## Central Tendency\nFormulas for weighted mean, median position, and modal values in statistical distributions.",
  },
  {
    id: "les-g10-math-18-p1",
    grade: 10,
    sort_order: 181,
    title_km: "វ៉ារ្យ៉ង់ និងគម្លាតស្តង់ដារនៃទិន្នន័យស្ថិតិ",
    title_en: "Measures of Dispersion: Variance & Standard Deviation",
    summary_km: "រូបមន្តវ៉ារ្យ៉ង់ V = ∑ ni(xi - x̄)² / N និងគម្លាតស្តង់ដារ σ = √V សម្រាប់វាស់កម្រិតលំអៀង",
    summary_en: "Measuring statistical dispersion using variance V and standard deviation σ = √V",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "concept",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-05" },
    body_km: "## រង្វាស់កម្រិតលំអៀង (Dispersion)\n1. **វ៉ារ្យ៉ង់ (Variance $V$ ឬ $\\sigma^2$) ៖**\n   $$V = \\frac{\\sum_{i=1}^k n_i (x_i - \\bar{x})^2}{N} = \\frac{\\sum n_i x_i^2}{N} - \\bar{x}^2$$\n2. **គម្លាតស្តង់ដារ (Standard Deviation $\\sigma$) ៖**\n   $$\\sigma = \\sqrt{V}$$\n   - $\\sigma$ កាន់តែតូច $\\implies$ ទិន្នន័យកាន់តែប្រមូលផ្តុំក្បែរមធ្យម (មានស្ថិរភាពខ្ពស់)។",
    body_en: "## Statistical Dispersion\nVariance and standard deviation formulas measuring data scatter around the mean.",
  },
  {
    id: "les-g10-math-18-p2",
    grade: 10,
    sort_order: 182,
    title_km: "លំហាត់អនុវត្តខ្លីៗ ៖ គណនាមធ្យម និងគម្លាតស្តង់ដារ",
    title_en: "Practice Lab: Calculating Grouped Mean & Standard Deviation",
    summary_km: "លំហាត់គណនាជាក់ស្តែងជាមួយតារាងប្រេកង់សិស្សប្រឡង MoEYS",
    summary_en: "Worked statistics problem set calculating mean and standard deviation from frequency distributions",
    xp_reward: 50,
    estimated_minutes: 22,
    lessonType: "practice",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-05" },
    body_km: "## លំហាត់គំរូស្ថិតិ\nពិន្ទុប្រឡងគណិតវិទ្យារបស់សិស្ស ៥ នាក់ ៖ $12, 14, 15, 16, 18$។\n1. មធ្យមនព្វន្ត ៖\n   $$\\bar{x} = \\frac{12 + 14 + 15 + 16 + 18}{5} = \\frac{75}{5} = 15$$\n2. វ៉ារ្យ៉ង់ ៖\n   $$V = \\frac{(12-15)^2 + (14-15)^2 + (15-15)^2 + (16-15)^2 + (18-15)^2}{5}$$\n   $$V = \\frac{9 + 1 + 0 + 1 + 9}{5} = \\frac{20}{5} = 4$$\n3. គម្លាតស្តង់ដារ ៖ $\\sigma = \\sqrt{4} = 2$។",
    body_en: "## Statistics Calculation Lab\nStep-by-step evaluation of mean, squared deviations, variance, and standard deviation.",
  },
  {
    id: "les-g10-math-u5-exam",
    grade: 10,
    sort_order: 175,
    title_km: "វិញ្ញាសាអនុវត្តជំពូកទី ៥ ៖ ត្រីកោណមាត្រ និងត្រីកោណទូទៅ",
    title_en: "Unit 5 Mastery Challenge: Advanced Trigonometry & Triangles",
    summary_km: "វិញ្ញាសាសំយោគ៖ រូបមន្តបូក-ដកមុំ មុំទ្វេ បន្ថយដឺក្រេ ទ្រឹស្តីបទស៊ីនុស កូស៊ីនុស និងរូបមន្តហេរ៉ុង",
    summary_en: "Unit 5 exam synthesizing addition/double-angle formulas, power reduction, Laws of Sines/Cosines, and Heron's area theorem",
    xp_reward: 60,
    estimated_minutes: 25,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-u5-exam" },
    body_km: `## ១. កញ្ចប់រូបមន្តជំពូកទី ៥ (MoEYS គណិតវិទ្យា ថ្នាក់ទី ១០)
1. **បូក-ដក & មុំទ្វេ:** $\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b$, $\\sin(2a) = 2\\sin a \\cos a$, $\\cos(2a) = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a$។
2. **ត្រីកោណទូទៅ $ABC$:**
   - ស៊ីនុស: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$
   - កូស៊ីនុស: $a^2 = b^2 + c^2 - 2bc\\cos A$
   - ផ្ទៃក្រឡា: $S = \\frac{1}{2}ab\\sin C = \\sqrt{p(p-a)(p-b)(p-c)}$ ($p = \\frac{a+b+c}{2}$)។

## ២. លំហាត់សំយោគគំរូ
ត្រីកោណ $ABC$ មាន $b = 6,\\; c = 8,\\; \\widehat{A} = 60^\\circ \\implies a^2 = 36 + 64 - 2(6)(8)(0.5) = 52 \\implies a = 2\\sqrt{13}$ និង $S = \\frac{1}{2}(6)(8)\\sin 60^\\circ = 12\\sqrt{3}$។`,
    body_en: `## Unit 5 Synthesis Exam: Trigonometry
Integrated exam drills spanning compound-angle identities, half/double-angle reduction, circumradius $2R$, oblique side recovery, and triangle areas.`,
  },
  {
    id: "les-g10-math-u6-exam",
    grade: 10,
    sort_order: 190,
    title_km: "វិញ្ញាសាសមាសបញ្ចប់ថ្នាក់ទី ១០ ៖ គណិតវិទ្យា MoEYS",
    title_en: "Grade 10 Mathematics Final Comprehensive Exam",
    summary_km: "វិញ្ញាសាប្រឡងសាកល្បងពេញលេញ៖ សំណុំ-តក្កវិទ្យា សមីការ-វិសមីការដឺក្រេទី ២ ប៉ារ៉ាបូល វ៉ិចទ័រ-បន្ទាត់ ត្រីកោណមាត្រ និងស្ថិតិ",
    summary_en: "Complete Grade 10 Mathematics capstone spanning sets/logic, quadratics, parabolas, vectors/lines, trigonometry, and statistics",
    xp_reward: 65,
    estimated_minutes: 30,
    lessonType: "exam_prep",
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-u6-exam" },
    body_km: `## ១. ផែនទីរំលឹកទាំង ៦ ជំពូក (គណិតវិទ្យា ថ្នាក់ទី ១០)
1. **សំណុំ-តក្កវិទ្យា:** $n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$, ដឺម៉កង់, $P \\implies Q \\equiv \\neg Q \\implies \\neg P$។
2. **សមីការ & វិសមីការដឺក្រេទី ២:** $\\Delta, \\Delta'$, វ្យែត $S=-b/a, P=c/a$, វិធាន «ក្នុងផ្ទុយ ក្រៅដូច»។
3. **ប៉ារ៉ាបូល:** $S(-b/2a, -\\Delta/4a)$, ទីតាំងធៀបបន្ទាត់ ($\\Delta > 0, =0, <0$)។
4. **វ៉ិចទ័រ & បន្ទាត់:** $xx' + yy' = 0$ (កែង), $xy' - x'y = 0$ (ស្រប), $d = \\frac{|ax_0+by_0+c|}{\\sqrt{a^2+b^2}}$។
5. **ត្រីកោណមាត្រ & ស្ថិតិ:** ស៊ីនុស-កូស៊ីនុស-ហេរ៉ុង, មធ្យម $\\bar{x}$, មេដ្យាន $Me$, វ៉ារ្យ៉ង់ $V$, គម្លាតស្តង់ដារ $\\sigma = \\sqrt{V}$។`,
    body_en: `## Grade 10 Mathematics Final Capstone Exam
End-of-year comprehensive synthesis connecting logic, algebra, coordinate geometry, trigonometry, and descriptive statistics.`,
  },

  {
    id: "les-g10-math-19",
    objectiveId: "G10-MATH-C02-L1",
    grade: 10,
    sort_order: 191,
    title_km: "ពហុធា និងប្រមាណវិធីចែកពហុធា",
    title_en: "Polynomials & Polynomial Division",
    summary_km: "ដឺក្រេពហុធា ការចែកពហុធា ទ្រឹស្តីបទសំណល់ P(a) និងវិធី Horner",
    summary_en: "Polynomial degree, Euclidean polynomial division, Remainder Theorem P(a), and synthetic division",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-19" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះពន្លាត និងដាក់ជាកត្តាកន្សោមពីជគណិតពីថ្នាក់ទី ៨–៩។
- **គោលបំណង៖** អនុវត្តប្រមាណវិធីចែកពហុធា $P(x) = Q(x)(x - a) + R$ និងទ្រឹស្តីបទសំណល់។

## ១. ទ្រឹស្តីបទសំណល់ និងទ្រឹស្តីបទកត្តា
- **ទ្រឹស្តីបទសំណល់៖** សំណល់នៃការចែកពហុធា $P(x)$ នឹង $(x - a)$ គឺ $R = P(a)$។
- **ទ្រឹស្តីបទកត្តា៖** $(x - a)$ ជាកត្តានៃ $P(x)$ លុះត្រាតែ $P(a) = 0$។

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- រកសំណល់នៃការចែក $P(x) = x^3 - 2x^2 + 5$ នឹង $(x - 2)$៖ $R = P(2) = 2^3 - 2(2^2) + 5 = 5$។

## ៣. សង្ខេបមេរៀន
- ដើម្បីរកសំណល់ពេលចែកនឹង $(x - a)$ គ្រាន់តែជំនួស $x = a$ ចូលក្នុង $P(x)$ ជាការស្រេច។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ១ (MoEYS 2008, ISBN 9-789-995-000-714) — ជំពូកទី 2 ៖ ពហុធា (ទំព័រ 53–90)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Expanding and factoring algebraic expressions (Grades 8–9).
- **Objectives:** Perform polynomial long division and apply the Remainder and Factor Theorems.

## 1. Remainder & Factor Theorems
- Dividing $P(x)$ by $(x - a)$ leaves remainder $R = P(a)$.
- $(x - a)$ is a factor of $P(x)$ if and only if $P(a) = 0$.

## 2. Worked Example (ScienceKH Original)
Remainder of $P(x) = x^3 - 2x^2 + 5$ divided by $(x - 2)$: $R = P(2) = 8 - 8 + 5 = 5$.

## 3. Lesson Summary
- Substitute $x = a$ directly into $P(x)$ to find the remainder upon division by $(x - a)$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Mathematics Part 1 (2008, ISBN 9-789-995-000-714) — Chapter 2 (pp. 53–90).`,
  },

  {
    id: "les-g10-math-20",
    objectiveId: "G10-MATH-C04-L2",
    grade: 10,
    sort_order: 192,
    title_km: "ធរណីមាត្រក្នុងប្លង់ ៖ សមីការបន្ទាត់ និងរង្វង់",
    title_en: "Plane Geometry: Equations of Lines & Circles",
    summary_km: "កូអរដោនេចំណុច សមីការបន្ទាត់ y = ax + b សមីការរង្វង់ (x - a)² + (y - b)² = R² និងដំណោះស្រាយវិសមីការតាមក្រាប",
    summary_en: "Point coordinates, line equations, circle equations (x - a)² + (y - b)² = R², and graphical inequalities",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-20" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះរូបមន្តចម្ងាយរវាងពីរចំណុច និងក្រាបបន្ទាត់ពីថ្នាក់ទី ៩។
- **គោលបំណង៖** សរសេរសមីការបន្ទាត់ សមីការរង្វង់ និងកំណត់ផ្ទៃចម្លើយនៃវិសមីការលើប្លង់។

## ១. រូបមន្តសំខាន់ៗ
- **សមីការបន្ទាត់៖** $ax + by + c = 0$ ឬ $y = mx + p$ (មេគុណប្រាប់ទិស $m$)
- **សមីការរង្វង់ផ្ចិត $I(a, b)$ កាំ $R$៖** $(x - a)^2 + (y - b)^2 = R^2$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- រង្វង់ផ្ចិត $I(2, -1)$ កាំ $R = 3$ មានសមីការ $(x - 2)^2 + (y + 1)^2 = 9$។

## ៣. សង្ខេបមេរៀន
- ចេញពី $(x - a)^2 + (y - b)^2 = R^2$ ត្រូវប្តូរសញ្ញា $-a \\to a$ និង $-b \\to b$ ដើម្បីអានកូអរដោនេផ្ចិត!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ១ (MoEYS 2008, ISBN 9-789-995-000-714) — ជំពូកទី 4 ៖ ធរណីមាត្រក្នុងប្លង់ (ទំព័រ 155–192)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Coordinate distance and linear graphs (Grade 9).
- **Objectives:** Write line and circle equations and shade solution half-planes for linear inequalities.

## 1. Core Equations
- **Line:** $ax + by + c = 0$ or $y = mx + p$
- **Circle with center $I(a, b)$ and radius $R$:** $(x - a)^2 + (y - b)^2 = R^2$

## 2. Worked Example (ScienceKH Original)
A circle centered at $I(2, -1)$ with $R = 3$ has equation $(x - 2)^2 + (y + 1)^2 = 9$.

## 3. Lesson Summary
- Flip the signs inside $(x - a)^2 + (y - b)^2 = R^2$ to read center $(a, b)$, and take $\\sqrt{R^2}$ for the radius.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Mathematics Part 1 (2008, ISBN 9-789-995-000-714) — Chapter 4 (pp. 155–192).`,
  },

  {
    id: "les-g10-math-21",
    objectiveId: "G10-MATH-C08-L1",
    grade: 10,
    sort_order: 193,
    title_km: "ចម្លាស់ និងបន្សំ",
    title_en: "Permutations & Combinations",
    summary_km: "ហ្វាក់តូរីយ៉ែល n! ចម្លាស់ P_n, A_n^k (គិតលំដាប់) និងបន្សំ C_n^k (មិនគិតលំដាប់)",
    summary_en: "Factorials n!, permutations P_n and A_n^k (order matters), and combinations C_n^k (order does not matter)",
    xp_reward: 45,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-21" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះគោលការណ៍រាប់បូក និងគុណ។
- **គោលបំណង៖** បែងចែកឱ្យដាច់រវាង **ចម្លាស់ (គិតលំដាប់)** និង **បន្សំ (មិនគិតលំដាប់)**។

## ១. រូបមន្តសំខាន់ៗ
- **ចម្លាស់ $k$ ធាតុពី $n$ ធាតុ (គិតលំដាប់)៖** $A_n^k = \\frac{n!}{(n - k)!}$ (ពិសេស $P_n = n!$)
- **បន្សំ $k$ ធាតុពី $n$ ធាតុ (មិនគិតលំដាប់)៖** $C_n^k = \\frac{n!}{k!(n - k)!}$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- **ចម្លាស់៖** រៀបសៀវភៅ $4$ ក្បាលលើធ្នើរមាន $4! = 24$ របៀប។
- **បន្សំ៖** ជ្រើសរើសសិស្ស $2$ នាក់ពីសិស្ស $5$ នាក់ទៅប្រកួតមាន $C_5^2 = \\frac{5 \\times 4}{2} = 10$ របៀប។

## ៣. សង្ខេបមេរៀន
- តំណែងខុសគ្នា / លេខកូដ $\\rightarrow$ **ចម្លាស់**; ក្រុម / គណៈកម្មការ $\\rightarrow$ **បន្សំ**។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ២ (MoEYS 2011, ISBN 9-789-995-000-721) — ជំពូកទី 8 ៖ ចម្លាស់និងបន្សំ (ទំព័រ 61–90)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Basic addition and multiplication counting rules.
- **Objectives:** Distinguish order-sensitive **permutations** from order-independent **combinations**.

## 1. Core Formulas
- **Permutations (order matters):** $A_n^k = \\frac{n!}{(n - k)!}$, $P_n = n!$
- **Combinations (order ignores):** $C_n^k = \\frac{n!}{k!(n - k)!}$

## 2. Worked Examples (ScienceKH Original)
- Arranging $4$ distinct books: $4! = 24$ ways.
- Choosing a $2$-student team from $5$: $C_5^2 = \\frac{5 \\times 4}{2} = 10$ ways.

## 3. Lesson Summary
- Passwords/rankings use permutations; teams/subsets use combinations.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Mathematics Part 2 (2011, ISBN 9-789-995-000-721) — Chapter 8 (pp. 61–90).`,
  },

  {
    id: "les-g10-math-22",
    objectiveId: "G10-MATH-C10-L1",
    grade: 10,
    sort_order: 194,
    title_km: "បំលែងរូបក្នុងប្លង់ (រំកិល ឆ្លុះ វិល ចាំង)",
    title_en: "Transformations in the Plane",
    summary_km: "បំលែងរំកិលតាមវ៉ិចទ័រ បំលែងឆ្លុះ បំលែងវិល និងបំលែងចាំង (Homothety)",
    summary_en: "Translations, reflections, rotations, and dilations (homothety) in the coordinate plane",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-22" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ចេះវ៉ិចទ័រក្នុងប្លង់ និងភាពឆ្លុះពីថ្នាក់ទី ៧។
- **គោលបំណង៖** រករូបភាពចំណុចក្រោមបំលែងរំកិល ឆ្លុះ វិល និងចាំង។

## ១. បំលែងទាំង ៤ ប្រភេទ
- **រំកិលតាម $\\vec{u}(a, b)$៖** $M(x, y) \\mapsto M'(x + a, y + b)$
- **ឆ្លុះធៀប $Ox$ / $Oy$៖** $(x, y) \\mapsto (x, -y)$ / $(-x, y)$
- **វិល $90^\\circ$ ជុំវិញ $O$៖** $(x, y) \\mapsto (-y, x)$
- **ចាំងផ្ចិត $O$ មេគុណ $k$៖** $(x, y) \\mapsto (kx, ky)$

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- រំកិល $A(2, -3)$ តាម $\\vec{u}(4, 5)$ បាន $A'(2+4, -3+5) = A'(6, 2)$។

## ៣. សង្ខេបមេរៀន
- រំកិល ឆ្លុះ វិល រក្សាប្រវែង (Isometry); ចាំងពង្រីក-បង្រួមប្រវែងតាម $|k|$។

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ២ (MoEYS 2011, ISBN 9-789-995-000-721) — ជំពូកទី 10 ៖ បំលែងរូបក្នុងប្លង់ (ទំព័រ 135–160)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Plane vectors and basic symmetry (Grade 7).
- **Objectives:** Compute image coordinates under translation, reflection, rotation, and dilation.

## 1. Four Planar Transformations
- **Translation by $\\vec{u}(a, b)$:** $(x, y) \\mapsto (x + a, y + b)$
- **Reflection across $Ox$ / $Oy$:** $(x, -y)$ / $(-x, y)$
- **Rotation $90^\\circ$ CCW about $O$:** $(-y, x)$
- **Dilation centered at $O$ by $k$:** $(kx, ky)$

## 2. Worked Example (ScienceKH Original)
Translating $A(2, -3)$ by $\\vec{u}(4, 5)$ gives $A'(6, 2)$.

## 3. Lesson Summary
- Translations, reflections, and rotations preserve distances; dilations scale distances by $|k|$.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Mathematics Part 2 (2011, ISBN 9-789-995-000-721) — Chapter 10 (pp. 135–160).`,
  },

  {
    id: "les-g10-math-23",
    objectiveId: "G10-MATH-C11-L1",
    grade: 10,
    sort_order: 195,
    title_km: "ធរណីមាត្រក្នុងលំហ (ភាពស្រប និងភាពអរតូកូណាល់)",
    title_en: "Spatial Geometry: Parallelism & Orthogonality",
    summary_km: "រូបធរណីមាត្រក្នុងលំហ បន្ទាត់និងប្លង់ស្របគ្នា និងភាពអរតូកូណាល់ (កែងគ្នា) ក្នុងលំហ",
    summary_en: "3D solid figures, parallel lines and planes in space, and spatial orthogonality",
    xp_reward: 45,
    estimated_minutes: 24,
    subject: SUBJECT_METADATA.mathematics,
    quiz: { id: "quiz-g10-math-23" },
    body_km: `## គោលបំណងសិក្សា និងចំណេះដឹងមុន
- **មុននឹងរៀនមេរៀននេះ៖** ស្គាល់គូប ប្រលេពីប៉ែតកែង និងពីរ៉ាមីត។
- **គោលបំណង៖** កំណត់ភាពស្រប និងភាពកែង (អរតូកូណាល់) រវាងបន្ទាត់ និងប្លង់ក្នុងលំហ 3D។

## ១. គោលការណ៍គ្រឹះក្នុងលំហ
- **កំណត់ប្លង់មួយ៖** តាម ៣ ចំណុចមិនរត់ត្រង់ជួរ ឬបន្ទាត់ ២ កាត់គ្នា ឬបន្ទាត់ ២ ស្របគ្នា។
- **បន្ទាត់ស្របនឹងប្លង់៖** $(d) \\parallel (d') \\subset (P) \\implies (d) \\parallel (P)$។
- **ភាពអរតូកូណាល់៖** $(d) \\perp (P)$ លុះត្រាតែ $(d)$ កែងនឹងបន្ទាត់កាត់គ្នា ២ ក្នុង $(P)$។

## ២. ឧទាហរណ៍គំរូ (ScienceKH Original)
- ក្នុងប្រអប់គូប $ABCD.A'B'C'D'$ មុខ $ABCD$ និង $A'B'C'D'$ ស្របគ្នា ហើយទ្រនុង $AA'$ កែងនឹងប្លង់ $ABCD$។

## ៣. សង្ខេបមេរៀន
- បន្ទាត់ពីរខ្វែងគ្នាក្នុងលំហមិនកាត់គ្នា និងមិនស្របគ្នាទេ ប៉ុន្តែអាចកែងគ្នា (អរតូកូណាល់) បាន!

> **ប្រភពយោង (Layer 1 Curriculum):** គណិតវិទ្យា ថ្នាក់ទី ១០ ភាគ ២ (MoEYS 2011, ISBN 9-789-995-000-721) — ជំពូកទី 11 ៖ ធរណីមាត្រក្នុងលំហ (ទំព័រ 161–208)។`,
    body_en: `## Learning Objectives & Prerequisites
- **Prerequisites:** Basic 3D solids (cubes, prisms, pyramids).
- **Objectives:** Determine planes in space and prove spatial parallelism and orthogonality.

## 1. Spatial Principles
- Three non-collinear points, two intersecting lines, or two parallel lines uniquely determine a plane.
- Line $(d) \\perp (P)$ iff $(d)$ is perpendicular to two intersecting lines inside $(P)$.

## 2. Worked Example (ScienceKH Original)
In cube $ABCD.A'B'C'D'$, faces $ABCD$ and $A'B'C'D'$ are parallel, and edge $AA'$ is orthogonal to plane $ABCD$.

## 3. Lesson Summary
- Skew lines in 3D never intersect and are not parallel, yet they can still be orthogonal!

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Mathematics Part 2 (2011, ISBN 9-789-995-000-721) — Chapter 11 (pp. 161–208).`,
  },

  // ============================================================================
  // GRADE 10 BIOLOGY — MOEYS 5-CHAPTER CURRICULUM (100% ORIGINAL SCIENCEKH)
  // ============================================================================

  {
    id: "les-g10-bio-10",
    grade: 10,
    sort_order: 10,
    title_km: "ចំណែកថ្នាក់ និងដើមឈើមែកធាងពូជអម្បូរ (Classification & Phylogeny)",
    title_en: "Biological Classification, Binomial Nomenclature & Phylogenetic Trees",
    summary_km: "ឋានានុក្រមចំណែកថ្នាក់ទាំង ៧ (រជ្ជៈ → ប្រភេទ) ឈ្មោះវិទ្យាសាស្ត្រទ្វេនាមរបស់ Linnaeus និងដើមឈើពូជអម្បូរ",
    summary_en: "Seven taxonomic ranks (Kingdom to Species), Linnaeus binomial nomenclature, and reading evolutionary phylogenetic trees",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-10" },
    body_km: `## ១. ឋានានុក្រមចំណែកថ្នាក់ភាវៈរស់ (Taxonomy)
ការរៀបចំចំណែកថ្នាក់ភាវៈរស់ពីក្រុមធំបំផុតទៅតូចបំផុត ៖
$$\\text{រជ្ជៈ (Kingdom)} \\rightarrow \\text{សាខា (Phylum)} \\rightarrow \\text{ថ្នាក់ (Class)} \\rightarrow \\text{លំដាប់ (Order)} \\rightarrow \\text{អំបូរ (Family)} \\rightarrow \\text{ពួក (Genus)} \\rightarrow \\text{ប្រភេទ (Species)}$$
- **ឈ្មោះវិទ្យាសាស្ត្រទ្វេនាម (Binomial Nomenclature) ៖** ផ្សំពី *ពួក* (អក្សរធំដើម) + *ប្រភេទ* (អក្សរតូច) ឧ. *Homo sapiens* (មនុស្ស), *Oryza sativa* (ស្រូវ)។

## ២. ដើមឈើមែកធាងពូជអម្បូរ (ScienceKH Original)
ដើមឈើពូជអម្បូរ (Phylogenetic Tree) បង្ហាញទំនាក់ទំនងវិវត្តន៍រវាងប្រភេទផ្សេងៗ ដោយមែកដែលបែកចេញពីថ្នាំងជិតគ្នាបំផុតមាន **បុព្វបុរសរួមថ្មីៗបំផុត**។

## ៣. សង្ខេបមេរៀន
- ប្រព័ន្ធឈ្មោះវិទ្យាសាស្ត្រទ្វេនាមជួយឱ្យអ្នកវិទ្យាសាស្ត្រទូទាំងពិភពលោកហៅឈ្មោះភាវៈរស់ដូចគ្នា។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 1 ៖ 1. ចំណែកថ្នាក់និងដើមឈើ មែកធាងពូជអម្បូរ (ទំព័រ 8–13)។`,
    body_en: `## 1. Taxonomic Hierarchy & Binomial Nomenclature
- Seven ranks: Kingdom $\\rightarrow$ Phylum $\\rightarrow$ Class $\\rightarrow$ Order $\\rightarrow$ Family $\\rightarrow$ Genus $\\rightarrow$ Species.
- Scientific names use *Genus species* (e.g., *Oryza sativa* for rice).

## 2. Phylogenetic Trees (ScienceKH Original)
Branching diagrams show evolutionary relationships; sister taxa share the most recent common ancestor at a node.

## 3. Lesson Summary
- Standardized classification and binomial naming eliminate ambiguity across languages.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 1, Lesson 1 (pp. 8–13).`,
  },

  {
    id: "les-g10-bio-11",
    grade: 10,
    sort_order: 11,
    title_km: "វីរុស និងបាក់តេរី (Viruses & Bacteria)",
    title_en: "Viruses & Bacteria: Structure, Replication & Ecological Roles",
    summary_km: "រចនាសម្ព័ន្ធវីរុស (គ្មានកោសិកា DNA/RNA + កាប់ស៊ីត) និងបាក់តេរី (ប្រូការីយ៉ូត រូបរាងទាំង ៣ និងតួនាទីមានប្រយោជន៍-គ្រោះថ្នាក់)",
    summary_en: "Acellular viral structure and lytic cycle vs prokaryotic bacterial shapes (cocci, bacilli, spirilla) and roles",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-11" },
    body_km: `## ១. វីរុស (Viruses)
- **វីរុសមិនមែនជាកោសិកាទេ** — វាផ្សំពីអាស៊ីតនុយក្លេអ៊ិច ($\\text{DNA}$ ឬ $\\text{RNA}$) រុំព័ទ្ធដោយសំបកប្រូតេអ៊ីន (**កាប់ស៊ីត Capsid**)។
- វីរុសត្រូវការបរាសិតនៅក្នុង **កោសិកាម្ចាស់ផ្ទះ** ដើម្បីបង្កើនចំនួន។

## ២. បាក់តេរី (Bacteria — ប្រូការីយ៉ូត) (ScienceKH Original)
- បាក់តេរីជាសារពាង្គកាយឯកកោសិកាប្រូការីយ៉ូត (គ្មានភ្នាសណ្វៃយ៉ូ) បន្តពូជដោយ **ការបំបែកជាពីរ (Binary Fission)**។
- **រូបរាង ៣ ៖** រាងមូល (Cocci) រាងដំបង (Bacilli) និងរាងរមួល (Spirilla)។
- **ប្រយោជន៍ ៖** បំបែកសារធាតុសរីរាង្គ ភ្ជាប់អាសូត (*Rhizobium*) ផលិតទឹកដោះគោជូរ។

## ៣. សង្ខេបមេរៀន
- វីរុសគ្មានរចនាសម្ព័ន្ធកោសិកា ឯបាក់តេរីជាកោសិកាប្រូការីយ៉ូតពេញលេញ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 1 ៖ 2. វីរុសនិងបាក់តេរី (ទំព័រ 14–19)។`,
    body_en: `## 1. Viruses
- Acellular particles of $\\text{DNA}$ or $\\text{RNA}$ inside a protein **capsid**; obligate intracellular parasites.

## 2. Bacteria (ScienceKH Original)
- Single-celled prokaryotes reproducing by **binary fission** in three shapes: cocci, bacilli, spirilla.
- Beneficial roles include decomposition, nitrogen fixation, and food fermentation.

## 3. Lesson Summary
- Unlike bacteria, viruses lack cellular machinery and cannot reproduce outside a host cell.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 1, Lesson 2 (pp. 14–19).`,
  },

  {
    id: "les-g10-bio-12",
    grade: 10,
    sort_order: 12,
    title_km: "ប្រូទីស និងផ្សិត (Protists & Fungi)",
    title_en: "Protists & Fungi: Eukaryotic Microbes, Algae & Decomposers",
    summary_km: "ប្រូទីសដូចសត្វ (អាមីប ប៉ារ៉ាមេស៊ី) ដូចរុក្ខជាតិ (សារាយ) និងផ្សិត (អ៊ីហ្វ សរសៃមីសេល្យូម ស្ប៉័រ និងតួនាទីបំបែក)",
    summary_en: "Animal-like protozoa (amoeba, paramecium), plant-like algae, and fungi (hyphae, mycelium, spores, and decomposition)",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-12" },
    body_km: `## ១. រជ្ជៈប្រូទីស (Protists)
ប្រូទីសជាសារពាង្គកាយអឺការីយ៉ូតភាគច្រើនឯកកោសិកា ចែកជា ៣ ក្រុម ៖
- **ប្រូទីសដូចសត្វ (Protozoa) ៖** អាមីប (ចលនាដោយជើងក្លែង) ប៉ារ៉ាមេស៊ី (រោមញ័រ) ប៉្លាស្មូដ្យូម (បង្កគ្រុនចាញ់)។
- **ប្រូទីសដូចរុក្ខជាតិ (Algae) ៖** សារាយបៃតង សារាយត្នោត (ធ្វើរស្មីសំយោគ)។

## ២. រជ្ជៈផ្សិត (Fungi) (ScienceKH Original)
- ផ្សិតគ្មានក្លរ៉ូភីលទេ (ស្វ័យជីពមិនបាន — ជាបរជីពបំបែកសារធាតុសរីរាង្គ ឬបរាសិត) មានជញ្ជាំងកោសិកាធ្វើពី **គីទីន (Chitin)**។
- ដងខ្លួនផ្សិតផ្សំពីសរសៃ **អ៊ីហ្វ (Hyphae)** ផ្គុំជា **មីសេល្យូម (Mycelium)** និងបន្តពូជដោយ **ស្ប៉័រ (Spores)** ។
- **មេដំបែ (Yeast) ៖** ផ្សិតឯកកោសិកាប្រើសម្រាប់ធ្វើនំប៉័ង និងស្រា។

## ៣. សង្ខេបមេរៀន
- សារាយផលិតអុកស៊ីសែនក្នុងទឹក; ផ្សិតជាអ្នកបំបែកសំខាន់ក្នុងស្ថានប្រព័ន្ធដី។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 1 ៖ 3–4. ប្រូទីស និងផ្សិត (ទំព័រ 20–33)។`,
    body_en: `## 1. Protists
- **Protozoa:** Amoeba (pseudopods), Paramecium (cilia), *Plasmodium* (malaria).
- **Algae:** Photosynthetic aquatic protists producing global oxygen.

## 2. Fungi (ScienceKH Original)
- Heterotrophic eukaryotes with **chitin** cell walls, filamentous **hyphae/mycelium**, and **spore** reproduction.

## 3. Lesson Summary
- Protists span diverse aquatic niches while fungi recycle organic nutrients as decomposers.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 1, Lessons 3–4 (pp. 20–33).`,
  },

  {
    id: "les-g10-bio-13",
    grade: 10,
    sort_order: 13,
    title_km: "នានាភាពនៃរុក្ខជាតិ និងសត្វ (Plants & Animals Diversity)",
    title_en: "Plant & Animal Kingdoms: Nonvascular to Angiosperms, Invertebrates to Vertebrates",
    summary_km: "រុក្ខជាតិ ៤ ក្រុម (ស្លែ បបូរ ស៊ីមណូស្ពែម អង់ស្យូស្ពែម) និងសត្វឥតឆ្អឹងកង-មានឆ្អឹងកង ៥ ថ្នាក់",
    summary_en: "Four plant groups (bryophytes, ferns, gymnosperms, angiosperms) and major invertebrate phyla plus five vertebrate classes",
    xp_reward: 50,
    estimated_minutes: 25,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-13" },
    body_km: `## ១. រជ្ជៈរុក្ខជាតិ (4 ក្រុមធំៗ)
1. **ស្លែ (Bryophytes) ៖** គ្មានសរសៃនាំ បន្តពូជដោយស្ប៉័រ (រស់កន្លែងសើម)។
2. **បបូរ/ត្រកួន (Ferns) ៖** មានសរសៃនាំ បន្តពូជដោយស្ប៉័រ។
3. **ស៊ីមណូស្ពែម (Gymnosperms) ៖** គ្រាប់ទទេលើកោណ (ដើមស្រល់)។
4. **អង់ស្យូស្ពែម (Angiosperms) ៖** មានផ្កា និងគ្រាប់ក្នុងផ្លែ (ស្រូវ ស្វាយ)។

## ២. រជ្ជៈសត្វ (ScienceKH Original)
- **សត្វឥតឆ្អឹងកង ៖** អេប៉ុង គ្នីដារីយ៉ា ដង្កូវ លៀស-ខ្យង អាត្រូប៉ូត (សត្វល្អិត ក្តាម បង្គា)។
- **សត្វមានឆ្អឹងកង ៥ ថ្នាក់ ៖** **ត្រី** (ស្រកី) $\\rightarrow$ **ថលជលិក** (កង្កែប) $\\rightarrow$ **ល្មូន** (ពស់ ក្រពើ) $\\rightarrow$ **បក្សី** (រោមស្លាប) $\\rightarrow$ **ថនិកសត្វ** (ចិញ្ចឹមកូនដោយទឹកដោះ)។

## ៣. សង្ខេបមេរៀន
- ភាពចម្រុះនៃរុក្ខជាតិ និងសត្វឆ្លុះបញ្ចាំងពីការសម្របខ្លួនពីបរិស្ថានទឹកមកដីគោក។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 1 ៖ 5–6. រុក្ខជាតិ និងសត្វ (ទំព័រ 34–56)។`,
    body_en: `## 1. Plant Kingdom (4 Groups)
- Mosses (nonvascular, spores) $\\rightarrow$ Ferns (vascular, spores) $\\rightarrow$ Gymnosperms (cones, naked seeds) $\\rightarrow$ Angiosperms (flowers, fruits).

## 2. Animal Kingdom (ScienceKH Original)
- **Invertebrates:** Sponges, cnidarians, worms, mollusks, arthropods.
- **Vertebrates (5 Classes):** Fish $\\rightarrow$ Amphibians $\\rightarrow$ Reptiles $\\rightarrow$ Birds $\\rightarrow$ Mammals.

## 3. Lesson Summary
- Evolutionary adaptations of vascular tissues, seeds, and lungs enabled terrestrial colonization.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 1, Lessons 5–6 (pp. 34–56).`,
  },

  {
    id: "les-g10-bio-14",
    grade: 10,
    sort_order: 14,
    title_km: "ប្រព័ន្ធគ្រោងឆ្អឹងមនុស្ស (Human Skeletal System)",
    title_en: "Human Skeletal System: Axial & Appendicular Bones, Joints & Marrow",
    summary_km: "ឆ្អឹងមនុស្សពេញវ័យ ២០៦ កំណាត់ គ្រោងឆ្អឹងអ័ក្ស-អវយវៈ សន្លាក់ឆ្អឹង (Ball-and-Socket, Hinge) និងខួរឆ្អឹង",
    summary_en: "206 human bones, axial vs appendicular skeleton, joint types (hinge, ball-and-socket), ligaments, and red bone marrow",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-14" },
    body_km: `## ១. រចនាសម្ព័ន្ធ និងនាទីប្រព័ន្ធគ្រោងឆ្អឹង
មនុស្សពេញវ័យមានឆ្អឹងសរុប **$206$ កំណាត់** ចែកជា ៖
- **គ្រោងឆ្អឹងអ័ក្ស ($80$ កំណាត់) ៖** លលាដ៍ក្បាល ឆ្អឹងខ្នង ឆ្អឹងទ្រូង និងឆ្អឹងជំនីរ (ការពារខួរក្បាល បេះដូង សួត)។
- **គ្រោងឆ្អឹងអវយវៈ ($126$ កំណាត់) ៖** ឆ្អឹងដៃ ជើង ស្មា និងត្រគាក (ជួយចលនា)។
- **នាទី ៖** ទ្រទ្រង់រាងកាយ ការពារសរីរាង្គខាងក្នុង ស្តុកកាល់ស្យូម និងផលិតគោលិកាឈាមក្នុង **ខួរឆ្អឹងក្រហម**។

## ២. សន្លាក់ និងសរសៃចំណង (ScienceKH Original)
- **សន្លាក់រាងមូល (Ball-and-Socket) ៖** ស្មា និងត្រគាក (បង្វិលបានគ្រប់ទិស)។
- **សន្លាក់ហ៊ីង (Hinge) ៖** កែងដៃ និងជង្គង់ (បត់-លាដូចទ្វារ)។
- **សរសៃចំណង (Ligament) ៖** ភ្ជាប់ឆ្អឹងទៅនឹងឆ្អឹង; **សរសៃពួរ (Tendon) ៖** ភ្ជាប់សាច់ដុំទៅនឹងឆ្អឹង។

## ៣. សង្ខេបមេរៀន
- ឆ្អឹងរឹងមាំដោយសារជាតិកាល់ស្យូម-ផូស្វ័រ និងប្រូតេអ៊ីនកូឡាជែន។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 4 ៖ 1. ប្រព័ន្ធគ្រោងឆ្អឹង (ទំព័រ 84–89)។`,
    body_en: `## 1. Human Skeleton (206 Bones)
- **Axial ($80$):** Skull, vertebral column, rib cage (protects vital organs).
- **Appendicular ($126$):** Limbs, shoulder and pelvic girdles (locomotion).
- **Red bone marrow** produces blood cells; bone tissue stores $\\text{Ca}^{2+}$ and $\\text{P}$.

## 2. Joints & Connective Tissue (ScienceKH Original)
- **Ball-and-socket:** Shoulder, hip. **Hinge:** Elbow, knee.
- **Ligaments** join bone to bone; **tendons** join muscle to bone.

## 3. Lesson Summary
- Bones, cartilage, and joints form the structural framework for movement and organ protection.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 4, Lesson 1 (pp. 84–89).`,
  },

  {
    id: "les-g10-bio-15",
    grade: 10,
    sort_order: 15,
    title_km: "ប្រព័ន្ធសាច់ដុំមនុស្ស (Human Muscular System)",
    title_en: "Human Muscular System: Skeletal, Smooth & Cardiac Muscle Mechanics",
    summary_km: "សាច់ដុំទាំង ៣ ប្រភេទ (សាច់ដុំឆ្អឹង សាច់ដុំរលោង សាច់ដុំបេះដូង) ការធ្វើការជាគូផ្ទុយគ្នា (Biceps/Triceps) និងហ្វីឡាម៉ង់ Actin-Myosin",
    summary_en: "Skeletal (voluntary), smooth, and cardiac muscles, antagonistic pairs (biceps/triceps), and actin-myosin sliding filaments",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-15" },
    body_km: `## ១. ប្រភេទសាច់ដុំទាំង ៣
1. **សាច់ដុំឆ្អឹង (Skeletal) ៖** មានឆ្នូត បញ្ជាបានតាមឆន្ទៈ (ដៃ ជើង)។
2. **សាច់ដុំរលោង (Smooth) ៖** គ្មានឆ្នូត មិនតាមឆន្ទៈ (ជញ្ជាំងក្រពះ ពោះវៀន សរសៃឈាម)។
3. **សាច់ដុំបេះដូង (Cardiac) ៖** មានឆ្នូត មិនតាមឆន្ទៈ ធ្វើការពេញមួយជីវិតដោយមិនហត់។

## ២. ចលនាសាច់ដុំជាគូផ្ទុយគ្នា (ScienceKH Original)
សាច់ដុំអាច **រួញ (ទាញ)** បានតែប៉ុណ្ណោះ មិនអាចរុញបានទេ ដូច្នេះត្រូវធ្វើការជាគូផ្ទុយគ្នា ៖
- ពេល **បត់ដៃ ៖** សាច់ដុំមុខដើមដៃ (Biceps) **កន្ត្រាក់**, សាច់ដុំក្រោយ (Triceps) **លា**។
- ពេល **លាដៃ ៖** Biceps **លា**, Triceps **កន្ត្រាក់**។
- ក្នុងកម្រិតម៉ូលេគុល សរសៃ **អាក់ទីន (Actin)** រអិលចូលលើសរសៃ **មីយ៉ូស៊ីន (Myosin)** ដោយប្រើថាមពល $\\text{ATP}$។

## ៣. សង្ខេបមេរៀន
- ចលនារាងកាយកើតពីការសហការរវាងប្រព័ន្ធប្រសាទ សាច់ដុំឆ្អឹង និងឆ្អឹង។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 4 ៖ 2. ប្រព័ន្ធសាច់ដុំ (ទំព័រ 90–96)។`,
    body_en: `## 1. Three Muscle Types
- **Skeletal:** Striated, voluntary. **Smooth:** Non-striated, involuntary (organs). **Cardiac:** Striated, involuntary (heart).

## 2. Antagonistic Pairs & Sliding Filaments (ScienceKH Original)
- Muscles only pull: bending the elbow contracts the **biceps** while relaxing the **triceps**.
- At the sarcomere level, **actin** filaments slide past **myosin** using $\\text{ATP}$.

## 3. Lesson Summary
- Coordinated muscle contraction and skeletal leverage produce all human movement.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 4, Lesson 2 (pp. 90–96).`,
  },

  {
    id: "les-g10-bio-16",
    grade: 10,
    sort_order: 16,
    title_km: "ដី និងជីជាតិដីក្នុងកសិកម្ម (Soil & Soil Fertility)",
    title_en: "Agricultural Soil: Horizons, Composition, pH & Conservation",
    summary_km: "សមាសធាតុដី (រ៉ែ ៤៥% ទឹក ២៥% ខ្យល់ ២៥% មមោក ៥%) ស្រទាប់ដី និងការថែរក្សាជីជាតិដី",
    summary_en: "Soil composition (minerals, humus, water, air), soil profile horizons (O, A, B, C), NPK nutrients, and erosion control",
    xp_reward: 40,
    estimated_minutes: 20,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-16" },
    body_km: `## ១. សមាសធាតុ និងស្រទាប់ដី (Soil Profile)
ដីកសិកម្មល្អផ្សំពី ៖ សារធាតុរ៉ែ ($45\\%$), ទឹក ($25\\%$), ខ្យល់ ($25\\%$) និងសារធាតុសរីរាង្គ/មមោក ($5\\%$)។
- **ស្រទាប់ O & A (ដីស្រទាប់លើ) ៖** សម្បូរមមោក (Humus) អតិសុខុមប្រាណ និងសារធាតុចិញ្ចឹម ($\\text{N, P, K}$) សម្រាប់ឫសដំណាំ។
- **ស្រទាប់ B (ដីស្រទាប់ក្រោម) ៖** ផ្ទុកដីឥដ្ឋ និងរ៉ែហូរចុះពីលើ។
- **ស្រទាប់ C & R ៖** ថ្មពុកផុយ និងថ្មមេ។

## ២. ការថែរក្សាជីជាតិដី (ScienceKH Original)
- ប្រើ **ជីកំប៉ុស្ត (Compost)** និង **ដាំដំណាំបង្វិល (Crop Rotation)** ជាមួយរុក្ខជាតិអំបូរសណ្តែក ដើម្បីបង្កើនអាសូតធម្មជាតិ និងការពារការហូរច្រោះដី។

## ៣. សង្ខេបមេរៀន
- ដីឥដ្ឋល្បាយខ្សាច់ (Loam) សម្បូរមមោក និងមាន $\\text{pH} \\approx 6.0 - 7.0$ គឺល្អបំផុតសម្រាប់ដំណាំ។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 5 ៖ 1. ដី (ទំព័រ 98–105)។`,
    body_en: `## 1. Soil Composition & Horizons
- Ideal loam: $45\\%$ minerals, $25\\%$ water, $25\\%$ air, $5\\%$ organic **humus**.
- **Topsoil (A horizon)** holds humus and key NPK nutrients for roots.

## 2. Soil Conservation (ScienceKH Original)
- Composting, cover crops, and **legume crop rotation** restore nitrogen and prevent erosion.

## 3. Lesson Summary
- Protecting topsoil humus and balanced pH sustains long-term agricultural productivity.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 5, Lesson 1 (pp. 98–105).`,
  },

  {
    id: "les-g10-bio-17",
    grade: 10,
    sort_order: 17,
    title_km: "ការបង្កាត់ពូជរុក្ខជាតិ និងសត្វ (Selective Breeding)",
    title_en: "Agricultural Breeding: Selective Breeding, Hybridization & Vegetative Propagation",
    summary_km: "ការជ្រើសរើសពូជសុទ្ធ ការបង្កាត់កូនកាត់ (Hybrid Vigor) ការផ្សាំ-តភ្ជាប់ដើម និងបច្ចេកទេសបង្កើនទិន្នផលកសិកម្មកម្ពុជា",
    summary_en: "Artificial selection, hybridization (heterosis), grafting/layering propagation, and improving crop/livestock yields",
    xp_reward: 45,
    estimated_minutes: 22,
    subject: SUBJECT_METADATA.biology,
    quiz: { id: "quiz-g10-bio-17" },
    body_km: `## ១. គោលការណ៍នៃការបង្កាត់ពូជ (Breeding)
- **ការជ្រើសរើសសិប្បនិម្មិត (Selective Breeding) ៖** ជ្រើសរើសមេ-បាដែលមានលក្ខណៈល្អ (ទិន្នផលខ្ពស់ ធន់នឹងជំងឺ-គ្រោះរាំងស្ងួត) មកបង្កាត់។
- **ការបង្កាត់ឆ្លងពូជ (Crossbreeding / Hybridization) ៖** បង្កាត់ពូជសុទ្ធពីរផ្សេងគ្នាដើម្បីទទួលបានកូនកាត់ $F_1$ មានកម្លាំងខ្លាំង (**Hybrid Vigor**) ដូចជាពូជស្រូវផ្ការំដួល ឬពោតកូនកាត់។

## ២. ការបន្តពូជដោយសរីរាង្គលូតលាស់ (ScienceKH Original)
ក្រៅពីគ្រាប់ កសិករប្រើវិធីបន្តពូជអសեռ ដើម្បីរក្សាលក្ខណៈដើម $100\\%$ ៖
- **ការផ្សាំមែក (Layering) / ការតភ្ជាប់មែក (Grafting) / ការដោតមែក (Cutting) ៖** ប្រើលើស្វាយ ទុរេន ល្មុត ដំឡូងមី។

## ៣. សង្ខេបមេរៀន
- ការបង្កាត់ពូជ និងការផ្សាំមែកជួយបង្កើនទិន្នផល គុណភាព និងភាពធន់របស់ដំណាំ-សត្វចិញ្ចឹម។

> **ប្រភពយោង (Layer 1 Curriculum):** ជីវវិទ្យា ថ្នាក់ទី ១០ (MoEYS 2020) — ជំពូក 5 ៖ 2. ការបង្កាត់ (ទំព័រ 106–118)។`,
    body_en: `## 1. Selective Breeding & Hybridization
- **Selective breeding** pairs individuals with desirable traits (high yield, disease resistance).
- **Hybridization** crosses distinct pure lines to achieve **hybrid vigor** in $F_1$ crops and livestock.

## 2. Vegetative Propagation (ScienceKH Original)
- **Grafting, layering, and cuttings** clone elite fruit trees (mango, durian) and cassava with $100\\%$ genetic fidelity.

## 3. Lesson Summary
- Applied genetics in breeding and propagation drives sustainable food security.

> **Reference (Layer 1 Curriculum):** MoEYS Grade 10 Biology (2020) — Chapter 5, Lesson 2 (pp. 106–118).`,
  },
];
