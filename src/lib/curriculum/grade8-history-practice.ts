// ==============================================================================
// ScienceKH — Grade 8 History Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 18 Grade 8 History Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_HISTORY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: World History
  "les-g8-hist-03": chk(
    "chk-g8h-03",
    "នៅក្នុងសេដ្ឋកិច្ចវិមានសក្តិភូមិ (Manorialism) ហេតុអ្វីទាហានសេះត្រូវប្រកាន់ខ្ជាប់ក្រមសីលធម៌ Chivalry?",
    "Within medieval feudalism, why were mounted knights expected to follow the code of Chivalry?",
    [
      ["ដើម្បីរក្សាភក្តីភាពចំពោះម្ចាស់ដី កិត្តិយសក្លាហាន និងការពារអ្នកទន់ខ្សោយ", "To uphold loyalty to their lord, courage, and defense of the weak"],
      ["ដើម្បីឈប់ប្រយុទ្ធការពារនគរ", "To refuse military defense"],
      ["ដើម្បីបង្កើតសភាអង់គ្លេស", "To found Parliament"],
      ["ដើម្បីបើកសំពៅទៅម៉ាឡាកា", "To sail to Malacca"],
    ],
    "ក្រម Chivalry កំណត់វិន័យកិត្តិយសសម្រាប់វណ្ណៈប្រយុទ្ធក្នុងសង្គមសក្តិភូមិ។",
    "Chivalry regulated warrior loyalty and honor under decentralized feudal rule.",
  ),
  "les-g8-hist-04": chk(
    "chk-g8h-04",
    "ហេតុអ្វីពាក្យស្លោក «Gold, God, Glory» សង្ខេបកម្លាំងជំរុញនៃការរុករកដីថ្មីរបស់អឺរ៉ុប?",
    "Why does 'Gold, God, Glory' summarize Europe's 15th–16th century Age of Exploration?",
    [
      ["ទ្រព្យគ្រឿងទេស-មាស, ផ្សព្វផ្សាយគ្រិស្តសាសនា និងកិត្តិយសជាតិ-បុគ្គល", "Seeking spice/gold wealth, spreading Christianity, and winning national prestige"],
      ["កសាងមន្ទីរពេទ្យ ១០២ កន្លែង", "Building 102 hospitals"],
      ["ជៀសវាងការជិះទូកសមុទ្រ", "Avoiding ocean voyages"],
      ["អនុវត្តច្បាប់ Bill of Rights", "Enacting Bill of Rights"],
    ],
    "អឺរ៉ុបចង់បានគ្រឿងទេស-មាស ផ្សព្វផ្សាយសាសនា និងប្រជែងមហាអំណាចជាតិ។",
    "Economic spices/gold, missionary zeal, and imperial glory drove sea expeditions.",
  ),
  "les-g8-hist-05": chk(
    "chk-g8h-05",
    "ក្រោយច្បាប់ Bill of Rights ឆ្នាំ ១៦៨៩ តើនរណាជាអ្នកមានសិទ្ធិអនុម័តការដំឡើងពន្ធថ្មីនៅប្រទេសអង់គ្លេស?",
    "After the 1689 Bill of Rights, who held sole authority to approve new taxes in Britain?",
    [
      ["សភាជាតិអង់គ្លេស (Parliament)", "Parliament"],
      ["ព្រះមហាក្សត្រតែម្នាក់គត់", "The King alone"],
      ["បព្វជិតបារាំង", "French clergy"],
      ["ប្រធានាធិបតីអាមេរិក", "The US President"],
    ],
    "គោលការណ៍ស្នូល៖ ស្តេចមិនអាចកេណ្ឌពន្ធឬលើកលែងច្បាប់ដោយគ្មានសភាយល់ព្រមបានឡើយ!",
    "Parliamentary consent for taxation anchored Britain's Constitutional Monarchy.",
  ),
  "les-g8-hist-06": chk(
    "chk-g8h-06",
    "តើជនជាតិអាមេរិកាំងប្រើពាក្យស្លោកនយោបាយអ្វីតវ៉ាប្រឆាំងពន្ធអង់គ្លេសមុនឆ្នាំ ១៧៧៦?",
    "What famous political slogan rallied American colonists against British taxes before 1776?",
    [
      ["«គ្មានការយកពន្ធ ដោយគ្មានតំណាង» (No taxation without representation)", "No taxation without representation"],
      ["«ស្តេចជាម្ចាស់ដីទាំងអស់»", "Kings own all lands"],
      ["«បិទកំពង់ផែសមុទ្រ»", "Close all harbors"],
      ["«ចតុមុខជាទន្លេ ៤»", "Chaktomuk has four rivers"],
    ],
    "អាណានិគម ១៣ គ្មានសមាជិកតំណាងនៅសភាក្រុងឡុងដ៍ទេ ទើបប្រឆាំងពន្ធតែ-ក្រដាសត្រា!",
    "Without elected seats in Westminster, colonists rejected imperial taxes as unjust.",
  ),
  "les-g8-hist-u1-exam": chk(
    "chk-g8h-u1",
    "តើផលិតផលកសិកម្មណាខ្លះមានប្រភពដើមពី **ទ្វីបអាមេរិក** ហើយផ្សព្វផ្សាយមកអឺរ៉ុប-អាស៊ីក្រោយឆ្នាំ ១៤៩២?",
    "Which crops originated in the Americas and spread worldwide after 1492?",
    [
      ["ពោត ដំឡូងបារាំង ដំឡូងមី ប៉េងប៉ោះ និងម្ទេស", "Maize, potatoes, cassava, tomatoes, and chili peppers"],
      ["ស្រូវសាលី និងម្រេចឥណ្ឌា", "Wheat and black pepper"],
      ["សេះ និងគោអឺរ៉ុប", "European horses and cattle"],
      ["ផ្លែប៉ោម និងអូលីវ", "Old World olives"],
    ],
    "ពោត-ដំឡូង-ម្ទេសជាដំណាំអាមេរិកផ្លាស់ប្តូរអាហារពិភពលោកតាម Columbian Exchange!",
    "New World crops boosted calories and reshaped cuisines globally.",
  ),

  // Unit 2: Angkor Empire
  "les-g8-hist-02": chk(
    "chk-g8h-02",
    "តើព្រះមហាក្សត្រខ្មែរអង្គណាជាស្ថាបនិក **ចក្រភពអង្គរ** និងធ្វើពិធីទេវរាជនៅភ្នំគូលែន ឆ្នាំ ៨០២?",
    "Which king founded the Angkor Empire via the 802 CE Devaraja ritual on Phnom Kulen?",
    [
      ["ព្រះបាទជ័យវរ្ម័នទី ២", "King Jayavarman II"],
      ["ព្រះបាទសូរ្យវរ្ម័នទី ២", "Suryavarman II"],
      ["ព្រះបាទពញាយ៉ាត", "Ponhea Yat"],
      ["ព្រះបាទអង្គឌួង", "Ang Duong"],
    ],
    "ព្រះបាទជ័យវរ្ម័នទី ២ បង្រួបបង្រួមចេនឡានិងផ្តាច់ឯករាជ្យពីជ្វាក្នុងឆ្នាំ ៨០២ គ.ស.។",
    "Jayavarman II's 802 CE ceremony initiated six centuries of Angkorian sovereignty.",
  ),
  "les-g8-hist-01": chk(
    "chk-g8h-01",
    "ហេតុអ្វីខ្លោងទ្វារធំនៃប្រាសាទ **អង្គរវត្ត** បែរមុខទៅ **ទិសខាងលិច** ខុសពីប្រាសាទភាគច្រើន?",
    "Why does Angkor Wat's main entrance face West unlike most Angkorian temples?",
    [
      ["ព្រោះប្រាសាទឧទ្ទិសថ្វាយព្រះវិស្ណុ ដែលមានទិសខាងលិចជាទិសប្រចាំព្រះអង្គ", "It was dedicated to Vishnu, whose sacred cardinal direction is the West"],
      ["ព្រោះទន្លេមេគង្គហូរនៅទិសខាងលិចអង្គរ", "Because the Mekong sits directly west"],
      ["ព្រោះប្រាសាទសង់ដោយបារាំង", "Because French engineers chose west"],
      ["ព្រោះជាវត្តឥស្លាម", "Because it faced Mecca"],
    ],
    "សាសនាព្រាហ្មណ៍-វិស្ណុនិយមតម្រូវទិសខាងលិច ហើយថែវអង្គរវត្តដើរប្រទក្សិណច្រាសទិសធម្មតាផង!",
    "Vaishnavite cosmology linked the West to Lord Vishnu.",
  ),
  "les-g8-hist-07": chk(
    "chk-g8h-07",
    "តើសិលាចារឹកតាព្រហ្មសម័យជ័យវរ្ម័នទី ៧ បង្ហាញថាព្រះអង្គកសាង **អរោគ្យសាលា (មន្ទីរពេទ្យ)** ចំនួនប៉ុន្មាន?",
    "How many state hospitals (arogyasala) did Jayavarman VII establish according to the Ta Prohm stele?",
    [
      ["១០២ កន្លែង (និងធម្មសាលា ១២១)", "102 hospitals (and 121 rest houses)"],
      ["៥ កន្លែងប៉ុណ្ណោះ", "Only 5"],
      ["១,០០០ កន្លែងនៅអឺរ៉ុប", "1,000 in Europe"],
      ["សូន្យ (គ្មានមន្ទីរពេទ្យ)", "Zero"],
    ],
    "១០២ មន្ទីរពេទ្យទូទាំងអាណាចក្រផ្តល់ការព្យាបាលឥតគិតថ្លៃដល់ប្រជាជនគ្រប់វណ្ណៈ។",
    "His 102 hospitals treated citizens across every province freely.",
  ),
  "les-g8-hist-u2-exam": chk(
    "chk-g8h-u2",
    "តើគម្ពីរកំណត់ត្រាសម័យអង្គរឆ្នាំ **១២៩៦–១២៩៧** ដែលពណ៌នាផ្សារ និងផ្ទះអ្នកស្រុកអង្គរធំជានិពន្ធរបស់នរណា?",
    "Who wrote the vivid 1296–1297 eyewitness account of markets and daily life in Angkor Thom?",
    [
      ["បេសកជនចិន **ជីវ តាក្វាន់ (Zhou Daguan)**", "Chinese envoy Zhou Daguan"],
      ["ហ្វឺឌីណាន់ ម៉ាហ្សេឡង់", "Ferdinand Magellan"],
      ["ព្រះបាទអង្គឌួង", "King Ang Duong"],
      ["ព្រាហ្មណ៍សិវកៃវល្យ", "Sivakaivalya"],
    ],
    "សៀវភៅ *ប្រពៃណីអ្នកស្រុកចេនឡា* របស់ជីវ តាក្វាន់ជាប្រភពបឋមដ៏មានតម្លៃបំផុតមួយ!",
    "Zhou Daguan stayed a full year in Angkor Thom (1296–1297), recording invaluable social details.",
  ),

  // Unit 3: Post-Angkor Eras
  "les-g8-hist-08": chk(
    "chk-g8h-08",
    "ហេតុអ្វីក្រោយឆ្នាំ ១៤៣១ ព្រះបាទពញាយ៉ាតសម្រេចតាំងរាជធានីនៅ **ចតុមុខ (ភ្នំពេញ)**?",
    "Why did King Ponhea Yat select Chaktomuk (Phnom Penh) in ~1434 after leaving Angkor and Basan?",
    [
      ["ស្ថិតនៅប្រសព្វទន្លេ ៤ ងាយធ្វើពាណិជ្ជកម្មសមុទ្រ-ទន្លេ ឆ្ងាយពីច្រកវាយលុកខាងលិច និងមិនលិចខ្លាំងដូចទួលបាសាន", "Four-river hub for sea trade, safer from western raids, and higher ground than flooded Basan"],
      ["ព្រោះចតុមុខស្ថិតនៅលើកំពូលភ្នំអេវឺរេស្ត", "Because it sits atop Mount Everest"],
      ["ព្រោះចង់ជិតបន្ទាយសៀម", "To be closer to Siamese troops"],
      ["ព្រោះគ្មានទឹកទន្លេ", "Because no rivers ran nearby"],
    ],
    "ទីតាំងយុទ្ធសាស្ត្រទន្លេ ៤ មុខផ្តល់ទាំងសន្តិសុខ និងសេដ្ឋកិច្ចកំពង់ផែអន្តរជាតិ។",
    "The four-river confluence turned Chaktomuk into a resilient maritime-river hub.",
  ),
  "les-g8-hist-09": chk(
    "chk-g8h-09",
    "តើរាជធានី **បន្ទាយលង្វែក** ការពារដោយរបងធម្មជាតិពិសេសអ្វី ហើយបែកបាក់នៅឆ្នាំណា?",
    "What distinctive natural fortification surrounded Longvek, and when did it fall?",
    [
      ["គូទឹក ជញ្ជាំងដី និង **របងឫស្សីក្រាស់** — បែកនៅឆ្នាំ **១៥៩៤**", "Moats, earth ramparts, and dense thorny bamboo thickets — fell in 1594"],
      ["ជញ្ជាំងទឹកកក — បែកនៅឆ្នាំ ៨០២", "Glacier wall — fell 802"],
      ["ប្រាង្គភ្នំសុមេរុ — បែកនៅឆ្នាំ ១៩៥៣", "Stone towers — fell 1953"],
      ["របងលួសអគ្គិសនី — បែកនៅឆ្នាំ ១៨៦៣", "Electric fences — fell 1863"],
    ],
    "ព្រះបាទអង្គចន្ទទី ១ ស្ថាបនាបន្ទាយឫស្សីលង្វែក (១៥២៨); វាបែកនៅឆ្នាំ ១៥៩៤។",
    "Thorny bamboo shielded Longvek effectively from 1528 until 1594.",
  ),
  "les-g8-hist-10": chk(
    "chk-g8h-10",
    "នៅសម័យឧដុង្គ តើព្រះរាជាអង្គណាចុះហត្ថលេខា **សន្ធិសញ្ញាអាណាព្យាបាលបារាំង (១១ សីហា ១៨៦៣)**?",
    "Who signed the August 11, 1863 French Protectorate treaty in Oudong?",
    [
      ["ព្រះបាទនរោត្តម (Preah Bat Norodom)", "King Norodom"],
      ["ព្រះបាទជ័យវរ្ម័នទី ៧", "Jayavarman VII"],
      ["ព្រះបាទពញាយ៉ាត", "Ponhea Yat"],
      ["ព្រះបាទអ៊ូថង", "King U Thong"],
    ],
    "ព្រះបាទអង្គឌួងផ្តួចផ្តើមទំនាក់ទំនង ហើយព្រះបាទនរោត្តមឡើងគ្រងរាជ្យចុះហត្ថលេខាឆ្នាំ ១៨៦៣។",
    "King Norodom signed the treaty at Oudong before moving the court to Phnom Penh in 1866.",
  ),
  "les-g8-hist-u3-exam": chk(
    "chk-g8h-u3",
    "តើព្រះបាទនរោត្តមផ្លាស់រាជធានីពីឧដុង្គមកក្រុង **ភ្នំពេញ** ជាអចិន្ត្រៃយ៍នៅឆ្នាំណា?",
    "In what year did King Norodom permanently move the capital from Oudong to Phnom Penh?",
    [
      ["ឆ្នាំ ១៨៦៦", "1866 CE"],
      ["ឆ្នាំ ១៤៣១", "1431 CE"],
      ["ឆ្នាំ ១៥៩៤", "1594 CE"],
      ["ឆ្នាំ ១១១៣", "1113 CE"],
    ],
    "៣ ឆ្នាំក្រោយសន្ធិសញ្ញា ១៨៦៣ ព្រះរាជវាំងត្រូវបានស្ថាបនានៅភ្នំពេញឆ្នាំ ១៨៦៦។",
    "Phnom Penh has been Cambodia's permanent capital since 1866.",
  ),

  // Unit 4: Regional History
  "les-g8-hist-11": chk(
    "chk-g8h-11",
    "តើរាជវង្សណានៃរដ្ឋ **ដាយវៀត** បានទទួលជ័យជម្នះទប់ស្កាត់កងទ័ពឈ្លានពានម៉ុងហ្គោលទាំង ៣ លើកនៅសតវត្សទី ១៣?",
    "Which Dai Viet dynasty repelled all three Mongol invasions in the 13th century?",
    [
      ["រាជវង្សត្រាន់ (Tran Dynasty — Tran Hung Dao)", "Tran Dynasty (led by General Tran Hung Dao)"],
      ["នគរចម្ប៉ា", "Champa"],
      ["នគរឡានសាង", "Lan Xang"],
      ["ស៊ុលតង់ម៉ាឡាកា", "Malacca"],
    ],
    "យុទ្ធសាស្ត្រទន្លេបាច់ដាំងរបស់ Tran Hung Dao រាជវង្សត្រាន់កម្ចាត់នាវាចម្បាំងម៉ុងហ្គោល!",
    "The Tran dynasty won historic defense victories against Kublai Khan's forces.",
  ),
  "les-g8-hist-12": chk(
    "chk-g8h-12",
    "តើនគរឡាវដំបូង **ឡានសាង (១៣៥៣)** ទទួលព្រះពុទ្ធសាសនាថេរវាទ និងព្រះពុទ្ធបដិមាព្រះបាងតាមរយៈទំនាក់ទំនងជាមួយនគរណា?",
    "From which neighboring kingdom did Fa Ngum bring Theravada Buddhism and the Phra Bang statue when founding Lan Xang in 1353?",
    [
      ["ចក្រភពអង្គរ (កម្ពុជា)", "The Angkor Empire (Cambodia)"],
      ["បារាំង", "France"],
      ["ម៉ុងហ្គោល", "Mongolia"],
      ["អេស្ប៉ាញ", "Spain"],
    ],
    "ព្រះបាទហ្វាង៉ុមរស់នៅរាជវាំងអង្គរ និងរៀបអភិសេកព្រះនាងខ្មែរកែវកេងយ៉ាមុនស្ថាបនាឡានសាង។",
    "Angkorian court support and monks helped anchor Theravada traditions in Lan Xang.",
  ),
  "les-g8-hist-13": chk(
    "chk-g8h-13",
    "នៅឆ្នាំ **១៥១១** តើមហាអំណាចអឺរ៉ុបមួយណាបានវាយកាន់កាប់កំពង់ផែគ្រឿងទេស **ម៉ាឡាកា** ជាលើកដំបូង?",
    "Which European maritime power captured the spice port of Malacca in 1511?",
    [
      ["ព័រទុយហ្គាល់ (Portugal)", "Portugal (Alfonso de Albuquerque)"],
      ["បារាំង", "France"],
      ["អាមេរិក", "United States"],
      ["រុស្ស៊ី", "Russia"],
    ],
    "ព័រទុយហ្គាល់គ្រប់គ្រងម៉ាឡាកាពី ១៥១១ រហូតដល់ហូឡង់វាយដណ្តើមឆ្នាំ ១៦៤១។",
    "Albuquerque seized Malacca for Portugal in 1511 before Dutch takeover in 1641.",
  ),
  "les-g8-hist-13-p1": chk(
    "chk-g8h-13p1",
    "ប្រសិនបើមានឯកសារ ២៖ សិលាចារឹកបុរាណឆ្នាំ ១០៥២ និងសៀវភៅសិក្សាឆ្នាំ ២០២៤ តើមួយណាជា **ប្រភពទុតិយភូមិ (Secondary Source)**?",
    "Between a 1052 stone stele and a 2024 textbook, which is a Secondary Historical Source?",
    [
      ["សៀវភៅសិក្សាឆ្នាំ ២០២៤ (ព្រោះសរសេរវិភាគឡើងវិញក្រោយសម័យកាល)", "The 2024 textbook (written later analyzing primary evidence)"],
      ["សិលាចារឹកឆ្នាំ ១០៥២", "The 1052 stone stele"],
      ["ទាំងពីរជាប្រភពបឋម", "Both are primary sources"],
      ["គ្មានមួយណាជាប្រភពទេ", "Neither is a historical source"],
    ],
    "សៀវភៅសិក្សាសរសេរក្រោយព្រឹត្តិការណ៍ដោយផ្អែកលើការស្រាវជ្រាវសិលាចារឹក = Secondary Source!",
    "Modern textbooks interpret primary steles and artifacts, making them secondary sources.",
  ),
  "les-g8-hist-u4-exam": chk(
    "chk-g8h-u4",
    "តើគោលឆ្នាំប្រវត្តិសាស្ត្រ ៣ ណាដែលត្រូវលំដាប់ត្រឹមត្រូវបំផុត៖ **អង្គរ**, **លង្វែកបែក**, និង **សន្ធិសញ្ញាឧដុង្គ**?",
    "Which triad correctly orders Angkor's founding, Longvek's fall, and Oudong's protectorate treaty?",
    [
      ["៨០២ → ១៥៩៤ → ១៨៦៣", "802 → 1594 → 1863"],
      ["១៥៩៤ → ៨០២ → ១៨៦៣", "1594 → 802 → 1863"],
      ["១៤៣១ → ៨០២ → ១៧៨៩", "1431 → 802 → 1789"],
      ["៨០២ → ១៨៦៣ → ១១១៣", "802 → 1863 → 1113"],
    ],
    "៨០២ (កំណើតអង្គរ) → ១៥៩៤ (បែកលង្វែក) → ១៨៦៣ (សន្ធិសញ្ញាបារាំង)!",
    "802 CE → 1594 CE → 1863 CE spans Cambodia's Grade 8 arc cleanly.",
  ),
};

export const G8_HISTORY_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1
  "les-g8-hist-03": [
    ex(
      "ex-g8h03-1",
      "លំហាត់វិភាគ៖ ទំនាក់ទំនងសក្តិភូមិ",
      "Feudal Obligation Mapping",
      "ម្ចាស់ដីអភិជនម្នាក់ប្រគល់ដីមួយចំណែក (Fief) ឱ្យទាហានសេះ (Knight)។ តើអ្វីជាកាតព្វកិច្ចចម្បងរបស់ទាហានសេះត្រឡប់មកវិញ?",
      "A medieval lord grants a land fief to a vassal knight. What primary obligation does the knight owe back?",
      "\\text{Fief} \\leftrightarrow \\text{Loyalty}",
      [
        ["ភក្តីភាពនិងសេវាយោធាប្រយុទ្ធការពារដីធ្លីម្ចាស់ដី", "Sworn loyalty and armed military defense when called"],
        ["ការបង់ពន្ធអាមេរិកឆ្នាំ ១៧៧៦", "Paying 1776 American stamp taxes"],
        ["ការបើកសំពៅទៅឥណ្ឌា", "Piloting ships to India"],
        ["ការជីកបារាយណ៍អង្គរ", "Excavating Angkor barays"],
      ],
      "**ជំហានទី ១៖** សង្គមសក្តិភូមិអឺរ៉ុបពឹងលើកិច្ចសន្យាផ្ទាល់មាត់៖ **ទទួលដី (Fief) ↔ ផ្តល់សេវាទ័ពការពារ**!",
      "Feudal vassalage traded land income (fief) for loyal mounted military service.",
      "កសិទាស (Serfs) ភ្ជួរដីចិញ្ចឹមទាហានសេះ ចំណែកទាហានសេះការពារវិមាននិងកសិទាស។",
    ),
  ],
  "les-g8-hist-04": [
    ex(
      "ex-g8h04-1",
      "លំហាត់៖ ផ្គូផ្គងអ្នកនាំផ្លូវសមុទ្រ ៣ រូប",
      "Navigator Matching Drill",
      "អ្នករុករកណាម្នាក់បើកសំពៅព័ទ្ធជ្រោយអាហ្វ្រិកខាងត្បូង (Cape of Good Hope) ទៅដល់ឥណ្ឌាមុនគេនៅឆ្នាំ ១៤៩៨?",
      "Match the 1498 explorer who sailed around Africa directly to Calicut, India:",
      "\\text{Europe} \\to \\text{Cape} \\to \\text{India (1498)}",
      [
        ["Vasco da Gama (ព័រទុយហ្គាល់)", "Vasco da Gama (Portugal)"],
        ["Christopher Columbus", "Christopher Columbus (Caribbean 1492)"],
        ["Ferdinand Magellan", "Ferdinand Magellan (1519 Pacific)"],
        ["Oliver Cromwell", "Oliver Cromwell (England)"],
      ],
      "**ជំហានទី ១៖** Columbus ទៅលិច (១៤៩២ អាមេរិក), **Da Gama** ទៅត្បូង-កើតព័ទ្ធអាហ្វ្រិក (១៤៩៨ ឥណ្ឌា), Magellan វិលជុំផែនដី (១៥១៩)!",
      "Da Gama opened Portugal's direct African-route spice corridor to India in 1498.",
      "ជោគជ័យនេះធ្វើឱ្យព័រទុយហ្គាល់បន្តដំណើរមកដណ្តើមម៉ាឡាកាក្នុងឆ្នាំ ១៥១១!",
    ),
  ],
  "les-g8-hist-05": [
    ex(
      "ex-g8h05-1",
      "លំហាត់៖ កម្រិតអំណាចរាជានិយមអង់គ្លេស",
      "1689 Constitutional Shift Drill",
      "មុនឆ្នាំ ១៦៤២ ស្តេចអង់គ្លេសអះអាងសិទ្ធិដាក់ពន្ធដោយផ្ទាល់។ តើច្បាប់អ្វីនៅឆ្នាំ ១៦៨៩ បញ្ឈប់អំណាចផ្តាច់មុខនោះជាស្ថាពរ?",
      "Which 1689 English statute permanently barred monarchs from taxing or suspending laws without Parliament?",
      "1689\\text{ Parliamentary Supremacy}",
      [
        ["សេចក្តីប្រកាសសិទ្ធិអង់គ្លេស (English Bill of Rights 1689)", "The 1689 English Bill of Rights"],
        ["សន្ធិសញ្ញាអាណាព្យាបាល ១៨៦៣", "The 1863 Protectorate Treaty"],
        ["សិលាចារឹកស្តុកកក់ធំ", "Sdok Kak Thom stele"],
        ["ច្បាប់សក្តិភូមិ Fief", "Feudal Fief charter"],
      ],
      "**ជំហានទី ១៖** Bill of Rights (១៦៨៩) ក្រោយបដិវត្តន៍រុងរឿង ១៦៨៨ ចែងថាស្តេចត្រូវគោរពច្បាប់សភាជាតិ!",
      "The 1689 Bill of Rights legally cemented Parliamentary supremacy over the Crown.",
      "អង់គ្លេសក្លាយជារបបរាជានិយមអាស្រ័យរដ្ឋធម្មនុញ្ញដំបូងគេបង្អស់ក្នុងពិភពលោក។",
    ),
  ],
  "les-g8-hist-06": [
    ex(
      "ex-g8h06-1",
      "លំហាត់៖ គម្លាតឆ្នាំបដិវត្តន៍ទាំង ៣",
      "Atlantic Revolution Span Drill",
      "បើបដិវត្តន៍អង់គ្លេសបញ្ចប់ដោយ Bill of Rights ឆ្នាំ ១៦៨៩, អាមេរិកឯករាជ្យ ១៧៧៦ និងបារាំង ១៧៨៩ តើបារាំងផ្ទុះបដិវត្តន៍ក្រោយអាមេរិកប៉ុន្មានឆ្នាំ?",
      "How many years elapsed between American Independence (1776) and the French Revolution (1789)?",
      "1789 - 1776",
      [
        ["១៣ ឆ្នាំក្រោយ (1789 − 1776 = 13)", "13 years later"],
        ["១០០ ឆ្នាំក្រោយ", "100 years later"],
        ["១៣ ឆ្នាំមុន", "13 years earlier"],
        ["៥ ឆ្នាំក្រោយ", "5 years later"],
      ],
      "**ជំហានទី ១៖** $1789 - 1776 = 13$ ឆ្នាំ។\n**ជំហានទី ២៖** បំណុលសង្គ្រាមដែលបារាំងជួយអាមេរិកឆ្នាំ ១៧៧៨–១៧៨៣ ក៏ជាមូលហេតុជំរុញវិបត្តិឆ្នាំ ១៧៨៩ ដែរ!",
      "1789 − 1776 = 13 years; French aid to the US directly deepened France's debt crisis.",
      "ប្រវត្តិសាស្ត្រពិភពលោកតភ្ជាប់គ្នាជាខ្សែសង្វាក់ហេតុផលយ៉ាងជិតស្និទ្ធ។",
    ),
  ],
  "les-g8-hist-u1-exam": [
    ex(
      "ex-g8hu1-1",
      "វិញ្ញាសាជំពូក ១៖ កំណត់វណ្ណៈបដិវត្តន៍",
      "Estates & Bourgeoisie Review",
      "នៅប្រទេសបារាំងឆ្នាំ ១៧៨៩ តើក្រុមប្រជាពលរដ្ឋ ៩៨% (កសិករ កម្មករ និងគហបតីទីក្រុង) ដែលរែកពន្ធធ្ងន់តែគ្មានអំណាចស្ថិតក្នុងវណ្ណៈទីប៉ុន្មាន?",
      "In 1789 pre-revolutionary France, which Estate comprised 98% of citizens yet carried the heavy tax load?",
      "\\text{Three Estates (France 1789)}",
      [
        ["វណ្ណៈទី ៣ (The Third Estate)", "The Third Estate"],
        ["វណ្ណៈទី ១ (បព្វជិត)", "First Estate (Clergy)"],
        ["វណ្ណៈទី ២ (អភិជន)", "Second Estate (Nobles)"],
        ["ក្រុមទាហានសេះអង់គ្លេស", "English knights"],
      ],
      "**ជំហានទី ១៖** វណ្ណៈទី ១ (បព្វជិត ~0.5%) + ទី ២ (អភិជន ~1.5%) តែងបោះឆ្នោតរួមគ្នា 2 ទល់ 1 ឈ្នះ **វណ្ណៈទី ៣ (៩៨%)** ទើបវណ្ណៈទី ៣ បង្កើតសភាជាតិដោយខ្លួនឯង!",
      "Although 98% of France, the Third Estate was routinely outvoted 2-to-1 by the privileged First and Second Estates.",
      "វិបត្តិបោះឆ្នោត Estates-General ខែឧសភា ១៧៨៩ បានផ្ទុះឡើងជាបដិវត្តន៍ខែកក្កដា។",
    ),
  ],

  // Unit 2
  "les-g8-hist-02": [
    ex(
      "ex-g8h02-1",
      "លំហាត់៖ ចាប់ឆ្នាំ ៨០២ និងសិលាចារឹក",
      "802 CE Source Verification",
      "សិលាចារឹកស្តុកកក់ធំ (គ.ស. ១០៥២) កត់ត្រាព្រឹត្តិការណ៍ភ្នំគូលែនឆ្នាំ ៨០២ គ.ស.។ តើចន្លោះពេលពីពិធី ៨០២ ដល់សិលាចារឹក ១០៥២ ស្មើប៉ុន្មានឆ្នាំ?",
      "How many years after Jayavarman II's 802 CE Kulen ritual was the Sdok Kak Thom stele carved in 1052 CE?",
      "1052 - 802",
      [
        ["២៥០ ឆ្នាំ", "250 years"],
        ["១០០ ឆ្នាំ", "100 years"],
        ["៦២៩ ឆ្នាំ", "629 years"],
        ["៥០ ឆ្នាំ", "50 years"],
      ],
      "**ជំហានទី ១៖** $1052 - 802 = 250$ ឆ្នាំ (ប្រវត្តិសាស្ត្រ ២ សតវត្សកន្លះនៃវង្សព្រាហ្មណ៍សិវកៃវល្យបម្រើរាជវាំងអង្គរ)!",
      "1052 − 802 = 250 years documented cleanly in the Sdok Kak Thom priestly family chronicle.",
      "កំណត់ត្រា ២៥០ ឆ្នាំនេះជាឯកសារកាលប្បវត្តិដ៏សំខាន់បំផុតនៃប្រវត្តិសាស្ត្រអង្គរ។",
    ),
  ],
  "les-g8-hist-01": [
    ex(
      "ex-g8h01-1",
      "លំហាត់៖ អាននិមិត្តសញ្ញាអង្គរវត្ត",
      "Angkor Wat Engineering & Symbolism",
      "ហេតុអ្វីវិស្វករខ្មែរជីក **គូទឹកទទឹង ២០០ ម៉ែត្រ** ព័ទ្ធជុំវិញប្រាសាទអង្គរវត្ត និងចាក់ខ្សាច់ណែននៅខាងក្រោមគ្រឹះ?",
      "Engineering check: besides cosmology, why did builders surround Angkor Wat with a wide 200 m moat above sandy soil?",
      "\\text{Constant Groundwater} \\Rightarrow \\text{Stable Foundations}",
      [
        ["រក្សាកម្រិតទឹកក្រោមដីឱ្យស្មើគ្នារវាងរដូវវស្សា-ប្រាំង ទប់ដីខ្សាច់កុំឱ្យរង្គើឬស្រុតកំពូលប្រាង្គ", "Maintains steady subsurface water levels across wet/dry seasons so sandy foundations never settle unevenly"],
        ["ដើម្បីដាំផ្កាឈូកលក់", "Solely for lotus farming"],
        ["ដើម្បីទាញភ្លើងអគ្គិសនី", "For electric power plants"],
        ["ដើម្បីរក្សាទឹកកកប៉ូល", "To store polar ice"],
      ],
      "**ជំហានទី ១៖** កំពូលប្រាង្គកណ្តាលអង្គរវត្តខ្ពស់ ៦៥ ម៉ែត្រ ទម្ងន់រាប់លានតោន! ខ្សាច់សើមថេរមិនរីក-មិនរួញ គាំទ្រថ្មបាយក្រៀមបានជាង ៩០០ ឆ្នាំ!",
      "Saturated sand supports immense temple loads cleanly as long as groundwater stays constant.",
      "នេះជាស្នាដៃវិស្វកម្មសំណង់បុរាណដ៏អស្ចារ្យរបស់ខ្មែរ!",
    ),
  ],
  "les-g8-hist-07": [
    ex(
      "ex-g8h07-1",
      "លំហាត់៖ សាធារណការសម័យជ័យវរ្ម័នទី ៧",
      "Jayavarman VII Welfare Inventory",
      "ប្រសិនបើព្រះបាទជ័យវរ្ម័នទី ៧ កសាង **មន្ទីរពេទ្យ ១០២** និង **ធម្មសាលា ១២១** តើសំណង់សាធារណៈបម្រើរាស្ត្រសរុបទាំង ២ មានប៉ុន្មានកន្លែង?",
      "Jayavarman VII constructed 102 public hospitals and 121 road rest houses. How many public welfare stations totaled across the empire?",
      "102 + 121",
      [
        ["២២៣ កន្លែង", "223 public welfare stations"],
        ["១០២ កន្លែង", "102"],
        ["២១ កន្លែង", "21"],
        ["៥០០ កន្លែង", "500"],
      ],
      "**ជំហានទី ១៖** $102 + 121 = 223$ កន្លែង — រួមបញ្ចូលទាំងស្ពានថ្ម (ដូចស្ពានកំពង់ក្តី) និងផ្លូវថ្នល់រាប់ពាន់គីឡូម៉ែត្រ!",
      "102 arogyasala hospitals + 121 dharmasala rest houses = 223 public service stations!",
      "ប្រព័ន្ធសុខាភិបាលនិងដំណើរការជាតិសម័យជ័យវរ្ម័នទី ៧ ឈានមុខគេក្នុងសតវត្សទី ១២–១៣។",
    ),
  ],
  "les-g8-hist-u2-exam": [
    ex(
      "ex-g8hu2-1",
      "វិញ្ញាសាជំពូក ២ (ក)៖ គណនាអាយុកាលអាណាចក្រអង្គរ",
      "Duration of Angkor Empire",
      "ប្រសិនបើសម័យអង្គរចាប់ផ្តើមពីពិធីទេវរាជឆ្នាំ **៨០២ គ.ស.** ដល់ឆ្នាំផ្លាស់រាជធានី **១៤៣១ គ.ស.** តើចក្រភពអង្គរមានអាយុកាលប៉ុន្មានឆ្នាំ?",
      "Calculate the total span of the Angkor Empire from 802 CE to the 1431 abandonment:",
      "1431 - 802",
      [
        ["៦២៩ ឆ្នាំ (ជាង ៦ សតវត្ស!)", "629 years (over 6 centuries)"],
        ["៣៥០ ឆ្នាំ", "350 years"],
        ["១០០ ឆ្នាំ", "100 years"],
        ["១,២០០ ឆ្នាំ", "1,200 years"],
      ],
      "**ជំហានទី ១៖** $1431 - 802 = 629$ ឆ្នាំ — ជាមហាអាណាចក្ររុងរឿងបំផុតមួយក្នុងប្រវត្តិសាស្ត្រអាស៊ីអាគ្នេយ៍!",
      "1431 − 802 = 629 continuous years of classical Angkor civilization.",
      "អរិយធម៌អង្គរនៅតែជាបេះដូងនៃអត្តសញ្ញាណនិងវប្បធម៌ជាតិខ្មែរ។",
    ),
  ],

  // Unit 3
  "les-g8-hist-08": [
    ex(
      "ex-g8h08-1",
      "លំហាត់៖ កាលប្បវត្តិដូនពេញ និងពញាយ៉ាត",
      "Phnom Penh Origin vs Capital Move",
      "តាមពង្សាវតារ ដូនពេញសាងសង់វត្តភ្នំឆ្នាំ **១៣៧២**, ហើយព្រះបាទពញាយ៉ាតមកតាំងរាជធានីចតុមុខឆ្នាំ **១៤៣៤**។ តើវត្តភ្នំកសាងមុនពេលក្លាយជារាជធានីប៉ុន្មានឆ្នាំ?",
      "Tradition dates Lady Penh's hill stupa to 1372 CE and Ponhea Yat's capital move to Chaktomuk to 1434 CE. How many years intervened?",
      "1434 - 1372",
      [
        ["៦២ ឆ្នាំ", "62 years"],
        ["១០ ឆ្នាំ", "10 years"],
        ["២០០ ឆ្នាំ", "200 years"],
        ["២ ឆ្នាំ", "2 years"],
      ],
      "**ជំហានទី ១៖** $1434 - 1372 = 62$ ឆ្នាំ។ ព្រះបាទពញាយ៉ាតបានពង្រីកភ្នំដូនពេញនិងរៀបចំទីក្រុងចតុមុខកាន់តែធំទូលាយ!",
      "1434 − 1372 = 62 years separated Wat Phnom's founding shrine and Ponhea Yat's royal capital.",
      "ឈ្មោះ «ភ្នំពេញ» រំឭកដល់ទួលវត្តភ្នំដូនពេញតាំងពីដើមសម័យចតុមុខ!",
    ),
  ],
  "les-g8-hist-09": [
    ex(
      "ex-g8h09-1",
      "លំហាត់៖ រយៈពេលបន្ទាយលង្វែក",
      "Longvek Citadel Lifespan Drill",
      "បន្ទាយលង្វែកសាងសង់ឡើងប្រមាណឆ្នាំ **១៥២៨** ដោយព្រះបាទអង្គចន្ទទី ១ ហើយបែកបាក់នៅឆ្នាំ **១៥៩៤**។ តើលង្វែកជារាជធានីការពារបានប្រហែលប៉ុន្មានឆ្នាំ?",
      "Fortified around 1528 by Ang Chan I and captured in 1594, roughly how long did Longvek stand as capital?",
      "1594 - 1528",
      [
        ["៦៦ ឆ្នាំ", "66 years"],
        ["៦០០ ឆ្នាំ", "600 years"],
        ["៥ ឆ្នាំ", "5 years"],
        ["២៥០ ឆ្នាំ", "250 years"],
      ],
      "**ជំហានទី ១៖** $1594 - 1528 = 66$ ឆ្នាំ — ៦៦ ឆ្នាំដ៏មានសារៈសំខាន់ក្នុងការស្តារពុទ្ធសាសនានិងវិសាលភាពខ្មែរក្រោយអង្គរ!",
      "1594 − 1528 = 66 years of pivotal political and cultural resurgence.",
      "ការរស់រានរបស់លង្វែកបង្ហាញពីភាពធន់របស់ខ្មែរទោះធ្លាប់ចាកចោលអង្គរក្តី។",
    ),
  ],
  "les-g8-hist-10": [
    ex(
      "ex-g8h10-1",
      "លំហាត់៖ សម័យឧដុង្គរហូតដល់ឯករាជ្យ ១៩៥៣",
      "Oudong & 1863–1953 Timeline",
      "បើសន្ធិសញ្ញាអាណាព្យាបាលបារាំងចុះថ្ងៃ **១១ សីហា ១៨៦៣** ហើយកម្ពុជាទទួលឯករាជ្យពេញលេញថ្ងៃ **៩ វិច្ឆិកា ១៩៥៣** តើអាណាព្យាបាលបារាំងមានរយៈពេលប៉ុន្មានឆ្នាំ?",
      "How many years lasted between the August 11, 1863 Protectorate Treaty and Cambodia's Independence on November 9, 1953?",
      "1953 - 1863",
      [
        ["៩០ ឆ្នាំ", "90 years"],
        ["៥០ ឆ្នាំ", "50 years"],
        ["១២០ ឆ្នាំ", "120 years"],
        ["២៥ ឆ្នាំ", "25 years"],
      ],
      "**ជំហានទី ១៖** $1953 - 1863 = 90$ ឆ្នាំគត់ (៩០ ឆ្នាំក្រោមអាណាព្យាបាលបារាំង មុនឯករាជ្យជាតិឆ្នាំ ១៩៥៣)!",
      "1953 − 1863 = 90 years.",
      "ចំណេះដឹងឆ្នាំ ១៨៦៣ → ១៩៥៣ តភ្ជាប់ប្រវត្តិសាស្ត្រថ្នាក់ទី ៨ ទៅថ្នាក់ទី ៩ ដោយផ្ទាល់!",
    ),
  ],
  "les-g8-hist-u3-exam": [
    ex(
      "ex-g8hu3-1",
      "វិញ្ញាសាជំពូក ២ (ខ)៖ ចន្លោះពេលពី ១៤៣៤ ដល់ ១៨៦៦",
      "Post-Angkor Capital Span Calc",
      "គណនាចំនួនឆ្នាំសរុបចាប់ពីព្រះបាទពញាយ៉ាតមកតាំងនៅចតុមុខ (**១៤៣៤**) រហូតដល់ព្រះបាទនរោត្តមត្រឡប់មកភ្នំពេញអចិន្ត្រៃយ៍ (**១៨៦៦**)៖",
      "How many years spanned Cambodia's post-Angkor period between Ponhea Yat's 1434 move and Norodom's permanent 1866 return to Phnom Penh?",
      "1866 - 1434",
      [
        ["៤៣២ ឆ្នាំ", "432 years"],
        ["៩០ ឆ្នាំ", "90 years"],
        ["២៤៨ ឆ្នាំ", "248 years"],
        ["១៥០ ឆ្នាំ", "150 years"],
      ],
      "**ជំហានទី ១៖** $1866 - 1434 = 432$ ឆ្នាំឆ្លងកាត់សម័យចតុមុខ លង្វែក និងឧដុង្គ!",
      "1866 − 1434 = 432 years spanning Chaktomuk, Longvek, and Oudong eras.",
      "ក្នុងរយៈពេល ៤៣២ ឆ្នាំនេះ ភាសាខ្មែរ អក្សរសាស្ត្រ និងព្រះពុទ្ធសាសនាត្រូវបានថែរក្សាគង់វង្សរហូតមក។",
    ),
  ],

  // Unit 4
  "les-g8-hist-11": [
    ex(
      "ex-g8h11-1",
      "លំហាត់៖ កំណត់អរិយធម៌តាមប្រាសាទនិងអក្សរ",
      "Champa vs Dai Viet Diagnostic",
      "អ្នកបុរាណវិទូរកឃើញប្រាសាទឥដ្ឋបុរាណនៅឆ្នេរវៀតណាមកណ្តាល មានចម្លាក់ព្រះសិវៈ និងសិលាចារឹកភាសាសំស្ក្រឹត-អូស្ត្រូណេស៊ី។ តើជារបស់រដ្ឋណា?",
      "Archaeologists uncover an ancient red-brick Shiva temple in central coastal Vietnam with Sanskrit-Austronesian inscriptions. Identify the kingdom:",
      "\\text{Central Coast + Brick + Sanskrit}",
      [
        ["រដ្ឋចម្ប៉ា (Champa)", "Kingdom of Champa"],
        ["រដ្ឋដាយវៀតខុងជឺ", "Confucian Dai Viet"],
        ["ស៊ុលតង់ម៉ាឡាកាឥស្លាម", "Islamic Malacca"],
        ["សហរដ្ឋអាមេរិក", "United States"],
      ],
      "**ជំហានទី ១៖** ឆ្នេរកណ្តាល + ប្រាសាទឥដ្ឋ (មីសឺន/ពោធិនគរ) + ព្រះសិវៈ-សំស្ក្រឹត = **រដ្ឋចម្ប៉ា** (ខុសពីដាយវៀតខាងជើងដែលប្រើអក្សរចិន-ខុងជឺ)!",
      "Central coast brick Shiva temples and Sanskrit-Cham steles identify Champa unmistakably.",
      "ភស្តុតាងបុរាណវិទ្យាជួយញែកឥទ្ធិពលវប្បធម៌ចម្ប៉ានិងដាយវៀតបានច្បាស់លាស់។",
    ),
  ],
  "les-g8-hist-12": [
    ex(
      "ex-g8h12-1",
      "លំហាត់៖ រយៈពេលអាណាចក្រអយុធ្យា",
      "Ayutthaya Lifespan Drill",
      "រដ្ឋអយុធ្យាកកើតនៅឆ្នាំ **១៣៥១** ហើយត្រូវដួលរលំក្រោមទ័ពភូមានៅឆ្នាំ **១៧៦៧**។ តើអយុធ្យាស្ថិតស្ថេរបានប៉ុន្មានឆ្នាំ?",
      "Calculate how many years the Kingdom of Ayutthaya existed from 1351 to 1767:",
      "1767 - 1351",
      [
        ["៤១៦ ឆ្នាំ", "416 years"],
        ["៣៥០ ឆ្នាំ", "350 years"],
        ["៦២៩ ឆ្នាំ", "629 years"],
        ["២០០ ឆ្នាំ", "200 years"],
      ],
      "**ជំហានទី ១៖** $1767 - 1351 = 416$ ឆ្នាំ (ជាង ៤ សតវត្សមុនរាជធានីធនបុរី-បាងកក)!",
      "1767 − 1351 = 416 years.",
      "រាជធានីបុរាណអយុធ្យាបច្ចុប្បន្នជាឧទ្យានប្រវត្តិសាស្ត្របេតិកភណ្ឌពិភពលោក UNESCO នៅថៃ។",
    ),
  ],
  "les-g8-hist-13": [
    ex(
      "ex-g8h13-1",
      "លំហាត់៖ វាយតម្លៃឥទ្ធិពលម៉ាឡាកា",
      "Malacca Commercial Entrepot Drill",
      "ហេតុអ្វីទោះម៉ាឡាកាមិនមានវាលស្រែធំដុំក៏ដោយ ក៏ក្លាយជារាជាណាចក្រស្តុកស្តម្ភបំផុតក្នុងសតវត្សទី ១៥?",
      "How did the Malacca Sultanate become Southeast Asia's richest 15th-century kingdom despite limited rice farmland?",
      "\\text{Strait Choke Point} + \\text{Monsoon Harbor}",
      [
        ["ប្រមូលពន្ធនិងជាកំពង់ផែដោះដូរទំនិញរវាងខ្យល់មូសុងឥណ្ឌា (ក្រណាត់-អារ៉ាប់) និងចិន-ម៉ាលូគូ (សូត្រ-គ្រឿងទេស)", "Collected harbor tolls as the safe monsoon turnaround entrepot exchanging Indian textiles for Chinese silk & Maluku spices"],
        ["ជីកប្រឡាយទឹកនៅភ្នំហិម៉ាឡៃ", "Built Himalayan rice terraces"],
        ["លក់បន្ទះសូឡាអគ្គិសនី", "Exported solar panels"],
        ["ធ្វើស្រែស្រូវលើមហាសមុទ្រប៉ាស៊ីហ្វិក", "Grew paddy in ocean waves"],
      ],
      "**ជំហានទី ១៖** ខ្យល់មូសុងនិរតីនាំសំពៅឥណ្ឌា-អារ៉ាប់មកម៉ាឡាកា; ខ្យល់មូសុងឦសាននាំសំពៅចិនមកជួបគ្នាត្រង់ម៉ាឡាកា → ប្រាក់ពន្ធនិងសេវាកម្មដ៏មហាសាល!",
      "Alternating monsoons forced Indian Ocean and China Sea merchants to meet and trade at Malacca.",
      "ម៉ាឡាកានាំចូលស្បៀងអាហារពីជ្វានិងសៀមជាថ្នូរនឹងប្រាក់ចំណេញកំពង់ផែអន្តរជាតិ។",
    ),
  ],
  "les-g8-hist-13-p1": [
    ex(
      "ex-g8h13p1-1",
      "លំហាត់៖ តារាងប្រៀបធៀបសតវត្សទី ១៦",
      "16th-Century Synchronicity Drill",
      "ចំណុចប្រសព្វប្រវត្តិសាស្ត្រ៖ ក្នុងសតវត្សទី ១៦ (១៥០១–១៦០០) តើព្រឹត្តិការណ៍ណា ៣ កើតឡើងក្នុងសតវត្សតែមួយនេះ?",
      "Which three events all took place within the 16th century (1501–1600)?",
      "1501 \\le \\text{Year} \\le 1600",
      [
        ["ព័រទុយហ្គាល់យកម៉ាឡាកា (១៥១១), Magellan វិលជុំផែនដី (១៥១៩), លង្វែកខ្មែរ (១៥២៨–១៥៩៤)", "Portugal takes Malacca (1511), Magellan (1519–22), Longvek era (1528–1594)"],
        ["៨០២ គូលែន, ១៤៩២ Columbus, ១៧៨៩ Bastille", "802 Kulen, 1492 Columbus, 1789 Bastille"],
        ["១៦៨៩ Bill of Rights, ១៧៧៦ US, ១៨៦៣ Oudong", "1689 Bill, 1776 US, 1863 Oudong"],
        ["១១១៣ អង្គរវត្ត, ១៣៥១ អយុធ្យា, ១៤៣១ ចាកចោលអង្គរ", "1113 Angkor Wat, 1351 Ayutthaya, 1431"],
      ],
      "**ជំហានទី ១៖** សតវត្សទី ១៦ = ឆ្នាំ `15xx` ⇒ **១៥១១** (ម៉ាឡាកា), **១៥១៩** (Magellan), **១៥២៨–១៥៩៤** (លង្វែក) សុទ្ធតែរួមសតវត្សគ្នា!",
      "All three fall cleanly within 1501–1600: Portugal in Malacca, Magellan, and Cambodia's Longvek era!",
      "ហេតុនេះទើបឈ្មួញព័រទុយហ្គាល់-អេស្ប៉ាញមកដល់លង្វែកកម្ពុជាក្នុងសតវត្សទី ១៦ ភ្លាមៗក្រោយម៉ាឡាកា!",
    ),
  ],
  "les-g8-hist-u4-exam": [
    ex(
      "ex-g8hu4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨៖ សំយោគខ្សែពេលវេលាសរុប",
      "Final Chronology Master Calculation",
      "ប្រសិនបើវិធីទេវរាជនៅភ្នំគូលែនកើតនៅឆ្នាំ **៨០២** ហើយបដិវត្តន៍បារាំងកើតនៅឆ្នាំ **១៧៨៩**, តើចន្លោះពេលរវាងព្រឹត្តិការណ៍ដំបូងនៃអង្គរ និងបដិវត្តន៍បារាំងស្មើប៉ុន្មានឆ្នាំ?",
      "How many years separate the 802 CE founding of Angkor and the 1789 French Revolution?",
      "1789 - 802",
      [
        ["៩៨៧ ឆ្នាំ (ជិតមួយសហស្សវត្ស!)", "987 years (nearly a millennium!)"],
        ["៥០០ ឆ្នាំ", "500 years"],
        ["២៥០ ឆ្នាំ", "250 years"],
        ["១,៥០០ ឆ្នាំ", "1,500 years"],
      ],
      "**ជំហានទី ១៖** $1789 - 802 = 987$ ឆ្នាំ!\nអបអរសាទរ! អ្នកបានធ្វើដំណើរឆ្លងកាត់ជិត ១,០០០ ឆ្នាំនៃប្រវត្តិសាស្ត្រពិភពលោក កម្ពុជា និងអាស៊ីអាគ្នេយ៍!",
      "1789 − 802 = 987 years spanning nearly a full millennium of Grade 8 history!",
      "ត្រៀមខ្លួនយ៉ាងរឹងមាំសម្រាប់ប្រវត្តិវិទ្យាថ្នាក់ទី ៩ និងវិញ្ញាសាឌីប្លូម!",
    ),
  ],
};

export function getG8HistoryInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_HISTORY_PRACTICE_EXERCISES[lessonId] || null;
}
