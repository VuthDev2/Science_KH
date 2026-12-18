import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_BIO_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-bio-01": chk(
    "g12b01-chk",
    "ម៉ូលេគុល DNA មួយមាន 2000 នុយក្លេអូទីត ដោយមាន Guanine (G) = 600។ គណនាចំនួននុយក្លេអូទីត Adenine (A)៖",
    "A DNA molecule has 2000 nucleotides with G = 600. Compute the number of Adenine (A) nucleotides:",
    [
      ["A = 400", "A = 400"],
      ["A = 600", "A = 600"],
      ["A = 800", "A = 800"],
      ["A = 200", "A = 200"],
    ],
    "G = C = 600 => G + C = 1200។ A + T = 2000 - 1200 = 800 នាំឱ្យ A = T = 800 / 2 = 400 នុយក្លេអូទីត!",
    "G = C = 600 => G + C = 1200. A + T = 2000 - 1200 = 800 => A = 400."
  ),
  "les-g12-bio-02": chk(
    "g12b02-chk",
    "ក្នុងការបង្កាត់រុក្ខជាតិសណ្តែកផ្កាស្វាយអេតេរ៉ូស៊ីហ្កូត (Aa) ជាមួយផ្កាពណ៌ស (aa) តើកូនមានផ្កាស្វាយប៉ុន្មានភាគរយ?",
    "In a cross between heterozygous purple pea plant (Aa) and white plant (aa), what percent of offspring are purple?",
    [
      ["50% (ផលធៀប 1 : 1)", "50% (1:1 ratio)"],
      ["75%", "75%"],
      ["100%", "100%"],
      ["25%", "25%"],
    ],
    "Aa × aa ផ្តល់កូន៖ 1/2 Aa (ផ្កាស្វាយ 50%) និង 1/2 aa (ផ្កាស 50%) ជាតេស្តក្រូស!",
    "Aa × aa yields 1/2 Aa (purple) and 1/2 aa (white), which is 50% purple."
  ),
  "les-g12-bio-03": chk(
    "g12b03-chk",
    "តើអង់ស៊ីមណាដែលដើរតួជា 'កន្ត្រៃម៉ូលេគុល' កាត់ DNA ត្រង់លំដាប់ជាក់លាក់ក្នុងវិស្វកម្មហ្សែន?",
    "Which enzyme acts as 'molecular scissors' cutting DNA at specific sequences in genetic engineering?",
    [
      ["អង់ស៊ីមកាត់កម្រិត (Restriction Enzyme)", "Restriction Enzyme"],
      ["DNA Ligase", "DNA Ligase"],
      ["Amylase", "Amylase"],
      ["Protease", "Protease"],
    ],
    "Restriction endonucleases (កាត់កម្រិត) កាត់ DNA ត្រង់លំដាប់ palindromic ជាក់លាក់!",
    "Restriction enzymes cut DNA at specific recognition sites, acting as molecular scissors."
  ),
  "les-g12-bio-04": chk(
    "g12b04-chk",
    "តើកោសិកាណាដែលទទួលខុសត្រូវក្នុងការចងចាំមេរោគ ដើម្បីឆ្លើយតបយ៉ាងលឿនពេលជួបមេរោគដដែលលើកក្រោយ?",
    "Which cells provide immunological memory, mounting rapid responses upon secondary pathogen exposure?",
    [
      ["កោសិកាចងចាំ Memory B និង Memory T", "Memory B & T cells"],
      ["គោលិកាក្រហម", "Red blood cells"],
      ["ប្លាកែត", "Platelets"],
      ["ណឺត្រូភីលតែមួយមុខ", "Neutrophils alone"],
    ],
    "Memory cells (B និង T) រក្សាការចងចាំមេរោគរាប់ឆ្នាំ បង្កើតការឆ្លើយតបទុតិយភូមិយ៉ាងលឿន និងខ្លាំងក្លា!",
    "Memory B and T lymphocytes persist long-term, driving rapid secondary immune responses."
  ),
  "les-g12-bio-05": chk(
    "g12b05-chk",
    "តើអ្វីជាកត្តាជំរុញចម្បងនៃការវិវត្តន៍តាមទ្រឹស្តីរបស់ Charles Darwin?",
    "What is the primary driving mechanism of evolution according to Charles Darwin?",
    [
      ["ការជ្រើសរើសដោយធម្មជាតិ (Natural Selection)", "Natural Selection"],
      ["ការផ្លាស់ប្តូររូបរាងដោយចេតនា", "Conscious mutation"],
      ["ការហូបអាហារច្រើន", "Excessive eating"],
      ["ការសម្រាក", "Rest"],
    ],
    "ការជ្រើសរើសដោយធម្មជាតិ (Natural selection) ជ្រើសរើសបុគ្គលដែលសម្របខ្លួនបានល្អបំផុតឱ្យរស់រាន និងបន្តពូជ!",
    "Natural selection acts on heritable variations, favoring traits that enhance survival and reproduction."
  ),
  "les-g12-bio-06": chk(
    "g12b06-chk",
    "តើអង់ស៊ីមណាដែលទទួលខុសត្រូវក្នុងការសំយោគខ្សែ DNA ថ្មីពីទិស 5' ទៅ 3' ដោយបន្ថែមនុយក្លេអូទីតបំពេញ?",
    "Which enzyme synthesizes new DNA strands in the 5' to 3' direction by adding complementary nucleotides?",
    [
      ["DNA Polymerase", "DNA Polymerase"],
      ["DNA Ligase", "DNA Ligase"],
      ["Helicase", "Helicase"],
      ["RNA Primase", "RNA Primase"],
    ],
    "DNA Polymerase III ជាអង់ស៊ីមចម្បងដែលសំយោគ DNA ថ្មី 5' -> 3' តាមគោលការណ៍បំពេញបាស!",
    "DNA Polymerase III elongates DNA strands 5' to 3' following complementary base pairing."
  ),
  "les-g12-bio-07": chk(
    "g12b07-chk",
    "ច្រវ៉ាក់ពុម្ព DNA មានលំដាប់ 3'-TAC-GGC-TTA-ACT-5'។ តើលំដាប់ mRNA ចម្លងក្រមបានគឺអ្វី?",
    "DNA template strand is 3'-TAC-GGC-TTA-ACT-5'. What is the transcribed mRNA sequence?",
    [
      ["5'-AUG-CCG-AAU-UGA-3'", "5'-AUG-CCG-AAU-UGA-3'"],
      ["5'-ATG-CCG-AAT-TGA-3'", "5'-ATG-CCG-AAT-TGA-3'"],
      ["5'-UAC-GGC-UUA-ACU-3'", "5'-UAC-GGC-UUA-ACU-3'"],
      ["5'-AUG-GGC-AAU-UGA-3'", "5'-AUG-GGC-AAU-UGA-3'"],
    ],
    "T->A, A->U, C->G, G->C នាំឱ្យ៖ 3'-TAC-GGC-TTA-ACT-5' បម្លែងជា 5'-AUG-CCG-AAU-UGA-3'!",
    "Template 3'-TAC-GGC-TTA-ACT-5' transcribes to 5'-AUG-CCG-AAU-UGA-3'."
  ),
  "les-g12-bio-08": chk(
    "g12b08-chk",
    "បុរសម្នាក់មានក្រូម៉ូសូមភេទ XY និងស្ត្រីម្នាក់មាន XX។ តើអ្នកណាជាអ្នកកំណត់ភេទរបស់កូន?",
    "A human male is XY and a female is XX. Which parent determines the biological sex of the child?",
    [
      ["ឪពុក (ដោយសារមេជីវិតឈ្មោលផ្តល់ក្រូម៉ូសូម X ឬ Y)", "Father (via X or Y sperm)"],
      ["ម្តាយ (ផ្តល់ក្រូម៉ូសូម X)", "Mother"],
      ["កត្តាបរិស្ថាន", "Environment"],
      ["អាហារូបត្ថម្ភ", "Nutrition"],
    ],
    "ស៊ុតម្តាយមានតែ X។ មេជីវិតឈ្មោលឪពុកមាន 50% X និង 50% Y ដូច្នេះមេជីវិតឪពុកជាអ្នកកំណត់ភេទកូន!",
    "All ova carry X. Sperm carry either X (female) or Y (male), determining offspring sex."
  ),
  "les-g12-bio-09": chk(
    "g12b09-chk",
    "តើកោសិកាណាដែលបំប្លែងខ្លួនជាប្លាស្មូស៊ីត (Plasma cells) ដើម្បីបញ្ចេញអង្គបដិប្រាណ (Antibodies) ចូលក្នុងឈាម?",
    "Which lymphocytes differentiate into plasma cells that secrete mass quantities of antibodies?",
    [
      ["កោសិកាឡាំផូស៊ីត B (B cells)", "B lymphocytes"],
      ["កោសិកា T ស៊ីតូតុកស៊ីក", "Cytotoxic T cells"],
      ["កោសិកាក្រហម", "Erythrocytes"],
      ["កោសិកាស្បែក", "Epidermal cells"],
    ],
    "កោសិកា B ដែលត្រូវរំញោចដោយអង់ទីហ្សែន បំប្លែងជា Plasma cells បញ្ចេញអង់ទីគ័ររាប់ពាន់ក្នុងមួយវិនាទី!",
    "Activated B cells differentiate into plasma cells, secreting thousands of antibody molecules per second."
  ),
  "les-g12-bio-10": chk(
    "g12b10-chk",
    "ហេតុអ្វីបានជាវីរុស HIV បណ្តាលឱ្យប្រព័ន្ធភាពស៊ាំរបស់មនុស្សដួលរលំ?",
    "Why does HIV infection lead to the collapse of the human immune system?",
    [
      ["ព្រោះវាបំផ្លាញកោសិកា T Helper (CD4+) ដែលជាមេបញ្ជាការសម្របសម្រួលប្រព័ន្ធភាពស៊ាំទាំងមូល", "Because it selectively infects and destroys CD4+ Helper T cells coordinating all adaptive immunity"],
      ["ព្រោះវាបំផ្លាញបេះដូង", "Destroys heart directly"],
      ["ព្រោះវាបំផ្លាញសួតភ្លាមៗ", "Destroys lungs directly"],
      ["ព្រោះវាសម្លាប់ស្បែក", "Kills skin cells"],
    ],
    "CD4+ T cells បញ្ជាទាំងកោសិកា B និង Tc។ ការបាត់បង់ CD4+ ធ្វើឱ្យរាងកាយគ្មានការការពារ ក្លាយជាជំងឺអេដស៍!",
    "Helper T cells coordinate both humoral and cellular immunity; their depletion paralyzes host defenses."
  ),
  "les-g12-bio-11": chk(
    "g12b11-chk",
    "ព្រុយត្រីបាឡែន និងដៃមនុស្សមានរចនាសម្ព័ន្ធឆ្អឹងដូចគ្នា បញ្ជាក់ពីអ្វី?",
    "What does the anatomical similarity between whale flippers and human arms demonstrate?",
    [
      ["ជាសរីរាង្គអូម៉ូឡូក ដែលបញ្ជាក់ថាប្រភេទទាំងពីរមានដូនតារួម (Common Ancestor)", "Homologous structures demonstrating divergent evolution from a common ancestor"],
      ["ជាសរីរាង្គអាណាឡូក", "Analogous structures"],
      ["ជាការចៃដន្យគ្មានន័យ", "Meaningless coincidence"],
      ["មនុស្សធ្លាប់ជាត្រី", "Humans were fish"],
    ],
    "សរីរាង្គអូម៉ូឡូកមានទម្រង់ដូចគ្នាបញ្ជាក់ពីដូនតារួម និងការវិវត្តន៍បែបបែកខ្ញែក (Divergent evolution)!",
    "Homologous bones indicate descent with modification from a common mammalian ancestor."
  ),
  "les-g12-bio-12": chk(
    "g12b12-chk",
    "តើរុក្ខជាតិស៊ីមណូស្ពែម (ដូចជាដើមស្រល់) បង្កើតគ្រាប់នៅកន្លែងណា?",
    "Where do gymnosperms (such as pine trees) produce their seeds?",
    [
      ["នៅលើស្រកាកោណញី ដោយគ្មានផ្លែការពារ (គ្រាប់ទទេ)", "Exposed on female cone scales without an enclosing fruit"],
      ["នៅក្នុងផ្លែមានសាច់", "Inside a fleshy fruit"],
      ["នៅក្រោមស្លឹកជាស្ប៉័រ", "Under leaves as spores"],
      ["នៅក្នុងផ្កាមានត្របក", "Inside petaled flowers"],
    ],
    "ស៊ីមណូស្ពែមមានន័យថា 'គ្រាប់ទទេ' (Naked seeds) ដែលស្ថិតនៅលើស្រកាកោណញី!",
    "Gymnosperms bear naked seeds on the scales of female cones."
  ),
  "les-g12-bio-13": chk(
    "g12b13-chk",
    "ក្នុងការបង្កកំណើតទ្វេនៃអង់ស្យូស្ពែម ស្នូលឈ្មោលទី ២ ($n$) រួមជាមួយស្នូលប៉ូលែ ($2n$) បង្កើតជាអ្វី?",
    "In angiosperm double fertilization, the second sperm ($n$) fuses with two polar nuclei ($2n$) to form:",
    [
      ["អាល់ប៊ុយមែន ($3n$)", "Triploid endosperm ($3n$)"],
      ["ស៊ីហ្កូត ($2n$)", "Diploid zygote ($2n$)"],
      ["លម្អងផ្កា ($n$)", "Pollen grain ($n$)"],
      ["សំបកគ្រាប់ ($2n$)", "Seed coat ($2n$)"],
    ],
    "ស្នូលឈ្មោល $n$ + ស្នូលប៉ូលែ $2n$ = អាល់ប៊ុយមែន (Endosperm) $3n$ ដែលជាអាហារបម្រុងរបស់អំប្រ៊ីយ៉ុង!",
    "The second fertilization event produces the triploid ($3n$) nutritive endosperm."
  ),
  "les-g12-bio-14": chk(
    "g12b14-chk",
    "តើជាលិកាណាមួយដឹកនាំទឹក និងអំបិលខនិជពីឫសឡើងទៅស្លឹក?",
    "Which vascular tissue transports water and dissolved minerals upward from roots to leaves?",
    [
      ["ស៊ីឡែម (Xylem)", "Xylem"],
      ["ផ្លូអែម (Phloem)", "Phloem"],
      ["កូឡង់ស៊ីម (Collenchyma)", "Collenchyma"],
      ["អេពីឌែម (Epidermis)", "Epidermis"],
    ],
    "ស៊ីឡែមដឹកនាំទឹក និងរ៉ែឡើងលើ ឯផ្លូអែមដឹកនាំស្ករពីស្លឹកទៅគ្រប់ផ្នែក!",
    "Xylem conducts water and minerals upward via transpiration pull."
  ),
  "les-g12-bio-15": chk(
    "g12b15-chk",
    "តើអ័រម៉ូនរុក្ខជាតិប្រភេទឧស្ម័នណាដែលជំរុញឱ្យផ្លែឈើទុំ?",
    "Which gaseous plant hormone stimulates fruit ripening?",
    [
      ["អេទីឡែន (Ethylene)", "Ethylene"],
      ["អុកស៊ីន (Auxin)", "Auxin"],
      ["ស៊ីតូគីនីន (Cytokinin)", "Cytokinin"],
      ["អាស៊ីតអាប់ស៊ីស៊ិច (ABA)", "Abscisic Acid (ABA)"],
    ],
    "អេទីឡែន (C2H4) គឺជាអ័រម៉ូនឧស្ម័នតែមួយគត់ដែលជំរុញការទុំផ្លែឈើ និងការជ្រុះស្លឹក!",
    "Ethylene is the gaseous phytohormone responsible for fruit ripening."
  ),
  "les-g12-bio-16": chk(
    "g12b16-chk",
    "ក្នុងដំណាក់កាលបំបែកប៉ូលនៃតង់ស្យុងសកម្មភាព (Action Potential) តើអ៊ីយ៉ុងណាហូរចូលក្នុងណឺរ៉ូន?",
    "During depolarization of an action potential, which ion rushes into the neuron?",
    [
      ["អ៊ីយ៉ុងសូដ្យូម (Na+)", "Sodium ions (Na+)"],
      ["អ៊ីយ៉ុងប៉ូតាស្យូម (K+)", "Potassium ions (K+)"],
      ["អ៊ីយ៉ុងក្លរួ (Cl-)", "Chloride ions (Cl-)"],
      ["អ៊ីយ៉ុងកាល់ស្យូម (Ca2+) តែមួយគត់", "Calcium ions only"],
    ],
    "ឆានែល Na+ បើកធ្វើឱ្យ Na+ ហូរចូលក្នុងភ្នាស បំបែកប៉ូលពី -70 mV ឡើងទៅ +30 mV!",
    "Voltage-gated Na+ channels open, causing rapid Na+ influx and membrane depolarization."
  ),
  "les-g12-bio-17": chk(
    "g12b17-chk",
    "តើកោសិកាណានៅលើរេទីនភ្នែកដែលជួយឱ្យយើងមើលឃើញពណ៌នៅពេលមានពន្លឺខ្លាំង?",
    "Which retinal photoreceptors enable color vision in bright light?",
    [
      ["កោសិកាកោណ (Cones)", "Cones"],
      ["កោសិកាដំបង (Rods)", "Rods"],
      ["កោសិកាឈ្នាន់ (Ossicles)", "Ossicles"],
      ["កោសិកាអូលហ្វាក់ទ័រ", "Olfactory cells"],
    ],
    "កោសិកាកោណ (Cones) បែងចែកពណ៌ក្រហម បៃតង ខៀវ ឯកោសិកាដំបង (Rods) មើលពន្លឺខ្សោយ!",
    "Cones detect color in bright light, whereas rods detect dim light in grayscale."
  ),
  "les-g12-bio-18": chk(
    "g12b18-chk",
    "ក្រោយពេលបរិភោគអាហារ កម្រិតស្ករក្នុងឈាមឡើងខ្ពស់។ តើលំពែងបញ្ចេញអ័រម៉ូនណាដើម្បីបញ្ចុះជាតិស្ករ?",
    "After a meal when blood glucose rises, which pancreatic hormone lowers blood sugar?",
    [
      ["អាំងស៊ុយលីន (Insulin)", "Insulin"],
      ["គ្លុយកាកុង (Glucagon)", "Glucagon"],
      ["អាដ្រេណាលីន (Adrenaline)", "Adrenaline"],
      ["ទីរ៉ុកស៊ីន (Thyroxine)", "Thyroxine"],
    ],
    "អាំងស៊ុយលីនជំរុញកោសិកាឱ្យស្រូបគ្លុយកូស និងបំប្លែងជាគ្លីកូសែនស្តុកទុកក្នុងថ្លើម!",
    "Insulin lowers blood glucose by promoting cellular uptake and glycogen synthesis."
  ),
  "les-g12-bio-19": chk(
    "g12b19-chk",
    "តើអាស៊ីតអាមីណេភ្ជាប់គ្នាបង្កើតជាច្រវាក់ប្រូតេអ៊ីនដោយសម្ព័ន្ធគីមីអ្វី?",
    "Which chemical bond links amino acids together into a polypeptide chain?",
    [
      ["សម្ព័ន្ធប៉ិបទីត (-CO-NH-)", "Peptide bond (-CO-NH-)"],
      ["សម្ព័ន្ធអេស្ទែ", "Ester bond"],
      ["សម្ព័ន្ធគ្លីកូស៊ីត", "Glycosidic bond"],
      ["សម្ព័ន្ធអ៊ីយ៉ុង", "Ionic bond"],
    ],
    "អាស៊ីតអាមីណេភ្ជាប់គ្នាដោយសម្ព័ន្ធប៉ិបទីត (-CO-NH-) ដោយបញ្ចេញម៉ូលេគុលទឹក H2O!",
    "Dehydration synthesis forms a covalent peptide bond between the carboxyl and amino groups."
  ),
  "les-g12-bio-20": chk(
    "g12b20-chk",
    "ហេតុអ្វីបានជាអង់ស៊ីមបង្កើនល្បឿនប្រតិកម្មគីមីក្នុងកោសិកា?",
    "How do enzymes accelerate biochemical reactions in cells?",
    [
      ["បន្ថយថាមពលសកម្ម (Activation Energy) នៃប្រតិកម្ម", "By lowering the activation energy of the reaction"],
      ["បង្កើនសីតុណ្ហភាពកោសិកាដល់ 100°C", "By heating the cell to 100°C"],
      ["ប្តូរសមតុល្យគីមី", "By shifting chemical equilibrium"],
      ["រលាយបាត់បង់ក្រោយប្រតិកម្ម", "By being consumed during the reaction"],
    ],
    "អង់ស៊ីមបន្ថយថាមពលសកម្ម (Ea) ដោយមិនផ្លាស់ប្តូរ ∆G ឬបាត់បង់ខ្លួនឯងឡើយ!",
    "Enzymes act as catalysts by lowering the activation energy barrier."
  ),
  "les-g12-bio-21": chk(
    "g12b21-chk",
    "នៅក្នុងគំរូកំណើនឡូជីស្ទីក (S-curve) តើនិមិត្តសញ្ញា K តំណាងឱ្យអ្វី?",
    "In the logistic population growth model (S-curve), what does K represent?",
    [
      ["សមត្ថភាពផ្ទុកអតិបរមានៃបរិស្ថាន (Carrying Capacity)", "Carrying capacity of the environment"],
      ["អត្រាស្លាប់", "Death rate"],
      ["ចំនួនសត្វរំពា", "Number of predators"],
      ["ផ្ទៃដីសរុប", "Total habitat area"],
    ],
    "K គឺជាសមត្ថភាពផ្ទុក (Carrying Capacity) — ចំនួនឯកត្តៈអតិបរមាដែលបរិស្ថានអាចទ្រទ្រង់បាន!",
    "K is the carrying capacity, the maximum population size an environment can sustain."
  ),
  "les-g12-bio-22": chk(
    "g12b22-chk",
    "ទំនាក់ទំនងរវាងបាក់តេរី Rhizobium និងឫសរុក្ខជាតិសណ្តែក ជាឧទាហរណ៍នៃសហជីវិតប្រភេទណា?",
    "The relationship between Rhizobium bacteria and legume roots is an example of:",
    [
      ["ជីវភាពសមប្រយោជន៍ (Mutualism, +/+)", "Mutualism (+/+)"],
      ["បរាសិតភាព (Parasitism, +/-)", "Parasitism (+/-)"],
      ["ការប្រកួតប្រជែង (-/-)", "Competition (-/-)"],
      ["ជីវភាពសំណាង្គ (+/0)", "Commensalism (+/0)"],
    ],
    "Rhizobium ភ្ជាប់អាសូតឱ្យសណ្តែក ឯសណ្តែកផ្តល់ស្ករ និងទីជម្រកឱ្យបាក់តេរី (+/+)!",
    "Both organisms benefit: bacteria fix nitrogen and receive carbohydrates from the legume."
  ),
  "les-g12-bio-23": chk(
    "g12b23-chk",
    "បើអ្នកផលិត (រុក្ខជាតិ) ផ្ទុកថាមពល 5000 kcal តើសត្វស៊ីសាច់កម្រិត ១ (កម្រិតអាហារទី ៣) ទទួលបានថាមពលប្រមាណប៉ុន្មានតាមច្បាប់ 10%?",
    "If producers hold 5000 kcal, roughly how much energy reaches secondary consumers (trophic level 3) under the 10% rule?",
    [
      ["50 kcal", "50 kcal"],
      ["500 kcal", "500 kcal"],
      ["5 kcal", "5 kcal"],
      ["2500 kcal", "2500 kcal"],
    ],
    "កម្រិត ១ (អ្នកផលិត) = 5000 kcal → កម្រិត ២ = 500 kcal → កម្រិត ៣ = 50 kcal!",
    "Producers (5000) → Primary consumers (500) → Secondary consumers (50 kcal)."
  ),
  "les-g12-bio-24": chk(
    "g12b24-chk",
    "ក្នុងវដ្តអាសូត តើដំណើរការណាដែលបំប្លែងឧស្ម័នអាសូត N2 ក្នុងខ្យល់ទៅជាអាម៉ូញ៉ាក់ NH3?",
    "In the nitrogen cycle, which process converts atmospheric N2 gas into ammonia (NH3)?",
    [
      ["ការភ្ជាប់អាសូត (Nitrogen Fixation)", "Nitrogen fixation"],
      ["ដេនីទ្រីតកម្ម (Denitrification)", "Denitrification"],
      ["រស្មីសំយោគ (Photosynthesis)", "Photosynthesis"],
      ["រំហួត (Evaporation)", "Evaporation"],
    ],
    "បាក់តេរីភ្ជាប់អាសូត (ដូចជា Rhizobium) បំប្លែង N2 ទៅជា NH3 ដែលរុក្ខជាតិអាចប្រើបាន!",
    "Nitrogen fixation by bacteria converts atmospheric N2 into biologically usable ammonia."
  ),
};

export const RAW_G12_BIO_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-bio-01": [
    ex(
      "ex-g12-bio-01-1",
      "ការគណនាសមាសភាពនុយក្លេអូទីត និងសម្ព័ន្ធអ៊ីដ្រូសែន",
      "DNA Nucleotide Composition & Hydrogen Bonds Drill",
      "បំណែក DNA មួយមានប្រវែង L = 408 nm (1 bp = 0.34 nm) និងមាន Adenine (A) ស្មើ 20% នៃនុយក្លេអូទីតសរុប។ គណនាចំនួនសម្ព័ន្ធអ៊ីដ្រូសែន H នៃបំណែក DNA នេះ៖",
      "A DNA fragment is L = 408 nm long (0.34 nm/bp) with A = 20% of total nucleotides. Compute total hydrogen bonds H:",
      "N = \\frac{2 \\cdot L}{0.34}, \\quad A = T = 0.20 \\cdot N, \\quad G = C = 0.30 \\cdot N, \\quad H = 2A + 3G",
      [
        ["H = 3120 សម្ព័ន្ធ", "H = 3120 bonds"],
        ["H = 2400 សម្ព័ន្ធ", "H = 2400 bonds"],
        ["H = 3600 សម្ព័ន្ធ", "H = 3600 bonds"],
        ["H = 2880 សម្ព័ន្ធ", "H = 2880 bonds"],
      ],
      "ចំនួនគូរបាស = 408 / 0.34 = 1200 bp នាំឱ្យ N = 2400 នុយក្លេអូទីត។ A = T = 20% × 2400 = 480; G = C = 30% × 2400 = 720។ H = 2A + 3G = 2(480) + 3(720) = 960 + 2160 = 3120 សម្ព័ន្ធ!",
      "bp = 408 / 0.34 = 1200 => N = 2400. A = 480, G = 720. H = 2(480) + 3(720) = 3120.",
      "រក N ពីប្រវែង L រួចគណនា A និង G ហើយប្រើ H = 2A + 3G!"
    ),
  ],
  "les-g12-bio-02": [
    ex(
      "ex-g12-bio-02-1",
      "ការគណនាប្រូបាបក្នុងកូនកាត់ពីរលក្ខណៈ AaBb × AaBb",
      "Dihybrid Cross Probability Calculation Drill",
      "ក្នុងការបង្កាត់ AaBb × AaBb (ហ្សែនពីរឯករាជ្យ A=លេច, a=កម្រោល; B=លេច, b=កម្រោល)។ គណនាប្រូបាបទទួលបានកូនដែលមានសេណូទីប AaBB៖",
      "In cross AaBb × AaBb (independent assortment), calculate the probability of obtaining offspring with genotype AaBB:",
      "P(AaBB) = P(Aa) \\cdot P(BB) = \\frac{2}{4} \\cdot \\frac{1}{4} = \\frac{2}{16} = \\frac{1}{8}",
      [
        ["P = 1/8 (12.5%)", "P = 1/8 (12.5%)"],
        ["P = 1/16 (6.25%)", "P = 1/16 (6.25%)"],
        ["P = 1/4 (25%)", "P = 1/4 (25%)"],
        ["P = 3/16 (18.75%)", "P = 3/16 (18.75%)"],
      ],
      "Aa × Aa -> P(Aa) = 2/4 = 1/2។ Bb × Bb -> P(BB) = 1/4។ P(AaBB) = P(Aa) × P(BB) = 1/2 × 1/4 = 1/8 = 12.5%!",
      "P(Aa) = 2/4 = 1/2. P(BB) = 1/4. P(AaBB) = (1/2)(1/4) = 1/8 = 12.5%.",
      "គណនាប្រូបាបនៃគូហ្សែននីមួយៗដាច់ដោយឡែក រួចយកផលគុណ!"
    ),
  ],
  "les-g12-bio-03": [
    ex(
      "ex-g12-bio-03-1",
      "ការគណនាចំនួនម៉ូលេគុល DNA ក្នុងប្រតិកម្ម PCR",
      "PCR Exponential Amplification Calculation Drill",
      "គេចាប់ផ្តើមពិសោធន៍ PCR ដោយមាន DNA គោលដៅចំនួន 50 ម៉ូលេគុល។ ក្រោយឆ្លងកាត់ 10 ខួបពេញលេញ (n = 10, ប្រសិទ្ធភាព 100%) គណនាចំនួន DNA សរុប N៖",
      "A PCR reaction starts with 50 target DNA duplexes. After 10 full cycles (n = 10, 100% efficiency), compute total DNA copies N:",
      "N = N_0 \\cdot 2^n",
      [
        ["N = 51200 ម៉ូលេគុល (50 × 1024)", "N = 51200 copies"],
        ["N = 1024 ម៉ូលេគុល", "N = 1024 copies"],
        ["N = 25600 ម៉ូលេគុល", "N = 25600 copies"],
        ["N = 500 ម៉ូលេគុល", "N = 500 copies"],
      ],
      "N = N₀ × 2ⁿ = 50 × 2¹⁰ = 50 × 1024 = 51200 ម៉ូលេគុល DNA!",
      "N = 50 × 2¹⁰ = 50 × 1024 = 51200 copies.",
      "N = N₀ · 2ⁿ ដែល 2¹⁰ = 1024!"
    ),
  ],
  "les-g12-bio-04": [
    ex(
      "ex-g12-bio-04-1",
      "ការប្រៀបធៀបកម្រិតអង់ទីគ័រក្នុងការឆ្លើយតបបឋម និងទុតិយភូមិ",
      "Primary vs Secondary Antibody Titers Drill",
      "ក្នុងតារាងតាមដានកំហាប់អង់ទីគ័រ៖ លើកទីមួយកំហាប់ឡើងដល់កំពូលនៅថ្ងៃទី 14 (100 AU)។ លើកទីពីរ (ចាក់រំលឹក) កំហាប់ឡើងដល់កំពូលនៅថ្ងៃទី 3 ដល់កម្រិត 10000 AU។ គណនាកម្រិតកើនឡើងនៃអង់ទីគ័រ៖",
      "In antibody titer tracking: primary response peaks at day 14 (100 AU); secondary booster response peaks at day 3 (10000 AU). Calculate the fold increase in peak titer:",
      "\\text{Fold Increase} = \\frac{\\text{Titer}_{secondary}}{\\text{Titer}_{primary}} = \\frac{10000}{100}",
      [
        ["កើនឡើង 100 ដង (និងលឿនជាងជិត 5 ដង)", "100-fold increase (~5x faster)"],
        ["កើនឡើង 10 ដង", "10-fold increase"],
        ["កើនឡើង 2 ដង", "2-fold increase"],
        ["កើនឡើង 1000 ដង", "1000-fold increase"],
      ],
      "ផលធៀបកំហាប់អង់ទីគ័រ = 10000 / 100 = 100 ដង! រយៈពេលឈានដល់កំពូលលឿនជាងមុន (ពី 14 ថ្ងៃ មកត្រឹម 3 ថ្ងៃ) ដោយសារកោសិកាចងចាំ!",
      "Peak titer ratio = 10000 / 100 = 100x. Latency drops from 14 days to 3 days due to memory cells.",
      "ការឆ្លើយតបទុតិយភូមិកើនឡើងរាប់រយដង និងលឿនជាងមុនខ្លាំង!"
    ),
  ],
  "les-g12-bio-05": [
    ex(
      "ex-g12-bio-05-1",
      "ការគណនាប្រេកង់អាឡែលតាមច្បាប់ Hardy-Weinberg",
      "Hardy-Weinberg Equilibrium Allele Frequency Drill",
      "ក្នុងប្រជាភពមួយនៅលំនឹង Hardy-Weinberg (p² + 2pq + q² = 1) បុគ្គលមានផេណូទីបកម្រោល (aa) ស្មើ 16% (q² = 0.16)។ គណនាប្រេកង់អាឡែល p (A) និង q (a) ព្រមទាំងភាគរយបុគ្គលអេតេរ៉ូស៊ីហ្កូត (2pq)៖",
      "In a population in Hardy-Weinberg equilibrium (p² + 2pq + q² = 1), homozygous recessive (aa) frequency is 16% (q² = 0.16). Compute allele frequencies p, q and heterozygous frequency (2pq):",
      "q = \\sqrt{q^2}, \\quad p = 1 - q, \\quad 2pq = 2 \\cdot p \\cdot q",
      [
        ["q = 0.4, p = 0.6 និង 2pq = 0.48 (48%)", "q = 0.4, p = 0.6, and 2pq = 0.48 (48%)"],
        ["q = 0.16, p = 0.84 និង 2pq = 0.27", "q = 0.16, p = 0.84, 2pq = 0.27"],
        ["q = 0.5, p = 0.5 និង 2pq = 0.50", "q = 0.5, p = 0.5, 2pq = 0.50"],
        ["q = 0.2, p = 0.8 និង 2pq = 0.32", "q = 0.2, p = 0.8, 2pq = 0.32"],
      ],
      "q = √0.16 = 0.4 (40%)។ p = 1 - q = 1 - 0.4 = 0.6 (60%)។ ភាគរយអេតេរ៉ូស៊ីហ្កូត (Aa) = 2pq = 2(0.6)(0.4) = 0.48 = 48%!",
      "q = √0.16 = 0.4 => p = 0.6. Heterozygotes 2pq = 2(0.6)(0.4) = 0.48 = 48%.",
      "q = √q² រួច p = 1 - q ហើយ 2pq ជាអេតេរ៉ូស៊ីហ្កូត!"
    ),
  ],
  "les-g12-bio-06": [
    ex(
      "ex-g12-bio-06-1",
      "ការគណនានុយក្លេអូទីតសេរីក្នុងស្វ័យតម្រងទ្វេ",
      "Free Nucleotides Required in DNA Replication Drill",
      "ម៉ូលេគុល DNA មួយមាន A = 500 នុយក្លេអូទីត និង G = 700 នុយក្លេអូទីត ធ្វើស្វ័យតម្រងទ្វេ 3 ដង (n = 3)។ គណនាចំនួននុយក្លេអូទីតប្រភេទ A_env និង G_env ក្នុងមជ្ឈដ្ឋានដែលត្រូវប្រើប្រាស់៖",
      "A DNA molecule has A = 500 and G = 700, replicating 3 times (n = 3). Compute free nucleotides A_env and G_env consumed from medium:",
      "N_{env} = N_{original} \\cdot (2^n - 1)",
      [
        ["A_env = 3500 និង G_env = 4900", "A_env = 3500 and G_env = 4900"],
        ["A_env = 4000 និង G_env = 5600", "A_env = 4000 and G_env = 5600"],
        ["A_env = 1500 និង G_env = 2100", "A_env = 1500 and G_env = 2100"],
        ["A_env = 7000 និង G_env = 9800", "A_env = 7000 and G_env = 9800"],
      ],
      "2ⁿ - 1 = 2³ - 1 = 8 - 1 = 7។ A_env = 500 × 7 = 3500; G_env = 700 × 7 = 4900 នុយក្លេអូទីត!",
      "2³ - 1 = 7. A_env = 500 × 7 = 3500. G_env = 700 × 7 = 4900.",
      "ចំនួននុយក្លេអូទីតមជ្ឈដ្ឋាន = N_ដើម × (2ⁿ - 1)!"
    ),
  ],
  "les-g12-bio-07": [
    ex(
      "ex-g12-bio-07-1",
      "ការគណនាចំនួនចំណងប៉ិបទីត និងទម្ងន់ម៉ូលេគុលប្រូតេអ៊ីន",
      "Peptide Bonds and Protein Molecular Weight Drill",
      "ខ្សែ mRNA មួយមាន 900 នុយក្លេអូទីត (រួមទាំងកូដុងឈប់) សំយោគបានខ្សែប៉ូលីប៉ិបទីតមួយ។ គណនាចំនួនសម្ព័ន្ធប៉ិបទីត និងម៉ាសម៉ូលេគុលប្រហាក់ប្រហែលនៃប្រូតេអ៊ីន (អាស៊ីតអាមីណេមួយជាមធ្យម 110 Da)៖",
      "An mRNA of 900 nucleotides (including stop codon) is translated. Compute number of peptide bonds and approximate protein mass (110 Da/aa):",
      "n_{aa} = \\frac{N_{mRNA}}{3} - 1, \\quad \\text{bonds} = n_{aa} - 1, \\quad M = n_{aa} \\cdot 110",
      [
        ["298 សម្ព័ន្ធប៉ិបទីត និង M ≈ 32890 Da (~32.9 kDa)", "298 peptide bonds and M ≈ 32.9 kDa"],
        ["299 សម្ព័ន្ធប៉ិបទីត និង M ≈ 33000 Da", "299 peptide bonds and M ≈ 33.0 kDa"],
        ["300 សម្ព័ន្ធប៉ិបទីត និង M ≈ 33000 Da", "300 peptide bonds and M ≈ 33.0 kDa"],
        ["297 សម្ព័ន្ធប៉ិបទីត និង M ≈ 32000 Da", "297 peptide bonds and M ≈ 32.0 kDa"],
      ],
      "ចំនួនកូដុង = 900 / 3 = 300។ អាស៊ីតអាមីណេ n_aa = 300 - 1 = 299។ ចំនួនសម្ព័ន្ធប៉ិបទីត = n_aa - 1 = 299 - 1 = 298 សម្ព័ន្ធ! M = 299 × 110 Da = 32890 Da!",
      "Codons = 300. aa = 299. Peptide bonds = 299 - 1 = 298. Mass = 299 × 110 = 32890 Da.",
      "ចំនួនអាស៊ីតអាមីណេ = (N/3) - 1; ចំនួនសម្ព័ន្ធប៉ិបទីត = n_aa - 1!"
    ),
  ],
  "les-g12-bio-08": [
    ex(
      "ex-g12-bio-08-1",
      "ការវិភាគពង្សាវលី និងជំងឺខ្វាក់ពណ៌ (X-linked)",
      "Pedigree Analysis of X-Linked Color Blindness Drill",
      "បុរសខ្វាក់ពណ៌ (X^d Y) រៀបការជាមួយស្ត្រីភ្នែកធម្មតាដែលមានឪពុកខ្វាក់ពណ៌ (X^D X^d)។ គណនាប្រូបាបដែលកូនកើតមកជាកូនស្រីខ្វាក់ពណ៌៖",
      "A color-blind man (X^d Y) marries a normal-vision woman whose father was color-blind (carrier X^D X^d). Find probability of having a color-blind daughter:",
      "P(\\text{ស្រីខ្វាក់ពណ៌ } X^d X^d) = P(\\text{ស្រី}) \\cdot P(X^d \\text{ ពីម្តាយ}) = \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}",
      [
        ["P = 1/4 (25% នៃកូនសរុប ឬ 50% នៃកូនស្រី)", "P = 1/4 (25% of all children, 50% of daughters)"],
        ["P = 1/2 (50%)", "P = 1/2 (50%)"],
        ["P = 0%", "P = 0%"],
        ["P = 1/8 (12.5%)", "P = 1/8 (12.5%)"],
      ],
      "កូនស្រីទទួល X^d ពីឪពុកជានិច្ច (100%)។ ពីម្តាយ៖ 50% ទទួល X^D (ស្រីធម្មតាផ្ទុក X^D X^d) និង 50% ទទួល X^d (ស្រីខ្វាក់ពណ៌ X^d X^d)។ ក្នុងចំណោមកូនសរុប = 1/4 = 25%!",
      "Daughters receive X^d from father; 50% receive X^d from mother => X^d X^d = 50% of daughters (25% of all offspring).",
      "គូកូនស្រីទទួល X^d ពីឪពុក ដូច្នេះអាស្រ័យលើម្តាយ 50%!"
    ),
  ],
  "les-g12-bio-09": [
    ex(
      "ex-g12-bio-09-1",
      "ផលធៀបកោសិកា CD4+ និង CD8+ ក្នុងឈាម",
      "CD4 / CD8 Ratio in Immune Health Drill",
      "មនុស្សមានសុខភាពល្អមានកោសិកា CD4+ = 1000 cells/µL និង CD8+ = 500 cells/µL (ផលធៀប CD4/CD8 = 2.0)។ អ្នកជំងឺម្នាក់មាន CD4+ = 200 cells/µL និង CD8+ = 600 cells/µL។ គណនាផលធៀប CD4/CD8 របស់អ្នកជំងឺ៖",
      "Healthy individuals have CD4 = 1000 and CD8 = 500 cells/µL (ratio 2.0). A patient has CD4 = 200 and CD8 = 600 cells/µL. Find the patient's CD4/CD8 ratio:",
      "\\text{Ratio} = \\frac{[CD4^+]}{[CD8^+]}",
      [
        ["ផលធៀប = 1/3 ≈ 0.33 (បញ្ជាក់ពីការដួលរលំភាពស៊ាំ)", "Ratio = 0.33 (indicates immune failure)"],
        ["ផលធៀប = 3.0", "Ratio = 3.0"],
        ["ផលធៀប = 1.0", "Ratio = 1.0"],
        ["ផលធៀប = 0.67", "Ratio = 0.67"],
      ],
      "ផលធៀប = 200 / 600 = 1/3 ≈ 0.33 (< 1.0 បញ្ជាក់ពីការថយចុះយ៉ាងធ្ងន់ធ្ងរនៃកោសិកា CD4+ ក្នុងជំងឺអេដស៍)!",
      "Ratio = 200 / 600 = 0.33 (< 1.0 is hallmark inversion of CD4/CD8 ratio in AIDS).",
      "ផលធៀបធម្មតាគឺ 1.5 ទៅ 2.5; ធ្លាក់ក្រោម 1.0 ជាសញ្ញាគ្រោះថ្នាក់!"
    ),
  ],
  "les-g12-bio-10": [
    ex(
      "ex-g12-bio-10-1",
      "ការគណនាបន្ទុកវីរុស និងប្រសិទ្ធភាពថ្នាំ ARV",
      "HIV Viral Load Suppression by ARV Drill",
      "អ្នកជំងឺអេដស៍ម្នាក់មានបន្ទុកវីរុសដើម V₀ = 200000 copies/mL ឈាម។ ក្រោយព្យាបាលដោយថ្នាំ ARV បាន ៦ ខែ បន្ទុកវីរុសថយចុះមកនៅត្រឹម V = 20 copies/mL (Undetectable)។ គណនាភាគរយនៃការបង្ក្រាបវីរុស៖",
      "A patient has initial HIV viral load V₀ = 200000 copies/mL. After 6 months of ARV, viral load drops to V = 20 copies/mL (undetectable). Compute percent suppression:",
      "\\%\\text{Suppression} = \\frac{V_0 - V}{V_0} \\cdot 100\\%",
      [
        ["បង្ក្រាបបាន 99.99% (កម្រិតមិនអាចរកឃើញ)", "99.99% suppression (undetectable)"],
        ["បង្ក្រាបបាន 90%", "90%"],
        ["បង្ក្រាបបាន 99%", "99%"],
        ["បង្ក្រាបបាន 50%", "50%"],
      ],
      "ភាគរយបង្ក្រាប = [(200000 - 20) / 200000] × 100% = (199980 / 200000) × 100% = 99.99%!",
      "Percent suppressed = (199980 / 200000) × 100% = 99.99%.",
      "ថ្នាំ ARV បង្ក្រាបវីរុសបានជាង 99.99% ឈានដល់ U=U!"
    ),
  ],
  "les-g12-bio-11": [
    ex(
      "ex-g12-bio-11-1",
      "ការគណនាភាពដូចគ្នានៃ DNA និងដើមឈើភីឡូសេនេទិច",
      "DNA Sequence Divergence & Phylogenetic Distance Drill",
      "ហ្សែនប្រវែង 500 bp មួយត្រូវបានប្រៀបធៀបរវាងប្រភេទ A, B, និង C៖ A និង B ខុសគ្នា 10 bp; A និង C ខុសគ្នា 50 bp។ គណនាភាគរយភាពដូចគ្នា (Identity %) រវាង A-B និង A-C៖",
      "A 500 bp gene is sequenced across species A, B, and C: A vs B differs by 10 bp; A vs C differs by 50 bp. Calculate sequence identity % for A-B vs A-C:",
      "\\%\\text{Identity} = \\frac{500 - \\text{Differences}}{500} \\cdot 100\\%",
      [
        ["A-B ដូចគ្នា 98% (ដូនតារួមជិត); A-C ដូចគ្នា 90% (ដូនតាឆ្ងាយ)", "A-B is 98% identical; A-C is 90% identical"],
        ["A-B ដូចគ្នា 90%; A-C ដូចគ្នា 98%", "A-B is 90%; A-C is 98%"],
        ["A-B ដូចគ្នា 95%; A-C ដូចគ្នា 85%", "A-B is 95%; A-C is 85%"],
        ["A-B ដូចគ្នា 99%; A-C ដូចគ្នា 95%", "A-B is 99%; A-C is 95%"],
      ],
      "A-B: [(500 - 10) / 500] × 100% = 490 / 500 × 100% = 98%។ A-C: [(500 - 50) / 500] × 100% = 450 / 500 × 100% = 90%។ A និង B មានញាតិភាពជិតស្និទ្ធជាង A និង C!",
      "A-B: 490/500 = 98%. A-C: 450/500 = 90%. Species A and B are more closely related.",
      "ភាពដូចគ្នានៃ DNA កាន់តែខ្ពស់ បញ្ជាក់ពីញាតិភាពវិវត្តន៍កាន់តែជិត!"
    ),
  ],
};

export function getG12BiologyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_BIO_EXERCISES[lessonId];
}
