import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_PHYS_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-phys-01": chk(
    "g12p01-chk",
    "អង្គធាតុមួយមានម៉ាស m = 4 kg ស្ថិតក្រោមឥទ្ធិពលកម្លាំងស្របគ្នាមួយទិស F₁ = 15 N និង F₂ = 5 N។ គណនាសំទុះ a៖",
    "A body of mass m = 4 kg is acted on by codirectional forces F₁ = 15 N and F₂ = 5 N. Find acceleration a:",
    [
      ["a = 5 m/s²", "a = 5 m/s²"],
      ["a = 2.5 m/s²", "a = 2.5 m/s²"],
      ["a = 10 m/s²", "a = 10 m/s²"],
      ["a = 1.25 m/s²", "a = 1.25 m/s²"],
    ],
    "ΣF = F₁ + F₂ = 15 + 5 = 20 N។ តាមច្បាប់ញូតុនទី២៖ a = ΣF / m = 20 / 4 = 5 m/s²!",
    "ΣF = 15 + 5 = 20 N => a = ΣF / m = 20 / 4 = 5 m/s²."
  ),
  "les-g12-phys-02": chk(
    "g12p02-chk",
    "រលកមេកានិចមួយមានប្រេកង់ f = 50 Hz ផ្សាយក្នុងល្បឿន v = 20 m/s។ គណនាប្រវែងរលក λ៖",
    "A mechanical wave has frequency f = 50 Hz traveling at speed v = 20 m/s. Calculate wavelength λ:",
    [
      ["λ = 0.4 m = 40 cm", "λ = 0.4 m = 40 cm"],
      ["λ = 2.5 m", "λ = 2.5 m"],
      ["λ = 1000 m", "λ = 1000 m"],
      ["λ = 0.04 m", "λ = 0.04 m"],
    ],
    "λ = v / f = 20 / 50 = 0.4 m = 40 cm!",
    "λ = v / f = 20 / 50 = 0.4 m = 40 cm."
  ),
  "les-g12-phys-03": chk(
    "g12p03-chk",
    "សៀគ្វី RLC ស៊េរីមាន R = 40 Ω, Z_L = 80 Ω និង Z_C = 50 Ω។ គណនាអាំប៉េដង់សរុប Z៖",
    "A series RLC circuit has R = 40 Ω, Z_L = 80 Ω, and Z_C = 50 Ω. Compute total impedance Z:",
    [
      ["Z = 50 Ω", "Z = 50 Ω"],
      ["Z = 70 Ω", "Z = 70 Ω"],
      ["Z = 40 Ω", "Z = 40 Ω"],
      ["Z = 170 Ω", "Z = 170 Ω"],
    ],
    "Z = √(R² + (Z_L - Z_C)²) = √(40² + (80 - 50)²) = √(1600 + 900) = √2500 = 50 Ω!",
    "Z = √(40² + 30²) = 50 Ω."
  ),
  "les-g12-phys-04": chk(
    "g12p04-chk",
    "ប៉ោលរ៉ឺស័រមួយមាន k = 200 N/m និងម៉ាស m = 0.5 kg (យក π² ≈ 10)។ គណនាខួបលំយោល T៖",
    "A spring oscillator has k = 200 N/m and m = 0.5 kg (π² ≈ 10). Compute oscillation period T:",
    [
      ["T = 0.1π s ≈ 0.314 s", "T = 0.1π s ≈ 0.314 s"],
      ["T = 0.2π s", "T = 0.2π s"],
      ["T = 1.0 s", "T = 1.0 s"],
      ["T = 0.05 s", "T = 0.05 s"],
    ],
    "T = 2π √(m / k) = 2π √(0.5 / 200) = 2π √(1 / 400) = 2π × (1 / 20) = 0.1π s ≈ 0.314 s!",
    "T = 2π √(0.5 / 200) = 2π / 20 = 0.1π s ≈ 0.314 s."
  ),
  "les-g12-phys-05": chk(
    "g12p05-chk",
    "អ៊ីសូតូបអ៊ីយ៉ូត ¹³¹_53 I មានពាក់កណ្តាលជីវិត T = 8 ថ្ងៃ។ ក្រោយរយៈពេល 24 ថ្ងៃ តើនៅសល់សារធាតុប៉ុន្មានភាគរយ?",
    "Iodine-131 has a half-life of T = 8 days. After 24 days, what percentage of the sample remains?",
    [
      ["12.5% (ស្មើ 1/8 នៃដើម)", "12.5% (1/8 of original)"],
      ["25%", "25%"],
      ["50%", "50%"],
      ["6.25%", "6.25%"],
    ],
    "t = 24 ថ្ងៃ = 3T នាំឱ្យ N = N₀ · 2⁻³ = N₀ / 8 = 12.5%!",
    "t = 24 days = 3T => remaining fraction is (1/2)³ = 1/8 = 12.5%."
  ),
  "les-g12-phys-06": chk(
    "g12p06-chk",
    "ប្រព័ន្ធមេកានិចមួយមានប្រេកង់ផ្ទាល់ f₀ = 120 Hz។ តើកម្លាំងបង្ខំខាងក្រៅប្រេកង់ប៉ុន្មានទើបបង្កឱ្យមានរ៉េសូណង់?",
    "A mechanical system has natural frequency f₀ = 120 Hz. At what driving frequency does resonance occur?",
    [
      ["f = 120 Hz", "f = 120 Hz"],
      ["f = 60 Hz", "f = 60 Hz"],
      ["f = 240 Hz", "f = 240 Hz"],
      ["f = 0 Hz", "f = 0 Hz"],
    ],
    "រ៉េសូណង់មេកានិចកើតឡើងកាលណាប្រេកង់កម្លាំងបង្ខំស្មើនឹងប្រេកង់ផ្ទាល់ f = f₀ = 120 Hz!",
    "Resonance occurs when driving frequency matches natural frequency: f = f₀ = 120 Hz."
  ),
  "les-g12-phys-07": chk(
    "g12p07-chk",
    "ខ្សែលំយោលមួយមានប្រវែង L = 1.0 m ចុងសងខាងភ្ជាប់ជាប់ បង្កើតបានរលកឈរមាន 4 ពោះ។ រកប្រវែងរលក λ៖",
    "A string of length L = 1.0 m fixed at both ends oscillates with 4 antinode loops. Find wavelength λ:",
    [
      ["λ = 0.5 m = 50 cm", "λ = 0.5 m = 50 cm"],
      ["λ = 0.25 m", "λ = 0.25 m"],
      ["λ = 1.0 m", "λ = 1.0 m"],
      ["λ = 2.0 m", "λ = 2.0 m"],
    ],
    "L = n · (λ / 2) => 1.0 = 4 · (λ / 2) = 2λ នាំឱ្យ λ = 1.0 / 2 = 0.5 m = 50 cm!",
    "L = n(λ / 2) => 1.0 = 4(λ / 2) = 2λ => λ = 0.5 m."
  ),
  "les-g12-phys-08": chk(
    "g12p08-chk",
    "អាំងតង់ស៊ីតេសំឡេងមួយគឺ I = 10⁻⁵ W/m² (I₀ = 10⁻¹² W/m²)។ គណនាកម្រិតអាំងតង់ស៊ីតេសំឡេង β គិតជា dB៖",
    "A sound has intensity I = 10⁻⁵ W/m² (I₀ = 10⁻¹² W/m²). Compute intensity level β in dB:",
    [
      ["β = 70 dB", "β = 70 dB"],
      ["β = 50 dB", "β = 50 dB"],
      ["β = 120 dB", "β = 120 dB"],
      ["β = 60 dB", "β = 60 dB"],
    ],
    "β = 10 log₁₀(I / I₀) = 10 log₁₀(10⁻⁵ / 10⁻¹²) = 10 log₁₀(10⁷) = 10 × 7 = 70 dB!",
    "β = 10 log₁₀(10⁷) = 70 dB."
  ),
  "les-g12-phys-09": chk(
    "g12p09-chk",
    "អេឡិចត្រុងមួយ (q = -1.6 × 10⁻¹⁹ C) បាញ់ស្របនឹងខ្សែដែនម៉ាញេទិច B (មុំ θ = 0°)។ កម្លាំងឡូរ៉ិនស៍ F គឺ៖",
    "An electron travels parallel to magnetic field lines B (θ = 0°). The Lorentz force F is:",
    [
      ["F = 0 N", "F = 0 N"],
      ["F = |q| v B", "F = |q| v B"],
      ["F = 1.6 × 10⁻¹⁹ N", "F = 1.6 × 10⁻¹⁹ N"],
      ["F = ∞", "F = ∞"],
    ],
    "F = |q| · v · B · sin(0°) = 0 N! នៅពេលភាគល្អិតផ្លាស់ទីស្របនឹង B គ្មានកម្លាំងម៉ាញេទិចធ្វើសកម្មភាពឡើយ។",
    "F = |q| v B sin(0°) = 0 N. Motion parallel to B experiences zero magnetic force."
  ),
  "les-g12-phys-10": chk(
    "g12p10-chk",
    "ត្រង់ស្វូម៉ាទ័រដំឡើងតង់ស្យុងមួយមាន N₁ = 200 ជុំ និង N₂ = 2000 ជុំ។ បើ U₁ = 12 V គណនា U₂៖",
    "A step-up transformer has N₁ = 200 turns and N₂ = 2000 turns. If U₁ = 12 V, compute U₂:",
    [
      ["U₂ = 120 V", "U₂ = 120 V"],
      ["U₂ = 1.2 V", "U₂ = 1.2 V"],
      ["U₂ = 240 V", "U₂ = 240 V"],
      ["U₂ = 200 V", "U₂ = 200 V"],
    ],
    "U₂ = U₁ × (N₂ / N₁) = 12 V × (2000 / 200) = 12 × 10 = 120 V!",
    "U₂ = U₁ (N₂ / N₁) = 12 × 10 = 120 V."
  ),
  "les-g12-phys-11": chk(
    "g12p11-chk",
    "កាំរស្មីពន្លឺចាំងពីខ្យល់ (n₁ = 1) ចូលកញ្ចក់ (n₂ = 1.5) ដោយមុំទង្គិច i₁ = 30° (sin 30° = 0.5)។ រក sin i₂៖",
    "A light ray passes from air (n₁ = 1) into glass (n₂ = 1.5) at angle i₁ = 30° (sin 30° = 0.5). Find sin i₂:",
    [
      ["sin i₂ = 1/3 ≈ 0.333", "sin i₂ = 1/3 ≈ 0.333"],
      ["sin i₂ = 0.75", "sin i₂ = 0.75"],
      ["sin i₂ = 0.5", "sin i₂ = 0.5"],
      ["sin i₂ = 0.25", "sin i₂ = 0.25"],
    ],
    "n₁ sin i₁ = n₂ sin i₂ => 1 × 0.5 = 1.5 × sin i₂ => sin i₂ = 0.5 / 1.5 = 1/3 ≈ 0.333!",
    "Snell's Law: 1(0.5) = 1.5 sin i₂ => sin i₂ = 1/3 ≈ 0.333."
  ),
  "les-g12-phys-12": chk(
    "g12p12-chk",
    "ឡង់ទីពង្រួមមួយមានកំណោល f' = 10 cm។ បើដាក់វត្ថុនៅចម្ងាយ d = 20 cm = 2f' តើរូបភាព d' នៅឯណា?",
    "A converging lens has f' = 10 cm. If an object is placed at d = 20 cm = 2f', where is image d'?",
    [
      ["d' = +20 cm (រូបភាពពិត ទំហំប៉ុនវត្ថុ γ = -1)", "d' = +20 cm (real, equal size γ = -1)"],
      ["d' = +10 cm", "d' = +10 cm"],
      ["d' = +40 cm", "d' = +40 cm"],
      ["d' = ∞", "d' = ∞"],
    ],
    "1/d' = 1/10 - 1/20 = 1/20 => d' = +20 cm។ ការពង្រីក γ = -d'/d = -20/20 = -1 (ទំហំប៉ុនវត្ថុ បញ្ច្រាស)!",
    "1/d' = 1/10 - 1/20 = 1/20 => d' = 20 cm. Magnification γ = -1 (same size, inverted)."
  ),
  "les-g12-phys-13": chk(
    "g12p13-chk",
    "ក្នុងពិសោធន៍យ៉ាំង a = 1 mm = 10⁻³ m, D = 1 m, λ = 500 nm = 5 × 10⁻⁷ m។ គណនាប្រឡោះព្រំ i៖",
    "In Young's experiment a = 1 mm, D = 1 m, λ = 500 nm. Compute fringe width i:",
    [
      ["i = 0.5 mm = 5 × 10⁻⁴ m", "i = 0.5 mm = 5 × 10⁻⁴ m"],
      ["i = 1.0 mm", "i = 1.0 mm"],
      ["i = 0.25 mm", "i = 0.25 mm"],
      ["i = 2.0 mm", "i = 2.0 mm"],
    ],
    "i = λ · D / a = (5 × 10⁻⁷ × 1) / 10⁻³ = 5 × 10⁻⁴ m = 0.5 mm!",
    "i = λ D / a = (5 × 10⁻⁷ × 1) / 10⁻³ = 0.5 mm."
  ),
  "les-g12-phys-14": chk(
    "g12p14-chk",
    "លោហៈមួយមានកម្មន្តច្រកចេញ W₀ = 2.2 eV។ បើចាំងពន្លឺមានថាមពលហ្វូតុង E = 3.5 eV គណនា E_c_max៖",
    "A metal has work function W₀ = 2.2 eV. Illuminated by photons E = 3.5 eV, find maximum kinetic energy E_c_max:",
    [
      ["E_c_max = 1.3 eV", "E_c_max = 1.3 eV"],
      ["E_c_max = 5.7 eV", "E_c_max = 5.7 eV"],
      ["E_c_max = 2.2 eV", "E_c_max = 2.2 eV"],
      ["E_c_max = 0.8 eV", "E_c_max = 0.8 eV"],
    ],
    "E_c_max = hf - W₀ = 3.5 eV - 2.2 eV = 1.3 eV!",
    "E_c_max = hf - W₀ = 3.5 - 2.2 = 1.3 eV."
  ),
  "les-g12-phys-15": chk(
    "g12p15-chk",
    "ក្នុងប្រតិកម្មហ្វុយស្យុង ²_1 H + ³_1 H -> ⁴_2 He + ¹_0 n តើចំនួនម៉ាស A និងបន្ទុក Z សរុបស្មើប៉ុន្មាន?",
    "In fusion ²_1 H + ³_1 H -> ⁴_2 He + ¹_0 n, what are the total mass number A and charge Z?",
    [
      ["A = 5 និង Z = 2", "A = 5 and Z = 2"],
      ["A = 4 និង Z = 2", "A = 4 and Z = 2"],
      ["A = 6 និង Z = 3", "A = 6 and Z = 3"],
      ["A = 5 និង Z = 1", "A = 5 and Z = 1"],
    ],
    "ខាងឆ្វេង៖ A = 2 + 3 = 5, Z = 1 + 1 = 2។ ខាងស្តាំ៖ A = 4 + 1 = 5, Z = 2 + 0 = 2។ រក្សាទាំងស្រុង!",
    "Left: A = 2+3=5, Z = 1+1=2. Right: A = 4+1=5, Z = 2+0=2. Perfectly conserved!"
  ),
  "les-g12-phys-16": chk(
    "g12p16-chk",
    "សីតុណ្ហភាព 27°C ស្មើនឹងប៉ុន្មានកែលវិន (K)?",
    "Convert 27°C to Kelvin (K):",
    [
      ["300 K", "300 K"],
      ["246 K", "246 K"],
      ["273 K", "273 K"],
      ["327 K", "327 K"],
    ],
    "T(K) = 27 + 273 = 300 K!",
    "T(K) = 27 + 273 = 300 K."
  ),
  "les-g12-phys-17": chk(
    "g12p17-chk",
    "ក្នុងលំនាំអ៊ីសូទែម (T ថេរ) តើបម្រែបម្រួលថាមពលក្នុង ΔU ស្មើប៉ុន្មាន?",
    "In an isothermal process (constant T), what is ΔU for an ideal gas?",
    [
      ["ΔU = 0", "ΔU = 0"],
      ["ΔU = Q", "ΔU = Q"],
      ["ΔU = W", "ΔU = W"],
      ["ΔU > 0", "ΔU > 0"],
    ],
    "ព្រោះ T ថេរ ថាមពលក្នុង U = (3/2)nRT មិនប្រែប្រួលទេ (ΔU = 0)!",
    "Since T is constant, ΔU = 0."
  ),
  "les-g12-phys-18": chk(
    "g12p18-chk",
    "ម៉ាស៊ីនកម្ដៅស្រូប Q_H = 1000 J និងបញ្ចេញ Q_C = 600 J។ រកទិន្នផល e៖",
    "A heat engine absorbs 1000 J and exhausts 600 J. Efficiency e?",
    [
      ["40%", "40%"],
      ["60%", "60%"],
      ["50%", "50%"],
      ["25%", "25%"],
    ],
    "W = 1000 - 600 = 400 J ⇒ e = 400/1000 = 40%!",
    "W = 400 J ⇒ e = 400/1000 = 40%."
  ),
  "les-g12-phys-19": chk(
    "g12p19-chk",
    "ខ្សែចម្លង I = 2 A, L = 0.5 m ដាក់កែងនឹងដែន B = 0.3 T។ រកកម្លាំងឡាប្លាស F៖",
    "Wire I = 2 A, L = 0.5 m perpendicular to B = 0.3 T. Laplace force F?",
    [
      ["0.3 N", "0.3 N"],
      ["0.6 N", "0.6 N"],
      ["0.15 N", "0.15 N"],
      ["0 N", "0 N"],
    ],
    "F = B·I·L·sin(90°) = 0.3 × 2 × 0.5 × 1 = 0.3 N!",
    "F = 0.3 × 2 × 0.5 = 0.3 N."
  ),
  "les-g12-phys-20": chk(
    "g12p20-chk",
    "បូប៊ីន L = 0.2 H មានចរន្ត I = 3 A។ គណនាថាមពលម៉ាញេទិច E_L = (1/2)LI² ៖",
    "Inductor L = 0.2 H carries I = 3 A. Magnetic energy E_L?",
    [
      ["0.9 J", "0.9 J"],
      ["0.6 J", "0.6 J"],
      ["1.8 J", "1.8 J"],
      ["0.3 J", "0.3 J"],
    ],
    "E_L = 0.5 × 0.2 × 3² = 0.1 × 9 = 0.9 J!",
    "E_L = 0.5 × 0.2 × 9 = 0.9 J."
  ),
  "les-g12-phys-21": chk(
    "g12p21-chk",
    "សឺមីកុងឌុចទ័រប្រភេទ N មានភាគល្អិតផ្ទុកចរន្តភាគច្រើនជាអ្វី?",
    "What are the majority charge carriers in an n-type semiconductor?",
    [
      ["អេឡិចត្រុង (-)", "Electrons (-)"],
      ["ប្រហោង (+)", "Holes (+)"],
      ["ប្រូតុង (+)", "Protons (+)"],
      ["ណឺត្រុង", "Neutrons"],
    ],
    "ប្រភេទ N (Negative) មានអេឡិចត្រុងសេរីជាភាគច្រើន!",
    "N-type semiconductors have electrons as majority carriers."
  ),
  "les-g12-phys-22": chk(
    "g12p22-chk",
    "គណនាថាមពលកម្រិត n = 2 នៃអាតូមអ៊ីដ្រូសែន E₂ = -13.6 / 2² ៖",
    "Compute the n = 2 energy level of hydrogen E₂ = -13.6 / 2²:",
    [
      ["-3.4 eV", "-3.4 eV"],
      ["-6.8 eV", "-6.8 eV"],
      ["-13.6 eV", "-13.6 eV"],
      ["-1.51 eV", "-1.51 eV"],
    ],
    "E₂ = -13.6 / 4 = -3.4 eV!",
    "E₂ = -13.6 / 4 = -3.4 eV."
  ),
  "les-g12-phys-23": chk(
    "g12p23-chk",
    "តើប្រូតុងផ្គុំឡើងពីក្វាក (Quarks) ប៉ុន្មាន?",
    "How many quarks make up a single proton?",
    [
      ["3 ក្វាក (uud)", "3 quarks (uud)"],
      ["2 ក្វាក", "2 quarks"],
      ["4 ក្វាក", "4 quarks"],
      ["1 ក្វាក", "1 quark"],
    ],
    "ប្រូតុងផ្គុំពីក្វាក ៣ គឺ up, up, down (uud)!",
    "A proton consists of 3 quarks: up, up, down (uud)."
  ),
};

export const RAW_G12_PHYS_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-phys-01": [
    ex(
      "ex-g12-phys-01-1",
      "ចលនាលើប្លង់ជម្រាល និងកម្លាំងផ្គួប",
      "Incline Dynamics and Net Force Drill",
      "រថយន្តក្មេងលេង m = 2 kg រអិលចុះប្លង់ជម្រាលមុំ 30° (g = 10 m/s², sin 30° = 0.5, cos 30° = 0.866) ដោយមានកម្លាំងកកិតរអិល f = 4 N។ គណនាសំទុះ a របស់រថយន្ត៖",
      "A toy car m = 2 kg slides down a 30° incline (g = 10 m/s², sin 30° = 0.5) with friction f = 4 N. Compute its acceleration a:",
      "a = \\frac{m g \\sin \\alpha - f}{m} = g \\sin \\alpha - \\frac{f}{m}",
      [
        ["a = 3 m/s²", "a = 3 m/s²"],
        ["a = 5 m/s²", "a = 5 m/s²"],
        ["a = 2 m/s²", "a = 2 m/s²"],
        ["a = 4 m/s²", "a = 4 m/s²"],
      ],
      "កម្លាំងទាញចុះតាមប្លង់ P_x = m g sin 30° = 2 × 10 × 0.5 = 10 N។ កម្លាំងផ្គួប ΣF = P_x - f = 10 - 4 = 6 N។ នាំឱ្យ a = ΣF / m = 6 / 2 = 3 m/s²!",
      "Parallel force P_x = 2 × 10 × 0.5 = 10 N. Net force ΣF = 10 - 4 = 6 N => a = 6 / 2 = 3 m/s².",
      "កម្លាំងផ្គួប = mg sin α - f រួចចែកនឹង m!"
    ),
  ],
  "les-g12-phys-02": [
    ex(
      "ex-g12-phys-02-1",
      "សមីការរលក និងល្បឿនផ្សាយរលក",
      "Wave Equation and Propagation Speed Drill",
      "រលកមួយមានសមីការ y = 5 cos(20π t - 2π x) (គិតជា cm, t គិតជា s, x គិតជា m)។ គណនាប្រេកង់ f និងល្បឿន v នៃរលក៖",
      "A wave follows y = 5 cos(20π t - 2π x) (y in cm, t in s, x in m). Find frequency f and wave speed v:",
      "\\omega = 2\\pi f, \\quad k = \\frac{2\\pi}{\\lambda}, \\quad v = \\frac{\\omega}{k} = \\lambda \\cdot f",
      [
        ["f = 10 Hz និង v = 10 m/s", "f = 10 Hz and v = 10 m/s"],
        ["f = 20 Hz និង v = 20 m/s", "f = 20 Hz and v = 20 m/s"],
        ["f = 10 Hz និង v = 20 m/s", "f = 10 Hz and v = 20 m/s"],
        ["f = 5 Hz និង v = 10 m/s", "f = 5 Hz and v = 10 m/s"],
      ],
      "ω = 20π rad/s => f = 20π / (2π) = 10 Hz។ k = 2π rad/m => λ = 2π / (2π) = 1 m។ នាំឱ្យ v = λ · f = 1 m × 10 Hz = 10 m/s!",
      "ω = 20π => f = 10 Hz. k = 2π => λ = 1 m => v = λ f = 10 m/s.",
      "ប្រៀបធៀបជាមួយ y = A cos(ωt - kx) រក ω និង k!"
    ),
  ],
  "les-g12-phys-03": [
    ex(
      "ex-g12-phys-03-1",
      "សៀគ្វី RLC ស៊េរី និងរ៉េសូណង់អគ្គិសនី",
      "Series RLC Circuit and Resonance Drill",
      "សៀគ្វី RLC ស៊េរីមាន R = 20 Ω, L = 0.1 H, C = 100 µF = 10⁻⁴ F ភ្ជាប់នឹងតង់ស្យុងប្រសិទ្ធ U = 100 V ប្រេកង់កោណ ω = 100 rad/s។ គណនា Z និង I_eff៖",
      "Series RLC with R = 20 Ω, L = 0.1 H, C = 100 µF connected to U = 100 V at ω = 100 rad/s. Find Z and I_eff:",
      "Z_L = L\\omega, \\quad Z_C = \\frac{1}{C\\omega}, \\quad Z = \\sqrt{R^2 + (Z_L - Z_C)^2}, \\quad I = \\frac{U}{Z}",
      [
        ["Z ≈ 92.2 Ω និង I_eff ≈ 1.08 A", "Z ≈ 92.2 Ω and I_eff ≈ 1.08 A"],
        ["Z = 20 Ω និង I_eff = 5 A", "Z = 20 Ω and I_eff = 5 A"],
        ["Z = 100 Ω និង I_eff = 1.0 A", "Z = 100 Ω and I_eff = 1.0 A"],
        ["Z = 50 Ω និង I_eff = 2.0 A", "Z = 50 Ω and I_eff = 2.0 A"],
      ],
      "Z_L = 0.1 × 100 = 10 Ω; Z_C = 1 / (10⁻⁴ × 100) = 1 / 10⁻² = 100 Ω។ Z_L - Z_C = 10 - 100 = -90 Ω។ Z = √(20² + (-90)²) = √(400 + 8100) = √8500 ≈ 92.2 Ω។ I = 100 / 92.2 ≈ 1.08 A!",
      "Z_L = 10 Ω, Z_C = 100 Ω => Z_L - Z_C = -90 Ω. Z = √(400 + 8100) ≈ 92.2 Ω. I = 100 / 92.2 ≈ 1.08 A.",
      "គណនា Z_L និង Z_C រួចគណនា Z = √(R² + (Z_L - Z_C)²)!"
    ),
  ],
  "les-g12-phys-04": [
    ex(
      "ex-g12-phys-04-1",
      "លំយោលប៉ោលទោល និងការរក្សាមេកានិច",
      "Simple Pendulum Energy Conservation Drill",
      "ប៉ោលទោលមួយមានប្រវែង l = 0.8 m, ម៉ាសដុំប៉ោល m = 0.2 kg ត្រូវបានទាញបង្កើតមុំ α₀ = 60° (cos 60° = 0.5) រួចលែងដោយគ្មានល្បឿនដើម (g = 10 m/s²)។ គណនាល្បឿន V_max ត្រង់ទីតាំងលំនឹង៖",
      "A pendulum l = 0.8 m, m = 0.2 kg is released from α₀ = 60° (cos 60° = 0.5, g = 10 m/s²). Compute maximum speed V_max at bottom:",
      "V_{max} = \\sqrt{2 g l (1 - \\cos \\alpha_0)}",
      [
        ["V_max = 2.83 m/s ≈ 2√2 m/s", "V_max = 2.83 m/s ≈ 2√2 m/s"],
        ["V_max = 4.0 m/s", "V_max = 4.0 m/s"],
        ["V_max = 2.0 m/s", "V_max = 2.0 m/s"],
        ["V_max = 1.41 m/s", "V_max = 1.41 m/s"],
      ],
      "កម្ពស់ h = l(1 - cos 60°) = 0.8 × (1 - 0.5) = 0.4 m។ តាមច្បាប់រក្សាថាមពលមេកានិច៖ 1/2 m V² = m g h => V = √(2 g h) = √(2 × 10 × 0.4) = √8 ≈ 2.828 m/s!",
      "h = l(1 - cos 60°) = 0.4 m => V = √(2gh) = √8 ≈ 2.83 m/s.",
      "V_max = √(2 g l (1 - cos α₀)) ត្រង់ទីតាំងលំនឹង!"
    ),
  ],
  "les-g12-phys-05": [
    ex(
      "ex-g12-phys-05-1",
      "ច្បាប់បំបែកវិទ្យុសកម្ម និងចំនួនស្នូលដែលបំបែក",
      "Radioactive Decay and Disintegrated Nuclei Drill",
      "គំរូសារធាតុវិទ្យុសកម្មមួយមានម៉ាសដើម m₀ = 160 g និងពាក់កណ្តាលជីវិត T = 5 ម៉ោង។ គណនាម៉ាសដែលបានបំបែកបាត់ Δm ក្រោយរយៈពេល t = 15 ម៉ោង៖",
      "A sample has m₀ = 160 g and half-life T = 5 hours. Compute mass disintegrated Δm after t = 15 hours:",
      "m(t) = m_0 \\cdot 2^{-t/T}, \\quad \\Delta m = m_0 - m(t)",
      [
        ["Δm = 140 g (នៅសល់ 20 g)", "Δm = 140 g (remaining 20 g)"],
        ["Δm = 20 g", "Δm = 20 g"],
        ["Δm = 80 g", "Δm = 80 g"],
        ["Δm = 120 g", "Δm = 120 g"],
      ],
      "t = 15 ម៉ោង = 3T។ ម៉ាសនៅសល់ m = m₀ / 2³ = 160 / 8 = 20 g។ ម៉ាសដែលបំបែកបាត់ Δm = m₀ - m = 160 - 20 = 140 g!",
      "t = 3T => remaining m = 160 / 8 = 20 g. Mass decayed Δm = 160 - 20 = 140 g.",
      "ម៉ាសបំបែកបាត់ Δm = m₀ - m(t) កុំច្រឡំនឹងម៉ាសនៅសល់!"
    ),
  ],
  "les-g12-phys-06": [
    ex(
      "ex-g12-phys-06-1",
      "លំយោលបង្ខំ និងការគណនាប្រេកង់រ៉េសូណង់",
      "Forced Oscillations and Natural Frequency Drill",
      "ប្រព័ន្ធប៉ោលរ៉ឺស័រមួយមានម៉ាស m = 0.25 kg និង k = 100 N/m ស្ថិតក្រោមឥទ្ធិពលកម្លាំងបង្ខំ F(t) = F₀ cos(2π f t)។ គណនាប្រេកង់ f_r ដើម្បីឱ្យកើតរ៉េសូណង់៖",
      "Spring system m = 0.25 kg, k = 100 N/m driven by F(t) = F₀ cos(2π f t). Find resonance frequency f_r:",
      "f_r = f_0 = \\frac{1}{2\\pi} \\sqrt{\\frac{k}{m}}",
      [
        ["f_r ≈ 3.18 Hz (ω₀ = 20 rad/s)", "f_r ≈ 3.18 Hz (ω₀ = 20 rad/s)"],
        ["f_r = 10 Hz", "f_r = 10 Hz"],
        ["f_r = 20 Hz", "f_r = 20 Hz"],
        ["f_r = 6.28 Hz", "f_r = 6.28 Hz"],
      ],
      "ω₀ = √(k / m) = √(100 / 0.25) = √400 = 20 rad/s។ នាំឱ្យ f₀ = ω₀ / (2π) = 20 / (2π) = 10 / π ≈ 3.18 Hz!",
      "ω₀ = √(100 / 0.25) = 20 rad/s => f_r = 20 / (2π) ≈ 3.18 Hz.",
      "រ៉េសូណង់កើតឡើងពេល f_r = f₀ = (1/2π)√(k/m)!"
    ),
  ],
  "les-g12-phys-07": [
    ex(
      "ex-g12-phys-07-1",
      "រលកឈរលើខ្សែ និងការគណនាកម្លាំងតឹង T",
      "Standing Waves String Tension Drill",
      "ខ្សែប្រវែង L = 0.8 m ម៉ាស m = 1.6 g = 1.6 × 10⁻³ kg ចុងសងខាងភ្ជាប់ជាប់។ ប្រេកង់គ្រឹះ f₁ = 50 Hz។ គណនាកម្លាំងតឹង T នៃខ្សែ៖",
      "String L = 0.8 m, mass m = 1.6 g, fixed ends. Fundamental frequency f₁ = 50 Hz. Compute string tension T:",
      "v = 2 L f_1, \\quad \\mu = \\frac{m}{L}, \\quad T = \\mu \\cdot v^2",
      [
        ["T = 12.8 N", "T = 12.8 N"],
        ["T = 6.4 N", "T = 6.4 N"],
        ["T = 25.6 N", "T = 25.6 N"],
        ["T = 3.2 N", "T = 3.2 N"],
      ],
      "ល្បឿន v = 2 L f₁ = 2 × 0.8 × 50 = 80 m/s។ ម៉ាសលីនេអ៊ែរ µ = m / L = (1.6 × 10⁻³) / 0.8 = 2 × 10⁻³ kg/m។ កម្លាំងតឹង T = µ · v² = (2 × 10⁻³) × 80² = (2 × 10⁻³) × 6400 = 12.8 N!",
      "v = 2(0.8)(50) = 80 m/s. µ = 1.6×10⁻³ / 0.8 = 2×10⁻³ kg/m. T = µ v² = (2×10⁻³)(6400) = 12.8 N.",
      "v = 2 L f₁ រួច T = µ · v²!"
    ),
  ],
  "les-g12-phys-08": [
    ex(
      "ex-g12-phys-08-1",
      "បាតុភូតដុបផ្លែពេលប្រភព និងអ្នកស្តាប់ផ្លាស់ទីរកគ្នា",
      "Doppler Effect Mutual Approach Drill",
      "រថភ្លើង A បន្លឺស៊ីរ៉ែន f = 500 Hz រត់ដោយល្បឿន v_s = 20 m/s សំដៅរថភ្លើង B ដែលកំពុងរត់រក A ដោយល្បឿន v_o = 10 m/s (ល្បឿនសំឡេង v = 340 m/s)។ រកប្រេកង់ f' ដែលអ្នកនៅលើរថភ្លើង B ឮ៖",
      "Train A sounds siren f = 500 Hz at v_s = 20 m/s toward Train B moving toward A at v_o = 10 m/s (v = 340 m/s). Find heard frequency f':",
      "f' = f \\cdot \\frac{v + v_o}{v - v_s}",
      [
        ["f' ≈ 546.9 Hz", "f' ≈ 546.9 Hz"],
        ["f' = 500 Hz", "f' = 500 Hz"],
        ["f' = 480 Hz", "f' = 480 Hz"],
        ["f' = 600 Hz", "f' = 600 Hz"],
      ],
      "f' = f · (v + v_o) / (v - v_s) = 500 × (340 + 10) / (340 - 20) = 500 × (350 / 320) = 500 × 1.09375 ≈ 546.9 Hz!",
      "f' = 500 × (350 / 320) ≈ 546.88 Hz.",
      "ភាគយក (v + v_o) និងភាគបែង (v - v_s) ព្រោះខិតរកគ្នាទាំងសងខាង!"
    ),
  ],
  "les-g12-phys-09": [
    ex(
      "ex-g12-phys-09-1",
      "ច្បាប់ហ្វារ៉ាដេយ និងកម្លាំងអគ្គិសនីចលករអាំងឌ្វី",
      "Faraday's Law Induced EMF Drill",
      "របុំខ្សែមាន N = 200 ជុំ ផ្ទៃមុខកាត់ S = 0.05 m² ស្ថិតកាត់កែងក្នុងដែន B (θ = 0°)។ បើ B ថយចុះស្មើពី 0.8 T មក 0.2 T ក្នុងរយៈពេល Δt = 0.1 s គណនា e_i៖",
      "A coil of N = 200 turns, area S = 0.05 m² is perpendicular to B. Field drops from 0.8 T to 0.2 T in Δt = 0.1 s. Compute induced EMF |e_i|:",
      "|e_i| = N \\cdot \\frac{|\\Delta \\Phi|}{\\Delta t} = N \\cdot S \\cdot \\frac{|\\Delta B|}{\\Delta t}",
      [
        ["|e_i| = 60 V", "|e_i| = 60 V"],
        ["|e_i| = 30 V", "|e_i| = 30 V"],
        ["|e_i| = 120 V", "|e_i| = 120 V"],
        ["|e_i| = 6 V", "|e_i| = 6 V"],
      ],
      "|ΔB| = 0.8 - 0.2 = 0.6 T។ |e_i| = N · S · (|ΔB| / Δt) = 200 × 0.05 × (0.6 / 0.1) = 10 × 6 = 60 V!",
      "|e_i| = 200 × 0.05 × (0.6 / 0.1) = 60 V.",
      "|e_i| = N S (|ΔB| / Δt)!"
    ),
  ],
  "les-g12-phys-10": [
    ex(
      "ex-g12-phys-10-1",
      "ការបញ្ជូនអគ្គិសនី និងការប្រៀបធៀបខាតបង់",
      "Transmission Line Loss Comparison Drill",
      "គេបញ្ជូនអានុភាព P = 200 kW = 2 × 10⁵ W តាមខ្សែចម្លង R = 5 Ω។ ប្រៀបធៀបអានុភាពបាត់បង់ P_loss នៅពេល U₁ = 5 kV និងពេលដំឡើងដល់ U₂ = 50 kV៖",
      "Power P = 200 kW transmitted over R = 5 Ω line. Compare losses P_loss at U₁ = 5 kV vs stepped up U₂ = 50 kV:",
      "P_{loss} = R \\cdot I^2 = R \\cdot \\left(\\frac{P}{U}\\right)^2",
      [
        ["P_loss(1) = 8000 W (8 kW) និង P_loss(2) = 80 W (ថយចុះ 100 ដង)", "P_loss(1) = 8000 W and P_loss(2) = 80 W (100x lower)"],
        ["P_loss(1) = 4000 W និង P_loss(2) = 400 W", "P_loss(1) = 4000 W and P_loss(2) = 400 W"],
        ["P_loss(1) = 2000 W និង P_loss(2) = 20 W", "P_loss(1) = 2000 W and P_loss(2) = 20 W"],
        ["P_loss(1) = 10000 W និង P_loss(2) = 100 W", "P_loss(1) = 10000 W and P_loss(2) = 100 W"],
      ],
      "នៅ U₁ = 5000 V: I₁ = 200000 / 5000 = 40 A => P_loss₁ = 5 × 40² = 5 × 1600 = 8000 W = 8 kW។ នៅ U₂ = 50000 V: I₂ = 200000 / 50000 = 4 A => P_loss₂ = 5 × 4² = 80 W! ថយចុះ 100 ដង!",
      "I₁ = 40 A => Loss₁ = 5(1600) = 8000 W. I₂ = 4 A => Loss₂ = 5(16) = 80 W (100-fold reduction).",
      "កាលណា U កើន 10 ដង អានុភាពបាត់បង់ថយចុះ 10² = 100 ដង!"
    ),
  ],
  "les-g12-phys-11": [
    ex(
      "ex-g12-phys-11-1",
      "ចំណាំងផ្លាតកាត់ព្រីស និងមុំលំងាក D",
      "Prism Refraction and Deviation Angle Drill",
      "ព្រីសមួយមានមុំកំពូល A = 60° និងសន្ទស្សន៍ n = √2 ≈ 1.414 ដាក់ក្នុងខ្យល់ (n = 1)។ បើមុំទង្គិច i = 45° (sin 45° = √2/2) គណនាមុំលំងាក D៖",
      "A prism of apex A = 60° and n = √2 in air. If incident angle i = 45°, compute deviation angle D:",
      "\\sin i = n \\sin r, \\quad A = r + r', \\quad n \\sin r' = \\sin i', \\quad D = i + i' - A",
      [
        ["D = 30°", "D = 30°"],
        ["D = 45°", "D = 45°"],
        ["D = 15°", "D = 15°"],
        ["D = 60°", "D = 60°"],
      ],
      "sin 45° = √2 sin r => √2/2 = √2 sin r => sin r = 0.5 => r = 30°។ នាំឱ្យ r' = A - r = 60° - 30° = 30°។ តាមស៊ីមេទ្រី (i = i') នាំឱ្យ i' = 45°។ ដូចនេះ D = i + i' - A = 45° + 45° - 60° = 30° (លំងាកអប្បបរមា)!",
      "sin r = 0.5 => r = 30°. r' = 60 - 30 = 30° => i' = 45°. D = 45 + 45 - 60 = 30°.",
      "ប្រើរូបមន្តទាំងបួននៃព្រីសជាជំហានៗ!"
    ),
  ],
  "les-g12-phys-12": [
    ex(
      "ex-g12-phys-12-1",
      "ឡង់ទីស្តើង និងការកំណត់ទំហំរូបភាព",
      "Thin Lens Image Size Calculation Drill",
      "វត្ថុមានកម្ពស់ AB = 4 cm ដាក់កាត់កែងលើអ័ក្សដើមនៅចម្ងាយ d = 15 cm ពីមុខឡង់ទីពង្រួម f' = 10 cm។ គណនាកម្ពស់រូបភាព A'B'៖",
      "An object of height AB = 4 cm stands at d = 15 cm before a converging lens f' = 10 cm. Compute image height A'B':",
      "\\frac{1}{f'} = \\frac{1}{d} + \\frac{1}{d'}, \\quad \\gamma = -\\frac{d'}{d} = \\frac{\\overline{A'B'}}{\\overline{AB}}",
      [
        ["A'B' = 8 cm (បញ្ច្រាសទិស)", "A'B' = 8 cm (inverted)"],
        ["A'B' = 4 cm", "A'B' = 4 cm"],
        ["A'B' = 2 cm", "A'B' = 2 cm"],
        ["A'B' = 12 cm", "A'B' = 12 cm"],
      ],
      "1/d' = 1/10 - 1/15 = (3 - 2)/30 = 1/30 => d' = +30 cm។ γ = -d'/d = -30/15 = -2។ កម្ពស់រូបភាព A'B' = |γ| × AB = 2 × 4 cm = 8 cm!",
      "1/d' = 1/30 => d' = 30 cm. |γ| = 30 / 15 = 2 => A'B' = 2 × 4 = 8 cm.",
      "រក d' ជាមុន រួចគុណ AB នឹង |γ| = d'/d!"
    ),
  ],
  "les-g12-phys-13": [
    ex(
      "ex-g12-phys-13-1",
      "ពិសោធន៍យ៉ាំង និងចម្ងាយរវាងឆ្នូតភ្លឺ",
      "Young's Interference Distance Between Bright Fringes Drill",
      "ក្នុងពិសោធន៍យ៉ាំង a = 0.4 mm = 4 × 10⁻⁴ m, D = 1.5 m, λ = 500 nm = 5 × 10⁻⁷ m។ គណនាចម្ងាយរវាងឆ្នូតភ្លឺលំដាប់ k = +3 និង k = -3៖",
      "Young's double slit with a = 0.4 mm, D = 1.5 m, λ = 500 nm. Compute distance between 3rd bright fringes on either side (k = +3 to k = -3):",
      "i = \\frac{\\lambda D}{a}, \\quad \\Delta x = 2 \\cdot k \\cdot i = 6 i",
      [
        ["Δx = 11.25 mm", "Δx = 11.25 mm"],
        ["Δx = 5.625 mm", "Δx = 5.625 mm"],
        ["Δx = 1.875 mm", "Δx = 1.875 mm"],
        ["Δx = 7.5 mm", "Δx = 7.5 mm"],
      ],
      "i = λ D / a = (5 × 10⁻⁷ × 1.5) / (4 × 10⁻⁴) = (7.5 × 10⁻⁷) / (4 × 10⁻⁴) = 1.875 × 10⁻³ m = 1.875 mm។ ចម្ងាយពី k = -3 ដល់ k = +3 គឺ Δx = 6 × i = 6 × 1.875 mm = 11.25 mm!",
      "i = 1.875 mm. Distance between k = -3 and k = +3 is 6 i = 11.25 mm.",
      "ចម្ងាយរវាង k = +3 និង k = -3 ស្មើ 6 ដងនៃប្រឡោះព្រំ i!"
    ),
  ],
  "les-g12-phys-14": [
    ex(
      "ex-g12-phys-14-1",
      "បាតុភូតភូតូអេឡិចត្រិច និងល្បឿនអតិបរមា",
      "Photoelectric Maximum Speed Drill",
      "ពន្លឺមានប្រេកង់ f = 10¹⁵ Hz ចាំងលើលោហៈមានកម្មន្តច្រកចេញ W₀ = 2.0 eV (យក h = 6.63 × 10⁻³⁴ J·s, 1 eV = 1.6 × 10⁻¹⁹ J, m_e = 9.1 × 10⁻³¹ kg)។ គណនាល្បឿនអតិបរមា V_max របស់អេឡិចត្រុង៖",
      "Light f = 10¹⁵ Hz shines on metal with W₀ = 2.0 eV (h = 6.63 × 10⁻³⁴ J·s, m_e = 9.1 × 10⁻³¹ kg). Compute maximum electron velocity V_max:",
      "E = h f, \\quad E_{c\\,max} = h f - W_0 = \\frac{1}{2} m_e V_{max}^2 \\implies V_{max} = \\sqrt{\\frac{2 E_{c\\,max}}{m_e}}",
      [
        ["V_max ≈ 8.68 × 10⁵ m/s", "V_max ≈ 8.68 × 10⁵ m/s"],
        ["V_max ≈ 4.34 × 10⁵ m/s", "V_max ≈ 4.34 × 10⁵ m/s"],
        ["V_max ≈ 1.2 × 10⁶ m/s", "V_max ≈ 1.2 × 10⁶ m/s"],
        ["V_max ≈ 6.0 × 10⁵ m/s", "V_max ≈ 6.0 × 10⁵ m/s"],
      ],
      "E = 6.63 × 10⁻³⁴ × 10¹⁵ = 6.63 × 10⁻¹⁹ J ≈ 4.14 eV។ E_c_max = 4.14 - 2.0 = 2.14 eV = 2.14 × 1.6 × 10⁻¹⁹ J = 3.424 × 10⁻¹⁹ J។ V_max = √(2 × 3.424 × 10⁻¹⁹ / 9.1 × 10⁻³¹) = √(7.525 × 10¹¹) ≈ 8.675 × 10⁵ m/s!",
      "E = 4.14 eV => E_c = 2.14 eV = 3.424 × 10⁻¹⁹ J => V_max = √(2 E_c / m_e) ≈ 8.68 × 10⁵ m/s.",
      "ប្តូរ E_c_max ទៅជា Joule មុននឹងគណនាល្បឿន V_max = √(2 E_c / m_e)!"
    ),
  ],
  "les-g12-phys-15": [
    ex(
      "ex-g12-phys-15-1",
      "ប្រតិកម្មហ្វីស្យុង និងថាមពលបញ្ចេញក្នុង 1 ក្រាម",
      "U-235 Fission Energy in 1 Gram Drill",
      "ហ្វីស្យុងនៃស្នូល ²³⁵_92 U មួយបញ្ចេញថាមពលជាមធ្យម Q = 200 MeV = 3.2 × 10⁻¹¹ J (N_A = 6.02 × 10²³ mol⁻¹)។ គណនាថាមពលសរុប E បញ្ចេញដោយការហ្វីស្យុងសុទ្ធនៃ m = 1 g អ៊ុយរ៉ាញ៉ូម-235៖",
      "Fission of one ²³⁵_92 U nucleus releases Q = 200 MeV = 3.2 × 10⁻¹¹ J (N_A = 6.02 × 10²³). Find total energy released by complete fission of 1 g of U-235:",
      "N = \\frac{m}{M} \\cdot N_A, \\quad E_{total} = N \\cdot Q",
      [
        ["E_total ≈ 8.2 × 10¹⁰ J ≈ 82 GJ (ស្មើដុតធ្យូងថ្ម ~ 2.8 តោន)", "E_total ≈ 8.2 × 10¹⁰ J = 82 GJ (equivalent to ~2.8 tons of coal)"],
        ["E_total ≈ 8.2 × 10⁶ J", "E_total ≈ 8.2 × 10⁶ J"],
        ["E_total ≈ 1.6 × 10¹² J", "E_total ≈ 1.6 × 10¹² J"],
        ["E_total ≈ 4.1 × 10¹¹ J", "E_total ≈ 4.1 × 10¹¹ J"],
      ],
      "ចំនួនស្នូល N = (1 g / 235 g/mol) × 6.02 × 10²³ ≈ 2.56 × 10²¹ ស្នូល។ E_total = 2.56 × 10²¹ × 3.2 × 10⁻¹¹ J ≈ 8.19 × 10¹⁰ J ≈ 82 GJ!",
      "N = (1 / 235) × 6.02 × 10²³ = 2.56 × 10²¹ nuclei. E_total = 2.56 × 10²¹ × 3.2 × 10⁻¹¹ J ≈ 8.2 × 10¹⁰ J = 82 GJ.",
      "N = (m / M) · N_A រួចគុណនឹង Q ក្នុងមួយស្នូល!"
    ),
  ],
  "les-g12-phys-16": [
    ex(
      "ex-g12-phys-16-1",
      "ថាមពលក្នុងនៃឧស្ម័នបរិសុទ្ធ",
      "Ideal Gas Internal Energy",
      "ឧស្ម័នម៉ូណូអាតូម $n = 4\\text{ mol}$ នៅសីតុណ្ហភាព $T = 250\\text{ K}$ ($R = 8.31\\text{ J/mol}\\cdot\\text{K}$)។ គណនាថាមពលក្នុង $U = \\frac{3}{2}nRT$ ៖",
      "A monatomic gas has n = 4 mol at T = 250 K (R = 8.31). Find internal energy U:",
      "U = \\frac{3}{2} n R T",
      [
        ["12,465 J", "12,465 J"],
        ["8,310 J", "8,310 J"],
        ["24,930 J", "24,930 J"],
        ["4,155 J", "4,155 J"],
      ],
      "$U = 1.5 \\times 4 \\times 8.31 \\times 250 = 12{,}465\\text{ J}$។",
      "U = 1.5 × 4 × 8.31 × 250 = 12,465 J.",
      "ម៉ូណូអាតូមប្រើមេគុណ $\\frac{3}{2}$!"
    ),
  ],
  "les-g12-phys-17": [
    ex(
      "ex-g12-phys-17-1",
      "ច្បាប់ទី ១ ទែម៉ូឌីណាមិច",
      "First Law of Thermodynamics",
      "ឧស្ម័នរីកមាឌអ៊ីសូបារក្រោមសម្ពាធ $P = 2 \\times 10^5\\text{ Pa}$ ពី $V_1 = 0.01\\text{ m}^3$ ទៅ $V_2 = 0.03\\text{ m}^3$ និងស្រូបកម្ដៅ $Q = 6{,}000\\text{ J}$។ រក $\\Delta U$ ៖",
      "Gas expands isobarically at P = 2×10⁵ Pa from 0.01 m³ to 0.03 m³ while absorbing Q = 6000 J. Find ΔU:",
      "W = P(V_2 - V_1), \\quad \\Delta U = Q - W",
      [
        ["+2,000 J", "+2,000 J"],
        ["+10,000 J", "+10,000 J"],
        ["+4,000 J", "+4,000 J"],
        ["-2,000 J", "-2,000 J"],
      ],
      "$W = 2 \\times 10^5 \\times 0.02 = 4{,}000\\text{ J} \\implies \\Delta U = 6{,}000 - 4{,}000 = +2{,}000\\text{ J}$។",
      "W = 4,000 J ⇒ ΔU = 6,000 - 4,000 = +2,000 J.",
      "កម្មន្តរីកមាឌ $W = P\\Delta V$ ត្រូវដកចេញពី $Q$!"
    ),
  ],
  "les-g12-phys-18": [
    ex(
      "ex-g12-phys-18-1",
      "ទិន្នផលកាណូ",
      "Carnot Efficiency",
      "ម៉ាស៊ីនកាណូដំណើរការរវាង $T_H = 500\\text{ K}$ និង $T_C = 300\\text{ K}$។ រកទិន្នផលអតិបរមា៖",
      "Carnot engine between T_H = 500 K and T_C = 300 K. Maximum efficiency?",
      "e_{\\max} = 1 - \\frac{T_C}{T_H}",
      [
        ["40%", "40%"],
        ["60%", "60%"],
        ["50%", "50%"],
        ["20%", "20%"],
      ],
      "$e_{\\max} = 1 - \\frac{300}{500} = 1 - 0.60 = 0.40 = 40\\%$។",
      "1 - 300/500 = 0.40 = 40%.",
      "ប្រើ $1 - T_C / T_H$ (សីតុណ្ហភាពជា Kelvin)!"
    ),
  ],
  "les-g12-phys-19": [
    ex(
      "ex-g12-phys-19-1",
      "កម្លាំងឡូរ៉ង់លើអេឡិចត្រុង",
      "Lorentz Force",
      "បន្ទុក $q = 2 \\times 10^{-6}\\text{ C}$ ផ្លាស់ទីល្បឿន $v = 10^5\\text{ m/s}$ កែងនឹងដែន $B = 0.5\\text{ T}$។ រកកម្លាំង $F$ ៖",
      "Charge q = 2×10⁻⁶ C moves at v = 10⁵ m/s perpendicular to B = 0.5 T. Force F?",
      "F = |q| v B \\sin 90^\\circ",
      [
        ["0.1 N", "0.1 N"],
        ["1.0 N", "1.0 N"],
        ["0.01 N", "0.01 N"],
        ["0.2 N", "0.2 N"],
      ],
      "$F = 2 \\times 10^{-6} \\times 10^5 \\times 0.5 = 0.1\\text{ N}$។",
      "F = (2×10⁻⁶)(10⁵)(0.5) = 0.1 N.",
      "$F = |q|vB\\sin\\alpha$!"
    ),
  ],
  "les-g12-phys-20": [
    ex(
      "ex-g12-phys-20-1",
      "ច្បាប់ Faraday",
      "Faraday's Law",
      "ភ្លុចម៉ាញេទិចកាត់បូប៊ីនថយពី $0.8\\text{ Wb}$ មក $0.2\\text{ Wb}$ ក្នុង $\\Delta t = 0.3\\text{ s}$។ រក $|e|$ ៖",
      "Magnetic flux drops from 0.8 Wb to 0.2 Wb in 0.3 s. Magnitude of induced EMF |e|?",
      "|e| = \\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right|",
      [
        ["2 V", "2 V"],
        ["0.6 V", "0.6 V"],
        ["1.8 V", "1.8 V"],
        ["0.2 V", "0.2 V"],
      ],
      "$|e| = \\frac{|0.2 - 0.8|}{0.3} = \\frac{0.6}{0.3} = 2\\text{ V}$។",
      "|e| = 0.6 / 0.3 = 2 V.",
      "$|e| = |\\Delta\\Phi / \\Delta t|$!"
    ),
  ],
  "les-g12-phys-21": [
    ex(
      "ex-g12-phys-21-1",
      "ការបន្ថែមធាតុក្នុងសឺមីកុងឌុចទ័រ",
      "Semiconductor Doping",
      "ការបន្ថែមផូស្វ័រ ($\\text{P}$, វ៉ាឡង់ ៥) ចូលក្នុងស៊ីលីស្យូម ($\\text{Si}$, វ៉ាឡង់ ៤) បង្កើតបានសឺមីកុងឌុចទ័រប្រភេទណា?",
      "Doping silicon (Group IV) with phosphorus (Group V) creates what type of semiconductor?",
      "\\text{Group V} \\implies \\text{extra electron}",
      [
        ["ប្រភេទ N", "n-type"],
        ["ប្រភេទ P", "p-type"],
        ["អ៊ីសូឡង់", "Insulator"],
        ["លោហៈសុទ្ធ", "Pure metal"],
      ],
      "វ៉ាឡង់ ៥ ផ្តល់អេឡិចត្រុងសេរីលើស $\\implies$ ប្រភេទ N!",
      "Group V donates extra electrons ⇒ n-type semiconductor.",
      "N = Negative (អេឡិចត្រុង), P = Positive (ប្រហោង)!"
    ),
  ],
  "les-g12-phys-22": [
    ex(
      "ex-g12-phys-22-1",
      "ការបញ្ចេញហ្វូតុង Bohr",
      "Bohr Photon Emission",
      "អេឡិចត្រុងអ៊ីដ្រូសែនធ្លាក់ពី $n = 3$ ($-1.51\\text{ eV}$) មក $n = 2$ ($-3.40\\text{ eV}$)។ គណនាថាមពលហ្វូតុងបញ្ចេញ៖",
      "Hydrogen electron drops from n = 3 (-1.51 eV) to n = 2 (-3.40 eV). Emitted photon energy?",
      "\\Delta E = E_3 - E_2",
      [
        ["1.89 eV", "1.89 eV"],
        ["4.91 eV", "4.91 eV"],
        ["3.40 eV", "3.40 eV"],
        ["10.2 eV", "10.2 eV"],
      ],
      "$\\Delta E = -1.51 - (-3.40) = 1.89\\text{ eV}$។",
      "-1.51 - (-3.40) = 1.89 eV.",
      "$\\Delta E = E_{\\text{ខ្ពស់}} - E_{\\text{ទាប}}$!"
    ),
  ],
  "les-g12-phys-23": [
    ex(
      "ex-g12-phys-23-1",
      "កម្លាំងគ្រឹះទាំង ៤",
      "Fundamental Forces",
      "តើកម្លាំងគ្រឹះមួយណាដែលចងភ្ជាប់ប្រូតុង និងណឺត្រុងក្នុងស្នូលអាតូម?",
      "Which fundamental force binds protons and neutrons inside the atomic nucleus?",
      "\\text{Strong Nuclear Force}",
      [
        ["កម្លាំងនុយក្លេអ៊ែរខ្លាំង", "Strong nuclear force"],
        ["កម្លាំងទំនាញសកល", "Gravitational force"],
        ["កម្លាំងអេឡិចត្រូម៉ាញេទិច", "Electromagnetic force"],
        ["កម្លាំងកកិត", "Friction force"],
      ],
      "កម្លាំងនុយក្លេអ៊ែរខ្លាំងឈ្នះកម្លាំងច្រានអេឡិចត្រូស្តាទិចរវាងប្រូតុង!",
      "The strong nuclear force overcomes electrostatic repulsion between protons.",
      "ចងភ្ជាប់ស្នូល = កម្លាំងនុយក្លេអ៊ែរខ្លាំង!"
    ),
  ],
};

export function getG12PhysicsInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_PHYS_EXERCISES[lessonId];
}
