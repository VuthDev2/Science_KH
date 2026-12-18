import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_BIOLOGY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-bio-01": chk(
    "g10bio01-chk",
    "ការតភ្ជាប់អាស៊ីតអាមីណេ ២៥ គ្រាប់ជាខ្សែប៉ូលីប៉ិបទីតតែមួយ បង្កើតសម្ព័ន្ធប៉ិបទីត និងបញ្ចេញទឹកប៉ុន្មាន?",
    "Condensing 25 amino acids into one linear polypeptide yields how many peptide bonds and H2O molecules?",
    [
      ["24 សម្ព័ន្ធប៉ិបទីត និង 24 ម៉ូលេគុលទឹក", "24 peptide bonds and 24 H2O molecules"],
      ["25 សម្ព័ន្ធ និង 25 ទឹក", "25 and 25"],
      ["26 និង 26", "26 and 26"],
      ["12 និង 12", "12 and 12"],
    ],
    "សម្ព័ន្ធដកទឹកសំយោគចន្លោះម៉ូណូមែ n = n - 1 (25 - 1 = 24)។",
    "Condensation links n monomers via n - 1 bonds and releases n - 1 waters."
  ),
  "les-g10-bio-02": chk(
    "g10bio02-chk",
    "ហេតុអ្វីអង់ស៊ីមដែលត្រូវកម្តៅខ្ពស់ 75 °C មិនអាចធ្វើការឡើងវិញបានពេលត្រជាក់មក 37 °C, ផ្ទុយពីអង់ស៊ីមដាក់ 0 °C?",
    "Why does an enzyme heated to 75 °C stay dead after cooling to 37 °C, unlike one chilled to 0 °C?",
    [
      ["កម្តៅខ្ពស់បំបែករចនាសម្ព័ន្ធ 3D អចិន្ត្រៃយ៍ (Denaturation); ត្រជាក់ត្រឹមបន្ថយចលនាប៉ះគ្នាបណ្តោះអាសន្ន", "High heat permanently unfolds the 3D active site; freezing merely pauses molecular motion reversibly"],
      ["0 °C បង្កើតសម្ព័ន្ធប៉ិបទីតថ្មី", "0 °C builds extra peptide bonds"],
      ["75 °C បង្កើនស្រទាប់ខាងក្រោម", "75 °C multiplies substrate"],
      ["ទាំងពីរខូចដូចគ្នា", "Both denature equally"],
    ],
    "Denaturation បំផ្លាញរាង 3D Active Site ជាអចិន្ត្រៃយ៍ ចំណែក 0 °C រក្សារាងដដែល។",
    "Thermal denaturation destroys 3D folding irreversibly; cold only reduces kinetic energy."
  ),
  "les-g10-bio-01-p1": chk(
    "g10bio01p1-chk",
    "តេស្តសារធាតុអាហារ៖ Iodine ប្រែខៀវខ្មៅ • Benedict ក្តៅប្រែក្រហមឥដ្ឋ • Biuret ប្រែស្វាយ — តើចង្អុលរកសារធាតុអ្វីរៀងគ្នា?",
    "Match positive tests: Iodine (blue-black), heated Benedict (brick-red), and Biuret (violet):",
    [
      ["អាមីដុង • ស្ករគ្លុយកូស • ប្រូតេអ៊ីន", "Starch • Reducing sugar (glucose) • Protein"],
      ["ខ្លាញ់ • អាមីដុង • DNA", "Lipid • Starch • DNA"],
      ["ប្រូតេអ៊ីន • គ្លុយកូស • អាមីដុង", "Protein • Glucose • Starch"],
      ["ទឹក • អំបិល • ខ្លាញ់", "Water • Salt • Fat"],
    ],
    "Iodine = អាមីដុង; Benedict ក្តៅ = ស្ករសាមញ្ញ; Biuret = សម្ព័ន្ធប៉ិបទីតប្រូតេអ៊ីន។",
    "Iodine→starch, Benedict→reducing sugar, Biuret→protein."
  ),
  "les-g10-bio-u1-exam": chk(
    "g10biou1-chk",
    "តើធាតុគីមី P (ផូស្វ័រ) តែងមានជានិច្ចក្នុងម៉ូណូមែនៃម៉ាក្រូម៉ូលេគុលណាមួយ?",
    "Phosphorus (P) is an invariant backbone element inside every monomer of which macromolecule?",
    [
      ["អាស៊ីតនុយក្លេអ៊ិច (DNA / RNA — នុយក្លេអូទីតមានស្ករ + ផូស្វាត + បាស N)", "Nucleic acids (DNA / RNA nucleotides)"],
      ["កាបូអ៊ីដ្រាត (CHO)", "Carbohydrates"],
      ["ទ្រីគ្លីសេរីដ (CHO)", "Triglycerides"],
      ["អាស៊ីតអាមីណេទាំងអស់ (CHONS)", "All amino acids"],
    ],
    "នុយក្លេអូទីត = ស្ករ 5C + ក្រុមផូស្វាត (P) + បាសអាសូត (N)។",
    "Every nucleotide incorporates a phosphate group containing phosphorus."
  ),
  "les-g10-bio-07": chk(
    "g10bio07-chk",
    "តើអង្គប្រណិតណាមាននៅក្នុង **ទាំងបាក់តេរីប្រូការីយ៉ូត និងកោសិកាអឺការីយ៉ូត**?",
    "Which protein-making structure is present inside BOTH prokaryotic bacteria and eukaryotic cells?",
    [
      ["រីបូសូម (Ribosomes)", "Ribosomes"],
      ["ណ្វៃយ៉ូស្រោបភ្នាស", "Membrane-bound nucleus"],
      ["មីតូកុងឌ្រី", "Mitochondria"],
      ["ក្លរ៉ូប្លាស", "Chloroplasts"],
    ],
    "ប្រូការីយ៉ូតគ្មានអង្គប្រណិតស្រោបភ្នាសទេ ប៉ុន្តែមានរីបូសូមគ្មានភ្នាសសម្រាប់ផលិតប្រូតេអ៊ីន!",
    "Ribosomes lack lipid membranes and occur across all living cells."
  ),
  "les-g10-bio-08": chk(
    "g10bio08-chk",
    "តើដំណើរការណាដែលបូមអ៊ីយ៉ុងរ៉ែ **ប្រឆាំងជម្រាលកំហាប់** (ពីកំហាប់ទាបនៅដី → ខ្ពស់ក្នុងឫស) ដោយចំណាយ ATP?",
    "Which membrane mechanism moves ions UPHILL from low soil concentration into high root concentration using ATP?",
    [
      ["ដឹកជញ្ជូនសកម្ម (Active Transport)", "Active transport"],
      ["សាយភាយធម្មតា", "Simple diffusion"],
      ["អូស្មូស", "Osmosis"],
      ["សាយភាយសម្របសម្រួល", "Facilitated diffusion"],
    ],
    "ឆ្លងប្រឆាំងជម្រាលកំហាប់ទាប → ខ្ពស់ ទាមទារថាមពល ATP ជានិច្ច។",
    "Uphill movement against a gradient defines active transport."
  ),
  "les-g10-bio-08-p1": chk(
    "g10bio08p1-chk",
    "ដាក់គ្រាប់ឈាមក្រហមក្នុងទឹកសុទ្ធ 0% (Hypotonic) និងកោសិការុក្ខជាតិក្នុងទឹកអំបិលប្រៃ 10% (Hypertonic)។ តើកើតអ្វី?",
    "Place RBCs in pure water (hypotonic) and plant cells in 10% brine (hypertonic). Predict both:",
    [
      ["ឈាមក្រហមផ្ទុះបែក (Hemolysis) • រុក្ខជាតិរួញដាច់ភ្នាសប្លាស្ម (Plasmolysis)", "RBCs burst (hemolysis) • Plant protoplasts shrink from wall (plasmolysis)"],
      ["ទាំងពីរផ្ទុះបែក", "Both burst"],
      ["ឈាមក្រហមរួញ • រុក្ខជាតិផ្ទុះ", "RBC shrinks • Plant bursts"],
      ["គ្មានការប្រែប្រួល", "No change"],
    ],
    "ទឹកចូលឈាមក្រហម (គ្មាន Cell wall) ធ្វើឱ្យផ្ទុះ; ទឹកចេញពីរុក្ខជាតិទៅទឹកប្រៃធ្វើឱ្យ Plasmolysis។",
    "Hypotonic lysis hits RBCs without walls; hypertonic brine induces plant plasmolysis."
  ),
  "les-g10-bio-u2-exam": chk(
    "g10biou2-chk",
    "កោសិកាលំពែងផលិត និងបញ្ចេញអង់ស៊ីម-អ័រម៉ូនជាប្រូតេអ៊ីនច្រើនណាស់។ តើអង្គប្រណិតណាសម្បូរបំផុតក្នុងវា?",
    "Pancreatic secretory cells export huge amounts of protein hormones and enzymes. Which organelles are densest?",
    [
      ["Rough ER និងឧបករណ៍ Golgi (រួមទាំងរីបូសូម)", "Rough ER and Golgi apparatus (plus ribosomes)"],
      ["ក្លរ៉ូប្លាស និងជញ្ជាំងសែលុយឡូស", "Chloroplasts and cell walls"],
      ["វ៉ាគុយអូលទឹកធំ", "Central sap vacuole"],
      ["សង់ត្រីយ៉ូលតែមួយមុខ", "Centrioles alone"],
    ],
    "ផ្លូវបញ្ចេញប្រូតេអ៊ីន៖ Rough ER សំយោគ-បត់រាង → Golgi វេចខ្ចប់បញ្ជូនតាម Exocytosis។",
    "Rough ER synthesis coupled with Golgi packaging supports protein export."
  ),
  "les-g10-bio-09": chk(
    "g10bio09-chk",
    "នៅពេលធ្វើរស្មីសំយោគ តើអាតូមអុកស៊ីសែនក្នុងឧស្ម័ន O₂ ដែលរុក្ខជាតិបញ្ចេញមកក្រៅមានប្រភពមកពីម៉ូលេគុលណា?",
    "During photosynthesis, which molecule supplies the oxygen atoms released as O2 gas?",
    [
      ["ទឹក H₂O (បំបែកដោយពន្លឺក្នុង Thylakoid)", "Water H2O (split via light photolysis in thylakoids)"],
      ["កាបូនឌីអុកស៊ីត CO₂", "Carbon dioxide CO2"],
      ["គ្លុយកូស C₆H₁₂O₆", "Glucose"],
      ["អាសូត N₂", "Nitrogen N2"],
    ],
    "ដំណាក់ពន្លឺបំបែក H₂O → ½O₂↑ + 2H⁺ + 2e⁻; ឯ CO₂ ចូលទៅកសាងស្ករក្នុងវដ្ត Calvin។",
    "Thylakoid photolysis cleaves H2O to release O2."
  ),
  "les-g10-bio-03": chk(
    "g10bio03-chk",
    "តើគ្លីកូលីស វដ្ត Krebs និងដង្ហើមឡាក់ទិចប្រៀបធៀបទិន្នផល ATP សរុបក្នុង ១ គ្លុយកូសប៉ុន្មាន?",
    "Compare net ATP yield per glucose of anaerobic fermentation vs full aerobic mitochondrial respiration:",
    [
      ["Fermentation = 2 ATP • ដង្ហើមប្រើ O₂ = 36–38 ATP", "Fermentation = 2 ATP • Aerobic respiration = 36–38 ATP"],
      ["Fermentation = 36 ATP • ប្រើ O₂ = 2 ATP", "Fermentation = 36 • Aerobic = 2 ATP"],
      ["ទាំងពីរស្មើ 2 ATP", "Both equal 2 ATP"],
      ["ទាំងពីរស្មើ 100 ATP", "Both equal 100 ATP"],
    ],
    "អុកស៊ីសែនបើកច្រកវដ្ត Krebs + ETC ក្នុងមីតូកុងឌ្រី បង្កើនផលិតភាព ATP ដល់ 18 ដង!",
    "Aerobic ETC boosts ATP yield ~18-fold from 2 to 36–38."
  ),
  "les-g10-bio-03-p1": chk(
    "g10bio03p1-chk",
    "ហេតុអ្វីម្សៅនំប៉័ងលាយមេដំបែ (Yeast) ឡើងប៉ោងធំ និងមិនផ្អែមដូចមុនពេលទុកក្នុងទីបិទជិតគ្មានខ្យល់?",
    "Why does yeast-mixed dough swell up inside a warm closed bowl?",
    [
      ["មេដំបែធ្វើ fermentation បញ្ចេញឧស្ម័ន CO₂ ជាប់ក្នុងម្សៅ (និងបំប្លែងស្ករជាអេតាណុល)", "Anaerobic yeast fermentation generates trapped CO2 gas pockets (and ethanol)"],
      ["មេដំបែធ្វើរស្មីសំយោគផលិត O₂", "Yeast photosynthesizes O2"],
      ["ម្សៅបង្កើតអាស៊ីតឡាក់ទិចប៉ោង", "Lactic acid puffs dough"],
      ["ទឹកហួតទាំងអស់", "All water boils"],
    ],
    "មេដំបែគ្មាន O₂ បំបែកស្ករជា អេតាណុល + CO₂ + 2 ATP។",
    "Alcoholic fermentation releases CO2 that leavens bread dough."
  ),
  "les-g10-bio-u3-exam": chk(
    "g10biou3-chk",
    "តើរុក្ខជាតិបៃតងធ្វើដង្ហើមកោសិកា (ស្រូប O₂ បញ្ចេញ CO₂) នៅពេលណាខ្លះ?",
    "When do green plants carry out cellular respiration (consuming O2 and releasing CO2)?",
    [
      ["ទាំងពេលថ្ងៃ និងពេលយប់ (២៤ ម៉ោងពេញ ដើម្បីផលិត ATP)", "Continuously day and night (24/7 to maintain ATP)"],
      ["តែពេលយប់គ្មានពន្លឺប៉ុណ្ណោះ", "Only at night"],
      ["តែពេលថ្ងៃប៉ុណ្ណោះ", "Only during daytime"],
      ["រុក្ខជាតិមិនធ្វើដង្ហើមទេ", "Plants never respire"],
    ],
    "កុំច្រឡំ៖ រស្មីសំយោគកើតតែពេលមានពន្លឺ តែដង្ហើមកោសិកាត្រូវការ ATP គ្រប់វិនាទី ២៤ ម៉ោង!",
    "Photosynthesis needs light; cellular respiration runs 24 hours a day."
  ),
  "les-g10-bio-04": chk(
    "g10bio04-chk",
    "នៅវគ្គណានៃមីតូសដែលសង់ត្រូមែដាច់ចែក **ក្រូម៉ាទីតបងប្អូន** ចេញពីគ្នាទៅប៉ូលទាំងសងខាង?",
    "In which mitotic phase do centromeres split so sister chromatids migrate toward opposite poles?",
    [
      ["អាណាផាស (Anaphase)", "Anaphase"],
      ["ប្រូផាស (Prophase)", "Prophase"],
      ["មេតាផាស (Metaphase)", "Metaphase"],
      ["វគ្គ S អាំងទែផាស", "S phase"],
    ],
    "ចាំគន្លឹះ PMAT: M = Middle (តម្រៀបកណ្តាល), A = Apart (បែកទៅប៉ូល)។",
    "Anaphase pulls separated sister chromatids apart toward opposite spindle poles."
  ),
  "les-g10-bio-05": chk(
    "g10bio05-chk",
    "ប្រសិនបើកោសិកាបន្តពូជ $2n = 16$ ឆ្លងកាត់ **មេយ៉ូស I** រួច, តើកោសិកាកូន ២ នៅដំណាក់កាល Telophase I មានក្រូម៉ូសូមប៉ុន្មាន?",
    "After a 2n = 16 germline cell completes Meiosis I (Telophase I), how many chromosomes are in each daughter cell?",
    [
      ["n = 8 ក្រូម៉ូសូម (ទ្វេ មាន 2 ក្រូម៉ាទីត/ក្រូម៉ូសូម)", "n = 8 chromosomes (still duplicated sister chromatid pairs)"],
      ["2n = 16 ក្រូម៉ូសូម", "2n = 16 chromosomes"],
      ["n/2 = 4 ក្រូម៉ូសូម", "4 chromosomes"],
      ["32 ក្រូម៉ូសូម", "32 chromosomes"],
    ],
    "មេយ៉ូស I ជាការបំបែកកាត់បន្ថយ (2n → n = 8); បន្ទាប់មកមេយ៉ូស II ទើបផ្តាច់ក្រូម៉ាទីតបងប្អូនឱ្យក្លាយជា 4 កាម៉ែត n = 8 ទោល!",
    "Meiosis I halves chromosome count from 2n = 16 to n = 8 duplicated dyads."
  ),
  "les-g10-bio-06": chk(
    "g10bio06-chk",
    "ក្នុងការពិនិត្យស្លាយមីក្រូទស្សន៍ តើអ្វីជាចំណុចសម្គាល់ថាកោសិកាកំពុងស្ថិតក្នុង **មេតាផាស I មេយ៉ូស** មិនមែនមីតូស?",
    "Under microscopy, what distinguishes Meiosis I Metaphase from Mitotic Metaphase?",
    [
      ["ក្រូម៉ូសូមចាប់គូអូម៉ូឡូក (Tetrads) តម្រៀប **២ ជួរទន្ទឹមគ្នា** នៅប្លង់អេក្វាទ័រ", "Homologs pair as **tetrads** aligned in two parallel rows at the equator"],
      ["ក្រូម៉ូសូមតម្រៀបជា ១ ជួរតែមួយ", "Chromosomes align single-file"],
      ["ភ្នាសណ្វៃយ៉ូនៅពេញលេញ", "Nuclear envelope intact"],
      ["គ្មានសង់ត្រូមែ", "No centromeres exist"],
    ],
    "មីតូស = ១ ជួរ; មេយ៉ូស I = ២ ជួរគូអូម៉ូឡូក (Tetrads)។",
    "Double-file tetrad pairing is unique to Meiosis I Metaphase."
  ),
  "les-g10-bio-u4-exam": chk(
    "g10biou4-chk",
    "កោសិកាក្រូម៉ូសូមដើម $2n = 24$ ឆ្លងកាត់មីតូស ៣ ដងជាប់គ្នា។ តើបានកោសិកាកូនសរុបប៉ុន្មាន និងក្រូម៉ូសូមម្នាក់ប៉ុន្មាន?",
    "A single 2n = 24 plant cell undergoes 3 consecutive mitotic divisions. Find total cells and each cell's chromosome count:",
    [
      ["2³ = 8 កោសិកា • កោសិកានីមួយៗនៅតែ 2n = 24 ដដែល", "2³ = 8 cells • each keeps 2n = 24 chromosomes"],
      ["6 កោសិកា • n = 12", "6 cells • 12"],
      ["8 កោសិកា • n = 12", "8 cells • 12"],
      ["4 កោសិកា • 2n = 24", "4 cells • 24"],
    ],
    "មីតូស $k$ ដងផ្តល់ $2^k = 2^3 = 8$ កោសិកា និងរក្សា $2n = 24$ ថេរជានិច្ច!",
    "Each round doubles cell number (2³ = 8) while faithfully preserving 2n = 24."
  ),
  "les-g10-bio-10": chk(
    "g10bio10-chk",
    "ក្នុងប្រព័ន្ធឈ្មោះវិទ្យាសាស្ត្រទ្វេនាមរបស់ Linnaeus (ឧ. Oryza sativa) តើពាក្យទី ១ និងពាក្យទី ២ តំណាងឱ្យអ្វី?",
    "In Linnaeus's binomial nomenclature (e.g., Oryza sativa), what do the first and second words represent?",
    [
      ["ពួក (Genus) និង ប្រភេទ (Species)", "Genus and Species"],
      ["រជ្ជៈ (Kingdom) និង ថ្នាក់ (Class)", "Kingdom and Class"],
      ["អំបូរ (Family) និង លំដាប់ (Order)", "Family and Order"],
      ["សាខា (Phylum) និង ពួក (Genus)", "Phylum and Genus"],
    ],
    "ឈ្មោះវិទ្យាសាស្ត្រទ្វេនាមផ្សំពី ពួក (Genus, អក្សរធំដើម) + ប្រភេទ (Species, អក្សរតូច)!",
    "Binomial names pair the capitalized Genus with the lowercase species epithet."
  ),
  "les-g10-bio-11": chk(
    "g10bio11-chk",
    "ហេតុអ្វីបានជាវីរុសត្រូវការកោសិកាម្ចាស់ផ្ទះដើម្បីបន្តពូជ ខុសពីបាក់តេរី?",
    "Why do viruses require a host cell to reproduce, unlike bacteria?",
    [
      ["ព្រោះវីរុសគ្មានរចនាសម្ព័ន្ធកោសិកា និងគ្មានរីបូសូមសម្រាប់សំយោគប្រូតេអ៊ីនខ្លួនឯង", "Because viruses are acellular and lack ribosomes/metabolic machinery"],
      ["ព្រោះវីរុសគ្មាន DNA ឬ RNA", "Because viruses lack DNA or RNA"],
      ["ព្រោះបាក់តេរីជាអឺការីយ៉ូត", "Because bacteria are eukaryotes"],
      ["ព្រោះវីរុសធ្វើរស្មីសំយោគ", "Because viruses photosynthesize"],
    ],
    "វីរុសមានតែសំបកប្រូតេអ៊ីន (Capsid) និង DNA/RNA ប៉ុណ្ណោះ គ្មានកោសិកា ឬរីបូសូមទេ!",
    "Viruses are acellular and hijack host ribosomes and enzymes to replicate."
  ),
  "les-g10-bio-12": chk(
    "g10bio12-chk",
    "តើជញ្ជាំងកោសិការបស់ផ្សិត (Fungi) ផ្សំឡើងពីសារធាតុអ្វី ដែលខុសពីរុក្ខជាតិ?",
    "What structural polysaccharide makes up fungal cell walls, unlike plant cell walls?",
    [
      ["គីទីន (Chitin)", "Chitin"],
      ["សែលុយឡូស (Cellulose)", "Cellulose"],
      ["អាមីដុង (Starch)", "Starch"],
      ["គ្លីកូសែន (Glycogen)", "Glycogen"],
    ],
    "ជញ្ជាំងកោសិកាផ្សិតធ្វើពី គីទីន (Chitin) ឯជញ្ជាំងកោសិការុក្ខជាតិធ្វើពី សែលុយឡូស!",
    "Fungal cell walls contain chitin, whereas plant cell walls are made of cellulose."
  ),
  "les-g10-bio-13": chk(
    "g10bio13-chk",
    "តើសត្វមានឆ្អឹងកងថ្នាក់ណាដែលដកដង្ហើមដោយស្រកីពេញមួយជីវិត?",
    "Which vertebrate class breathes with gills throughout its entire life?",
    [
      ["ត្រី (Fish)", "Fish"],
      ["ថលជលិក (Amphibians)", "Amphibians"],
      ["ល្មូន (Reptiles)", "Reptiles"],
      ["ថនិកសត្វ (Mammals)", "Mammals"],
    ],
    "ត្រីដកដង្ហើមដោយស្រកី (Gills) ឯថលជលិកដកដង្ហើមដោយស្រកីពេលនៅជាក្អុក និងសួត/ស្បែកពេលពេញវ័យ!",
    "Fish respire using gills throughout life, while adult amphibians use lungs and skin."
  ),
  "les-g10-bio-14": chk(
    "g10bio14-chk",
    "តើសរសៃជាលិកាណាមួយភ្ជាប់ឆ្អឹងទៅនឹងឆ្អឹង និងសរសៃណាមួយភ្ជាប់សាច់ដុំទៅនឹងឆ្អឹង?",
    "Which connective tissues connect bone-to-bone and muscle-to-bone, respectively?",
    [
      ["សរសៃចំណង (Ligament) ភ្ជាប់ឆ្អឹង-ឆ្អឹង; សរសៃពួរ (Tendon) ភ្ជាប់សាច់ដុំ-ឆ្អឹង", "Ligament (bone-bone); Tendon (muscle-bone)"],
      ["Tendon ភ្ជាប់ឆ្អឹង-ឆ្អឹង; Ligament ភ្ជាប់សាច់ដុំ-ឆ្អឹង", "Tendon (bone-bone); Ligament (muscle-bone)"],
      ["ឆ្អឹងខ្ចី (Cartilage) ទាំងពីរ", "Cartilage for both"],
      ["ខួរឆ្អឹង (Marrow) ទាំងពីរ", "Bone marrow for both"],
    ],
    "Ligaments ភ្ជាប់ឆ្អឹងទៅឆ្អឹងនៅសន្លាក់; Tendons ភ្ជាប់សាច់ដុំទៅឆ្អឹង!",
    "Ligaments stabilize bone-to-bone joints; tendons anchor muscles to bones."
  ),
  "les-g10-bio-15": chk(
    "g10bio15-chk",
    "នៅពេលអ្នកបត់កែងដៃឡើងលើ តើសាច់ដុំ Biceps និង Triceps មានសកម្មភាពដូចម្តេច?",
    "When you flex (bend) your elbow upward, how do the biceps and triceps behave?",
    [
      ["Biceps កន្ត្រាក់ (រួញ) និង Triceps លា", "Biceps contracts and triceps relaxes"],
      ["Biceps លា និង Triceps កន្ត្រាក់", "Biceps relaxes and triceps contracts"],
      ["ទាំងពីរកន្ត្រាក់ដំណាលគ្នា", "Both contract simultaneously"],
      ["ទាំងពីរលាដំណាលគ្នា", "Both relax simultaneously"],
    ],
    "Biceps និង Triceps ជាគូសាច់ដុំផ្ទុយគ្នា៖ បត់ដៃ Biceps កន្ត្រាក់ ឯ Triceps លា!",
    "Antagonistic pairs work oppositely: elbow flexion contracts biceps and relaxes triceps."
  ),
  "les-g10-bio-16": chk(
    "g10bio16-chk",
    "តើស្រទាប់ដីណាដែលសម្បូរមមោក (Humus) អតិសុខុមប្រាណ និងសារធាតុចិញ្ចឹមបំផុតសម្រាប់ឫសដំណាំ?",
    "Which soil horizon is richest in humus, microbes, and nutrients for crop roots?",
    [
      ["ដីស្រទាប់លើ (ស្រទាប់ A / Topsoil)", "A Horizon (Topsoil)"],
      ["ស្រទាប់ C (ថ្មពុកផុយ)", "C Horizon (Weathered rock)"],
      ["ស្រទាប់ R (ថ្មមេ)", "R Horizon (Bedrock)"],
      ["ស្រទាប់ B (ដីឥដ្ឋជ្រៅ)", "B Horizon (Subsoil)"],
    ],
    "ដីស្រទាប់លើ (Topsoil / A Horizon) សម្បូរមមោក និងសារធាតុចិញ្ចឹម N, P, K!",
    "Topsoil (A horizon) contains the highest concentration of organic humus and nutrients."
  ),
  "les-g10-bio-17": chk(
    "g10bio17-chk",
    "ហេតុអ្វីបានជាកសិករប្រើវិធីផ្សាំមែក ឬតភ្ជាប់មែក (Grafting) សម្រាប់ដំណាំឈើហូបផ្លែដូចជាស្វាយ?",
    "Why do farmers use grafting or layering on fruit trees like mango?",
    [
      ["ដើម្បីរក្សាលក្ខណៈពូជល្អរបស់ដើមមេបាន 100% និងឆាប់ផ្លែ", "To preserve 100% of the parent's elite traits and fruit earlier"],
      ["ដើម្បីបង្កើតពូជថ្មីខុសពីដើមមេ", "To create random genetic variation"],
      ["ព្រោះដើមស្វាយគ្មានគ្រាប់", "Because mangoes have no seeds"],
      ["ដើម្បីកុំឱ្យរុក្ខជាតិត្រូវការទឹក", "To eliminate the need for water"],
    ],
    "ការបន្តពូជអសեռ (ផ្សាំ/តភ្ជាប់មែក) ផ្តល់កូនដើមមានលក្ខណៈដូចដើមមេ 100%!",
    "Vegetative propagation clones elite cultivars with 100% genetic fidelity."
  ),
};

const RAW_G10_BIOLOGY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-bio-01": [
    ex(
      "ex-g10-bio-01-1",
      "គណនាសម្ព័ន្ធប៉ិបទីត និងទឹកដកសំយោគ",
      "Polypeptide Condensation Math Drill",
      "សំយោគប្រូតេអ៊ីន ១ ខ្សែពីអាស៊ីតអាមីណេ $60$ គ្រាប់។ រកចំនួនសម្ព័ន្ធប៉ិបទីត និងម៉ាសទឹក ($M=18$) ដែលបញ្ចេញចេញពី $1\\text{ mol}$ ប្រូតេអ៊ីននោះ៖",
      "Condense 60 amino acids into one polypeptide chain. Count peptide bonds and molar mass of H2O (18 g/mol) released:",
      "Bonds = n - 1 = 59 | H₂O = 59 × 18",
      [
        ["59 សម្ព័ន្ធប៉ិបទីត និង 1,062 g ទឹក (59 × 18)", "59 peptide bonds and 1,062 g H2O released (59 × 18)"],
        ["60 សម្ព័ន្ធ និង 1,080 g ទឹក", "60 bonds and 1,080 g"],
        ["58 សម្ព័ន្ធ និង 1,044 g ទឹក", "58 bonds and 1,044 g"],
        ["59 សម្ព័ន្ធ និង 59 g ទឹក", "59 bonds and 59 g"],
      ],
      "ចំនួនសម្ព័ន្ធ $= 60 - 1 = 59$ ហើយបញ្ចេញទឹក $59\\text{ mol} \\times 18\\text{ g/mol} = 1,062\\text{ g}$។",
      "60 monomers yield 59 peptide bonds, liberating 59 × 18 = 1,062 g H2O per mol.",
      "កុំភ្លេច $n - 1$ មិនមែន $n$ ទេ!"
    ),
  ],
  "les-g10-bio-02": [
    ex(
      "ex-g10-bio-02-1",
      "វិនិច្ឆ័យឥទ្ធិពល pH និងសីតុណ្ហភាពលើអង់ស៊ីម",
      "Enzyme Temperature & pH Diagnosis Drill",
      "បំពង់សាក ៣ មានអាមីឡាស + ម្សៅ៖ (A) ដាក់នៅ $37^\\circ\\text{C},\\text{pH}=7$; (B) ស្ងោរ $80^\\circ\\text{C}$ រួចទុក $37^\\circ\\text{C}$; (C) ដាក់ $\\text{pH}=2$។ តើបំពង់ណារំលាយម្សៅអាមីដុង?",
      "Amylase + starch in 3 tubes: (A) 37 °C pH 7, (B) pre-boiled at 80 °C then cooled to 37 °C, (C) pH 2 acid. Which digests starch?",
      "T_opt = 37°C | pH_opt = 7 | ≥70°C = Denatured",
      [
        ["តែបំពង់ (A) ប៉ុណ្ណោះ (B ខូចដោយកម្តៅអចិន្ត្រៃយ៍ និង C ខូចដោយអាស៊ីតខ្លាំង)", "Only Tube (A) (B thermally denatured; C acid denatured)"],
        ["ទាំង (A) និង (B)", "Both (A) and (B)"],
        ["តែបំពង់ (C)", "Only (C)"],
        ["ទាំង ៣ បំពង់", "All 3 tubes"],
      ],
      "អាមីឡាសទឹកមាត់ត្រូវការ $\\text{pH} \\approx 7$ និង $37^\\circ\\text{C}$; កម្តៅ $80^\\circ\\text{C}$ និងអាស៊ីត $\\text{pH}=2$ បំផ្លាញតំបន់សកម្មរបស់វា។",
      "Only 37 °C at neutral pH 7 preserves salivary amylase structure.",
      "ត្រួតពិនិត្យលក្ខខណ្ឌ **ទាំង ២** (សីតុណ្ហភាព + pH) មុនវិនិច្ឆ័យល្បឿនអង់ស៊ីម!"
    ),
  ],
  "les-g10-bio-01-p1": [
    ex(
      "ex-g10-bio-01-p1-1",
      "អានលទ្ធផលពិសោធន៍អាហារទាំង ៣ តេស្ត",
      "Unknown Food Sample Screening Drill",
      "សាកល្បងទឹកដោះគោគ្មានជាតិស្ករបន្ថែម ឃើញ៖ Iodine = ត្នោត (អវិជ្ជមាន), Biuret = ពណ៌ស្វាយ (វិជ្ជមាន), Sudan III = ក្រហម។ តើវាមានសារធាតុអ្វី?",
      "Testing plain milk yields: Iodine = brown (-), Biuret = purple (+), Sudan III = red (+). Identify its nutrients:",
      "Biuret(+) = ប្រូតេអ៊ីន | Sudan(+) = លីពីដ | Iodine(-) = គ្មានម្សៅ",
      [
        ["ផ្ទុក **ប្រូតេអ៊ីន និង លីពីដ (ខ្លាញ់)**, ប៉ុន្តែគ្មានម្សៅអាមីដុងទេ", "Contains **protein and lipids**, with no starch"],
        ["ផ្ទុកតែអាមីដុង", "Starch only"],
        ["គ្មានប្រូតេអ៊ីនទេ", "No protein"],
        ["ផ្ទុកតែទឹកសុទ្ធ", "Pure water"],
      ],
      "Biuret ស្វាយបញ្ជាក់ប្រូតេអ៊ីន (Casein), Sudan III បញ្ជាក់ខ្លាញ់ទឹកដោះ, ឯ Iodine ត្នោតបង្ហាញគ្មានអាមីដុង។",
      "Purple Biuret + red Sudan III indicate protein + lipid while brown iodine rules out starch.",
      "ចាំ ៤ គូតេស្តគីមីជីវៈ៖ Iodine (ម្សៅ), Benedict (ស្ករ), Biuret (ប្រូតេអ៊ីន), Sudan (ខ្លាញ់)!"
    ),
  ],
  "les-g10-bio-u1-exam": [
    ex(
      "ex-g10-bio-u1-1",
      "សំយោគជំពូក ១ ៖ អង់ស៊ីម និងប៉ូលីមែ",
      "Unit 1 Biochemistry Capstone",
      "ហេតុអ្វីកំហាប់អង់ស៊ីមមិនផ្លាស់ប្តូរចំនួនផលិតផលសរុបចុងក្រោយទេ (បើកំហាប់ស្រទាប់ខាងក្រោម $[S]$ ថេរ) គ្រាន់តែបង្កើន **ល្បឿន**?",
      "If substrate amount [S] is fixed, why does doubling enzyme concentration speed up completion without doubling total final product?",
      "ផលិតផលសរុបកំណត់ដោយ [S] ដើម | អង់ស៊ីមពន្លឿនតែពេលវេលា",
      [
        ["ព្រោះអង់ស៊ីមគ្រាន់តែបន្ថយ $E_a$ ឱ្យដល់គោលដៅលឿនជាងមុន ចំណែកបរិមាណផលិតផលអតិបរមាពឹងលើ $[S]$ ដើម", "Enzymes lower $E_a$ to finish faster, while max product depends on initial $[S]$"],
        ["ព្រោះអង់ស៊ីមស៊ីស្រទាប់ខាងក្រោមអស់ពាក់កណ្តាល", "Because enzymes consume half the substrate"],
        ["ព្រោះផលិតផលក្លាយជាប្រូតេអ៊ីន", "Because products turn into proteins"],
        ["ព្រោះប្រតិកម្មឈប់ភ្លាម", "Because the reaction stops immediately"],
      ],
      "កាតាលីករពន្លឿនអត្រាប្រតិកម្ម តែ **មិនបង្កើតម៉ាសធាតុដើមបន្ថែម** ឬប្តូរលទ្ធផលគីមីចុងក្រោយទេ។",
      "Enzymes accelerate reaching equilibrium/completion without creating extra substrate mass.",
      "ល្បឿន ($v$) អាស្រ័យលើអង់ស៊ីម តែផលិតផលសរុបអាស្រ័យលើស្រទាប់ខាងក្រោម $[S]$!"
    ),
  ],
  "les-g10-bio-07": [
    ex(
      "ex-g10-bio-07-1",
      "ស្គាល់កោសិកាក្រោមមីក្រូទស្សន៍",
      "Cell Type Microscope Diagnosis Drill",
      "ពិនិត្យកោសិកាមួយឃើញ៖ មានជញ្ជាំងសែលុយឡូស, មានណ្វៃយ៉ូពិត, មីតូកុងឌ្រី និងវ៉ាគុយអូលធំ, តែគ្មានក្លរ៉ូប្លាស។ តើកោសិកានេះមកពីណា?",
      "Microscopy of a cell reveals a cellulose cell wall, nucleus, mitochondria, and large central vacuole, yet ZERO chloroplasts. Identify its likely source:",
      "Cell wall + ណ្វៃយ៉ូ + គ្មានក្លរ៉ូប្លាស = កោសិការុក្ខជាតិមិនត្រូវពន្លឺ (ឫស/សំបកខ្ទឹម)",
      [
        ["កោសិកា **ឫស ឬមើមខ្ទឹម** នៃរុក្ខជាតិក្រោមដី (អឺការីយ៉ូតរុក្ខជាតិដែលមិនធ្វើរស្មីសំយោគ)", "Underground **root or onion bulb** plant cell (non-photosynthetic eukaryote)"],
        ["កោសិកាបាក់តេរីប្រូការីយ៉ូត", "Prokaryotic bacterial cell"],
        ["កោសិកាសាច់ដុំសត្វ", "Animal muscle cell"],
        ["កោសិកាឈាមក្រហមមនុស្ស", "Human red blood cell"],
      ],
      "មានជញ្ជាំងសែលុយឡូស + ណ្វៃយ៉ូ → ជារុក្ខជាតិអឺការីយ៉ូត តែស្ថិតនៅក្រោមដីគ្មានពន្លឺ ទើបមិនបង្កើតក្លរ៉ូប្លាស!",
      "A eukaryotic cell wall with no chloroplasts typifies underground root/onion plant cells.",
      "កុំគិតថាគ្រប់កោសិការុក្ខជាតិទាំងអស់ត្រូវតែមានក្លរ៉ូប្លាស — កោសិកាឫសគ្មានទេ!"
    ),
  ],
  "les-g10-bio-08": [
    ex(
      "ex-g10-bio-08-1",
      "ផ្គូផ្គងទិសដៅដឹកជញ្ជូនទាំង ៣ របៀប",
      "Transport Mechanisms Matching Drill",
      "ផ្គូផ្គងត្រឹមត្រូវ៖ (១) $\\text{O}_2$ ចូលឈាមសួត, (២) ទឹកចូលឫសពីដីសើម, (៣) បូម $\\text{Na}^+$ ចេញប្រឆាំងជម្រាលដោយ ATP៖",
      "Match accurately: (1) O2 entering lung capillaries, (2) water entering root hairs from moist soil, (3) Na⁺ pumped uphill out of a neuron:",
      "សាយភាយធម្មតា | អូស្មូស | ដឹកជញ្ជូនសកម្ម ATP",
      [
        ["(១) សាយភាយធម្មតា • (២) អូស្មូស • (៣) ដឹកជញ្ជូនសកម្ម (ATP)", "(1) Simple diffusion • (2) Osmosis • (3) Active transport (ATP)"],
        ["(១) សកម្ម • (២) សកម្ម • (៣) អកម្ម", "(1) Active • (2) Active • (3) Passive"],
        ["(២) សាយភាយសម្របសម្រួល • (៣) អូស្មូស", "(2) Facilitated • (3) Osmosis"],
        ["ទាំង ៣ ត្រូវការ ATP", "All 3 need ATP"],
      ],
      "$\\text{O}_2$ មិនប៉ូលែឆ្លងភ្នាសត្រង់ (Simple diffusion); ទឹកឆ្លងតាមអូស្មូស; ស្នប់ $\\text{Na}^+/\\text{K}^+$ ចំណាយ ATP។",
      "Gas exchange uses simple diffusion, water uses osmosis, and ion pumping consumes ATP.",
      "ពិនិត្យ៖ «ទឹក» = អូស្មូស; «ប្រឆាំងជម្រាល + ATP» = ដឹកជញ្ជូនសកម្ម!"
    ),
  ],
  "les-g10-bio-08-p1": [
    ex(
      "ex-g10-bio-08-p1-1",
      "គណនាកំហាប់សេរ៉ូម និងទិសដៅទឹកអូស្មូស",
      "Hypertonic vs Hypotonic Osmosis Drill",
      "កោសិកាទឹកសាបមួយមានកំហាប់រលាយខាងក្នុង $1\\%$។ ប្រសិនបើដាក់វាក្នុងកែវ A ($0.1\\%$) និងកែវ B ($5\\%$), តើទឹកផ្លាស់ទីដូចម្តេច?",
      "A cell with 1% internal solute concentration is tested in Beaker A (0.1%) vs Beaker B (5%). Where does water flow?",
      "ទឹករត់ទៅខាង % ខ្ពស់ជាង!",
      [
        ["កែវ A ($0.1\\%$ Hypotonic): ទឹកចូលកោសិកា • កែវ B ($5\\%$ Hypertonic): ទឹកចេញពីកោសិកា", "Beaker A (hypotonic): water enters cell • Beaker B (hypertonic): water leaves cell"],
        ["កែវ A: ទឹកចេញ • កែវ B: ទឹកចូល", "A: exits • B: enters"],
        ["ទាំងពីរទឹកចេញក្រៅ", "Exits in both"],
        ["គ្មានចលនាទឹក", "No net flow"],
      ],
      "កែវ A ($0.1\\% < 1\\%$) សាបជាង → ទឹកហូរចូលក្នុងកោសិកា; កែវ B ($5\\% > 1\\%$) ខាប់ជាង → ទឹកហូរចេញ!",
      "Water flows from 0.1% into 1% (Beaker A) and from 1% out into 5% (Beaker B).",
      "ច្បាប់មាសអូស្មូស៖ ទឹករត់ទៅរក % សារធាតុរលាយ **ខ្ពស់ជាង** ជានិច្ច!"
    ),
  ],
  "les-g10-bio-u2-exam": [
    ex(
      "ex-g10-bio-u2-1",
      "សំយោគជំពូក ២ ៖ កោសិកា និងភ្នាសប្លាស្ម",
      "Unit 2 Cell Architecture Synthesis",
      "អង់ទីប៊ីយ៉ូទិកមួយបំផ្លាញតែ **រីបូសូម $70\\text{S}$ តូច និងភ្នាស Peptidoglycan**។ តើវាសម្លាប់កោសិកាណាដោយមិនប៉ះពាល់កោសិកាមនុស្ស?",
      "An antibiotic targets only 70S ribosomes and peptidoglycan walls. Why does it kill bacterial infections without harming human body cells?",
      "បាក់តេរី = ប្រូការីយ៉ូត (70S + Peptidoglycan) | មនុស្ស = អឺការីយ៉ូត (80S, គ្មាន Peptidoglycan)",
      [
        ["សម្លាប់ **បាក់តេរី (ប្រូការីយ៉ូត)** ព្រោះកោសិកាមនុស្ស (អឺការីយ៉ូត) ប្រើរីបូសូម $80\\text{S}$ និងគ្មានភ្នាស Peptidoglycan", "Kills **prokaryotic bacteria**, sparing human cells (80S ribosomes, no peptidoglycan wall)"],
        ["សម្លាប់កោសិកាមនុស្សទាំងអស់", "Kills human cells"],
        ["បង្កើនមីតូសបាក់តេរី", "Speeds bacterial mitosis"],
        ["បំផ្លាញសែលុយឡូសឈាម", "Destroys RBC cellulose"],
      ],
      "ភាពខុសគ្នារវាងរចនាសម្ព័ន្ធប្រូការីយ៉ូត និងអឺការីយ៉ូតអនុញ្ញាតឱ្យថ្នាំអង់ទីប៊ីយ៉ូទិកសម្លាប់មេរោគដោយសុវត្ថិភាព!",
      "Structural differences between 70S prokaryotic bacteria and 80S human cells allow selective antibiotics.",
      "អង់ទីប៊ីយ៉ូទិកសម្លាប់ **បាក់តេរី** (មិនសម្លាប់វីរុសគ្មានរីបូសូមទេ!)។"
    ),
  ],
  "les-g10-bio-09": [
    ex(
      "ex-g10-bio-09-1",
      "ផ្គូផ្គងដំណាក់ពន្លឺ Thylakoid និងវដ្ត Calvin Stroma",
      "Chloroplast Sub-Compartment Drill",
      "កំណត់ទីតាំង វត្ថុធាតុចូល និងផលិតផលនៃ **(ក) ដំណាក់ពន្លឺ** និង **(ខ) វដ្ត Calvin**៖",
      "Assign input, site, and output for (a) Light Reactions and (b) Calvin Cycle:",
      "Thylakoid: H₂O + ពន្លឺ → O₂ + ATP + NADPH | Stroma: CO₂ → គ្លុយកូស",
      [
        ["(ក) Thylakoid: ចូល H₂O+ពន្លឺ → ចេញ O₂, ATP, NADPH • (ខ) Stroma: ចូល CO₂+ATP+NADPH → ចេញ គ្លុយកូស", "(a) Thylakoid: H2O+light → O2, ATP, NADPH • (b) Stroma: CO2+ATP+NADPH → Glucose"],
        ["(ក) Stroma → CO₂ • (ខ) Thylakoid → O₂", "(a) Stroma → CO2"],
        ["ទាំងពីរកើតក្នុងមីតូកុងឌ្រី", "Both in mitochondria"],
        ["O₂ មកពី CO₂", "O2 from CO2"],
      ],
      "កុំច្រឡំ៖ ទឹក ($\\text{H}_2\\text{O}$) ចូល Thylakoid បង្កើត $\\text{O}_2$; ឧស្ម័ន $\\text{CO}_2$ ចូល Stroma បង្កើតគ្លុយកូស!",
      "Photolysis in thylakoids outputs O2 + ATP + NADPH; Stroma Calvin turns CO2 into sugar.",
      "ចងចាំ៖ H₂O → O₂ (Thylakoid); CO₂ → C₆H₁₂O₆ (Stroma)!"
    ),
  ],
  "les-g10-bio-03": [
    ex(
      "ex-g10-bio-03-1",
      "ប្រៀបធៀបទិន្នផល និងទីតាំងដង្ហើម ៣ ដំណាក់កាល",
      "Respiration Pathway Accounting Drill",
      "រៀបដំណាក់កាលដង្ហើមតាមទីតាំងត្រឹមត្រូវ៖ (១) បំបែកគ្លុយកូសជា ២ ពីរុយវ៉ាត (២ ATP), (២) បញ្ចេញ CO₂ ក្នុងម៉ាទ្រីស, (៣) ប្រើ O₂ ផលិត 32–34 ATP៖",
      "Order and locate the 3 respiratory steps: (1) Glucose → 2 Pyruvate + 2 ATP, (2) CO2 release in matrix, (3) O2 + ETC → 32–34 ATP:",
      "Cytosol → Mitochondrial Matrix → Inner Membrane Cristae",
      [
        ["(១) គ្លីកូលីស (ស៊ីតូសូល) • (២) វដ្ត Krebs (ម៉ាទ្រីស) • (៣) ច្រវាក់ដឹកជញ្ជូន e⁻ ETC (ភ្នាសក្នុង Cristae)", "(1) Glycolysis (cytosol) • (2) Krebs cycle (matrix) • (3) ETC (inner cristae)"],
        ["(១) Krebs • (២) ETC • (៣) គ្លីកូលីស", "(1) Krebs • (2) ETC"],
        ["ទាំង ៣ កើតក្នុងស៊ីតូសូល", "All 3 in cytosol"],
        ["ទាំង ៣ កើតក្នុង Thylakoid", "All 3 in thylakoid"],
      ],
      "ស៊ីតូសូល (គ្លីកូលីស) → ម៉ាទ្រីសមីតូកុងឌ្រី (Krebs) → ភ្នាស Cristae (ETC ត្រូវការ O₂)។",
      "Cytosolic glycolysis → matrix Krebs cycle → cristae ETC.",
      "តែ ETC និង Krebs ទេដែលរងផលប៉ះពាល់ផ្ទាល់ពេលខ្វះ $\\text{O}_2$!"
    ),
  ],
  "les-g10-bio-03-p1": [
    ex(
      "ex-g10-bio-03-p1-1",
      "គណនាគ្លុយកូសប្រើប្រាស់ពេលរត់ប្រណាំង",
      "Aerobic vs Anaerobic Glucose Efficiency Drill",
      "ដើម្បីផលិត **360 ATP** ឱ្យសាច់ដុំ តើត្រូវការគ្លុយកូសប៉ុន្មានម៉ូលេគុលតាមដង្ហើមប្រើ O₂ ($36\\text{ ATP}$/គ្លុយកូស) ធៀបនឹងដង្ហើមឡាក់ទិច ($2\\text{ ATP}$/គ្លុយកូស)?",
      "How many glucose molecules generate 360 ATP aerobically (36 ATP each) vs via lactic fermentation (2 ATP each)?",
      "360 / 36 vs 360 / 2",
      [
        ["10 ម៉ូលេគុល (ប្រើ O₂) ទល់នឹង 180 ម៉ូលេគុល (គ្មាន O₂ — ច្រើន 18 ដង!)", "10 glucose (aerobic) vs 180 glucose (anaerobic — 18× more!)"],
        ["10 ទល់នឹង 20 ម៉ូលេគុល", "10 vs 20"],
        ["36 ទល់នឹង 2 ម៉ូលេគុល", "36 vs 2"],
        ["180 ទល់នឹង 10", "180 vs 10"],
      ],
      "$360 \\div 36 = 10$ គ្លុយកូស (ប្រើ O₂) ធៀបនឹង $360 \\div 2 = 180$ គ្លុយកូស (Fermentation)! ",
      "10 glucose aerobically vs 180 glucose via fermentation.",
      "ប្រសិទ្ធភាពមីតូកុងឌ្រីខ្ពស់ជាងគ្លីកូលីសសុទ្ធ **១៨ ដង**!"
    ),
  ],
  "les-g10-bio-u3-exam": [
    ex(
      "ex-g10-biou3-1",
      "សំយោគជំពូក ៣ ៖ ដកដង្ហើម និងរស្មីសំយោគ",
      "Unit 3 Gas Cycle Synthesis Drill",
      "ដាក់ត្រីមាសក្នុងកែវទឹកបិទជិតគ្មានដើមឈើ; កែវទី ២ ដាក់ត្រីមាស + សារាយបៃតង Elodea ត្រូវពន្លឺថ្ងៃ។ ហេតុអ្វីកែវទី ២ រស់បានយូរជាង?",
      "A sealed jar with goldfish alone vs goldfish + sunlit Elodea pondweed: why does the second micro-ecosystem survive much longer?",
      "ត្រី៖ ដង្ហើម (O₂ → CO₂) ⇄ សារាយ៖ រស្មីសំយោគ (CO₂ → O₂)",
      [
        ["ត្រីបញ្ចេញ CO₂ ឱ្យសារាយធ្វើរស្មីសំយោគផលិត O₂ ផ្គត់ផ្គង់ត្រីវិញជាវដ្តបំពេញគ្នា", "Fish emit CO2 that sunlit Elodea turns back into O2 gas in a closed symbiotic loop"],
        ["សារាយស៊ីត្រី", "Elodea eats fish"],
        ["ត្រីធ្វើរស្មីសំយោគ", "Goldfish photosynthesize"],
        ["Elodea ឈប់ដកដង្ហើម", "Elodea never respires"],
      ],
      "វដ្តរស្មីសំយោគ និងដង្ហើមកោសិកាបង្វិល $\\text{O}_2 \\leftrightarrow \\text{CO}_2$ ជួយទ្រទ្រង់ជីវិតក្នុងប្រព័ន្ធអេកូឡូស៊ី។",
      "Complementary photosynthesis and respiration recycle O2 and CO2 continuously.",
      "បើបិទភ្លើងដាក់កែវទី ២ ក្នុងទីងងឹត សារាយក៏ដណ្តើម $\\text{O}_2$ ត្រីដែរ!"
    ),
  ],
  "les-g10-bio-04": [
    ex(
      "ex-g10-bio-04-1",
      "តម្រៀបលំដាប់រូបភាពមីតូស PMAT & Interphase",
      "Mitotic Phase Sequence Drill",
      "រៀបលំដាប់ដំណើរការត្រឹមត្រូវនៃ ១ វដ្តកោសិកាពេញលេញចាប់ពីការចម្លង DNA រហូតដល់ចែកជា ២ កោសិកា៖",
      "Order a complete somatic cell cycle from DNA replication through two daughter cells:",
      "S (ចម្លង DNA) → P → M → A → T → Cytokinesis",
      [
        ["G₁ → S (ចម្លង DNA) → G₂ → ប្រូផាស → មេតាផាស (កណ្តាល) → អាណាផាស (បែក) → តេឡូផាស + ស៊ីតូគីណេស", "G1 → S (DNA copy) → G2 → Prophase → Metaphase → Anaphase → Telophase + Cytokinesis"],
        ["មេតាផាស → ប្រូផាស → S → តេឡូផាស", "Metaphase → Prophase → S"],
        ["G₁ → G₂ → ប្រូផាស → អាណាផាស → S", "S at the end"],
        ["ប្រូផាស → តេឡូផាស → មេតាផាស", "Prophase → Telophase → Metaphase"],
      ],
      "DNA ត្រូវចម្លងជាមុននៅវគ្គ $S$ នៃអាំងទែផាស មុននឹងចូល PMAT នៃមីតូស។",
      "Interphase S replication strictly precedes PMAT nuclear division.",
      "ចាំគន្លឹះ **I-P-M-A-T-C** (Interphase, Prophase, Metaphase, Anaphase, Telophase, Cytokinesis)!"
    ),
  ],
  "les-g10-bio-05": [
    ex(
      "ex-g10-bio-05-1",
      "ប្រៀបធៀបកោសិកាកាម៉ែតបុរស vs នារី",
      "Gametogenesis Count & Ploidy Drill",
      "កោសិកាបន្តពូជបុរស ($2n = 46$) ចំនួន $10$ កោសិកាឆ្លងកាត់មេយ៉ូសបង្កើតស្ពែម៉ាតូសូអ៊ីតប៉ុន្មាន? ចំណែកកោសិកាអូវែ $10$ កោសិកាបង្កើតអូវុលមានមុខងារប៉ុន្មាន?",
      "10 human primary spermatocytes and 10 primary oocytes undergo meiosis. How many functional sperm vs functional ova form?",
      "1 មេបុរស → 4 ស្ពែម | 1 មេនារី → 1 អូវុល (+3 គ្លូប៊ុលប៉ូលែ)",
      [
        ["40 ស្ពែម៉ាតូសូអ៊ីត (n=23) និង 10 អូវុលមានមុខងារ (n=23)", "40 sperm (n=23) and 10 functional ova (n=23)"],
        ["40 ស្ពែម៉ាតូសូអ៊ីត និង 40 អូវុល", "40 sperm and 40 ova"],
        ["10 ស្ពែម៉ាតូសូអ៊ីត និង 40 អូវុល", "10 sperm and 40 ova"],
        ["20 ស្ពែម៉ាតូសូអ៊ីត និង 20 អូវុល", "20 and 20"],
      ],
      "បុរស $10 \\times 4 = 40$ ស្ពែម៉ាតូសូអ៊ីត; នារី $10 \\times 1 = 10$ អូវុល (រួមទាំង $30$ គ្លូប៊ុលប៉ូលែ)។",
      "10×4 = 40 functional sperm vs 10×1 = 10 functional eggs (+30 polar bodies).",
      "កុំភ្លេច អូវ៉ូសែនេសផ្តល់តែ **១ អូវុល** ប៉ុណ្ណោះក្នុង ១ កោសិកាមេ!"
    ),
  ],
  "les-g10-bio-06": [
    ex(
      "ex-g10-bio-06-1",
      "រាប់ក្រូម៉ូសូម និងក្រូម៉ាទីតនៃ $2n = 12$",
      "Chromosome vs Chromatid Counting Drill",
      "រុក្ខជាតិម្យ៉ាងមាន $2n = 12$ ក្រូម៉ូសូម។ រកចំនួនក្រូម៉ូសូម និងក្រូម៉ាទីតក្នុង ១ កោសិកានៅ៖ (១) មេតាផាសមីតូស, (២) មេតាផាស II មេយ៉ូស, (៣) ស្ពែម/លម្អង៖",
      "A plant has 2n = 12 chromosomes. Find (chromosomes, chromatids) at: (1) Mitotic Metaphase, (2) Meiosis II Metaphase, (3) Pollen gamete:",
      "1) 2n ទ្វេ | 2) n ទ្វេ | 3) n ទោល",
      [
        ["(១) 12 ក្រូម៉ូសូម, 24 ក្រូម៉ាទីត • (២) 6 ក្រូម៉ូសូម, 12 ក្រូម៉ាទីត • (៣) 6 ក្រូម៉ូសូម, 6 ក្រូម៉ាទីត", "(1) 12 chr, 24 chromatids • (2) 6 chr, 12 chromatids • (3) 6 chr, 6 chromatids"],
        ["(១) 24, 24 • (២) 12, 12", "(1) 24, 24 • (2) 12, 12"],
        ["(២) 12, 24", "(2) 12, 24"],
        ["ទាំង ៣ ស្មើ 12, 12", "All 12, 12"],
      ],
      "(១) មីតូសមេតាផាស = $2n=12$ ទ្វេ ($24$ ក្រូម៉ាទីត); (២) មេយ៉ូស II កាត់មក $n=6$ ទ្វេ ($12$ ក្រូម៉ាទីត); (៣) កាម៉ែត = $6$ ទោល ($6$ ក្រូម៉ាទីត)។",
      "Mitotic metaphase keeps 12 dyads (24 chromatids); Meiosis II holds 6 dyads (12); gamete holds 6 singletons.",
      "រាប់សង់ត្រូមែ = ក្រូម៉ូសូម; រាប់ដៃ DNA = ក្រូម៉ាទីត!"
    ),
  ],
  "les-g10-bio-u4-exam": [
    ex(
      "ex-g10-bio-u4-1",
      "វិញ្ញាសាសមាសជីវវិទ្យាថ្នាក់ទី ១០ គ្រប់ជំពូក",
      "Full Grade 10 Biology Capstone Drill",
      "ផ្ទៀងផ្ទាត់ ៣ ចំណុច៖ (១) អង់ស៊ីមធ្វើការដោយបន្ថយអ្វី?, (២) ទឹកចូលឫសតាមវិធីណា ឯរ៉ែចូលតាមវិធីណា?, (៣) Crossing-over កើតនៅវគ្គណា?",
      "3-part review: (1) How enzymes speed reactions, (2) How water vs mineral ions enter plant roots, (3) When crossing-over occurs:",
      "Ea | អូស្មូស vs សកម្ម ATP | ប្រូផាស I",
      [
        ["(១) បន្ថយថាមពលសកម្មកម្ម Ea • (២) ទឹក = អូស្មូស, រ៉ែ = ដឹកជញ្ជូនសកម្ម ATP • (៣) ប្រូផាស I មេយ៉ូស", "(1) Lowers activation energy Ea • (2) Water = Osmosis, Minerals = Active ATP • (3) Prophase I of Meiosis"],
        ["(១) បង្កើន Ea • (២) ទាំងពីរអូស្មូស", "(1) Raises Ea • (2) Both osmosis"],
        ["(៣) មេតាផាសមីតូស", "(3) Mitotic metaphase"],
        ["(២) ទឹកចូលដោយ ATP", "(2) Water uses ATP"],
      ],
      "(១) បន្ថយ $E_a$; (២) ទឹកចូលតាមអូស្មូស ឯរ៉ែបូមប្រើ ATP; (៣) ក្រូស៊ីងអូវ័រនៅប្រូផាស I មេយ៉ូស។",
      "Enzymes lower Ea, roots pair passive osmosis with active mineral pumps, and crossing-over occurs in Prophase I.",
      "ត្រៀមខ្លួនរួចរាល់សម្រាប់ជីវវិទ្យាថ្នាក់ទី ១១!"
    ),
  ],
};

export function getG10BiologyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_BIOLOGY_EXERCISES[lessonId];
}
