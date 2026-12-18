// ==============================================================================
// ScienceKH — Grade 9 Biology Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 20 Grade 9 Biology Blocks, MoEYS + Brevet)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G9_BIOLOGY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Photosynthesis & Plant Respiration
  "les-g9-bio-07": chk(
    "chk-g9b-07",
    "តើផ្នែកណានៃសរសៃនាំក្នុងស្លឹករុក្ខជាតិដែលដឹកនាំ **គ្លុយកូស/ស្ករ** ពីស្លឹកទៅចិញ្ចឹមឫស និងផ្លែ?",
    "Which vascular tissue inside the leaf vein carries synthesized sugars from leaves to roots and fruits?",
    [
      ["ផ្លូអែម (Phloem)", "Phloem"],
      ["ស៊ីឡែម (Xylem)", "Xylem"],
      ["ស្រទាប់គុយទីគុល (Cuticle)", "Cuticle"],
      ["កោសិកាឆ្មាំ (Guard cell)", "Guard cell"],
    ],
    "ស៊ីឡែមដឹកនាំទឹក+ខនិជពីឫសឡើងលើ; **ផ្លូអែម** ដឹកនាំសារធាតុសរីរាង្គ (ស្ករ) ទៅគ្រប់ផ្នែក ។",
    "Phloem distributes synthesized sugars from leaves to sinks; xylem carries water upward.",
  ),
  "les-g9-bio-08": chk(
    "chk-g9b-08",
    "ក្នុងដំណើររស្មីសំយោគ តើឧស្ម័នអ្វីត្រូវបានរុក្ខជាតិ **ស្រូបចូល** និងឧស្ម័នអ្វីត្រូវបាន **បញ្ចេញចោល**?",
    "During active photosynthesis, which gas is absorbed and which gas is released?",
    [
      ["ស្រូបចូល CO₂, បញ្ចេញចោល O₂", "Absorbs CO₂, releases O₂"],
      ["ស្រូបចូល O₂, បញ្ចេញចោល CO₂", "Absorbs O₂, releases CO₂"],
      ["ស្រូបចូល N₂, បញ្ចេញចោល CO₂", "Absorbs N₂, releases CO₂"],
      ["ស្រូបចូល CO₂, បញ្ចេញចោល CH₄", "Absorbs CO₂, releases CH₄"],
    ],
    "$6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2\\uparrow$ ។",
    "Chloroplasts absorb atmospheric CO₂ and release O₂ gas.",
  ),
  "les-g9-bio-09": chk(
    "chk-g9b-09",
    "នៅពេលយប់គ្មានពន្លឺ តើកោសិកាស្លឹកឈើធ្វើសកម្មភាពឧស្ម័នមួយណាតែឯង?",
    "At night in complete darkness, which cellular gas-exchange process occurs in plant leaves?",
    [
      ["ដង្ហើម (ស្រូប O₂ បញ្ចេញ CO₂)", "Respiration only (absorbs O₂, emits CO₂)"],
      ["រស្មីសំយោគ (ស្រូប CO₂ បញ្ចេញ O₂)", "Photosynthesis only (absorbs CO₂, emits O₂)"],
      ["ទាំងរស្មីសំយោគ និងដង្ហើម", "Both photosynthesis and respiration"],
      ["ឈប់ផ្លាស់ប្តូរឧស្ម័នទាំងស្រុង", "All gas exchange ceases"],
    ],
    "គ្មានពន្លឺ = គ្មានរស្មីសំយោគ ប៉ុន្តែមីតូកុងឌ្រីនៅតែដកដង្ហើម ២៤ ម៉ោង ។",
    "Without light, photosynthesis halts while mitochondrial respiration continues 24/7.",
  ),
  "les-g9-bio-u1-exam": chk(
    "chk-g9b-u1",
    "ពេលបន្តក់ទឹកអ៊ីយ៉ូតលើស្លឹកស្ងោរដកក្លរ៉ូភីលរួច តើផ្នែកណាប្រែជា **ពណ៌ខៀវចាស់/ខ្មៅ**?",
    "After decolorizing a leaf in boiling ethanol, which region turns dark blue-black when stained with iodine?",
    [
      ["ផ្នែកដែលទទួលពន្លឺ និងមានក្លរ៉ូភីល (មានម្សៅអាមីដុង)", "Regions with both chlorophyll and sunlight exposure (starch present)"],
      ["ផ្នែកគ្របក្រដាសខ្មៅ 48 ម៉ោង", "Regions covered by black foil for 48 hours"],
      ["ផ្នែកស្លឹកពណ៌សគ្មានក្លរ៉ូភីល", "White variegated regions lacking chlorophyll"],
      ["ទងស្លឹកស្ងួតគ្មានពន្លឺ", "Shade-kept petioles"],
    ],
    "អ៊ីយ៉ូតប្តូរពណ៌ខៀវខ្មៅតែពេលជួបម្សៅអាមីដុងផលិតពីរស្មីសំយោគ ។",
    "Iodine turns blue-black strictly where photosynthetic starch was made.",
  ),

  // Unit 2: Nervous, Endocrine & Sensory Systems
  "les-g9-bio-01": chk(
    "chk-g9b-01",
    "ចលនារេផ្លិចឆាប់រហ័សពេលដៃប៉ះវត្ថុក្តៅ (មុនខួរធំគិត) ត្រូវបានបញ្ជាផ្ទាល់ដោយមជ្ឈមណ្ឌលណា?",
    "Which CNS organ directly executes the rapid withdrawal reflex when a hand touches a hot stove?",
    [
      ["ខួរឆ្អឹងខ្នង (Spinal cord)", "Spinal cord"],
      ["ខួរធំ (Cerebral cortex)", "Cerebrum"],
      ["ខួរតូច (Cerebellum)", "Cerebellum"],
      ["ក្រពេញទីរ៉ូអ៊ីត (Thyroid)", "Thyroid gland"],
    ],
    "ធ្នូរេផ្លិចការពាររាងកាយឆ្លងកាត់ **ខួរឆ្អឹងខ្នង** ភ្លាមៗដោយស្វ័យប្រវត្តិ ។",
    "Spinal reflex arcs bypass slow conscious cerebral deliberation.",
  ),
  "les-g9-bio-02": chk(
    "chk-g9b-02",
    "អ័រម៉ូនណាមួយផលិតដោយ **លំពែង** ដើម្បី **បញ្ចុះ** កម្រិតជាតិស្ករគ្លុយកូសក្នុងឈាមក្រោយញ៉ាំបាយ?",
    "Which pancreatic hormone LOWERS blood glucose levels after a meal?",
    [
      ["អាំងស៊ុយលីន (Insulin)", "Insulin"],
      ["គ្លូកាហ្គុង (Glucagon)", "Glucagon"],
      ["ទីរ៉ុកស៊ីន (Thyroxine)", "Thyroxine"],
      ["អាដ្រេណាលីន (Adrenaline)", "Adrenaline"],
    ],
    "អាំងស៊ុយលីនជំរុញកោសិកាស្រូបគ្លុយកូស និងស្តុកជាគ្លីកូសែនក្នុងថ្លើម ។",
    "Insulin stimulates cellular glucose uptake and hepatic glycogen storage.",
  ),
  "les-g9-bio-03": chk(
    "chk-g9b-03",
    "សិស្សម្នាក់មើលអក្សរឆ្ងាយព្រិល (ភ្នែកមីញ៉ូប — រូបភាពផ្តុំមុខរ៉េទីន) ។ តើត្រូវពាក់វ៉ែនតាឡង់ទីអ្វី?",
    "A myopic student focuses distant images in front of the retina. Which corrective spectacle lens is needed?",
    [
      ["ឡង់ទីពង្រីក (Concave / - δ)", "Diverging (concave, - δ) lens"],
      ["ឡង់ទីប្រមូល (Convex / + δ)", "Converging (convex, + δ) lens"],
      ["កញ្ចក់រាបធម្មតា", "Flat glass"],
      ["ព្រីសត្រីកោណ", "Triangular prism"],
    ],
    "ឡង់ទីពង្រីកបំបែកកាំពន្លឺឱ្យរូបភាពរំកិលថយក្រោយចំលើរ៉េទីន ។",
    "A diverging concave lens pushes focus back onto the retina.",
  ),
  "les-g9-bio-u2-exam": chk(
    "chk-g9b-u2",
    "កោសិកាប្រសាទផ្លាស់ប្តូរព័ត៌មានឆ្លងកាត់ចន្លោះ **ស៊ីណាប់** ពីអាក់សូនទៅដែនឌ្រីតដោយសារអ្វី?",
    "How do impulses cross the synaptic cleft from one neuron's axon to the next neuron's dendrite?",
    [
      ["សារធាតុគីមីបញ្ជូនប្រសាទ (Neurotransmitters)", "Chemical neurotransmitters"],
      ["ចរន្តលោហៈទង់ដែង", "Copper-wire electrical arc"],
      ["គោលិកាឈាមក្រហម", "Red blood cells"],
      ["សរសៃពួរសាច់ដុំ", "Tendon fibers"],
    ],
    "ស៊ីណាប់បញ្ជូនសញ្ញាទិសតែមួយតាមសារធាតុគីមី Neurotransmitters ។",
    "Axon terminals release chemical neurotransmitters across the synapse.",
  ),

  // Unit 3: Body Defenses, Immunity & ABO Blood Compatibility
  "les-g9-bio-05": chk(
    "chk-g9b-05",
    "ហេតុអ្វី **វ៉ាក់សាំង** ការពារជំងឺឆ្លងបានរយៈពេលយូរជាងការចាក់សេរ៉ូម?",
    "Why does a vaccine provide much longer-lasting protection than an injection of therapeutic serum?",
    [
      [
        "វ៉ាក់សាំងជំរុញរាងកាយឱ្យបង្កើត **កោសិកាចងចាំ (Memory cells)** និងផលិតអង់ទីគ័រដោយខ្លួនឯង",
        "Vaccines induce active immunity with self-made antibodies and long-lived memory cells",
      ],
      ["វ៉ាក់សាំងជាថ្នាំផ្សះខ្លាំងបំផុត", "Vaccines are ultra-strong antibiotics"],
      ["វ៉ាក់សាំងប្តូរក្រុមឈាមមនុស្ស", "Vaccines alter ABO blood groups"],
      ["សេរ៉ូមគ្មានអង់ទីគ័រទេ", "Serum contains zero antibodies"],
    ],
    "វ៉ាក់សាំងជាភាពស៊ាំសកម្មបង្កើតកោសិកាចងចាំ; សេរ៉ូមជាអង់ទីគ័រខ្ចីបណ្តោះអាសន្ន ។",
    "Vaccines stimulate active memory cell formation, unlike short-lived passive serum.",
  ),
  "les-g9-bio-10": chk(
    "chk-g9b-10",
    "អ្នកជំងឺក្រុមឈាម **O** អាចទទួលគោលិកាក្រហមពីក្រុមឈាមណាបានដោយសុវត្ថិភាព?",
    "Which ABO donor blood type can a Type O patient safely receive?",
    [
      ["ក្រុម O តែមួយគត់ (គ្មានអង់ទីហ្សែន A ឬ B)", "Only Type O (lacks both A and B antigens)"],
      ["ក្រុម A, B, AB, និង O ទាំងអស់", "All four types A, B, AB, and O"],
      ["ក្រុម AB តែមួយ", "Only Type AB"],
      ["ក្រុម A និង O", "Type A and O"],
    ],
    "ក្រុម O មានទាំង anti-A និង anti-B ក្នុងប្លាស្មា ដូច្នេះទទួលបានតែឈាម O ប៉ុណ្ណោះ! ",
    "Type O plasma has both anti-A and anti-B, so it safely accepts only Type O RBCs.",
  ),
  "les-g9-bio-10-p1": chk(
    "chk-g9b-10p1",
    "តេស្តឈាមលើកញ្ចក់៖ តំណក់ឈាម **កកទាំងសេរ៉ូម anti-A និង anti-B** ។ តើវាជាក្រុមឈាមអ្វី?",
    "Blood slide test: a patient's sample clumps with BOTH anti-A and anti-B serums. Identify the blood type:",
    [
      ["ក្រុមឈាម AB", "Type AB"],
      ["ក្រុមឈាម O", "Type O"],
      ["ក្រុមឈាម A", "Type A"],
      ["ក្រុមឈាម B", "Type B"],
    ],
    "កកជាមួយទាំងពីរ = មានទាំងអង់ទីហ្សែន A និង B លើគោលិកាក្រហម → ក្រុម AB ។",
    "Clumping with both serums confirms both A and B antigens (Type AB).",
  ),
  "les-g9-bio-u3-exam": chk(
    "chk-g9b-u3",
    "ប្រៀបធៀបកម្រិតអង់ទីគ័រក្រោយចាក់វ៉ាក់សាំងដូសទី ១ ធៀបនឹងដូសរំលឹកទី ២៖",
    "Compare antibody kinetics after Booster Dose 2 vs. Primary Dose 1:",
    [
      [
        "ដូសទី ២ កើនឡើងលឿនជាង (១–៣ ថ្ងៃ) និងខ្ពស់ជាងច្រើនដងដោយសារកោសិកាចងចាំ",
        "Dose 2 surges far faster (1–3 days) and reaches much higher levels via memory cells",
      ],
      ["ដូសទី ២ យឺត និងទាបជាងដូសទី ១", "Dose 2 is slower and weaker"],
      ["ដូសទាំងពីរដូចគ្នាទាំងស្រុង", "Both curves are identical"],
      ["ដូសទី ២ ឈប់ផលិតអង់ទីគ័រ", "Dose 2 halts antibody production"],
    ],
    "ការឆ្លើយតបស៊ាំលើកទី ២ ពឹងលើកោសិកាចងចាំ Memory B cells ។",
    "Memory B cells produce a swift, amplified secondary antibody response.",
  ),

  // Unit 4: Pathogens, Infectious & Non-Communicable Diseases
  "les-g9-bio-11": chk(
    "chk-g9b-11",
    "តើភ្នាក់ងារបង្ករោគប្រភេទណា **មិនមែនជាកោសិកា** ហើយ **មិនអាចសម្លាប់ដោយថ្នាំផ្សះ** បានទេ?",
    "Which acellular pathogen class replicates ONLY inside living host cells and ignores antibiotics?",
    [
      ["វីរុស (Viruses)", "Viruses"],
      ["បាក់តេរី (Bacteria)", "Bacteria"],
      ["ប្រូតូសូអ៊ែ (Protozoa)", "Protozoa"],
      ["ផ្សិត (Fungi)", "Fungi"],
    ],
    "វីរុសគ្មានស៊ីតូប្លាស ឬជញ្ជាំងកោសិកាទេ ដូច្នេះថ្នាំផ្សះមិនប៉ះពាល់វាឡើយ ។",
    "Viruses lack cellular structures and metabolic targets for antibiotics.",
  ),
  "les-g9-bio-12": chk(
    "chk-g9b-12",
    "ផ្គូផ្គងមូសចម្លងរោគ៖ មូសខ្លា **Aedes** ខាំពេលថ្ងៃចម្លង _____; មូសដែកគោល **Anopheles** ខាំពេលយប់ចម្លង _____ ។",
    "Match mosquito vectors: daytime Aedes spreads _____; nocturnal Anopheles spreads _____.",
    [
      ["គ្រុនឈាម (Dengue) — គ្រុនចាញ់ (Malaria)", "Dengue — Malaria"],
      ["គ្រុនចាញ់ (Malaria) — គ្រុនឈាម (Dengue)", "Malaria — Dengue"],
      ["របេង — អេដស៍", "Tuberculosis — AIDS"],
      ["អាសន្នរោគ — តេតាណូស", "Cholera — Tetanus"],
    ],
    "Aedes (ថ្ងៃ) → វីរុសគ្រុនឈាម; Anopheles (យប់) → ប្រូតូសូអ៊ែគ្រុនចាញ់ ។",
    "Day-biting Aedes carries Dengue; night-biting Anopheles carries Malaria.",
  ),
  "les-g9-bio-13": chk(
    "chk-g9b-13",
    "កង្វះ **វីតាមីន A** (ខ្វះបន្លែបៃតងលឿង ផ្លែស្វាយ ល្ពៅ ថ្លើម) បង្កជំងឺភ្នែកអ្វីដល់កុមារ?",
    "Vitamin A deficiency mainly impairs retinal rod cells and causes what eye condition?",
    [
      ["ជំងឺខ្វាក់មាន់ (មើលមិនឃើញពេលព្រលប់/ទីងងឹត)", "Night blindness (Nyctalopia)"],
      ["ជំងឺកកពក", "Goiter"],
      ["ជំងឺខ្វះឈាមក្រហម", "Anemia"],
      ["ជំងឺលើសសម្ពាធឈាម", "Hypertension"],
    ],
    "វីតាមីន A ចាំបាច់សម្រាប់សំយោគសារធាតុពណ៌ Rhodopsin ក្នុងកោសិកាដំបងលើរ៉េទីន ។",
    "Vitamin A synthesizes rhodopsin pigment in dim-light rod cells.",
  ),
  "les-g9-bio-u4-exam": chk(
    "chk-g9b-u4",
    "ជំងឺណាមួយខាងក្រោមជា **ជំងឺមិនឆ្លង** (មិនឆ្លងតាមមេរោគពីមនុស្សម្នាក់ទៅម្នាក់ទៀត)?",
    "Which condition below is a non-communicable disease (not caused by contagious microbes)?",
    [
      ["ជំងឺទឹកនោមផ្អែមប្រភេទ ២ និងលើសឈាម", "Type 2 diabetes & hypertension"],
      ["ជំងឺរបេងសួត", "Pulmonary tuberculosis"],
      ["ជំងឺគ្រុនឈាម", "Dengue fever"],
      ["ជំងឺអាសន្នរោគ", "Cholera"],
    ],
    "ទឹកនោមផ្អែមប្រភេទ ២ និងលើសសម្ពាធឈាមកើតពីរបបអាហារ ចលនា និងកត្តាតំណពូជ ។",
    "Metabolic & cardiovascular NCDs are non-contagious.",
  ),

  // Unit 5: Chromosomes, Mendelian Genetics & Brevet Capstone
  "les-g9-bio-04": chk(
    "chk-g9b-04",
    "ក្នុងមនុស្ស តើក្រូម៉ូសូមភេទរបស់ **កាម៉ែតម្តាយ (ស៊ុត)** និង **មេជីវិតឪពុក (ឈ្មោល)** ខុសគ្នាដូចម្តេច?",
    "How do human female egg sex chromosomes differ from male sperm sex chromosomes?",
    [
      [
        "ស៊ុតម្តាយមានតែ X ជានិច្ច; មេជីវិតឪពុកមាន ៥០% X និង ៥០% Y",
        "Eggs always carry X; sperm carry 50% X and 50% Y",
      ],
      [
        "ស៊ុតម្តាយមាន ៥០% Y; មេជីវិតឪពុកមានតែ X",
        "Eggs carry 50% Y; sperm only X",
      ],
      ["ទាំងពីរសុទ្ធតែ XX និង XY ឌីប្លូអ៊ីត", "Both gametes carry diploid XX/XY"],
      ["កាម៉ែតគ្មានក្រូម៉ូសូមភេទទេ", "Gametes carry no sex chromosomes"],
    ],
    "ដោយស្រីជា XX → ស៊ុតនីមួយៗ $n=22+X$; ប្រុសជា XY → កាម៉ែត $22+X$ ឬ $22+Y$ ។",
    "Maternal meiosis yields only X eggs; paternal meiosis yields half X and half Y sperm.",
  ),
  "les-g9-bio-06": chk(
    "chk-g9b-06",
    "បង្កាត់សណ្តែក $Aa \\times Aa$ (A មូល > a ជ្រួញ) ។ តើផលធៀបផេណូទីបនៅ $F_2$ គឺប៉ុន្មាន?",
    "Crossing monohybrid Aa × Aa (A round > a wrinkled) produces what F2 phenotypic ratio?",
    [
      ["3 គ្រាប់មូល : 1 គ្រាប់ជ្រួញ (75% : 25%)", "3 Round : 1 Wrinkled (75% : 25%)"],
      ["1 គ្រាប់មូល : 1 គ្រាប់ជ្រួញ (50% : 50%)", "1 Round : 1 Wrinkled"],
      ["100% គ្រាប់មូល", "100% Round"],
      ["1 គ្រាប់មូល : 2 កណ្តាល : 1 ជ្រួញ", "1:2:1"],
    ],
    "1 AA + 2 Aa បង្ហាញគ្រាប់មូល (3 ភាគ) ទល់នឹង 1 aa គ្រាប់ជ្រួញ (1 ភាគ) ។",
    "Genotypes 1 AA : 2 Aa : 1 aa translate to 3 dominant : 1 recessive phenotype.",
  ),
  "les-g9-bio-06-p1": chk(
    "chk-g9b-06p1",
    "បង្កាត់សាកទន្សាយខ្មៅមិនស្គាល់ហ្សែនជាមួយទន្សាយស ($bb$) ចេញកូនខ្មៅ ១០ និងស ១០ ។ តើមេបាខ្មៅជាអ្វី?",
    "Test-crossing a black rabbit with white (bb) produces 10 black and 10 white kits. What is the black parent's genotype?",
    [
      ["Bb (អេតេរ៉ូស៊ីកូត)", "Bb (Heterozygous)"],
      ["BB (សុទ្ធលេចធ្លោ)", "BB (Homozygous dominant)"],
      ["bb", "bb"],
      ["មិនអាចកំណត់បាន", "Undetermined"],
    ],
    "ផលធៀប 10 : 10 = 1 : 1 ជាលទ្ធផលបង្កាត់សាក $Bb \\times bb$ ។",
    "A 1:1 split proves the dominant-looking parent is heterozygous Bb.",
  ),
  "les-g9-bio-u5-exam": chk(
    "chk-g9b-u5",
    "បង្កាត់ $TT$ (ខ្ពស់) $\\times$ $Tt$ (ខ្ពស់កូនកាត់) ។ តើកូនជាមធ្យមមានផេណូទីប និងហ្សែនណូទីបយ៉ាងណា?",
    "Cross homozygous tall (TT) with heterozygous tall (Tt). Predict offspring genotype & phenotype:",
    [
      ["៥០% TT + ៥០% Tt (ទាំងអស់ ១០០% ដើមខ្ពស់!)", "50% TT + 50% Tt (100% Tall phenotype)"],
      ["៧៥% ខ្ពស់ : ២៥% ទាប", "75% Tall : 25% Dwarf"],
      ["៥០% ខ្ពស់ : ៥០% ទាប", "50% Tall : 50% Dwarf"],
      ["១០០% ទាប tt", "100% Dwarf"],
    ],
    "$TT \\times Tt$ ផ្តល់កូន TT និង Tt ស្មើគ្នា គ្មាន $tt$ ទាបកើតឡើងទេ! ",
    "Parent TT always donates dominant T, ensuring 100% tall offspring (50% TT, 50% Tt).",
  ),
};

const RAW_G9_BIOLOGY_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1: Photosynthesis & Plant Respiration
  "les-g9-bio-07": [
    ex(
      "ex-g9b-07-1",
      "សង្កេតផ្នែកស្លឹក និងមុខងារបន្ស៊ាំរស្មីសំយោគ",
      "Leaf Structure-to-Function Audit",
      "ហេតុអ្វីជាលិកា **ស្ពោត (Spongy mesophyll)** មានចន្លោះខ្យល់ធំទូលាយ ខណៈ **ជាលិកាប៉ាលីសាត** រៀបជួរឈរជិតគ្នា?",
      "Why does spongy mesophyll feature large air pockets whereas palisade cells pack tightly vertically?",
      "\\text{Palisade (Light)} + \\text{Spongy (Gas } \\text{CO}_2\\text{)}",
      [
        [
          "ប៉ាលីសាតឈរជិតគ្នាចាប់ពន្លឺពីលើអតិបរមា; ស្ពោតមានចន្លោះខ្យល់ឱ្យ CO₂ សាយដល់គ្រប់កោសិកា",
          "Palisade maximizes vertical photon absorption; spongy air spaces speed CO₂ diffusion",
        ],
        [
          "ប៉ាលីសាតស្តុកទឹកកក; ស្ពោតបឺតដីឥដ្ឋ",
          "Palisade stores ice; spongy absorbs soil clay",
        ],
        [
          "ស្ពោតមានស្តូម៉ាតនៅខាងលើកំពូល",
          "Spongy tissue sits on the cuticle surface",
        ],
        [
          "ប៉ាលីសាតគ្មានក្លរ៉ូប្លាសសោះ",
          "Palisade contains zero chloroplasts",
        ],
      ],
      "ប្លង់ស្ថាបត្យកម្មស្លឹកបំពេញការងារជាគូ៖ កោសិកាប៉ាលីសាតចាប់ពន្លឺ ហើយចន្លោះខ្យល់ស្ពោតបញ្ជូនឧស្ម័ន $\\text{CO}_2$ ពីស្តូម៉ាតឡើងទៅ ។",
      "Vertical palisade maximizes light capture while interconnected spongy air spaces rapidly diffuse CO₂ from lower stomata.",
      "ភ្ជាប់ *រចនាសម្ព័ន្ធ* ទៅនឹង *មុខងារ*៖ ប៉ាលីសាត = ក្លរ៉ូប្លាស-ពន្លឺ | ស្ពោត = ចន្លោះខ្យល់-CO₂!",
    ),
  ],
  "les-g9-bio-08": [
    ex(
      "ex-g9b-08-1",
      "វិភាគពិសោធន៍រាប់ពពុះអុកស៊ីសែនរបស់ស្មៅទឹក Elodea",
      "Aquatic Plant O₂ Bubble Rate Drill",
      "សិស្សដាក់អំពូលភ្លើងចម្ងាយ 40 cm ពីកែវស្មៅទឹករាប់បាន 12 ពពុះ/នាទី រួចរំកិលមកជិតត្រឹម 10 cm រាប់បាន 38 ពពុះ/នាទី ។ បើនៅចម្ងាយ 5 cm កើននៅត្រឹម 38 ពពុះដដែល តើមានន័យដូចម្តេច?",
      "An Elodea sprig yields 12 O₂ bubbles/min at 40 cm lamp distance, 38 at 10 cm, and still 38 at 5 cm. Interpret the result:",
      "I \\propto \\frac{1}{d^2},\\ \\text{Plateau} \\implies \\text{Limiting Factor}",
      [
        [
          "ពី 40→10 cm ពន្លឺជាកត្តាកំណត់; ត្រឹម 5 cm ពន្លឺឆ្អែតហើយ (CO₂ ឬសីតុណ្ហភាពក្លាយជាកត្តាកំណត់)",
          "Light limited the rate at 40 cm; by 5–10 cm, CO₂ or temperature became the limiting factor",
        ],
        [
          "កែវទឹកបាត់បង់ទឹកទាំងស្រុង",
          "All water evaporated immediately",
        ],
        [
          "ស្មៅទឹកឈប់ដកដង្ហើម",
          "Elodea stopped cellular respiration",
        ],
        [
          "ពពុះទាំង ៣៨ គឺជាឧស្ម័ន CO₂",
          "The 38 bubbles are pure CO₂ gas",
        ],
      ],
      "ពពុះដែលចេញពេលបញ្ចាំងភ្លើងគឺ **$\\text{O}_2$** ។ ពេលរំកិលជិត 10→5 cm ពពុះឈប់កើន បង្ហាញថាអត្រារស្មីសំយោគដល់កម្រិតអតិបរមាកំណត់ដោយ $\\text{CO}_2$ រលាយក្នុងទឹក ។",
      "At 5–10 cm light saturates the photosystems, so dissolved CO₂ or temperature caps the O₂ bubble rate.",
      "បើបន្ថែមម្សៅសូដា $\\text{NaHCO}_3$ (ផ្តល់ $\\text{CO}_2$) ក្រាហ្វពពុះ O₂ នឹងហក់ឡើងខ្ពស់ទៀត!",
    ),
  ],
  "les-g9-bio-09": [
    ex(
      "ex-g9b-09-1",
      "គណនាប្រសិទ្ធភាពស្តុកកាបូនពេលថ្ងៃ vs ពេលយប់",
      "24-Hour Net Photosynthesis vs. Respiration",
      "ស្លឹករុក្ខជាតិមួយផលិត $\\text{O}_2$ ក្នុងរស្មីសំយោគ $12\\text{ mg/ម៉ោង}$ រយៈពេល 10 ម៉ោងថ្ងៃ និងប្រើ $\\text{O}_2$ ដកដង្ហើម $2\\text{ mg/ម៉ោង}$ រយៈពេល 24 ម៉ោងពេញ ។ រកបរិមាណ $\\text{O}_2$ សុទ្ធផលិតក្នុង ១ ថ្ងៃ៖",
      "A leaf generates 12 mg O₂/h via photosynthesis for 10 daylight hours while consuming 2 mg O₂/h via respiration 24 hours/day. Find net daily O₂:",
      "\\text{Net } \\text{O}_2 = \\text{Gross Photo} - \\text{Total Resp}",
      [
        ["+72 mg O₂/ថ្ងៃ (120 - 48 = +72)", "+72 mg O₂/day (120 - 48 = +72)"],
        ["+120 mg O₂/ថ្ងៃ", "+120 mg O₂/day"],
        ["+100 mg O₂/ថ្ងៃ", "+100 mg O₂/day"],
        ["-48 mg O₂/ថ្ងៃ", "-48 mg O₂/day"],
      ],
      "ផលិតសរុបពេលថ្ងៃ $= 12 \\times 10 = 120\\text{ mg}$; ដកដង្ហើម 24 ម៉ោង $= 2 \\times 24 = 48\\text{ mg} \\implies \\text{សុទ្ធ} = 120 - 48 = +72\\text{ mg}$ ។",
      "Gross O₂ = 12×10 = 120 mg; 24-h respiration = 2×24 = 48 mg → Net = +72 mg O₂/day.",
      "កុំភ្លេចគិតដង្ហើមរុក្ខជាតិ **២៤ ម៉ោង** (ទាំង 10 ម៉ោងថ្ងៃ និង 14 ម៉ោងយប់)!",
    ),
  ],
  "les-g9-bio-u1-exam": [
    ex(
      "ex-g9b-u1-1",
      "វិញ្ញាសាសំយោគជំពូក ១ ៖ ពិសោធន៍ស្លឹកពណ៌ ២ (Variegated Leaf)",
      "Unit 1 Capstone: Variegated Leaf Control Analysis",
      "ស្លឹកត្រកួនស-បៃតង (Variegated: គែមសគ្មានក្លរ៉ូភីល, កណ្តាលបៃតង) ហាលថ្ងៃ 6 ម៉ោង រួចស្ងោរអាល់កុល និងបន្តក់អ៊ីយ៉ូត ។ តើឃើញលទ្ធផលអ្វី និងបញ្ជាក់អ្វី?",
      "A green-and-white variegated leaf sits in sun 6 h, then is alcohol-boiled and stained with iodine. State the result and proof:",
      "\\text{ក្លរ៉ូភីល} + \\text{ពន្លឺ} + \\text{CO}_2 \\to \\text{ម្សៅអាមីដុង}",
      [
        [
          "កណ្តាលបៃតងប្រែខៀវខ្មៅ, គែមសនៅត្នោតលឿង → បញ្ជាក់ក្លរ៉ូភីលចាំបាច់សម្រាប់រស្មីសំយោគ",
          "Green center turns blue-black; white margin stays brown → proves chlorophyll is required",
        ],
        [
          "គែមសប្រែខៀវខ្មៅ, កណ្តាលបៃតងនៅស",
          "White margin turns blue-black; center stays pale",
        ],
        [
          "ស្លឹកទាំងមូលប្រែខៀវខ្មៅស្មើគ្នា",
          "Entire leaf turns blue-black uniformly",
        ],
        [
          "បញ្ជាក់ថាពន្លឺមិនចាំបាច់ទេ",
          "Proves sunlight is unnecessary",
        ],
      ],
      "ស្លឹកតែមួយមានតំបន់ពិសោធន៍ (កណ្តាលបៃតង) និងតំបន់ត្រួតពិនិត្យ (គែមសគ្មានក្លរ៉ូភីល) → កណ្តាលតែមួយប្រែខៀវខ្មៅបញ្ជាក់ពីតួនាទីចាំបាច់នៃ **ក្លរ៉ូភីល** ។",
      "Only the chlorophyll-containing green zone forms starch, proving chlorophyll is essential for photosynthesis.",
      "នៅក្នុងពិសោធន៍វិទ្យាសាស្ត្រ ប្រើអថេរត្រួតពិនិត្យផ្លាស់ប្តូរតែ **កត្តា ១** គត់ (នៅទីនេះគឺ ក្លរ៉ូភីល)!",
    ),
  ],

  // Unit 2: Nervous, Endocrine & Sensory Systems
  "les-g9-bio-01": [
    ex(
      "ex-g9b-01-1",
      "វិភាគជំងឺស្ទះសរសៃប្រសាទរេផ្លិចក្បាលជង្គង់",
      "Diagnosing Reflex Arc Nerve Damage",
      "គ្រូពេទ្យគោះសរសៃពួរក្បាលជង្គង់សិស្ស A (Knee-jerk reflex): ជើងមិនកន្ត្រាក់ឡើយ ប៉ុន្តែសិស្ស **អាចមានអារម្មណ៍ដឹងថាកំពុងត្រូវគេគោះ** និងអាចលើកជើងតាមចិត្តបាន ។ តើខូចណឺរ៉ូនប្រភេទណា?",
      "During a knee-jerk test, Patient A feels the tap normally and can kick voluntarily, yet the automatic reflex fails. Which pathway is blocked?",
      "\\text{Sensory} \\to \\text{Interneuron/Synapse} \\to \\text{Motor}",
      [
        [
          "ខូចដំណភ្ជាប់ **ស៊ីណាប់/ណឺរ៉ូនភ្ជាប់ក្នុងខួរឆ្អឹងខ្នង** (ព្រោះវិញ្ញាណឡើងខួរក្បាលល្អ និងណឺរ៉ូនចលករក៏ល្អ)",
          "Spinal reflex interneuron/synapse defect (both sensory feeling and voluntary motor power work)",
        ],
        ["ដាច់ណឺរ៉ូនវិញ្ញាណទាំងស្រុង", "Complete sensory neuron destruction"],
        ["ដាច់សាច់ដុំជើងទាំងស្រុង", "Total leg muscle paralysis"],
        ["ខូចភ្នែកទាំងសងខាង", "Bilateral blindness"],
      ],
      "អាចដឹងអារម្មណ៍ (ណឺរ៉ូនវិញ្ញាណល្អ) + អាចលើកតាមចិត្ត (ណឺរ៉ូនចលករល្អ) → បញ្ហានៅត្រង់ស៊ីណាប់រេផ្លិចក្នុង **ខួរឆ្អឹងខ្នង** ។",
      "Intact sensation rules out sensory loss and voluntary movement rules out motor paralysis, pinpointing the spinal reflex loop.",
      "វិភាគតាមដំណើរ ៥ ជំហានធ្នូរេផ្លិច៖ កាត់ចោលផ្នែកដែលនៅដំណើរការធម្មតា!",
    ),
  ],
  "les-g9-bio-02": [
    ex(
      "ex-g9b-02-1",
      "បកស្រាយក្រាហ្វជាតិស្ករឈាម និងអាំងស៊ុយលីន",
      "Oral Glucose Tolerance Graph Drill",
      "សិស្សម្នាក់ផឹកទឹកស្ករ 75 g ៖ កម្រិតជាតិស្ករឈាមឡើងពី 0.9 ទៅ 1.4 g/L ក្នុង 1 ម៉ោង រួចធ្លាក់ចុះមក 0.95 g/L វិញក្រោយ 2 ម៉ោង ។ តើអ័រម៉ូនណាធ្វើឱ្យក្រាហ្វចុះវិញ?",
      "After drinking 75 g glucose, blood sugar rises from 0.9 to 1.4 g/L at 1 h, then returns to 0.95 g/L at 2 h. What restored it?",
      "\\text{Glucose} \\uparrow \\to \\text{Insulin} \\uparrow \\to \\text{Glycogen Storage}",
      [
        [
          "អាំងស៊ុយលីនពីលំពែង (ប្រព័ន្ធឈាម-ថ្លើមដំណើរការធម្មតា មិនមែនទឹកនោមផ្អែមទេ)",
          "Normal pancreatic insulin response (healthy glucose regulation)",
        ],
        [
          "គ្លូកាហ្គុងបង្កើនស្ករ",
          "Glucagon raising blood sugar",
        ],
        [
          "ខ្វះអាំងស៊ុយលីនធ្ងន់ធ្ងរ",
          "Severe insulin deficiency",
        ],
        [
          "ទីរ៉ុកស៊ីនបំប្លែងស្ករទៅជាអ៊ីយ៉ូត",
          "Thyroxine converting sugar to iodine",
        ],
      ],
      "ការឡើងខ្ពស់បណ្តោះអាសន្នរួចចុះមកក្រោម 1.0 g/L ក្នុង 2 ម៉ោង បញ្ជាក់ថាលំពែងបញ្ចេញ **អាំងស៊ុយលីន** គ្រប់គ្រងបានល្អឥតខ្ចោះ ។",
      "Prompt return from 1.4 to 0.95 g/L confirms intact insulin secretion and cellular sensitivity.",
      "ប្រសិនបើជាជំងឺទឹកនោមផ្អែម ជាតិស្ករនៅខ្ពស់លើស 2.0 g/L យូរក្រោយ 2 ម៉ោង!",
    ),
  ],
  "les-g9-bio-03": [
    ex(
      "ex-g9b-03-1",
      "គណនាវើហ្សង់វ៉ែនតាសម្រាប់ភ្នែកមីញ៉ូប-អ៊ីពែមេត្រូប",
      "Optometry Prescription Dioptre Drill",
      "សិស្ស Dara ពាក់វ៉ែនតាឡង់ទីមានវើហ្សង់ $C = -2.5\\ \\delta$ ចំណែកលោកពូ Sokha ពាក់វ៉ែនតាអានអក្សរ $C = +2.0\\ \\delta$ ។ កំណត់ប្រភេទឡង់ទី និងជំងឺភ្នែករបស់អ្នកទាំងពីរ៖",
      "Dara wears spectacles of power -2.5 δ while Uncle Sokha reads with +2.0 δ lenses. Identify each defect and lens:",
      "C = \\frac{1}{f(\\text{m})}",
      [
        [
          "Dara៖ មីញ៉ូប (ឡង់ទីពង្រីក $f = -40\\text{ cm}$) | Sokha៖ អ៊ីពែមេត្រូប (ឡង់ទីប្រមូល $f = +50\\text{ cm}$)",
          "Dara: Myopia (concave f = -40 cm) | Sokha: Hyperopia (convex f = +50 cm)",
        ],
        [
          "Dara៖ អ៊ីពែមេត្រូប | Sokha៖ មីញ៉ូប",
          "Dara: Hyperopia | Sokha: Myopia",
        ],
        [
          "ទាំងពីរនាក់ភ្នែកធម្មតា",
          "Both have 20/20 vision",
        ],
        [
          "Dara៖ ដាច់រ៉េទីន",
          "Dara: detached retina",
        ],
      ],
      "សញ្ញាដក ($-2.5\\ \\delta$) $\\implies f = 1/(-2.5) = -0.4\\text{ m} = -40\\text{ cm}$ ជាឡង់ទីពង្រីកកែ **មីញ៉ូប**; សញ្ញាបូក ($+2.0\\ \\delta$) $\\implies +50\\text{ cm}$ ជាឡង់ទីប្រមូលកែ **អ៊ីពែមេត្រូប** ។",
      "Negative power (-2.5 δ → f = -40 cm) corrects myopia; positive (+2.0 δ → f = +50 cm) corrects hyperopia.",
      "ភ្ជាប់រូបវិទ្យាអុបទិកជាមួយជីវវិទ្យា៖ ដក = ពង្រីក (មីញ៉ូប) | បូក = ប្រមូល (អ៊ីពែមេត្រូប)!",
    ),
  ],
  "les-g9-bio-u2-exam": [
    ex(
      "ex-g9b-u2-1",
      "វិញ្ញាសាសំយោគជំពូក ២ ៖ ឆ្លើយតបភ្លើងក្រហមចរាចរណ៍",
      "Unit 2 Capstone: Coordinated Reaction Sequence",
      "អ្នកជិះកង់ឃើញភ្លើងស្តុបក្រហមហើយជាន់ហ្វ្រាំងឈប់ ។ តើផ្នែកខួរក្បាលណាខ្លះចូលរួម? (ភ្នែក→...→ជើងចុចហ្វ្រាំង)",
      "A cyclist sees a red traffic light and squeezes the brake. Identify the voluntary cortical center vs. cerebellar balance:",
      "\\text{Retina} \\to \\text{Optic Nerve} \\to \\text{Cerebrum} \\to \\text{Motor} + \\text{Cerebellum}",
      [
        [
          "ចលនា **ឆន្ទៈ** បញ្ជាដោយ **ខួរធំ** (មើលឃើញ+សម្រេចចិត្ត) រួមនឹង **ខួរតូច** រក្សាលំនឹងកង់",
          "Voluntary Cerebrum processes light & decides to brake while Cerebellum keeps bike balance",
        ],
        [
          "ជាចលនារេផ្លិចឆ្អឹងខ្នងអឆន្ទៈទាំងស្រុង",
          "Pure involuntary spinal reflex without brain input",
        ],
        [
          "បញ្ជាដោយក្រពេញទីរ៉ូអ៊ីត",
          "Controlled by thyroid thyroxine",
        ],
        [
          "បញ្ជាដោយខ្យងត្រចៀក",
          "Controlled by the cochlea",
        ],
      ],
      "ការឈប់តាមភ្លើងស្តុបជា **ចលនាឆន្ទៈ (Voluntary)** ដែលខួរធំត្រូវបកស្រាយពណ៌ក្រហមពីរ៉េទីន និងបញ្ជាសាច់ដុំដៃ/ជើង អមដោយខួរតូចទប់លំនឹងកង់ ។",
      "Recognizing a red light and choosing to brake involves conscious cerebral processing plus cerebellar balance.",
      "ខុសពីចលនារេផ្លិចដកដៃពីភ្លើង (ខួរឆ្អឹងខ្នង) — ការអានភ្លើងស្តុបប្រើ **ខួរធំ**!",
    ),
  ],

  // Unit 3: Body Defenses, Immunity & ABO Blood Compatibility
  "les-g9-bio-05": [
    ex(
      "ex-g9b-05-1",
      "បែងចែកករណីប្រើវ៉ាក់សាំង vs សេរ៉ូមក្នុងគ្លីនិក",
      "Clinical Decision: Vaccine vs. Antitoxin Serum",
      "កសិករម្នាក់មិនធ្លាប់ចាក់វ៉ាក់សាំងតេតាណូស ជាន់ដែកគោលច្រែះមុតជ្រៅក្នុងដីភក់ ។ គ្រូពេទ្យចាក់ទាំង **សេរ៉ូមតេតាណូស (SAT)** ភ្លាម និងណែនាំចាក់ **វ៉ាក់សាំងតេតាណូស** តាមក្រោយ ។ ហេតុអ្វីត្រូវការទាំងពីរ?",
      "An unvaccinated farmer steps on a rusty nail in mud. Doctors administer BOTH tetanus antitoxin serum immediately AND tetanus toxoid vaccine. Why?",
      "\\text{Serum (Instant Passive)} + \\text{Vaccine (Long Active)}",
      [
        [
          "សេរ៉ូមផ្តល់អង់ទីគ័រស្រាប់បន្សាបពិសតេតាណូសភ្លាម; វ៉ាក់សាំងបង្កើតកោសិកាចងចាំការពារថ្ងៃមុខ",
          "Serum supplies immediate antibodies against acute toxin; vaccine builds long-term active memory",
        ],
        [
          "សេរ៉ូមបង្កើនចំនួនបាក់តេរី",
          "Serum feeds tetanus bacteria",
        ],
        [
          "វ៉ាក់សាំងសម្លាប់ពិសភ្លាមក្នុង ១ វិនាទី",
          "Vaccine neutralizes toxin instantly",
        ],
        [
          "ទាំងពីរសុទ្ធតែជាថ្នាំផ្សះ",
          "Both injections are chemical antibiotics",
        ],
      ],
      "សេរ៉ូមជួយសង្គ្រោះជីវិតភ្លាមៗ (អស់ប្រសិទ្ធភាពក្នុង ២–៣ សប្តាហ៍) ចំណែកវ៉ាក់សាំងបង្កើតភាពស៊ាំសកម្មរយៈពេលរាប់ឆ្នាំ ។",
      "Passive serum protects immediately during the acute danger window while active vaccination establishes durable memory.",
      "សេរ៉ូម = អង់ទីគ័រខ្ចីគេ (ភ្លាម-ខ្លី) | វ៉ាក់សាំង = រៀនផលិតខ្លួនឯង (យឺត-យូរ)!",
    ),
  ],
  "les-g9-bio-10": [
    ex(
      "ex-g9b-10-1",
      "រៀបផែនទីបរិច្ចាគឈាម ABO ពេញលេញ",
      "Complete ABO Donor-Recipient Compatibility Matrix",
      "នៅមន្ទីរពេទ្យមានអ្នកជំងឺ ៤ នាក់ក្រុមឈាម O⁺, A⁺, B⁺, AB⁺ ។ បើកាកបាទក្រហមមានតែកញ្ចប់ឈាម **A⁻** តើអាចបញ្ចូលឱ្យអ្នកជំងឺណាខ្លះបាន?",
      "Patients have blood types O⁺, A⁺, B⁺, AB⁺. Which patients can safely receive a unit of A⁻ red blood cells?",
      "A^- \\to A^+,\\ A^-,\\ AB^+,\\ AB^-",
      [
        [
          "អ្នកជំងឺ A⁺ និង AB⁺ (ព្រោះទាំងពីរគ្មាន anti-A ហើយ A⁻ គ្មាន Rh⁺ ទេ)",
          "Patients A⁺ and AB⁺ (neither carries anti-A, and A⁻ has no Rh⁺ antigen)",
        ],
        ["អ្នកជំងឺ A⁺ តែម្នាក់គត់", "Only A⁺"],
        ["អ្នកជំងឺ O⁺ និង A⁺", "O⁺ and A⁺"],
        ["អ្នកជំងឺទាំង ៤ នាក់", "All 4 patients"],
      ],
      "A⁻ មានតែអង់ទីហ្សែន A (គ្មាន B, គ្មាន Rh⁺) → អ្នកទទួលត្រូវតែគ្មានអង់ទីគ័រ anti-A → មានតែ **A⁺ និង AB⁺**! ",
      "A⁻ RBCs carry antigen A (no B, no Rh⁺), matching recipients who lack anti-A (A⁺ and AB⁺).",
      "ពិនិត្យជានិច្ច៖ **គ្មានអង់ទីហ្សែនថ្មី** ដែលប៉ះនឹងអង់ទីគ័រអ្នកជំងឺ!",
    ),
  ],
  "les-g9-bio-10-p1": [
    ex(
      "ex-g9b-10p1-1",
      "វិភាគតារាងតេស្តឈាម + ជ្រើសអ្នកផ្តល់ឈាម",
      "Blood Agglutination & Transfusion Pairing Drill",
      "តេស្តឈាមម្តាយមិនកកទាំង anti-A និង anti-B ។ កូនកកតែជាមួយ anti-B ។ តើកូនអាចផ្តល់ឈាមឱ្យម្តាយបានទេ? ចុះម្តាយផ្តល់ឱ្យកូនវិញ?",
      "Mother's blood does not clump in anti-A or anti-B. Child's blood clumps in anti-B only. Can Child donate to Mother, or Mother to Child?",
      "\\text{Mother}=\\text{O},\\ \\text{Child}=\\text{B} \\implies \\text{O} \\to \\text{B (Safe)}",
      [
        [
          "ម្តាយ (O) ផ្តល់ឱ្យកូន (B) **បាន**; កូន (B) ផ្តល់ឱ្យម្តាយ (O) **មិនបានទេ**!",
          "Mother (O) CAN donate to Child (B); Child (B) CANNOT donate to Mother (O)!",
        ],
        ["ទាំងពីរផ្តល់ឱ្យគ្នាទៅវិញទៅមកបាន", "Both can donate to each other"],
        ["កូនផ្តល់ឱ្យម្តាយបាន តែម្តាយមិនអាចផ្តល់ឱ្យកូន", "Child can donate to Mother, not vice versa"],
        ["គ្មានមួយណាផ្តល់ឱ្យគ្នាបានទេ", "Neither can donate to the other"],
      ],
      "ម្តាយ = ក្រុម O (មាន anti-A, anti-B; គ្មានអង់ទីហ្សែន A/B); កូន = ក្រុម B (មានអង់ទីហ្សែន B) → O ឱ្យ B បានសុវត្ថិភាព តែ B ឱ្យ O នឹងកកឈាមដោយ anti-B របស់ម្តាយ!",
      "Mother is Type O and Child is Type B. O RBCs donate safely to B, whereas B RBCs would agglutinate in Mother's anti-B plasma.",
      "O ឱ្យគ្រប់ក្រុមបាន តែទទួលបានតែពី O វិញប៉ុណ្ណោះ!",
    ),
  ],
  "les-g9-bio-u3-exam": [
    ex(
      "ex-g9b-u3-1",
      "វិញ្ញាសាសំយោគជំពូក ៣ ៖ គណនាការកើនកោសិកាចងចាំ",
      "Unit 3 Exam: Primary vs. Secondary Latent Period",
      "ក្នុងតារាងវាស់កំហាប់អង់ទីគ័រ ក្រោយចាក់លើកទី ១ រាងកាយត្រូវការពេល 7 ថ្ងៃមុនឃើញអង់ទីគ័រឡើង ដល់កំពូល 50 mg/L ។ ក្រោយចាក់លើកទី ២ កើនក្នុង 1 ថ្ងៃដល់ 1,500 mg/L ។ ហេតុអ្វីខុសគ្នា?",
      "Primary antigen exposure shows a 7-day lag peaking at 50 mg/L; secondary exposure rises in 1 day to 1,500 mg/L. Explain why:",
      "\\text{Memory B Cells} \\implies \\Delta t \\downarrow,\\ [\\text{Antibody}] \\uparrow\\uparrow",
      [
        [
          "កោសិកាចងចាំ Memory B ស្គាល់អង់ទីហ្សែនចាស់ស្រាប់ បំបែកជាកោសិកាប្លាស្មាភ្លាមៗផលិតអង់ទីគ័រច្រើនជាង ៣០ ដង",
          "Pre-existing Memory B cells rapidly clone into plasma cells producing a 30× higher antibody surge",
        ],
        [
          "របាំងទី ១ ស្បែកបង្កើនអង់ទីគ័រ",
          "First-line skin cells secrete antibodies",
        ],
        [
          "ដូសទី ២ មានមេរោគធំជាង ៣០ ដង",
          "Dose 2 had 30× bigger pathogens",
        ],
        [
          "គោលិកាក្រហមបំបែកខ្លួនជាអង់ទីគ័រ",
          "Red blood cells convert into antibodies",
        ],
      ],
      "$1500 / 50 = 30$ ដង! ការមានកោសិកាចងចាំកាត់បន្ថយរយៈពេលរង់ចាំពី ៧ ថ្ងៃមក ១ ថ្ងៃ ទាន់ពេលកម្ចាត់មេរោគមុនបង្កអាការៈឈឺ ។",
      "Memory B cells slash lag time from 7 days to 1 day and boost peak antibody concentration 30-fold.",
      "នេះជាគោលការណ៍វិទ្យាសាស្ត្រដែលធ្វើឱ្យវ៉ាក់សាំងការពារជំងឺធ្ងន់ធ្ងរបានជោគជ័យ!",
    ),
  ],

  // Unit 4: Pathogens, Infectious & Non-Communicable Diseases
  "les-g9-bio-11": [
    ex(
      "ex-g9b-11-1",
      "បែងចែកលក្ខណៈជីវសាស្ត្រមីក្រុបទាំង ៤ ក្រុម",
      "4-Pathogen Structural Identification Drill",
      "ពិនិត្យសំណាកក្រោមមីក្រូទស្សន៍អេឡិចត្រូនិក៖ គ្មានភ្នាសកោសិកា គ្មានរីបូសូម មានតែសរសៃ ARN ក្នុងស្រោមប្រូតេអ៊ីន ទំហំត្រឹម 50 nm ។ តើវាជាភ្នាក់ងារអ្វី និងថ្នាំផ្សះសម្លាប់វាបានទេ?",
      "An infectious agent measures 50 nm, lacks cell membrane and ribosomes, and consists solely of RNA inside a protein capsid. Identify it and antibiotic effect:",
      "\\text{Acellular Virus} \\implies \\text{No Antibiotic Target}",
      [
        [
          "វីរុស (Virus) — ថ្នាំផ្សះ *មិនអាច* សម្លាប់បានទេ",
          "Virus — unaffected by antibacterial antibiotics",
        ],
        [
          "បាក់តេរី (Bacterium) — សម្លាប់ដោយប៉េនីស៊ីលីន",
          "Bacterium — killed by penicillin",
        ],
        [
          "ប្រូតូសូអ៊ែ — សម្លាប់ដោយថ្នាំផ្សះ",
          "Protozoon — killed by antibiotics",
        ],
        [
          "ផ្សិត — សម្លាប់ដោយថ្នាំផ្សះ",
          "Fungus — killed by antibiotics",
        ],
      ],
      "ទំហំតូចល្អិត (nanometer) + គ្មានរចនាសម្ព័ន្ធកោសិកា + មានតែ ARN/ADN + ស្រោមប្រូតេអ៊ីន = **វីរុស**; គ្មានជញ្ជាំងកោសិកាឱ្យថ្នាំផ្សះវាយប្រហារទេ ។",
      "50 nm acellular RNA-capsid structure defines a virus, which lacks bacterial targets for antibiotics.",
      "បាក់តេរីធំជាងវីរុស ~10–100 ដង (micrometer) និងមានជញ្ជាំងកោសិកា!",
    ),
  ],
  "les-g9-bio-12": [
    ex(
      "ex-g9b-12-1",
      "រៀបផែនការសុខភាពសាលារៀនបង្ការគ្រុនឈាម",
      "School Public Health Campaign: Dengue vs Malaria",
      "ក្នុងខែកក្កដា រដូវភ្លៀង សិស្សច្រើននាក់គ្រុនក្តៅខ្លាំង និងកើតស្នាមក្រហមលើស្បែកនៅទីក្រុងភ្នំពេញ ។ តើគួរសង្ស័យជំងឺអ្វី និងចាត់វិធានការអ្វីក្នុងបរិវេណសាលា?",
      "During July rains in Phnom Penh, students develop high fever and skin rashes. Suspect which disease and execute which school action?",
      "\\text{Aedes (Daytime Urban)} \\to \\text{Eliminate Stagnant Clean Water}",
      [
        [
          "គ្រុនឈាម (មូសខ្លា Aedes ខាំពេលថ្ងៃរៀន) → ចាក់ចោលទឹកដក់ក្នុងថូផ្កា សំបកកង់ និងពាក់អាវដៃវែងពេលថ្ងៃ",
          "Dengue (day-biting urban Aedes) → empty stagnant planters/tires and wear daytime long sleeves",
        ],
        [
          "គ្រុនចាញ់ → បិទទ្វារមុងពេលយប់តែមួយ",
          "Malaria → close dorm nets at midnight only",
        ],
        [
          "របេង → ចាក់ទឹកក្រូចឆ្មារ",
          "TB → spray lemon juice",
        ],
        [
          "អេដស៍ → មិនឱ្យសិស្សចាប់ដៃគ្នា",
          "HIV → ban handshakes",
        ],
      ],
      "ក្នុងទីក្រុងនារដូវវស្សា មូសខ្លា Aedes ពងក្នុងទឹកភ្លៀងដក់ថ្លា និងខាំសិស្សពេលរៀនម៉ោងថ្ងៃ — កុំប្រើថ្នាំអាស្ពីរីន (Aspirin) ពេលគ្រុនឈាមព្រោះនាំឱ្យហូរឈាមខ្លាំង! ",
      "Urban rainy-season outbreaks match Aedes mosquitoes biting during school hours; eliminate stagnant clean water.",
      "ចំណាំព្យាបាល៖ ពេលសង្ស័យគ្រុនឈាម **ហាមផ្តាច់ខាតលេបអាស្ពីរីន/អ៊ីប៊ុយប្រូហ្វែន**!",
    ),
  ],
  "les-g9-bio-13": [
    ex(
      "ex-g9b-13-1",
      "រចនារបបអាហារបង្ការជំងឺមិនឆ្លងសម្រាប់គ្រួសារ",
      "Evaluating Meal Balance for NCD Prevention",
      "អាហារពេលល្ងាចរបស់ពូម្នាក់មាន៖ បាយស ៣ ចាន + សាច់ជ្រូកបីជាន់ចៀនខ្លាញ់ + ទឹកត្រីប្រៃខ្លាំង + ភេសជ្ជៈផ្អែម ១ កំប៉ុង (គ្មានបន្លែ ឬផ្លែឈើ) ។ តើទម្លាប់នេះប្រឈមជំងឺមិនឆ្លងអ្វីខ្លះ?",
      "An adult's daily dinner is 3 bowls white rice, fatty fried pork belly, heavy salty fish sauce, sugary soda, and zero vegetables. Identify top NCD risks:",
      "\\text{High Sugar/Salt/Fat} + \\text{Zero Fiber} \\to \\text{NCD Triad}",
      [
        [
          "ទឹកនោមផ្អែមប្រភេទ ២ (ស្ករ-ម្សៅច្រើន) + លើសឈាម (ប្រៃ-ខ្លាញ់) + ទល់លាមក (ខ្វះកាកសរសៃ)",
          "Type 2 diabetes (excess carbs/soda) + hypertension (excess salt/fat) + constipation (zero fiber)",
        ],
        [
          "គ្រុនចាញ់ និងគ្រុនឈាម",
          "Malaria and Dengue",
        ],
        [
          "របេង និងអាសន្នរោគ",
          "Tuberculosis and Cholera",
        ],
        [
          "ខ្វាក់ពណ៌តំណពូជ",
          "X-linked color blindness",
        ],
      ],
      "អាហារគ្មានបន្លែ-ផ្លែឈើ + លើសស្ករ អំបិល ខ្លាញ់ ជាមូលហេតុចម្បងនៃជំងឺមិនឆ្លងសម័យទំនើប ។ ត្រូវជំនួសទឹកផ្អែមដោយទឹកសុទ្ធ និងបន្ថែមបន្លែពាក់កណ្តាលចាន!",
      "Refined carbs + soda drive diabetes; salt + saturated fat drive hypertension; lack of veggies causes constipation.",
      "ចានសុខភាព៖ ១/២ បន្លែ-ផ្លែឈើ, ១/៤ ប្រូតេអ៊ីនល្អ (ត្រី/សណ្តែក), ១/៤ បាយ/គ្រាប់ធញ្ញជាតិ!",
    ),
  ],
  "les-g9-bio-u4-exam": [
    ex(
      "ex-g9b-u4-1",
      "វិញ្ញាសាសំយោគជំពូក ៤ ៖ បែងចែកករណីវេជ្ជសាស្ត្រ ៣ ករណី",
      "Unit 4 Exam: 3-Case Clinical Differential Diagnosis",
      "អ្នកជំងឺ ៣ នាក់៖ (១) ក្អករ៉ាំរ៉ៃ ៣ សប្តាហ៍ ហត់ ស្រកទម្ងន់; (២) ក្តៅខ្លួន មកពីព្រៃ ញាក់រៀងរាល់ ៤៨ ម៉ោង; (៣) កកពកនៅក ។ ផ្គូផ្គងមូលហេតុទាំង ៣៖",
      "Match 3 cases: (1) chronic 3-week cough & night sweats; (2) cyclic chills after forest trip; (3) swollen neck thyroid:",
      "(1)\\text{Bacteria (TB)},\\ (2)\\text{Protozoa (Malaria)},\\ (3)\\text{Low Iodine}",
      [
        [
          "(១) បាក់តេរីរបេង | (២) ប្រូតូសូអ៊ែគ្រុនចាញ់ | (៣) ជំងឺមិនឆ្លងខ្វះអ៊ីយ៉ូត",
          "(1) Bacterial TB | (2) Protozoan Malaria | (3) Non-infectious iodine deficiency",
        ],
        [
          "(១) វីរុសគ្រុនឈាម | (២) ផ្សិត | (៣) របេង",
          "(1) Dengue virus | (2) Fungus | (3) TB",
        ],
        [
          "(១) ខ្វះវីតាមីន A | (២) អេដស៍ | (៣) ទឹកនោមផ្អែម",
          "(1) Low Vit A | (2) HIV | (3) Diabetes",
        ],
        [
          "ទាំងបីសុទ្ធតែបង្កដោយវីរុស",
          "All three are viral infections",
        ],
      ],
      "រោគសញ្ញាគ្លីនិកជួយញែក៖ ក្អករ៉ាំរ៉ៃ = បាក់តេរីរបេង; ក្តៅញាក់តាមវដ្តពីព្រៃ = ប្រូតូសូអ៊ែ *Plasmodium*; កកពក = កង្វះអ៊ីយ៉ូត ។",
      "Chronic cough suggests bacterial TB; cyclic forest fever suggests malaria; neck swelling signals iodine goiter.",
      "ប្រើ *ភូមិសាស្ត្រ-រោគសញ្ញា* ញែករវាងមេរោគឆ្លង និងកង្វះអាហារូបត្ថម្ភ!",
    ),
  ],

  // Unit 5: Chromosomes, Mendelian Genetics & Brevet Capstone
  "les-g9-bio-04": [
    ex(
      "ex-g9b-04-1",
      "គណនាចំនួនក្រូម៉ូសូមឆ្លងកាត់មីតូស មេយ៉ូស និងបង្កកំណើត",
      "Chromosome Counting: Mitosis vs. Meiosis",
      "សត្វឆ្កែមានចំនួនក្រូម៉ូសូមសរីរាង្គ $2n = 78$ ។ កំណត់ចំនួនក្រូម៉ូសូមក្នុង៖ (ក) កោសិកាស្បែកក្រោយមីតូស (ខ) កាម៉ែតឈ្មោលក្រោយមេយ៉ូស និង (គ) ស៊ីកូតបង្កកំណើត៖",
      "A dog has diploid chromosome number 2n = 78. Find chromosome count in: (a) skin cell after mitosis, (b) sperm after meiosis, (c) fertilized zygote:",
      "\\text{Mitosis}: 2n \\to 2n,\\quad \\text{Meiosis}: 2n \\to n",
      [
        ["ស្បែក = 78, កាម៉ែត = 39, ស៊ីកូត = 78", "Skin = 78, Sperm = 39, Zygote = 78"],
        ["ស្បែក = 39, កាម៉ែត = 39, ស៊ីកូត = 78", "Skin = 39, Sperm = 39, Zygote = 78"],
        ["ស្បែក = 78, កាម៉ែត = 78, ស៊ីកូត = 156", "Skin = 78, Sperm = 78, Zygote = 156"],
        ["ស្បែក = 156, កាម៉ែត = 39, ស៊ីកូត = 78", "Skin = 156, Sperm = 39, Zygote = 78"],
      ],
      "មីតូសរក្សា $2n = 78$; មេយ៉ូសចែកពាក់កណ្តាល $n = 78/2 = 39$; បង្កកំណើត $39 + 39 = 78$ ។",
      "Mitosis retains 2n=78; meiosis halves to n=39; fertilization restores 39+39=78.",
      "ស៊ីកូតតែងត្រឡប់មក $2n$ ដូចសត្វពេញវ័យវិញជានិច្ច!",
    ),
  ],
  "les-g9-bio-06": [
    ex(
      "ex-g9b-06-1",
      "លំហាត់បង្កាត់សណ្តែក ៣:១ របស់ម៉ង់ដែល (គណនាចំនួនដើម)",
      "Mendel F2 Plant Population Calculation",
      "បង្កាត់សណ្តែកផ្កាក្រហម ($AA$) ជាមួយផ្កាស ($aa$) បានកូន $F_1$ ទាំងអស់ផ្កាក្រហម ។ បន្តបង្កាត់ $F_1 \\times F_1$ បានកូន $F_2$ ចំនួន 800 ដើម ។ គណនាចំនួនដើមផ្កាក្រហម និងផ្កាស៖",
      "Cross pure red peas (AA) × white (aa) to get F1, then self-cross F1 × F1 yielding 800 F2 plants. Predict red and white counts:",
      "F_2: \\frac{3}{4} A\\_ + \\frac{1}{4} aa",
      [
        ["600 ដើមក្រហម (200 AA + 400 Aa) និង 200 ដើមស (aa)", "600 Red (200 AA + 400 Aa) and 200 White (aa)"],
        ["400 ដើមក្រហម និង 400 ដើមស", "400 Red and 400 White"],
        ["800 ដើមក្រហម និង 0 ដើមស", "800 Red and 0 White"],
        ["700 ដើមក្រហម និង 100 ដើមស", "700 Red and 100 White"],
      ],
      "ក្នុង 800 ដើម៖ ក្រហម $= \\frac{3}{4} \\times 800 = 600$ ដើម (ក្នុងនោះពូជសុទ្ធ $AA = 200$, កូនកាត់ $Aa = 400$) និងស $= \\frac{1}{4} \\times 800 = 200$ ដើម ។",
      "3/4 × 800 = 600 red (200 pure AA, 400 hybrid Aa); 1/4 × 800 = 200 white (aa).",
      "ចំណាំសំណួរឌីប្លូម៖ ប្រសិនបើសួរ **ពូជសុទ្ធ** ផ្កាក្រហម ($AA$) មានតែ $1/4 = 200$ ដើមទេ មិនមែន 600 ទេ!",
    ),
  ],
  "les-g9-bio-06-p1": [
    ex(
      "ex-g9b-06p1-1",
      "គណនាសែស្រឡាយឪពុកម្តាយមានជំងឺស្បែកស (Albinism)",
      "Albinism Recessive Carrier Probability",
      "ជំងឺស្បែកភ្លឺស (Albinism $a$) ជាអាឡែលអន់លើអូតូសូម ។ ម្តាយ-ឪពុកស្បែកធម្មតាមានកូនទី ១ ស្បែកភ្លឺស ($aa$) ។ គណនាប្រូបាប៊ីលីតេកូនទី ២ មានស្បែក **ធម្មតា** និងជា **អ្នកផ្ទុក $Aa$**?",
      "Albinism (a) is autosomal recessive. Normal parents have an albino child (aa). Find the probability their 2nd child has normal skin AND is a carrier Aa?",
      "Aa \\times Aa \\to \\frac{1}{4} AA + \\frac{2}{4} Aa + \\frac{1}{4} aa",
      [
        ["50% (2/4 — ជា Aa)", "50% (2/4 — heterozygous Aa)"],
        ["75% (3/4)", "75% (3/4)"],
        ["25% (1/4)", "25% (1/4)"],
        ["100%", "100%"],
      ],
      "ឪពុកម្តាយទាំងពីរជា $Aa \\times Aa$ → តារាង Punnett ផ្តល់ $\{AA, Aa, Aa, aa\}$ ដូច្នេះឱកាសកើតជា **អ្នកផ្ទុក $Aa$** គឺ $2/4 = 50\\%$ ។",
      "Both parents must be Aa carriers. From {AA, Aa, Aa, aa}, the chance of a carrier Aa child is 2/4 = 50%.",
      "កុំច្រឡំ 50% (ឱកាសជា $Aa$ ក្នុងផ្ទៃពោះទាំងមូល) ជាមួយ 2/3 (ឱកាសជា $Aa$ ពេលដឹងថាកូនមានស្បែកធម្មតាហើយ)!",
    ),
  ],
  "les-g9-bio-u5-exam": [
    ex(
      "ex-g9b-u5-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ជីវវិទ្យាប្រឡងឌីប្លូមសំយោគ",
      "Grade 9 Brevet Final Biology Capstone",
      "សត្វកណ្តុររោមប្រផេះបង្កាត់ជាមួយរោមស ($gg$) បានកូន ១៦ ប្រផេះ និង ១៥ ស ។ បើយកកូន **រោមប្រផេះ** ២ ក្បាលមកបង្កាត់គ្នាវិញ តើប្រូបាប៊ីលីតេបានចៅរោមស ($gg$) ស្មើប៉ុន្មាន?",
      "A gray mouse × white mouse (gg) gives 16 gray and 15 white offspring. Crossing TWO of those gray offspring yields what % white (gg) grandchildren?",
      "G\\_ \\times gg \\to 1:1 \\implies Gg; \\quad Gg \\times Gg \\to 25\\%\\ gg",
      [
        ["25% (1/4 — ព្រោះកូនប្រផេះទាំងពីរជា Gg × Gg)", "25% (1/4 — since both gray offspring are Gg × Gg)"],
        ["50% (1/2)", "50% (1/2)"],
        ["75% (3/4)", "75% (3/4)"],
        ["0%", "0%"],
      ],
      "ជំហាន ១៖ 16:15 $\\approx$ 1:1 បញ្ជាក់មេបាប្រផេះជា $Gg$ ហើយកូនប្រផេះទាំងអស់ទទួល $g$ ពីមេបា $gg$ ដូច្នេះសុទ្ធជា **$Gg$**; ជំហាន ២៖ $Gg \\times Gg \\to 25\\%\\ gg$ (រោមស) ។",
      "Step 1: 1:1 ratio shows gray offspring are all Gg (getting g from white parent). Step 2: Gg × Gg produces 25% white gg.",
      "វិភាគពីរជំនាន់ជាប់គ្នា៖ រកហ្សែនណូទីបជំនាន់ $F_1$ មុនទើបគណនា $F_2$!",
    ),
  ],
};

export function getG9BiologyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_BIOLOGY_EXERCISES[lessonId];
}
