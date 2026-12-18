import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_BIO_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // =========================================================================
  // UNIT 1: PHOTOSYNTHESIS, CELLULAR RESPIRATION & FERMENTATION (3)
  // =========================================================================

  // Lesson 01: Deep Photosynthesis: Light Reactions & Calvin Cycle
  "les-g11-bio-01": chk(
    "g11b01-chk",
    "តើឧស្ម័នអុកស៊ីសែន (O₂) ដែលភាយចេញពីរុក្ខជាតិក្នុងរស្មីសំយោគមានប្រភពមកពីម៉ូលេគុលអ្វី?",
    "From which molecule does oxygen gas (O₂) released during plant photosynthesis originate?",
    [
      ["ការបំបែកម៉ូលេគុលទឹកដោយពន្លឺ (Photolysis of H₂O)", "Photolysis of water molecules (H₂O)"],
      ["ការបំបែកឧស្ម័នកាបូនិច (CO₂)", "Breakdown of carbon dioxide (CO₂)"],
      ["ការបំបែកស្ករគ្លុយកូស", "Breakdown of glucose"],
      ["ការបំបែកម៉ូលេគុល ATP", "Hydrolysis of ATP"],
    ],
    "ពន្លឺព្រះអាទិត្យបំបែកម៉ូលេគុលទឹកក្នុង Photosystem II៖ 2H₂O → 4H⁺ + 4e⁻ + O₂↑ បញ្ចេញអុកស៊ីសែនទៅបរិយាកាស!",
    "Solar photolysis in Photosystem II splits water into protons, electrons, and O₂ gas: 2H₂O → 4H⁺ + 4e⁻ + O₂."
  ),

  // Lesson 02: Cellular Respiration: Glycolysis, Krebs & ETC
  "les-g11-bio-02": chk(
    "g11b02-chk",
    "តើដំណាក់កាលគ្លីកូលីស (Glycolysis) នៃដង្ហើមកោសិកាកើតឡើងនៅទីតាំងណា ហើយត្រូវការអុកស៊ីសែនដែរឬទេ?",
    "Where does glycolysis take place within the cell, and does it require molecular oxygen?",
    [
      ["ស៊ីតូប្លាស (Cytoplasm) ដោយមិនត្រូវការអុកស៊ីសែនឡើយ", "Cytoplasm/cytosol without requiring oxygen"],
      ["ម៉ាទ្រីសនៃមីតូកុងឌ្រី ដោយត្រូវការអុកស៊ីសែន", "Mitochondrial matrix requiring oxygen"],
      ["គ្រីស្តានៃមីតូកុងឌ្រី ដោយមិនត្រូវការអុកស៊ីសែន", "Mitochondrial cristae without oxygen"],
      ["ក្នុងណ្វៃយ៉ូកោសិកា", "Inside the nucleus"],
    ],
    "គ្លីកូលីសកើតឡើងក្នុងស៊ីតូប្លាសសុទ្ធសាធ ដោយមិនត្រូវការមីតូកុងឌ្រី និងមិនត្រូវការអុកស៊ីសែនឡើយ បង្កើតបាន 2 ATP សុទ្ធ!",
    "Glycolysis takes place strictly in the cytosol, generating net 2 ATP anaerobically without oxygen."
  ),

  // Lesson 06: Anaerobic Fermentation: Alcoholic & Lactic
  "les-g11-bio-06": chk(
    "g11b06-chk",
    "តើផលិតផលចម្បងនៃការឡើងមេស្រា (Alcoholic Fermentation) ក្នុងផ្សិតមេដំបែមានអ្វីខ្លះ?",
    "What are the primary products of alcoholic fermentation carried out by yeast cells?",
    [
      ["អេតាណុល (C₂H₅OH), ឧស្ម័ន CO₂ និង 2 ATP", "Ethanol (C₂H₅OH), CO₂ gas, and 2 ATP"],
      ["អាស៊ីតឡាក់ទិច និង 36 ATP", "Lactic acid and 36 ATP"],
      ["ទឹក, O₂ និង 38 ATP", "Water, O₂, and 38 ATP"],
      ["អាស៊ីតអាសេទិច និង គ្លុយកូស", "Acetic acid and glucose"],
    ],
    "សមីការឡើងមេស្រា៖ C₆H₁₂O₆ → 2C₂H₅OH (អេតាណុល) + 2CO₂↑ + 2ATP!",
    "Alcoholic fermentation yields ethanol, carbon dioxide gas, and net 2 ATP per glucose."
  ),

  // =========================================================================
  // UNIT 2: MOLECULAR GENETICS & BIOTECHNOLOGY (3)
  // =========================================================================

  // Lesson 03: Protein Synthesis: Transcription & Translation
  "les-g11-bio-03": chk(
    "g11b03-chk",
    "ខ្សែពុម្ព DNA មានលំដាប់ 3'-TAC CGA ACT-5'។ តើខ្សែ mRNA ចម្លងបានមានលំដាប់ដូចម្តេច?",
    "A template DNA strand reads 3'-TAC CGA ACT-5'. What is the transcribed 5' to 3' mRNA sequence?",
    [
      ["5'-AUG GCU UGA-3'", "5'-AUG GCU UGA-3'"],
      ["5'-AUG GCU TGA-3'", "5'-AUG GCU TGA-3'"],
      ["5'-ATG CGA ACT-3'", "5'-ATG CGA ACT-3'"],
      ["5'-UAC CGA ACU-3'", "5'-UAC CGA ACU-3'"],
    ],
    "តាមច្បាប់បំពេញបាស (T→A, A→U, C→G, G→C)៖ TAC→AUG, CGA→GCU, ACT→UGA នាំឱ្យបាន 5'-AUG GCU UGA-3'!",
    "Complementary transcription (T pairs with A, A with U, C with G, G with C) yields 5'-AUG GCU UGA-3'."
  ),

  // Lesson 04: Gene Mutations & Genetic Disorders
  "les-g11-bio-04": chk(
    "g11b04-chk",
    "តើជំងឺស្លេកស្លាំងគ្រាប់ឈាមរាងកណ្តៀវ (Sickle Cell Anemia) បណ្តាលមកពីការបំប្លែងហ្សែនបែបណា?",
    "What specific molecular mutation causes Sickle Cell Anemia in the human beta-globin gene?",
    [
      ["ការជំនួសបាសទោលមួយ ធ្វើឱ្យអាស៊ីត Glutamic ត្រូវបានជំនួសដោយ Valine", "Single point substitution replacing glutamic acid with valine"],
      ["ការបាត់បង់ក្រូម៉ូសូមទាំងមូល", "Loss of an entire chromosome"],
      ["ការបន្ថែមបាសចំនួន ១០០ នុយក្លេអូទីត", "A 100-nucleotide insertion"],
      ["ការឆ្លងមេរោគបាក់តេរី", "Bacterial infection"],
    ],
    "ការជំនួសបាសទោល A ដោយ T លើ DNA (កូដុង GAG → GUG) ធ្វើឱ្យអាស៊ីតទី ៦ ប្រែពី Glutamic acid ទៅជា Valine បង្កជាគ្រាប់ឈាមកណ្តៀវ!",
    "A point missense substitution (GAG → GUG) replaces hydrophilic glutamic acid with hydrophobic valine, causing erythrocyte sickling."
  ),

  // Lesson 07: Biotechnology: Recombinant DNA & Genetic Engineering
  "les-g11-bio-07": chk(
    "g11b07-chk",
    "តើអង់ស៊ីមកាត់បំបែក (Restriction Endonucleases) បំពេញតួនាទីអ្វីក្នុងវិស្វកម្មពន្ធុ?",
    "What is the primary role of restriction endonucleases in molecular genetic engineering?",
    [
      ["កាត់ខ្សែ DNA នៅត្រង់លំដាប់បាសជាក់លាក់ (កន្ត្រៃម៉ូលេគុល)", "Cuts DNA at specific recognition sequences ('molecular scissors')"],
      ["ភ្ជាប់បំណែក DNA ចូលគ្នា", "Ligate DNA fragments together"],
      ["ចម្លង DNA ឱ្យកើនចំនួនទ្វេដង", "Replicates DNA copies"],
      ["បកប្រែកូដទៅជាប្រូតេអ៊ីន", "Translates code into proteins"],
    ],
    "Restriction Enzymes ដើរតួជា 'កន្ត្រៃម៉ូលេគុល' កាត់ខ្សែ DNA នៅត្រង់លំដាប់បាសជាក់លាក់ (Palindrome) បង្កើតបានជាចុងស្អិត Sticky ends!",
    "Restriction enzymes act as molecular scissors cleaving DNA strands at specific palindromic recognition sequences."
  ),

  // =========================================================================
  // UNIT 3: PLANT PHYSIOLOGY: TRANSPORT & HORMONES (2)
  // =========================================================================

  // Lesson 05: Plant Vascular Transport: Xylem & Phloem
  "les-g11-bio-05": chk(
    "g11b05-chk",
    "តើជាលិកាស៊ីឡែម (Xylem) និងផ្លូអែម (Phloem) ដឹកជញ្ជូនសារធាតុខុសគ្នាយ៉ាងដូចម្តេច?",
    "How do transport functions fundamentally differ between plant xylem and phloem tissues?",
    [
      ["Xylem ដឹកទឹក និងអំបិលខនិជឡើងលើ; Phloem ដឹកស្ករស៊ុយក his ពីប្រភពទៅអាងស្តុក", "Xylem carries water/minerals upward; phloem translocates sucrose from sources to sinks"],
      ["Xylem ដឹកអាហារ; Phloem ដឹកទឹក", "Xylem carries food; phloem carries water"],
      ["Xylem និង Phloem ដឹកជញ្ជូនតែទឹកដូចគ្នា", "Both xylem and phloem transport only water"],
      ["Xylem ដឹកឧស្ម័ន; Phloem ដឹកដី", "Xylem conducts gases; phloem conducts soil"],
    ],
    "ស៊ីឡែមដឹកទឹក និងខនិជ (រដូវឆៅ) តែមួយទិសឡើងលើ។ ផ្លូអែមដឹកអាហារសរីរាង្គ (រដូវឆ្អិន) ពីរទិសពីប្រភព (Source) ទៅអាង (Sink)!",
    "Xylem conducts water/minerals unidirectionally upward; phloem translocates photosynthesized sucrose bidirectionally from source to sink."
  ),

  // Lesson 08: Plant Phytohormones: Auxin, Gibberellin & Tropisms
  "les-g11-bio-08": chk(
    "g11b08-chk",
    "នៅពេលដើមរុក្ខជាតិរងពន្លឺចាំងពីទិសតែម្ខាង ហេតុអ្វីបានជាចុងត្រួយកោងទៅរកពន្លឺ (Phototropism)?",
    "Why does a plant shoot tip bend toward light during unilateral illumination (positive phototropism)?",
    [
      ["អុកស៊ីន (Auxin) ផ្លាស់ទីទៅផ្នែកងងឹត ជំរុញឱ្យកោសិកាផ្នែកងងឹតរីកវែងលឿនជាងផ្នែកពន្លឺ", "Auxin redistributes to the shaded side, stimulating faster cell elongation on the dark side"],
      ["អុកស៊ីនត្រូវបានបំផ្លាញដោយភាពងងឹត", "Auxin is destroyed by darkness"],
      ["កោសិកាត្រូវពន្លឺរួញតូច", "Illuminated cells shrink"],
      ["រុក្ខជាតិភ័យខ្លាចភាពងងឹត", "Plants fear darkness"],
    ],
    "អុកស៊ីនរត់គេចពន្លឺទៅផ្នែកងងឹត ជំរុញឱ្យកោសិកាផ្នែកងងឹតលូតលាតវែងជាងកោសិកាផ្នែកពន្លឺ បង្កឱ្យចុងត្រួយកោងងាកមករកពន្លឺ!",
    "Auxin shifts laterally to the shaded flank, accelerating asymmetric cell elongation and bending the tip toward the light source."
  ),

  // =========================================================================
  // UNIT 4: ANIMAL PHYSIOLOGY: NERVOUS & ENDOCRINE HOMEOSTASIS (2)
  // =========================================================================

  // Lesson 09: Nervous System: Neurons, Action Potentials & Synapses
  "les-g11-bio-09": chk(
    "g11b09-chk",
    "ក្នុងដំណាក់កាលដេប៉ូឡារីកម្ម (Depolarization) នៃប៉ូតង់ស្យែលសកម្មភាព តើមានលំហូរអ៊ីយ៉ុងអ្វីកើតឡើង?",
    "What transmembrane ion movement drives the rapid depolarization phase of a neuronal action potential?",
    [
      ["អ៊ីយ៉ុង Na⁺ ហូរចូលយ៉ាងគំហុកក្នុងកោសិកា (+30 mV)", "Rapid influx of Na⁺ ions into the cell (+30 mV)"],
      ["អ៊ីយ៉ុង K⁺ ហូរចេញក្រៅកោសិកា", "Efflux of K⁺ ions out of the cell"],
      ["អ៊ីយ៉ុង Cl⁻ ហូរចេញក្រៅកោសិកា", "Efflux of Cl⁻ ions"],
      ["អ៊ីយ៉ុង Ca²⁺ ហូរចេញក្រៅកោសិកា", "Efflux of Ca²⁺ ions"],
    ],
    "រំញោចបើកច្រកទ្វារ Voltage-gated Na⁺ ធ្វើឱ្យអ៊ីយ៉ុង Na⁺ ហូរចូលយ៉ាងគំហុកក្នុងកោសិកា បញ្ច្រាសបន្ទុកឡើងដល់ +30 mV!",
    "Threshold stimulus opens voltage-gated Na⁺ channels, causing massive Na⁺ influx that reverses membrane polarity up to +30 mV."
  ),

  // Lesson 10: Endocrine System: Hormonal Regulation & Homeostasis
  "les-g11-bio-10": chk(
    "g11b10-chk",
    "នៅពេលកម្រិតជាតិស្ករក្នុងឈាមឡើងខ្ពស់ក្រោយពេលទទួលទានអាហារ តើអ័រម៉ូនណាជួយបញ្ចុះជាតិស្ករឱ្យមកប្រក្រតីវិញ?",
    "Which pancreatic hormone lowers elevated blood glucose levels following a meal?",
    [
      ["អាំងស៊ុយលីន (Insulin) បញ្ចេញដោយកោសិកាបេតា", "Insulin secreted by pancreatic beta cells"],
      ["ក្លុយកាកុង (Glucagon)", "Glucagon"],
      ["អាដ្រេណាលីន (Adrenaline)", "Adrenaline"],
      ["ធីរុកស៊ីន (Thyroxine)", "Thyroxine"],
    ],
    "អាំងស៊ុយលីនជំរុញកោសិកាថ្លើម និងសាច់ដុំឱ្យស្រូបយកគ្លុយកូសបម្លែងទៅជាគ្លីកូសែន (Glycogen) ស្តុកទុក បញ្ចុះជាតិស្ករក្នុងឈាម!",
    "Insulin promotes cellular glucose uptake and hepatic glycogen storage, lowering circulating blood glucose levels."
  ),
  "les-g11-bio-11": chk(
    "g11b11-chk",
    "តើសារធាតុសរីរាង្គណាដែលផ្សំឡើងពីអាស៊ីតអាមីណេ និងដើរតួជាអង់ស៊ីមក្នុងកោសិកា?",
    "Which organic macromolecule is built from amino acids and acts as cellular enzymes?",
    [
      ["ប្រូតេអ៊ីន (Proteins)", "Proteins"],
      ["កាបូអ៊ីដ្រាត (Carbohydrates)", "Carbohydrates"],
      ["លីពីត (Lipids)", "Lipids"],
      ["ទឹក (Water)", "Water"],
    ],
    "ប្រូតេអ៊ីនផ្សំពីអាស៊ីតអាមីណេភ្ជាប់ដោយសម្ព័ន្ធប៉ិបទីត និងបង្កើតជាអង់ស៊ីម និងជាលិកា!",
    "Proteins are polymers of amino acids that form structural components and enzymes."
  ),
  "les-g11-bio-12": chk(
    "g11b12-chk",
    "តើធាតុកោសិកាណាដែលផលិតថាមពល ATP តាមរយៈដង្ហើមកោសិកា?",
    "Which organelle generates ATP through cellular respiration?",
    [
      ["មីតូកុងឌ្រី (Mitochondria)", "Mitochondria"],
      ["រីបូសូម (Ribosome)", "Ribosome"],
      ["ជញ្ជាំងកោសិកា (Cell wall)", "Cell wall"],
      ["លីសូសូម (Lysosome)", "Lysosome"],
    ],
    "មីតូកុងឌ្រីគឺជា 'រោងចក្រថាមពល' របស់កោសិកាអឺការីយ៉ូតដែលផលិត ATP!",
    "Mitochondria are the powerhouse organelles producing ATP via aerobic respiration."
  ),
  "les-g11-bio-13": chk(
    "g11b13-chk",
    "ក្នុងដំណាក់កាលណានៃមីតូសដែលក្រូម៉ូសូមតម្រៀបគ្នានៅប្លង់អេក្វាទ័រនៃកោសិកា?",
    "During which phase of mitosis do chromosomes line up along the cell's equatorial plane?",
    [
      ["មេតាផាស (Metaphase)", "Metaphase"],
      ["ប្រូផាស (Prophase)", "Prophase"],
      ["អាណាផាស (Anaphase)", "Anaphase"],
      ["តេឡូផាស (Telophase)", "Telophase"],
    ],
    "មេតាផាស (Metaphase = Middle) ក្រូម៉ូសូមតម្រៀបនៅកណ្តាលកោសិកា!",
    "In metaphase, chromosomes align at the metaphase plate (equator)."
  ),
  "les-g11-bio-14": chk(
    "g11b14-chk",
    "ចំណែកមេយ៉ូសបង្កើតកោសិកាកូនដែលមានចំនួនក្រូម៉ូសូមដូចម្តេចធៀបនឹងកោសិកាមេ 2n?",
    "How does the chromosome number of daughter cells after meiosis compare to the 2n parent cell?",
    [
      ["ថយចុះពាក់កណ្តាល (n — អាប្លូអ៊ីត)", "Halved (n — haploid)"],
      ["រក្សាដដែល (2n)", "Same (2n)"],
      ["កើនទ្វេដង (4n)", "Doubled (4n)"],
      ["សូន្យ (0)", "Zero (0)"],
    ],
    "មេយ៉ូសបន្ថយក្រូម៉ូសូមពី 2n មក n ដើម្បីឱ្យការបង្កកំណើត (n + n = 2n) រក្សាចំនួនថេរ!",
    "Meiosis reduces chromosome number from diploid (2n) to haploid (n)."
  ),
  "les-g11-bio-15": chk(
    "g11b15-chk",
    "តើស្រទាប់កោសិកាអំប្រ៊ីយ៉ុងណាដែលវិវត្តទៅជាប្រព័ន្ធប្រសាទ និងស្បែក?",
    "Which embryonic germ layer develops into the nervous system and skin?",
    [
      ["អ៊ិចតូឌែម (Ectoderm)", "Ectoderm"],
      ["មេសូឌែម (Mesoderm)", "Mesoderm"],
      ["អង់ដូឌែម (Endoderm)", "Endoderm"],
      ["សុក (Placenta)", "Placenta"],
    ],
    "អ៊ិចតូឌែម (ស្រទាប់ក្រៅ) បង្កើតស្បែក និងប្រព័ន្ធប្រសាទ!",
    "The ectoderm gives rise to the epidermis and the nervous system."
  ),
  "les-g11-bio-16": chk(
    "g11b16-chk",
    "ក្នុងការបង្កាត់ម៉ង់ដែលកូនកាត់មួយគូ (Aa × Aa) តើផលធៀបផេណូទីបនៅជំនាន់ F2 ស្មើប៉ុន្មាន?",
    "In a Mendelian monohybrid cross (Aa × Aa), what is the F2 phenotypic ratio?",
    [
      ["3 ត្រួត : 1 អន់", "3 dominant : 1 recessive"],
      ["1 : 1", "1 : 1"],
      ["9 : 3 : 3 : 1", "9 : 3 : 3 : 1"],
      ["100% ត្រួត", "100% dominant"],
    ],
    "Aa × Aa ផ្តល់ 1 AA : 2 Aa : 1 aa ដែលមានផេណូទីប 3 ត្រួត : 1 អន់!",
    "A monohybrid cross yields a 3:1 phenotypic ratio in F2."
  ),
  "les-g11-bio-17": chk(
    "g11b17-chk",
    "តើមនុស្សធម្មតាមានក្រូម៉ូសូមសរុបប៉ុន្មានក្នុងកោសិកាសារពាង្គកាយ?",
    "How many total chromosomes are in a normal human somatic cell?",
    [
      ["46 ក្រូម៉ូសូម (23 គូ)", "46 chromosomes (23 pairs)"],
      ["23 ក្រូម៉ូសូម", "23 chromosomes"],
      ["44 ក្រូម៉ូសូម", "44 chromosomes"],
      ["48 ក្រូម៉ូសូម", "48 chromosomes"],
    ],
    "កោសិកាសារពាង្គកាយមនុស្សមាន 2n = 46 (22 គូអូតូសូម + 1 គូភេទ)!",
    "Human somatic cells are diploid with 2n = 46 chromosomes (23 pairs)."
  ),
  "les-g11-bio-18": chk(
    "g11b18-chk",
    "ក្នុងចំណោមសារធាតុចិញ្ចឹមខាងក្រោម តើមួយណាផ្តល់ថាមពលខ្ពស់បំផុតក្នុង 1 ក្រាម (9 kcal/g)?",
    "Which macronutrient provides the highest energy per gram (9 kcal/g)?",
    [
      ["លីពីត / ខ្លាញ់ (Lipids)", "Lipids / Fats"],
      ["គ្លុយស៊ីត (Carbohydrates)", "Carbohydrates"],
      ["ប្រូតេអ៊ីន (Proteins)", "Proteins"],
      ["វីតាមីន (Vitamins)", "Vitamins"],
    ],
    "លីពីតផ្តល់ 9 kcal/g ខ្ពស់ជាងគ្លុយស៊ីត និងប្រូតេអ៊ីន (4 kcal/g) ជាងពីរដង!",
    "Lipids yield 9 kcal/g, more than double carbohydrates or proteins (4 kcal/g)."
  ),
  "les-g11-bio-19": chk(
    "g11b19-chk",
    "តើការរំលាយអាហារគីមី និងការស្រូបសារធាតុចិញ្ចឹមភាគច្រើនកើតឡើងនៅសរីរាង្គណា?",
    "In which organ do most chemical digestion and nutrient absorption occur?",
    [
      ["ពោះវៀនតូច (Small intestine)", "Small intestine"],
      ["ក្រពះ (Stomach)", "Stomach"],
      ["បំពង់អាហារ (Esophagus)", "Esophagus"],
      ["ពោះវៀនធំ (Large intestine)", "Large intestine"],
    ],
    "ពោះវៀនតូចមានអង់ស៊ីមគ្រប់ប្រភេទ និងវីឡុស (Villi) សម្រាប់ស្រូបអាហារ!",
    "The small intestine completes digestion and absorbs nutrients through villi."
  ),
  "les-g11-bio-20": chk(
    "g11b20-chk",
    "នៅក្នុងសួតមនុស្ស តើបណ្ដូរឧស្ម័ន O2 និង CO2 ជាមួយឈាមកើតឡើងនៅកន្លែងណា?",
    "Where does O2 and CO2 gas exchange with blood occur in human lungs?",
    [
      ["ថង់សួត (Alveoli)", "Alveoli"],
      ["បំពង់ខ្យល់ (Trachea)", "Trachea"],
      ["ប្រអប់សំឡេង (Larynx)", "Larynx"],
      ["សន្ទះទ្រូង (Diaphragm)", "Diaphragm"],
    ],
    "ថង់សួត (Alveoli) មានភ្នាសស្តើង និងសរសៃឈាមប្តូរឧស្ម័ន O2/CO2 ដោយបន្សាយ!",
    "Alveoli are thin-walled air sacs surrounded by capillaries for gas diffusion."
  ),
  "les-g11-bio-21": chk(
    "g11b21-chk",
    "តើឯកតាមុខងារតូចបំផុតនៃតម្រងនោមដែលច្រោះឈាមបង្កើតទឹកនោមហៅថាអ្វី?",
    "What is the functional filtering unit of the kidney?",
    [
      ["ណេផ្រុង (Nephron)", "Nephron"],
      ["ណឺរ៉ូន (Neuron)", "Neuron"],
      ["វីឡុស (Villus)", "Villus"],
      ["ស្តូម៉ាត (Stoma)", "Stoma"],
    ],
    "តម្រងនោមនីមួយៗមានណេផ្រុង (Nephrons) រាប់លានដើម្បីច្រោះឈាម!",
    "Each kidney contains roughly a million nephrons that filter blood into urine."
  ),
  "les-g11-bio-22": chk(
    "g11b22-chk",
    "តើក្រុមឈាមណាដែលត្រូវបានចាត់ទុកជាអ្នកឱ្យឈាមសកល (Universal RBC Donor)?",
    "Which ABO blood group is the universal red blood cell donor?",
    [
      ["ក្រុមឈាម O", "Type O"],
      ["ក្រុមឈាម AB", "Type AB"],
      ["ក្រុមឈាម A", "Type A"],
      ["ក្រុមឈាម B", "Type B"],
    ],
    "គោលិកាក្រហមក្រុម O គ្មានអង់ទីហ្សែន A ឬ B នៅលើភ្នាសទេ ទើបអាចផ្តល់ឱ្យគ្រប់ក្រុមបាន!",
    "Type O red blood cells lack A and B surface antigens."
  ),
  "les-g11-bio-23": chk(
    "g11b23-chk",
    "នៅពេលរាងកាយខ្វះទឹក តើអ័រម៉ូនណាជំរុញតម្រងនោមឱ្យស្រូបទឹកត្រឡប់ចូលឈាមវិញ?",
    "When the body is dehydrated, which hormone increases kidney water reabsorption?",
    [
      ["អ័រម៉ូន ADH (Vasopressin)", "ADH (Antidiuretic hormone)"],
      ["អាំងស៊ុយលីន (Insulin)", "Insulin"],
      ["អុកស៊ីន (Auxin)", "Auxin"],
      ["ទីរ៉ុកស៊ីន (Thyroxine)", "Thyroxine"],
    ],
    "ADH (Antidiuretic hormone) បង្កើនការស្រូបទឹកឡើងវិញនៅបំពង់ប្រមូលនៃណេផ្រុង!",
    "ADH makes kidney collecting ducts more permeable to water to conserve body fluids."
  ),
  "les-g11-bio-24": chk(
    "g11b24-chk",
    "តើជាលិការុក្ខជាតិណាមួយដែលមាននាទីទ្រទ្រង់ និងការពារដោយមានជញ្ជាំងលីញីនរឹងមាំ?",
    "Which plant tissue provides rigid structural support with lignified cell walls?",
    [
      ["ស្ក្លេរ៉ង់ស៊ីម និងស៊ីឡែម", "Sclerenchyma and xylem"],
      ["អេពីឌែម", "Epidermis"],
      ["មេរីស្ទែម", "Meristem"],
      ["ប៉ារ៉ង់ស៊ីមស្តុក", "Storage parenchyma"],
    ],
    "ស្ក្លេរ៉ង់ស៊ីម និងស៊ីឡែមមានជញ្ជាំងលីញីនក្រាស់រឹងមាំសម្រាប់ទ្រទ្រង់ដើមរុក្ខជាតិ!",
    "Sclerenchyma and xylem cells have thick, lignified walls for mechanical support."
  ),
  "les-g11-bio-25": chk(
    "g11b25-chk",
    "តើផ្នែកណានៃឫសដែលស្រូបទឹក និងអំបិលខនិជពីដីបានច្រើនបំផុតតាមអូស្មូស?",
    "Which root structure absorbs most water and minerals from soil by osmosis?",
    [
      ["រោមជញ្ជក់ (Root hairs)", "Root hairs"],
      ["មួកឫស (Root cap)", "Root cap"],
      ["សំបកដើម", "Bark"],
      ["ស្តូម៉ាត", "Stomata"],
    ],
    "រោមជញ្ជក់បង្កើនផ្ទៃប៉ះជាមួយដីរាប់រយដងសម្រាប់ស្រូបទឹក និងរ៉ែ!",
    "Root hairs vastly increase surface area for water and mineral uptake."
  ),
  "les-g11-bio-26": chk(
    "g11b26-chk",
    "តើរន្ធតូចៗនៅលើផ្ទៃស្លឹកដែលបើក-បិទសម្រាប់បណ្ដូរឧស្ម័ន CO2 និងចំហាយទឹកហៅថាអ្វី?",
    "What are the tiny pores on leaf surfaces that regulate CO2 uptake and transpiration?",
    [
      ["ស្តូម៉ាត (Stomata)", "Stomata"],
      ["វីឡុស (Villi)", "Villi"],
      ["ក្លរ៉ូប្លាស (Chloroplasts)", "Chloroplasts"],
      ["ណេផ្រុង (Nephrons)", "Nephrons"],
    ],
    "ស្តូម៉ាតហ៊ុមព័ទ្ធដោយកោសិកាការពារ (Guard cells) ដែលបើកនៅពេលថ្ងៃ!",
    "Stomata flanked by guard cells open and close to balance gas exchange and water loss."
  ),
  "les-g11-bio-27": chk(
    "g11b27-chk",
    "ហេតុអ្វីបានជាថ្នាំផ្សះ (Antibiotics) មិនអាចព្យាបាលជំងឺផ្តាសាយធម្មតា ឬគ្រុនឈាមបាន?",
    "Why are antibiotics ineffective against the common cold or dengue fever?",
    [
      ["ព្រោះជំងឺទាំងនោះបង្កដោយវីរុស មិនមែនបាក់តេរីទេ", "Because they are caused by viruses, not bacteria"],
      ["ព្រោះវីរុសធំជាងបាក់តេរី", "Because viruses are larger than bacteria"],
      ["ព្រោះថ្នាំផ្សះជាវីតាមីន", "Because antibiotics are vitamins"],
      ["ព្រោះវាបង្កដោយផ្សិត", "Because they are caused by fungi"],
    ],
    "ថ្នាំផ្សះសម្លាប់តែបាក់តេរីប៉ុណ្ណោះ មិនមានប្រសិទ្ធភាពលើវីរុសឡើយ!",
    "Antibiotics target bacterial structures and cannot kill viruses."
  ),
  "les-g11-bio-28": chk(
    "g11b28-chk",
    "បុគ្គលម្នាក់មានម៉ាស 60 kg និងកម្ពស់ 1.70 m។ តើ BMI របស់គាត់ប្រហែលប៉ុន្មាន?",
    "A person weighs 60 kg and is 1.70 m tall. What is their approximate BMI?",
    [
      ["20.8 kg/m² (ទម្ងន់ធម្មតា)", "20.8 kg/m² (Normal weight)"],
      ["35.3 kg/m²", "35.3 kg/m²"],
      ["15.0 kg/m²", "15.0 kg/m²"],
      ["28.5 kg/m²", "28.5 kg/m²"],
    ],
    "BMI = 60 / (1.70)² = 60 / 2.89 ≈ 20.8 kg/m² ស្ថិតក្នុងកម្រិតសុខភាពល្អ!",
    "BMI = 60 / (1.70)^2 ≈ 20.76 kg/m², which is in the healthy range."
  ),
};

const RAW_G11_BIO_EXERCISES: Record<string, PracticeExercise[]> = {
  // =========================================================================
  // UNIT 1: PHOTOSYNTHESIS, CELLULAR RESPIRATION & FERMENTATION (3)
  // =========================================================================

  "les-g11-bio-01": [
    ex(
      "ex-g11-bio-01-1",
      "ស្តូស៊ូម៉ែត្រថាមពលនៃវដ្ត Calvin ក្នុងរស្មីសំយោគ",
      "Calvin Cycle Energetic Stoichiometry",
      "ដើម្បីសំយោគបានម៉ូលេគុលគ្លុយកូសសុទ្ធ n = 2.0 mol (C₆H₁₂O₆) តើវដ្ត Calvin ត្រូវប្រើប្រាស់ CO₂, ATP, និង NADPH អស់ប៉ុន្មានម៉ូល?",
      "To synthesize 2.0 mol of glucose via the Calvin cycle, how many moles of CO₂, ATP, and NADPH are consumed?",
      "6\\,\\text{CO}_2 + 18\\,\\text{ATP} + 12\\,\\text{NADPH} \\rightarrow 1\\,\\text{C}_6\\text{H}_{12}\\text{O}_6",
      [
        ["12 mol CO₂, 36 mol ATP, និង 24 mol NADPH", "12 mol CO₂, 36 mol ATP, and 24 mol NADPH"],
        ["6 mol CO₂, 18 mol ATP, និង 12 mol NADPH", "6 mol CO₂, 18 mol ATP, and 12 mol NADPH"],
        ["12 mol CO₂, 18 mol ATP, និង 12 mol NADPH", "12 mol CO₂, 18 mol ATP, and 12 mol NADPH"],
        ["24 mol CO₂, 72 mol ATP, និង 48 mol NADPH", "24 mol CO₂, 72 mol ATP, and 48 mol NADPH"],
      ],
      "សម្រាប់គ្លុយកូស ១ mol ត្រូវការ 6 CO₂, 18 ATP, 12 NADPH។ ដូច្នេះសម្រាប់ ២ mol ត្រូវការគុណនឹង ២៖ 12 mol CO₂, 36 mol ATP, 24 mol NADPH!",
      "1 mol glucose requires 6 CO₂, 18 ATP, 12 NADPH. For 2.0 mol, double the stoichiometry: 12 mol CO₂, 36 mol ATP, 24 mol NADPH.",
      "គុណមេគុណស្តូស៊ូម៉ែត្រនឹង ២!"
    ),
  ],

  "les-g11-bio-02": [
    ex(
      "ex-g11-bio-02-1",
      "គណនាទិន្នផល ATP ពីដង្ហើមកោសិកាអុកស៊ីសែន",
      "Aerobic Respiration Total ATP Yield Calculation",
      "កោសិកាដុតបំបែកគ្លុយកូសចំនួន n = 5.0 mol តាមដង្ហើមអុកស៊ីសែនពេញលេញ (១ គ្លុយកូស ផ្តល់ 38 ATP តាមទ្រឹស្តី)។ គណនាចំនួន ATP សរុប៖",
      "Cells completely oxidize 5.0 mol of glucose aerobically (38 ATP per glucose). Calculate total ATP moles produced:",
      "N(\\text{ATP}) = n(\\text{glucose}) \\times 38\\,\\text{ATP/mol}",
      [
        ["190 mol ATP", "190 mol ATP"],
        ["180 mol ATP", "180 mol ATP"],
        ["150 mol ATP", "150 mol ATP"],
        ["38 mol ATP", "38 mol ATP"],
      ],
      "N(ATP) = 5.0 × 38 = 190 mol ATP (ឬ 180 mol ATP ប្រសិនបើគិតតាមទិន្នផល 36 ATP)!",
      "N(ATP) = 5.0 × 38 = 190 mol ATP (or 180 mol ATP using 36 ATP/mol).",
      "N = 5.0 × 38 = 190 mol ATP!"
    ),
  ],

  "les-g11-bio-06": [
    ex(
      "ex-g11-bio-06-1",
      "ស្តូស៊ូម៉ែត្រម៉ាសនៃការឡើងមេស្រា C6H12O6",
      "Alcoholic Fermentation Mass Stoichiometry",
      "មេដំបែឡើងមេគ្លុយកូស m = 180 g (C₆H₁₂O₆, M = 180 g/mol) សព្វតាម C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂។ រកម៉ាសអេតាណុល (M = 46 g/mol) ទទួលបាន៖",
      "Yeast ferments 180 g of glucose (M = 180 g/mol) via C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Find mass of ethanol produced (M = 46 g/mol):",
      "n(\\text{glucose}) = 1.0\\,\\text{mol} \\implies n(\\text{ethanol}) = 2.0\\,\\text{mol} \\implies m = n \\cdot M = 2.0 \\times 46",
      [
        ["m(អេតាណុល) = 92.0 g", "m(ethanol) = 92.0 g"],
        ["m(អេតាណុល) = 46.0 g", "m(ethanol) = 46.0 g"],
        ["m(អេតាណុល) = 184.0 g", "m(ethanol) = 184.0 g"],
        ["m(អេតាណុល) = 88.0 g", "m(ethanol) = 88.0 g"],
      ],
      "n(គ្លុយកូស) = 180 / 180 = 1.0 mol។ តាមសមីការ n(អេតាណុល) = 2.0 mol។ ម៉ាស = 2.0 × 46.0 = 92.0 g (ឯ CO₂ ទទួលបាន 2 × 44 = 88 g)!",
      "1.0 mol glucose yields 2.0 mol ethanol: m = 2.0 × 46.0 = 92.0 g (plus 88 g CO₂).",
      "1 mol គ្លុយកូស បង្កើត 2 mol អេតាណុល (92 g)!"
    ),
  ],

  // =========================================================================
  // UNIT 2: MOLECULAR GENETICS & BIOTECHNOLOGY (3)
  // =========================================================================

  "les-g11-bio-03": [
    ex(
      "ex-g11-bio-03-1",
      "គណនាចំនួនអាស៊ីតអាមីណេពីប្រវែង mRNA",
      "Polypeptide Amino Acid Count from mRNA",
      "ខ្សែ mRNA មួយមានប្រវែង 603 នុយក្លេអូទីត (រាប់ទាំងកូដុងផ្តើម AUG និងកូដុងបញ្ចប់ UAA)។ គណនាចំនួនអាស៊ីតអាមីណេនៃខ្សែប៉ូលីប៉ិបទីត៖",
      "An mRNA transcript comprises 603 nucleotides from AUG start codon to UAA stop codon. Calculate translated polypeptide length:",
      "N(\\text{codons}) = \\frac{603}{3} = 201 \\implies N(\\text{amino acids}) = N(\\text{codons}) - 1",
      [
        ["200 អាស៊ីតអាមីណេ", "200 amino acids"],
        ["201 អាស៊ីតអាមីណេ", "201 amino acids"],
        ["600 អាស៊ីតអាមីណេ", "600 amino acids"],
        ["202 អាស៊ីតអាមីណេ", "202 amino acids"],
      ],
      "ចំនួនកូដុងសរុប = 603 / 3 = 201 កូដុង។ ដោយសារកូដុងបញ្ចប់ (UAA) មិនកំណត់អាស៊ីតអាមីណេ ដូច្នេះចំនួនអាស៊ីតអាមីណេគឺ 201 - 1 = 200 អាស៊ីតអាមីណេ!",
      "Total codons = 603 / 3 = 201. Because UAA is a non-coding stop codon, peptide length = 201 - 1 = 200 amino acids.",
      "ចំនួនកូដុង = នុយក្លេអូទីត / ៣ រួចដក ១ (កូដុង Stop)!"
    ),
  ],

  "les-g11-bio-04": [
    ex(
      "ex-g11-bio-04-1",
      "វិភាគផលប៉ះពាល់នៃការបំប្លែង Frameshift",
      "Frameshift Reading Frame Impact Drill",
      "ហ្សែនមួយមាន ៣០ កូដុង។ ប្រសិនបើមានការបន្ថែមបាស ១ នុយក្លេអូទីតនៅកូដុងទី ៥ តើមានកូដុងប៉ុន្មានដែលត្រូវរងផលប៉ះពាល់ប្តូរអត្ថន័យ?",
      "A gene has 30 codons. If 1 nucleotide is inserted into codon 5, how many subsequent codons have their reading frames disrupted?",
      "N_{\\text{disrupted}} = N_{\\text{total}} - (\\text{position} - 1)",
      [
        ["២៦ កូដុង (ចាប់ពីកូដុងទី ៥ ដល់ទី ៣០)", "26 codons (from codon 5 through 30)"],
        ["១ កូដុងគត់", "Only 1 codon"],
        ["៥ កូដុង", "5 codons"],
        ["៣០ កូដុងទាំងអស់", "All 30 codons"],
      ],
      "កូដុងទី ១ ដល់ទី ៤ (៤ កូដុង) នៅរក្សាប្រក្រតី។ ចាប់ពីកូដុងទី ៥ ដល់ទី ៣០ (30 - 4 = 26 កូដុង) ត្រូវរងការរង្គោះក្របខ័ណ្ឌអាន (Frameshift) ទាំងស្រុង!",
      "Codons 1-4 remain intact. Codons 5 through 30 (30 - 4 = 26 codons) are completely frameshifted.",
      "កូដុងនៅខាងក្រោយចំណុចថែមបាសត្រូវខូចទាំងអស់ (30 - 4 = 26)!"
    ),
  ],

  "les-g11-bio-07": [
    ex(
      "ex-g11-bio-07-1",
      "គណនាការកើនឡើងទ្វេនៃម៉ូលេគុល DNA តាម PCR",
      "Exponential DNA Amplification in PCR",
      "គេចាប់ផ្តើមធ្វើ PCR ជាមួយម៉ូលេគុល DNA គំរូចំនួន N₀ = 10 ម៉ូលេគុល។ គណនាចំនួនម៉ូលេគុល DNA ទទួលបានក្រោយ n = 20 វដ្ត (គេឱ្យ 2²⁰ ≈ 1.05 × 10⁶)៖",
      "Starting with N₀ = 10 DNA template molecules, calculate theoretical DNA copy yield after n = 20 PCR cycles (2²⁰ ≈ 1.05 × 10⁶):",
      "N = N_0 \\times 2^n = 10 \\times 2^{20}",
      [
        ["N ≈ 1.05 × 10⁷ ម៉ូលេគុល (ជាង ១០ លានច្បាប់)", "N ≈ 1.05 × 10⁷ molecules (over 10 million copies)"],
        ["N ≈ 1.05 × 10⁶ ម៉ូលេគុល", "N ≈ 1.05 × 10⁶ molecules"],
        ["N ≈ 200 ម៉ូលេគុល", "N ≈ 200 molecules"],
        ["N ≈ 2.0 × 10⁴ ម៉ូលេគុល", "N ≈ 2.0 × 10⁴ molecules"],
      ],
      "N = N₀ × 2ⁿ = 10 × 2²⁰ = 10 × 1,048,576 ≈ 1.05 × 10⁷ ម៉ូលេគុល!",
      "N = 10 × 2²⁰ = 10 × 1,048,576 ≈ 1.05 × 10⁷ molecules.",
      "N = N₀ × 2ⁿ!"
    ),
  ],

  // =========================================================================
  // UNIT 3: PLANT PHYSIOLOGY: TRANSPORT & HORMONES (2)
  // =========================================================================

  "les-g11-bio-05": [
    ex(
      "ex-g11-bio-05-1",
      "គណនាម៉ូលទឹកដែលរុក្ខជាតិបញ្ចេញចំហាយទឹកប្រចាំថ្ងៃ",
      "Daily Transpiration Water Mol Calculation",
      "ដើមផ្កាឈូករ័ត្នមួយដើមបញ្ចេញចំហាយទឹក V = 1.80 L ក្នុងមួយថ្ងៃ (1 L ទឹក = 1000 g, M = 18.0 g/mol)។ គណនាចំនួនម៉ូលទឹកដែលហួតតាមស្តូម៉ាត៖",
      "A sunflower transpires 1.80 L of water per day (1 L = 1000 g, M = 18.0 g/mol). Compute moles of water transpired:",
      "n = \\frac{m}{M} = \\frac{1.80 \\times 1000}{18.0}",
      [
        ["n = 100 mol H₂O", "n = 100 mol H₂O"],
        ["n = 10 mol H₂O", "n = 10 mol H₂O"],
        ["n = 180 mol H₂O", "n = 180 mol H₂O"],
        ["n = 1.80 mol H₂O", "n = 1.80 mol H₂O"],
      ],
      "ម៉ាសទឹក = 1.80 × 1000 = 1800 g។ ចំនួនម៉ូល n = 1800 / 18.0 = 100 mol H₂O!",
      "Water mass = 1.80 × 1000 = 1800 g. Moles n = 1800 / 18.0 = 100 mol H₂O.",
      "n = m / M = 1800 / 18 = 100 mol!"
    ),
  ],

  "les-g11-bio-08": [
    ex(
      "ex-g11-bio-08-1",
      "យន្តការអ័រម៉ូនអុកស៊ីន និងការកាត់ត្រួយចុង Pruning",
      "Auxin Apical Dominance Removal Drill",
      "កសិករកាត់ត្រួយចុងដើមម្ទេសដើម្បីឱ្យបែកមែកច្រើន។ តើការកាត់នេះជះឥទ្ធិពលលើកំហាប់អុកស៊ីន និងស៊ីតូគីនីនដូចម្តេច?",
      "Pruning chili shoot tips stimulates lateral branching. How does this alter local auxin and cytokinin balances?",
      "\\text{Decapitation} \\implies \\text{Auxin} \\downarrow, \\quad \\text{Cytokinin} \\uparrow \\implies \\text{Lateral buds release}",
      [
        ["អុកស៊ីនធ្លាក់ចុះ បំបាត់អំណាចត្រួយចុង នាំឱ្យស៊ីតូគីនីនជំរុញពន្លកចំហៀងឱ្យបែកមែក", "Auxin drops, breaking apical dominance; cytokinins stimulate lateral branching"],
        ["អុកស៊ីនកើនឡើងទ្វេដង", "Auxin doubles"],
        ["ស៊ីតូគីនីនត្រូវបំផ្លាញចោល", "Cytokinins are eliminated"],
        ["ធ្វើឱ្យដើមឈប់លូតលាស់ទាំងស្រុង", "Permanently arrests plant growth"],
      ],
      "ការកាត់ត្រួយចុងកាត់ផ្តាច់ប្រភពអុកស៊ីន បំបាត់ Apical Dominance ធ្វើឱ្យ Cytokinin ពីឫសជំរុញពន្លកចំហៀងឱ្យដុះបែកមែកក្រាស់!",
      "Removing the apical meristem eliminates auxin-mediated apical dominance, enabling cytokinins to activate lateral bud outgrowth.",
      "កាត់ត្រួយ = បាត់អុកស៊ីន = ពន្លកចំហៀងដុះមែក!"
    ),
  ],

  // =========================================================================
  // UNIT 4: ANIMAL PHYSIOLOGY: NERVOUS & ENDOCRINE HOMEOSTASIS (2)
  // =========================================================================

  "les-g11-bio-09": [
    ex(
      "ex-g11-bio-09-1",
      "គណនារយៈពេលបញ្ជូនអាំងភ្លុចប្រសាទតាមសរសៃមីយេលីន",
      "Myelinated Nerve Conduction Velocity Calculation",
      "សរសៃប្រសាទមីយេលីនមួយមានល្បឿនបញ្ជូន v = 120 m/s។ គណនារយៈពេល t ដែលអាំងភ្លុចប្រសាទធ្វើដំណើរលើចម្ងាយ d = 1.20 m (ពីឆ្អឹងខ្នងទៅម្រាមជើង)៖",
      "A myelinated axon conducts action potentials at v = 120 m/s. Calculate transit time t over d = 1.20 m (spine to toe):",
      "t = \\frac{d}{v} = \\frac{1.20}{120}",
      [
        ["t = 0.010 s = 10 ms", "t = 0.010 s = 10 ms"],
        ["t = 0.10 s = 100 ms", "t = 0.10 s = 100 ms"],
        ["t = 1.0 s", "t = 1.0 s"],
        ["t = 0.001 s = 1 ms", "t = 0.001 s = 1 ms"],
      ],
      "t = d / v = 1.20 / 120 = 0.010 s = 10 ms (ត្រឹមតែ ១០ មីលីវិនាទីប៉ុណ្ណោះ លឿនដូចផ្លេកបន្ទោរ!)!",
      "t = d / v = 1.20 / 120 = 0.010 s = 10 ms.",
      "t = d / v = 1.2 / 120 = 0.01 s = 10 ms!"
    ),
  ],

  "les-g11-bio-10": [
    ex(
      "ex-g11-bio-10-1",
      "យន្តការតបត្រឡប់អវិជ្ជមានរក្សាលំនឹងជាតិស្ករ",
      "Glycemic Negative Feedback Loop Drill",
      "កម្រិតជាតិស្ករក្នុងឈាមឡើងដល់ 1.60 g/L ក្រោយទទួលទានអាហារ (កម្រិតធម្មតា 0.8-1.0 g/L)។ តើលំពែងបញ្ចេញអ័រម៉ូនអ្វី ហើយបម្លែងជាតិស្ករទៅជាអ្វី?",
      "Postprandial blood glucose spikes to 1.60 g/L (normal 0.8-1.0 g/L). What hormone is secreted, and into what storage molecule is glucose converted?",
      "\\text{Blood glucose} \\uparrow \\implies \\text{Insulin} \\uparrow \\implies \\text{Liver/Muscle converts Glucose} \\to \\text{Glycogen}",
      [
        ["បញ្ចេញអាំងស៊ុយលីន បម្លែងគ្លុយកូសជាគ្លីកូសែន (Glycogen) ស្តុកទុកនៅថ្លើម និងសាច់ដុំ", "Secretes insulin, converting glucose to glycogen in liver and muscle"],
        ["បញ្ចេញក្លុយកាកុង បំបែកគ្លីកូសែនជាគ្លុយកូស", "Secretes glucagon, hydrolyzing glycogen to glucose"],
        ["បញ្ចេញអាដ្រេណាលីន បញ្ចុះជាតិទឹក", "Secretes adrenaline, lowering body water"],
        ["បញ្ចេញអាំងស៊ុយលីន បញ្ចេញស្ករចោលតាមញើស", "Secretes insulin, excreting sugar in sweat"],
      ],
      "កោសិកាបេតានៃលំពែងបញ្ចេញអាំងស៊ុយលីន ជំរុញកោសិកាថ្លើម និងសាច់ដុំស្រូបយកគ្លុយកូសបម្លែងជាគ្លីកូសែន (Glycogen) ស្តុកទុក បញ្ចុះជាតិស្ករមកកម្រិតធម្មតា!",
      "Pancreatic beta cells secrete insulin, stimulating hepatic and skeletal muscle glycogenesis to lower blood glucose back to homeostatic set point.",
      "អាំងស៊ុយលីនបម្លែងគ្លុយកូសទៅជាគ្លីកូសែន!"
    ),
  ],
};

export function getG11BiologyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G11_BIO_EXERCISES[lessonId];
}
