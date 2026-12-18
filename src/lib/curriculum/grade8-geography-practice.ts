// ==============================================================================
// ScienceKH — Grade 8 Geography Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 16 Grade 8 Geo Blocks, MoEYS Aligned)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G8_GEOGRAPHY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: Cambodia
  "les-g8-geo-01": chk(
    "chk-g8g-01",
    "នៅកម្ពុជា ខ្យល់មូសុងណាដែលនាំអាកាសធាតុស្ងួតពីខែ **វិច្ឆិកា ដល់ មេសា**?",
    "Which monsoon brings dry weather to Cambodia from November to April?",
    [
      ["ខ្យល់មូសុងឦសាន (Northeast Monsoon)", "Northeast Monsoon"],
      ["ខ្យល់មូសុងនិរតី", "Southwest Monsoon"],
      ["ព្យុះទីហ្វុងហ្វីលីពីន", "Philippine Typhoon"],
      ["ខ្យល់សមុទ្រអាត្លង់ទិក", "Atlantic Wind"],
    ],
    "មូសុងឦសានបក់ចេញពីដីគោកអាស៊ី (ស្ងួត) ឯមូសុងនិរតីបក់ពីសមុទ្រ (សើម-ភ្លៀង)។",
    "The continental Northeast Monsoon brings dry conditions vs the wet Southwest Monsoon.",
  ),
  "les-g8-geo-02": chk(
    "chk-g8g-02",
    "ហេតុអ្វីពូជស្រូវប្រាំងស្រាលប្រើពេលដាំត្រឹម ~៩០–១០០ ថ្ងៃ ហើយមិនប្រកាន់រដូវដូចផ្ការំដួល?",
    "Why can ~90-day dry-season paddy varieties grow outside the rainy season when irrigated?",
    [
      ["ព្រោះជាពូជ **មិនប្រកាន់រដូវពន្លឺថ្ងៃ (Photoperiod-insensitive)** ត្រូវការតែទឹកប្រឡាយនិងជីគ្រប់គ្រាន់", "They are photoperiod-insensitive, needing only reliable canal irrigation and nutrients"],
      ["ព្រោះស្រូវប្រាំងដុះលើថ្មក្រានីតគ្មានទឹក", "Because they grow on dry granite without water"],
      ["ព្រោះមិនត្រូវការពន្លឺព្រះអាទិត្យ", "Because they need zero sunlight"],
      ["ព្រោះដាំនៅអឺរ៉ុប", "Because they grow only in Europe"],
    ],
    "ពូជស្រូវវស្សាផ្ការំដួលប្រកាន់រដូវ (ចេញផ្កាខែវិច្ឆិកាពេលថ្ងៃខ្លី); ឯពូជស្រូវប្រាំងមិនប្រកាន់រដូវទេ!",
    "Photoperiod-insensitive dry-season rice matures quickly year-round wherever canals supply water.",
  ),
  "les-g8-geo-03": chk(
    "chk-g8g-03",
    "តើជួរភ្នំណាជាទីតាំងនៃកំពូលភ្នំខ្ពស់បំផុតកម្ពុជា (**ភ្នំឱរ៉ាល់ ១,៨១៣ ម៉ែត្រ**)?",
    "In which mountain range does Cambodia's highest peak, Phnom Aural (1,813 m), sit?",
    [
      ["ជួរភ្នំក្រវាញ (Cardamom Mountains)", "Cardamom Mountains"],
      ["ជួរភ្នំដងរែក", "Dangrek Range"],
      ["ដីសណ្តទន្លេមេគង្គ", "Mekong Delta"],
      ["កោះរ៉ុង", "Koh Rong"],
    ],
    "ភ្នំឱរ៉ាល់ ($1\\,813\\text{ m}$) ស្ថិតនៅភាគខាងកើតជួរភ្នំក្រវាញ!",
    "Phnom Aural anchors the eastern Cardamom Mountains.",
  ),
  "les-g8-geo-u1-exam": chk(
    "chk-g8g-u1",
    "ឆ្នេរសមុទ្រកម្ពុជាប្រវែងប្រមាណ ៤៤០ គ.ម. គ្របដណ្តប់ខេត្តជាប់សមុទ្រទាំង **៤** ណាខ្លះ?",
    "Which four Cambodian coastal provinces span the country's ~440 km coastline?",
    [
      ["កំពត, កែប, ព្រះសីហនុ និង កោះកុង", "Kampot, Kep, Preah Sihanouk, and Koh Kong"],
      ["សៀមរាប, បាត់ដំបង, កំពង់ធំ, ពោធិ៍សាត់", "Siem Reap, Battambang, Kampong Thom, Pursat"],
      ["រតនគិរី, មណ្ឌលគិរី, ស្ទឹងត្រែង, ក្រចេះ", "Ratanakiri, Mondulkiri, Stung Treng, Kratie"],
      ["ភ្នំពេញ, កណ្តាល, ព្រៃវែង, ស្វាយរៀង", "Phnom Penh, Kandal, Prey Veng, Svay Rieng"],
    ],
    "ខេត្តឆ្នេរទាំង ៤៖ កោះកុង–ព្រះសីហនុ–កំពត–កែប ជាប៉ូលសេដ្ឋកិច្ច-ទេសចរណ៍សមុទ្រ!",
    "Koh Kong, Preah Sihanouk, Kampot, and Kep comprise Cambodia's four coastal provinces.",
  ),

  // Unit 2: Mainland SE Asia
  "les-g8-geo-04": chk(
    "chk-g8g-04",
    "តើប្រទេសណាមួយក្នុងអាស៊ានដែលគ្មានច្រកឆ្នេរសមុទ្រផ្ទាល់ (Landlocked) តែកំពុងក្លាយជាប្រទេសតភ្ជាប់ផ្លូវគោក-ដែក ('Land-Linked')?",
    "Which landlocked ASEAN member is transforming into a 'Land-Linked' rail and hydropower corridor?",
    [
      ["ប្រទេសឡាវ (Lao PDR)", "Laos (Lao PDR)"],
      ["ប្រទេសថៃ", "Thailand"],
      ["ប្រទេសវៀតណាម", "Vietnam"],
      ["ប្រទេសកម្ពុជា", "Cambodia"],
    ],
    "ឡាវមានទន្លេមេគង្គនិងផ្លូវដែកតភ្ជាប់ចិន–ថៃ–វៀតណាម ប៉ុន្តែគ្មានឆ្នេរសមុទ្រទេ។",
    "Laos is Southeast Asia's sole landlocked state, leveraging rail and hydro links.",
  ),
  "les-g8-geo-05": chk(
    "chk-g8g-05",
    "តើរដ្ឋធានីផ្លូវការនៃប្រទេស **មីយ៉ាន់ម៉ា** តាំងពីឆ្នាំ ២០០៦ មានឈ្មោះអ្វី (ខុសពីទីក្រុងសេដ្ឋកិច្ចយ៉ាំងហ្គូន)?",
    "What is Myanmar's official administrative capital since 2006 (distinct from commercial Yangon)?",
    [
      ["ណៃពិដោ (Naypyidaw)", "Naypyidaw"],
      ["ហាណូយ", "Hanoi"],
      ["យ៉ាំងហ្គូន (Yangon)", "Yangon"],
      ["វៀងច័ន្ទ", "Vientiane"],
    ],
    "យ៉ាំងហ្គូនជាអតីតរដ្ឋធានីនិងទីក្រុងសេដ្ឋកិច្ចធំបំផុត; **ណៃពិដោ** ជារដ្ឋធានីនយោបាយ!",
    "Naypyidaw became Myanmar's administrative capital in 2006.",
  ),
  "les-g8-geo-05-p1": chk(
    "chk-g8g-05p1",
    "តើទន្លេមេគង្គហូរកាត់ប្រទេសសរុបប៉ុន្មានប្រទេស ពីខ្ពង់រាបទីបេដល់សមុទ្រចិនខាងត្បូង?",
    "Through how many countries does the Mekong River flow from Tibet to the South China Sea?",
    [
      ["៦ ប្រទេស (ចិន មីយ៉ាន់ម៉ា ឡាវ ថៃ កម្ពុជា វៀតណាម)", "6 countries (China, Myanmar, Laos, Thailand, Cambodia, Vietnam)"],
      ["២ ប្រទេសប៉ុណ្ណោះ", "Only 2"],
      ["១០ ប្រទេសអាស៊ានទាំងអស់", "All 10 ASEAN nations"],
      ["៣ ប្រទេស", "3 countries"],
    ],
    "៦ ប្រទេសប្រើប្រាស់ទន្លេមេគង្គរួមគ្នា ដោយ ៤ ប្រទេសខាងក្រោមជាសមាជិក MRC ។",
    "Six nations share the Mekong channel; the four lower basin states form the MRC.",
  ),
  "les-g8-geo-u2-exam": chk(
    "chk-g8g-u2",
    "ក្នុងអាស៊ីអាគ្នេយ៍ដីគោក តើទន្លេ **ចៅប្រាយ៉ា** ជាជង្រុកស្រូវនៃប្រទេសណា?",
    "On Mainland Southeast Asia, the Chao Phraya River forms the fertile heartland of:",
    [
      ["ប្រទេសថៃ", "Thailand"],
      ["ប្រទេសមីយ៉ាន់ម៉ា", "Myanmar"],
      ["ប្រទេសវៀតណាម", "Vietnam"],
      ["ប្រទេសឡាវ", "Laos"],
    ],
    "ទន្លេចៅប្រាយ៉ា (ថៃ), ឥរ៉ាវតី (មីយ៉ាន់ម៉ា), ទន្លេក្រហម (វៀតណាមជើង)!",
    "The Chao Phraya irrigates central Thailand's rice plains down to Bangkok.",
  ),

  // Unit 3: Maritime SE Asia
  "les-g8-geo-06": chk(
    "chk-g8g-06",
    "ហេតុអ្វី **កោះជ្វា** ជាកោះដែលមានប្រជាជនរស់នៅកកកុញបំផុតនៅឥណ្ឌូណេស៊ី?",
    "Why is Java the most densely populated island in Indonesia?",
    [
      ["ដីផេះភ្នំភ្លើងសម្បូររ៉ែជីជាតិខ្ពស់បំផុតសម្រាប់កសិកម្ម និងជាបេះដូងប្រវត្តិសាស្ត្រ-រដ្ឋបាល", "Ultra-fertile volcanic soils supporting dense agriculture plus historical centers"],
      ["ព្រោះកោះជ្វាមានអាកាសធាតុទឹកកក", "Because Java is frozen"],
      ["ព្រោះគ្មានភ្នំភ្លើងលើកោះជ្វា", "Because Java has zero volcanoes"],
      ["ព្រោះកោះជ្វាធំជាងអូស្ត្រាលី", "Because Java is bigger than Australia"],
    ],
    "ភ្នំភ្លើងបង្កើតផេះរ៉ែមានជីជាតិជួយដាំស្រូវបានច្រើនដងក្នុង ១ ឆ្នាំ!",
    "Volcanic mineral weathering sustains Java's unmatched rural population density.",
  ),
  "les-g8-geo-07": chk(
    "chk-g8g-07",
    "ប្រទេសសមាជិកអាស៊ាន ១ ណាជារដ្ឋកោះតូចជាងគេបំផុត ($\\sim 734\\text{ km}^2$) តែឈានមុខគេខាងកំពង់ផែនិងហិរញ្ញវត្ថុ?",
    "Which tiny ASEAN island city-state (~734 km²) leads globally in maritime ports and finance?",
    [
      ["សិង្ហបុរី (Singapore)", "Singapore"],
      ["ឥណ្ឌូណេស៊ី", "Indonesia"],
      ["ម៉ាឡេស៊ី", "Malaysia"],
      ["ហ្វីលីពីន", "Philippines"],
    ],
    "សិង្ហបុរីគ្មានធនធានរ៉ែទេ តែវិនិយោគលើទីតាំងយុទ្ធសាស្ត្រ+ធនធានមនុស្ស+បច្ចេកវិទ្យា!",
    "Singapore pairs Malacca Strait hub logistics with world-leading education and governance.",
  ),
  "les-g8-geo-07-p1": chk(
    "chk-g8g-07p1",
    "តើសត្វឬកោះធំណាមួយនៅអាស៊ីអាគ្នេយ៍ដែលចែកទឹកដីគ្នារវាង **ឥណ្ឌូណេស៊ី, ម៉ាឡេស៊ី និង ប៊្រុយណេ**?",
    "Which massive Southeast Asian island is shared by Indonesia, Malaysia, and Brunei?",
    [
      ["កោះបរនេអូ (Borneo)", "Borneo"],
      ["កោះលូហ្សុង (Luzon)", "Luzon"],
      ["កោះជ្វា (Java)", "Java"],
      ["កោះភូកេត (Phuket)", "Phuket"],
    ],
    "កោះបរនេអូ (Kalimantan + Sabah/Sarawak + Brunei) ជាកោះធំទី ៣ លើពិភពលោក!",
    "Borneo uniquely holds Indonesian Kalimantan, East Malaysia, and Brunei.",
  ),
  "les-g8-geo-u3-exam": chk(
    "chk-g8g-u3",
    "តើប្រទេសកម្ពុជាបានចូលជាសមាជិកផ្លូវការនៃ **អាស៊ាន (ASEAN)** នៅឆ្នាំណា?",
    "In what year did Cambodia officially become a member of ASEAN?",
    [
      ["ឆ្នាំ ១៩៩៩ (៣០ មេសា ១៩៩៩)", "1999 (April 30, 1999)"],
      ["ឆ្នាំ ១៩៦៧", "1967"],
      ["ឆ្នាំ ១៩៥៣", "1953"],
      ["ឆ្នាំ ២០០២", "2002"],
    ],
    "៣០ មេសា ១៩៩៩ — កម្ពុជាជាសមាជិកទី ១០ បំពេញសមាជិកដំបូងគ្រប់ ១០ ប្រទេសអាស៊ាន!",
    "Cambodia's April 30, 1999 entry completed the 10-member ASEAN Community.",
  ),

  // Unit 4: Global Development
  "les-g8-geo-08": chk(
    "chk-g8g-08",
    "ហេតុអ្វីបានជាសន្ទស្សន៍ **HDI** ប្រសើរជាង **GDP** តែមួយមុខក្នុងការវាស់ការអភិវឌ្ឍប្រទេស?",
    "Why is the Human Development Index (HDI) more comprehensive than GDP alone?",
    [
      ["HDI វាស់ទាំងសុខភាព (អាយុសង្ឃឹមរស់), ការអប់រំ និង ចំណូលជីវភាព (PPP) មិនមែនមើលតែប្រាក់សរុបទេ", "HDI integrates Health (life expectancy), Education, and Living Standards alongside income"],
      ["HDI វាស់តែទំហំព្រៃឈើ", "HDI tracks only forest area"],
      ["GDP មិនរាប់បញ្ចូលរោងចក្រទេ", "GDP omits factories"],
      ["HDI មិនប្រើតួលេខទេ", "HDI uses no numbers"],
    ],
    "សុខភាព + អប់រំ + ចំណូល បង្ហាញគុណភាពជីវិតពិតរបស់មនុស្ស!",
    "HDI checks whether economic wealth translates into longer, better-educated lives.",
  ),
  "les-g8-geo-09": chk(
    "chk-g8g-09",
    "ដើម្បីប្រែក្លាយ **កំណើនយុវជនកម្ពុជា** ទៅជា «ភាគលាភប្រជាសាស្ត្រ» ឈានដល់ចំណូលខ្ពស់ឆ្នាំ ២០៥០ តើអ្វីជាកត្តាសំខាន់បំផុត?",
    "To convert Cambodia's youthful population into a real Demographic Dividend toward 2050, what is essential?",
    [
      ["បណ្តុះបណ្តាលជំនាញ STEM-ឌីជីថល សុខភាពល្អ និងបង្កើតការងារកែច្នៃតម្លៃបន្ថែមខ្ពស់", "Quality STEM/digital education, healthcare, and productive value-added jobs"],
      ["លក់តែវត្ថុធាតុដើមឆៅដោយគ្មានរោងចក្រ", "Export strictly raw unprocessed materials"],
      ["កាត់បន្ថយសាលារៀនមធ្យមសិក្សា", "Close secondary schools"],
      ["បោះបង់វិស័យធារាសាស្ត្រ", "Abandon irrigation"],
    ],
    "មូលធនមនុស្ស (STEM + សុខភាព) + ការងារជំនាញ = កំណើនចំណូលប្រកបដោយចីរភាព!",
    "Skilled educated youth entering productive sectors drive sustained income jumps.",
  ),
  "les-g8-geo-10": chk(
    "chk-g8g-10",
    "តើ **ជប៉ុន និងអាល្លឺម៉ង់** កំពុងប្រឈមបញ្ហាប្រជាសាស្ត្រណាដែលផ្ទុយពីប្រទេសកំពុងអភិវឌ្ឍ?",
    "Which demographic issue affects developed Japan & Germany opposite to young developing nations?",
    [
      ["កំណើតទាបខ្លាំង និងប្រជាជនវ័យចាស់កើនឡើងខ្ពស់ (Aging Population)", "Ultra-low fertility and rapidly aging populations shrinking labor supply"],
      ["ប្រជាជនអាយុក្រោម ១០ ឆ្នាំលើស ៦០%", "Over 60% under age 10"],
      ["ខ្វះកុំព្យូទ័រនិងមនុស្សយន្ត", "Lack of robotics"],
      ["កំណើនប្រជាជន ៥%/ឆ្នាំ", "5% annual population surge"],
    ],
    "ពីរ៉ាមីតបាតតូច-កំពូលធំបង្កបញ្ហាខ្វះកម្លាំងពលកម្មវ័យក្មេង។",
    "Top-heavy age pyramids challenge pension budgets and factory staffing.",
  ),
  "les-g8-geo-u4-exam": chk(
    "chk-g8g-u4",
    "នៅក្នុងប្រទេសអភិវឌ្ឍ តើកម្លាំងពលកម្មធ្វើការក្នុង **វិស័យទី ១ (កសិកម្ម)** ជាមធ្យមមានប្រមាណប៉ុន្មានភាគរយ (ដោយសារគ្រឿងយន្ត)?",
    "In highly developed nations, roughly what small percent of workers remain in Primary farming thanks to mechanization?",
    [
      ["ក្រោម ២–៣% (ប៉ុន្តែផលិតស្បៀងបានច្រើន!)", "Under 2–3% (yet producing huge surpluses!)"],
      ["៨៥–៩០% នៃប្រជាជន", "85–90%"],
      ["៥០% នៃប្រជាជន", "50%"],
      ["១០០% គ្មានអ្នកធ្វើសេវាកម្ម", "100%"],
    ],
    "គ្រឿងយន្តទំនើបអនុញ្ញាតឱ្យកសិករតិចជាង ៣% ផលិតស្បៀងលើសតម្រូវការជាតិ!",
    "High mechanization lets under 3% of labor feed the nation while >75% work in services.",
  ),
};

export const G8_GEOGRAPHY_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1
  "les-g8-geo-01": [
    ex(
      "ex-g8g01-1",
      "លំហាត់៖ គណនាគម្លាតទឹកភ្លៀងមុខភ្នំ និងក្រោយភ្នំ",
      "Orographic Rainfall Contrast",
      "កោះកុងទទួលភ្លៀងប្រចាំឆ្នាំ $3\\,600\\text{ mm}$ ចំណែកកំពង់ស្ពឺ (តំបន់ស្រមោលភ្លៀង) ទទួល $1\\,200\\text{ mm}$។ តើកោះកុងមានភ្លៀងច្រើនជាងកំពង់ស្ពឺប៉ុន្មានដង?",
      "Koh Kong averages 3,600 mm/year while rain-shadowed Kampong Speu averages 1,200 mm/year. How many times wetter is Koh Kong?",
      "\\text{Ratio} = \\frac{3\\,600}{1\\,200}",
      [
        ["៣ ដង (3×)", "3 times (3×)"],
        ["១.៥ ដង", "1.5×"],
        ["១០ ដង", "10×"],
        ["ស្មើគ្នា", "1×"],
      ],
      "**ជំហានទី ១៖** $3\\,600 / 1\\,200 = 3$ ដង — ឥទ្ធិពលផ្ទាល់នៃជួរភ្នំក្រវាញ-ដំរីទប់ខ្យល់មូសុងនិរតី!",
      "3,600 / 1,200 = 3× wetter due to Cardamom Mountain windward rain vs leeward rain shadow.",
      "តួលេខនេះបង្ហាញពីភាពសម្បូរទឹកនៅឆ្នេរសមុទ្រ និងសារៈសំខាន់នៃប្រឡាយ-អាងស្តុកទឹកនៅកំពង់ស្ពឺ។",
    ),
  ],
  "les-g8-geo-02": [
    ex(
      "ex-g8g02-1",
      "លំហាត់៖ គណនាប្រាក់ចំណូលស្រូវក្រអូប vs ស្រូវប្រាំង",
      "Paddy Quality vs Yield Revenue",
      "កសិករ A លក់ស្រូវផ្ការំដួល ៤ តោនក្នុងតម្លៃ $\$380/\\text{តោន}$; កសិករ B លក់ស្រូវប្រាំង ៦ តោនក្នុងតម្លៃ $\$250/\\text{តោន}$។ តើចំណូលសរុបម្នាក់ៗស្មើប៉ុន្មាន?",
      "Farmer A sells 4 tons of aromatic Phka Rumduol at $380/t; Farmer B sells 6 tons of dry rice at $250/t. Compare revenues:",
      "R_A = 4(380),\\; R_B = 6(250)",
      [
        ["A បាន $1,520 និង B បាន $1,500 (ស្ទើរស្មើគ្នា!)", "A earns $1,520 and B earns $1,500"],
        ["A បាន $380 និង B បាន $250", "A earns $380; B $250"],
        ["B បាន $3,000 ច្រើនជាង A ទ្វេដង", "B earns $3,000"],
        ["A បាន $900 និង B បាន $1,500", "A $900 vs B $1,500"],
      ],
      "**ជំហានទី ១៖** $R_A = 4 \\times 380 = \\$1\\,520$ (ចំណាយទឹកភ្លៀងធម្មជាតិ)។\n**ជំហានទី ២៖** $R_B = 6 \\times 250 = \\$1\\,500$!",
      "4 × $380 = $1,520 for premium wet-season aroma vs 6 × $250 = $1,500 for high-yield dry rice.",
      "ស្រូវក្រអូបលក់បានថ្លៃខ្ពស់ ចំណែកស្រូវប្រាំងឈ្នះដោយបរិមាណ/ហិកតាខ្ពស់!",
    ),
  ],
  "les-g8-geo-03": [
    ex(
      "ex-g8g03-1",
      "លំហាត់៖ តភ្ជាប់ចម្ងាយផ្លូវល្បឿនលឿន",
      "Expressway Logistics Speed Calc",
      "ចម្ងាយពីភ្នំពេញដល់កំពង់ផែព្រះសីហនុតាមផ្លូវល្បឿនលឿនមាន $187\\text{ km}$។ បើរថយន្តដឹកទំនិញបើកបរក្នុងល្បឿនមធ្យម $85\\text{ km/h}$ តើត្រូវប្រើពេលប្រមាណប៉ុន្មានម៉ោង?",
      "The Phnom Penh–Sihanoukville Expressway spans 187 km. At 85 km/h average freight speed, estimate transit duration:",
      "t = \\frac{187}{85}",
      [
        ["២.២ ម៉ោង (ប្រមាណ ២ ម៉ោង ១២ នាទី)", "2.2 hours (~2h 12m)"],
        ["៦.០ ម៉ោង", "6.0 hours"],
        ["០.៤៥ ម៉ោង", "0.45 hours"],
        ["៥.០ ម៉ោង", "5.0 hours"],
      ],
      "**ជំហានទី ១៖** $t = 187 / 85 = 2.2\\text{ ម៉ោង}$ ($2\\text{ ម៉ោង } 12\\text{ នាទី}$) — កាត់បន្ថយជាងពាក់កណ្តាលធៀបនឹងផ្លូវចាស់ (~5 ម៉ោង)!",
      "187 / 85 = 2.2 hours—slashing freight transit time by more than half.",
      "លឿនជាងមុន = សន្សំប្រេងម៉ាស៊ូត + នាំទំនិញឡើងកប៉ាល់ទាន់ពេល!",
    ),
  ],
  "les-g8-geo-u1-exam": [
    ex(
      "ex-g8gu1-1",
      "វិញ្ញាសាជំពូក ១ (ក)៖ គណនាភាគរយដីភ្លៀង-កសិកម្ម",
      "Multi-Zone Rice Allocation",
      "ខេត្តមួយដាំស្រូវសរុប $250\\,000\\text{ ha}$ ដោយ $80\\%$ ជាស្រូវវស្សានិង $20\\%$ ជាស្រូវប្រាំង។ តើផ្ទៃដីស្រូវប្រាំងធារាសាស្ត្រមានប៉ុន្មានហិកតា?",
      "A Cambodian province plants 250,000 ha of paddy: 80% wet-season and 20% irrigated dry-season. Find dry-season area:",
      "250\\,000 \\times 20\\%",
      [
        ["50,000 ha", "50,000 ha"],
        ["200,000 ha", "200,000 ha"],
        ["25,000 ha", "25,000 ha"],
        ["12,500 ha", "12,500 ha"],
      ],
      "**ជំហានទី ១៖** $250\\,000 \\times 0.20 = 50\\,000\\text{ ha}$ (ស្រូវវស្សា $200\\,000\\text{ ha}$ + ស្រូវប្រាំង $50\\,000\\text{ ha}$)!",
      "250,000 × 0.20 = 50,000 hectares of irrigated dry-season rice.",
      "ការពង្រីកប្រឡាយទឹកបង្កើនភាគរយស្រូវប្រាំងដល់ ២ រដូវ/ឆ្នាំ។",
    ),
  ],

  // Unit 2
  "les-g8-geo-04": [
    ex(
      "ex-g8g04-1",
      "លំហាត់៖ ប្រៀបធៀបសណ្ឋានដីឡាវ vs ថៃ",
      "Mainland Access Contrast",
      "ប្រសិនបើក្រុមហ៊ុនឡាវចង់នាំចេញផ្លែឈើពីវៀងច័ន្ទតាមនាវាទៅជប៉ុន តើជម្រើសផ្លូវគោកខ្លីណាខ្លះភ្ជាប់ឡាវទៅសមុទ្រ?",
      "To ship goods by ocean vessel to Japan, which overland route gives landlocked Vientiane sea access?",
      "\\text{Land-Linked Sea Access}",
      [
        ["ឆ្លងថៃទៅកំពង់ផែឡែមឆាបាំង ឬឆ្លងវៀតណាមទៅកំពង់ផែដាណាំង-ហាទិញ (ឬចុះមកកម្ពុជា-ព្រះសីហនុ)", "Overland to Thailand's Laem Chabang, Vietnam's central ports (Vung Ang/Da Nang), or south via Cambodia"],
        ["ជិះទូកផ្ទាល់ចេញពីឆ្នេរសមុទ្រវៀងច័ន្ទ", "Sail straight from Vientiane's ocean beach"],
        ["ឆ្លងតាមទន្លេនីល", "Via the Nile River"],
        ["មិនអាចនាំចេញទៅជប៉ុនបានឡើយ", "Export to Japan is impossible"],
      ],
      "**ជំហានទី ១៖** ឡាវគ្មានសមុទ្រទេ ទើបប្រើស្ពាន-ផ្លូវជាតិ-ផ្លូវដែកតភ្ជាប់កំពង់ផែថៃ វៀតណាម និងកម្ពុជា!",
      "Cross-border rail and highways link landlocked Laos directly to neighboring ASEAN ports.",
      "សហប្រតិបត្តិការឆ្លងដែនជួយកាត់បន្ថយឧបសគ្គភូមិសាស្ត្រ។",
    ),
  ],
  "les-g8-geo-05": [
    ex(
      "ex-g8g05-1",
      "លំហាត់៖ ប្រៀបធៀបផ្ទៃដីមីយ៉ាន់ម៉ានិងវៀតណាម",
      "Mainland Area Ratio Calc",
      "មីយ៉ាន់ម៉ាមានផ្ទៃដី $\\approx 676\\,600\\text{ km}^2$ ឯវៀតណាមមាន $\\approx 331\\,200\\text{ km}^2$។ តើមីយ៉ាន់ម៉ាធំជាងវៀតណាមប្រមាណប៉ុន្មានដង?",
      "Myanmar covers ~676,600 km² while Vietnam covers ~331,200 km². Roughly how many times larger is Myanmar?",
      "\\frac{676\\,600}{331\\,200}",
      [
        ["ប្រហែល ២.០៤ ដង (ជាង ២ ដង)", "~2.04 times (roughly double)"],
        ["០.៥ ដង (តូចជាងពាក់កណ្តាល)", "~0.5 times"],
        ["១០ ដង", "10 times"],
        ["ស្មើគ្នា", "1.0 times"],
      ],
      "**ជំហានទី ១៖** $676\\,600 / 331\\,200 \\approx 2.04$ ដង — មីយ៉ាន់ម៉ាធំជាងគេដាច់នៅអាស៊ីអាគ្នេយ៍ដីគោក!",
      "676,600 / 331,200 ≈ 2.04×—confirming Myanmar is over twice Vietnam's area.",
      "ទោះបីផ្ទៃដីតូចជាងពាក់កណ្តាលក្តី វៀតណាមមានប្រជាជន (~100 លាន) ច្រើនជាងមីយ៉ាន់ម៉ា (~54 លាន) ជិត ២ ដង!",
    ),
  ],
  "les-g8-geo-05-p1": [
    ex(
      "ex-g8g05p1-1",
      "លំហាត់៖ គណនាផលប៉ះពាល់បាត់ដីល្បាប់",
      "Sediment Retention Estimate",
      "មុនសាងសង់ទំនប់ច្រើន ទន្លេមេគង្គនាំដីល្បាប់ប្រមាណ $160\\text{ លានតោន/ឆ្នាំ}$ មកដីសណ្ត។ បើទំនប់ទប់យក $65\\%$ តើដីល្បាប់នៅសល់ហូរចុះក្រោមប៉ុន្មានលានតោន?",
      "Historically ~160 million tons/year of Mekong silt reached the delta. If dams trap 65%, how many million tons still pass downstream?",
      "160 \\times (1 - 0.65)",
      [
        ["៥៦ លានតោន", "56 million tons"],
        ["១០៤ លានតោន", "104 million tons"],
        ["៦៥ លានតោន", "65 million tons"],
        ["១៦ លានតោន", "16 million tons"],
      ],
      "**ជំហានទី ១៖** ចំណែកនៅសល់ $= 100\\% - 65\\% = 35\\%$។\n**ជំហានទី ២៖** $160 \\times 0.35 = 56\\text{ លានតោន}$!",
      "100% − 65% = 35% passing; 160 × 0.35 = 56 million tons remaining.",
      "ការថយដីល្បាប់ធ្វើឱ្យច្រាំងទន្លេនិងឆ្នេរដីសណ្តងាយសឹករិចរិល ទាមទារការរចនាទំនប់បង្ហូរដីល្បាប់ឆ្លងកាត់ (Sediment Flushing)។",
    ),
  ],
  "les-g8-geo-u2-exam": [
    ex(
      "ex-g8gu2-1",
      "វិញ្ញាសាជំពូក ១ (ខ)៖ ទិសដៅទន្លេសាបតាមរដូវ",
      "Seasonal Tonle Sap Reversal",
      "ចូរផ្គូផ្គងទិសដៅហូរនៃ **ទន្លេសាប** រវាងខែវស្សា (មិថុនា–តុលា) និងខែប្រាំង (វិច្ឆិកា–ឧសភា)៖",
      "Identify the exact reversal directions of the Tonle Sap River between Wet (Jun–Oct) and Dry (Nov–May) seasons:",
      "\\text{Wet: Push NW} \\mid \\text{Dry: Drain SE}",
      [
        ["វស្សា៖ មេគង្គរុញចូលបឹងទន្លេសាប (ពាយ័ព្យ) | ប្រាំង៖ ហូរស្រកចេញមកចតុមុខ (អាគ្នេយ៍)", "Wet: Flows NW into Tonle Sap Lake | Dry: Drains SE back to Chaktomuk/Mekong"],
        ["ហូរទៅមហាសមុទ្រឥណ្ឌាផ្ទាល់ទាំង ១២ ខែ", "Flows straight west year-round"],
        ["ឈប់ហូរសូន្យ km/h ពេញមួយឆ្នាំ", "Stagnates permanently"],
        ["ហូរចូលបឹងនៅខែមករា", "Fills the lake in January"],
      ],
      "**ជំហានទី ១៖** ទន្លេសាបជាទន្លេដ៏កម្រក្នុងលោកដែលហូរបញ្ច្រាសទិស **២ ដងក្នុង ១ ឆ្នាំ** តាមកម្ពស់ទឹកមេគង្គ!",
      "Mekong floodwaters reverse the Tonle Sap northwestward in wet season; dry-season drainage restores SE flow.",
      "បុណ្យអុំទូកនៅខែវិច្ឆិកាប្រារព្ធពេលទឹកចាប់ផ្តើមហូរស្រកចេញពីបឹងទន្លេសាប!",
    ),
  ],

  // Unit 3
  "les-g8-geo-06": [
    ex(
      "ex-g8g06-1",
      "លំហាត់៖ ដង់ស៊ីតេប្រជាជនកោះជ្វា",
      "Java Population Share Calc",
      "ឥណ្ឌូណេស៊ីមានប្រជាជនប្រមាណ $280\\text{ M}$ នាក់ ហើយ ~$55\\%$ រស់នៅលើកោះជ្វា។ តើកោះជ្វាមានមនុស្សប្រមាណប៉ុន្មានលាននាក់?",
      "If Indonesia has ~280M residents and ~55% live on Java Island, estimate Java's population:",
      "280\\text{ M} \\times 0.55",
      [
        ["១៥៤ លាននាក់", "154 million"],
        ["៥៥ លាននាក់", "55 million"],
        ["២២៥ លាននាក់", "225 million"],
        ["១០០ លាននាក់", "100 million"],
      ],
      "**ជំហានទី ១៖** $280 \\times 0.50 = 140\\text{ M}$, $280 \\times 0.05 = 14\\text{ M} \\Rightarrow 140 + 14 = 154\\text{ លាននាក់}$ លើកោះតែមួយ!",
      "280M × 0.55 = 154 million residents on a single volcanic island!",
      "តួលេខនេះបង្ហាញពីទម្ងន់សេដ្ឋកិច្ច-កសិកម្មនិងបញ្ហាណែនកកស្ទះនៅកោះជ្វា ទើបរើរដ្ឋធានីទៅ Nusantara។",
    ),
  ],
  "les-g8-geo-07": [
    ex(
      "ex-g8g07-1",
      "លំហាត់៖ អាយុសមាជិកភាពអាស៊ានរបស់កម្ពុជា",
      "Cambodia ASEAN Tenure Drill",
      "កម្ពុជាបានចូលអាស៊ាននៅថ្ងៃ **៣០ មេសា ១៩៩៩**។ ដល់ឆ្នាំ **២០២៦** តើកម្ពុជាជាសមាជិកអាស៊ានបានប៉ុន្មានឆ្នាំហើយ?",
      "Cambodia joined ASEAN on April 30, 1999. By April 2026, how many years has Cambodia been an ASEAN member?",
      "2026 - 1999",
      [
        ["២៧ ឆ្នាំ", "27 years"],
        ["១៧ ឆ្នាំ", "17 years"],
        ["៥៩ ឆ្នាំ", "59 years"],
        ["១០ ឆ្នាំ", "10 years"],
      ],
      "**ជំហានទី ១៖** $2026 - 1999 = 27$ ឆ្នាំ (ក្នុងនោះកម្ពុជាបានធ្វើជា **ប្រធានអាស៊ាន** ៣ លើកគឺ ២០០២, ២០១២, និង ២០២២)!",
      "2026 − 1999 = 27 years, including three successful ASEAN Chairmanships (2002, 2012, 2022).",
      "ភាពជាប្រធានអាស៊ានលើកកម្ពស់តួនាទីការទូតកម្ពុជាលើឆាកតំបន់និងអន្តរជាតិ។",
    ),
  ],
  "les-g8-geo-07-p1": [
    ex(
      "ex-g8g07p1-1",
      "លំហាត់៖ ប្រៀបធៀបផ្ទៃដីកម្ពុជា vs សិង្ហបុរី",
      "Cambodia vs Singapore Area Ratio",
      "ផ្ទៃដីកម្ពុជាមាន $181\\,035\\text{ km}^2$ ឯសិង្ហបុរីមានប្រមាណ $734\\text{ km}^2$។ តើផ្ទៃដីកម្ពុជាធំជាងសិង្ហបុរីប្រហែលប៉ុន្មានដង?",
      "Cambodia covers 181,035 km² while Singapore covers ~734 km². Roughly how many times larger in area is Cambodia?",
      "\\frac{181\\,035}{734}",
      [
        ["ប្រមាណ ២៤៧ ដង (~២៥០ ដង!)", "~247 times (~250×)"],
        ["១០ ដង", "10×"],
        ["២ ដង", "2×"],
        ["១,០០០ ដង", "1,000×"],
      ],
      "**ជំហានទី ១៖** $181\\,035 / 734 \\approx 246.6 \\approx 247$ ដង! សិង្ហបុរីតូចជាងខេត្តកណ្តាល ឬតាកែវផង តែមាន GDP ធំដោយសារអប់រំ-បច្ចេកវិទ្យានិងផែសមុទ្រ!",
      "181,035 / 734 ≈ 247× larger—proving smart human capital beats sheer physical area.",
      "តួលេខនេះជាកម្លាំងជំរុញចិត្តឱ្យយើងវិនិយោគលើចំណេះវិជ្ជាជំនាញខ្ពស់!",
    ),
  ],
  "les-g8-geo-u3-exam": [
    ex(
      "ex-g8gu3-1",
      "វិញ្ញាសាជំពូក ១ (គ)៖ កំណត់អត្តសញ្ញាណរដ្ឋដីកោះ",
      "Island ASEAN Economic Profile",
      "ប្រទេសដីកោះ ១ ក្នុងអាស៊ានមានចំណុចពិសេស៖ (១) ចែកទឹកដីលើកោះបរនេអូជាមួយឥណ្ឌូណេស៊ី, (២) តូចជាងខេត្តកំពត តែមានប្រាក់ចំណូលខ្ពស់ពី **ប្រេងកាត និងឧស្ម័ន**។ តើជាប្រទេសណា?",
      "Identify the small hydrocarbon-rich sultanate sharing Borneo island with Malaysia & Indonesia:",
      "\\text{Borneo + Oil/Gas Microstate}",
      [
        ["ប៊្រុយណេ ដារូសាឡឹម (Brunei)", "Brunei Darussalam"],
        ["សិង្ហបុរី", "Singapore (Malay Peninsula tip, no oil)"],
        ["ហ្វីលីពីន", "Philippines"],
        ["ទីម័រខាងកើត", "Timor-Leste (on Timor island)"],
      ],
      "**ជំហានទី ១៖** លើកោះបរនេអូ + ប្រេង-ឧស្ម័ន + ចំណូលខ្ពស់ = **ប៊្រុយណេ** (រដ្ឋធានី បង់ដាសេរីបេហ្គាវ៉ាន់)!",
      "Tiny oil-rich Brunei shares Borneo, unlike Singapore (no oil) or Timor-Leste (Timor Island).",
      "ការប្រើគន្លឹះទីតាំង + សេដ្ឋកិច្ចជួយស្គាល់ប្រទេសអាស៊ានទាំងអស់បានត្រឹមត្រូវ។",
    ),
  ],

  // Unit 4
  "les-g8-geo-08": [
    ex(
      "ex-g8g08-1",
      "លំហាត់៖ គណនា GDP/មនុស្សម្នាក់ និងអាន HDI",
      "Per Capita & HDI Synthesis",
      "ប្រទេស M មាន GDP សរុប $\$60\\text{ B}$ និងប្រជាជន $12\\text{ M}$ នាក់, និងមាន $\\text{HDI} = 0.72$។ តើ GDP/មនុស្សស្មើប៉ុន្មាន ហើយ HDI ០.៧២ ស្ថិតក្នុងកម្រិតណា?",
      "Country M reports $60B GDP, 12M people, and HDI 0.72. Find GDP per capita and HDI tier (0.70–0.799 = High HDI):",
      "\\text{GDP/capita} = \\frac{60\\,000}{12}",
      [
        ["$5,000 / ម្នាក់ — កម្រិតអភិវឌ្ឍន៍មនុស្សខ្ពស់ (High HDI)", "$5,000 / person — High Human Development (0.70–0.799)"],
        ["$500 / ម្នាក់ — កម្រិតទាប", "$500 / person — Low HDI"],
        ["$720 / ម្នាក់ — ខ្ពស់បំផុត", "$720 / person — Very High"],
        ["$60,000 / ម្នាក់ — កម្រិតទាប", "$60,000 — Low"],
      ],
      "**ជំហានទី ១៖** $60\\,000\\text{ M} / 12\\text{ M} = \\$5\\,000/\\text{ម្នាក់}$។\n**ជំហានទី ២៖** កម្រិត UNDP៖ $<0.55$ ទាប, $0.55\\text{–}0.699$ មធ្យម, **$0.700\\text{–}0.799$ ខ្ពស់ (High)**, $\\ge 0.800$ ខ្ពស់បំផុត!",
      "60,000 / 12 = $5,000 per capita; HDI 0.72 falls in the UN High Human Development band (0.700–0.799).",
      "ចំណាត់ថ្នាក់ UNDP ចែក ៤ កម្រិត៖ Low, Medium, High, និង Very High Human Development។",
    ),
  ],
  "les-g8-geo-09": [
    ex(
      "ex-g8g09-1",
      "លំហាត់៖ អត្រាប្រជាជនវ័យក្មេងកម្ពុជា",
      "Youth Workforce Share Calc",
      "បើប្រទេសមួយមានប្រជាជន $17\\text{ M}$ នាក់ ហើយ $60\\%$ មានអាយុក្រោម ៣៥ ឆ្នាំ តើមានយុវជន-កុមារប៉ុន្មានលាននាក់?",
      "In a population of 17 million where ~60% are under age 35, how many million residents are young?",
      "17 \\times 0.60",
      [
        ["១០.២ លាននាក់", "10.2 million"],
        ["៦.៨ លាននាក់", "6.8 million"],
        ["១៧ លាននាក់", "17 million"],
        ["១.០២ លាននាក់", "1.02 million"],
      ],
      "**ជំហានទី ១៖** $17 \\times 0.60 = 10.2\\text{ លាននាក់}$ — កម្លាំងដ៏ធំធេងសម្រាប់កសាងកម្ពុជាឆ្នាំ ២០៣០–២០៥០!",
      "17M × 0.60 = 10.2 million young people driving Cambodia's future.",
      "ការពង្រឹងគុណភាពអប់រំដល់ ១០.២ លាននាក់នេះគឺជាអាទិភាពខ្ពស់បំផុត។",
    ),
  ],
  "les-g8-geo-10": [
    ex(
      "ex-g8g10-1",
      "លំហាត់៖ បែងចែករូបរាងពីរ៉ាមីតប្រជាជន ៣ ប្រភេទ",
      "Three Population Pyramid Shapes",
      "តើពីរ៉ាមីតប្រជាជនទាំង ៣៖ (ក) បាតទូលាយកំពូលស្រួច, (ខ) រាងស៊ីឡាំងស្មើ, (គ) បាតរួមតូចកំពូលធំ ត្រូវនឹងប្រទេសណាខ្លះ?",
      "Match pyramid shapes (A) wide-base triangle, (B) column/beehive, (C) narrow-base/top-heavy to country stages:",
      "\\text{Expansive vs Stationary vs Constrictive}",
      [
        ["(ក) កំពុងអភិវឌ្ឍ (ក្មេងច្រើន) | (ខ) កំណើនថេរ | (គ) អភិវឌ្ឍចាស់ជរា (ឧ. ជប៉ុន)", "(A) Developing (youthful) | (B) Stationary | (C) Aging Developed (e.g., Japan)"],
        ["(ក) ជប៉ុន | (គ) កំពុងអភិវឌ្ឍវ័យក្មេង", "(A) Japan | (C) Young developing"],
        ["ទាំង ៣ រាងតំណាងប្រទេសក្រីក្រដូចគ្នា", "All 3 shapes indicate poverty"],
        ["រាងពីរ៉ាមីតមិនពាក់ព័ន្ធនឹងអាយុទេ", "Pyramid shape has no link to age"],
      ],
      "**ជំហានទី ១៖** បាតទូលាយ (Expansive) = កំណើតខ្ពស់កំពុងអភិវឌ្ឍ; ស៊ីឡាំង = ថេរ; បាតតូច-កំពូលធំ (Constrictive) = ចាស់ជរានៅជប៉ុន-អឺរ៉ុប!",
      "Expansive = youthful developing; Stationary = stable growth; Constrictive = aging developed.",
      "គ្រាន់តែមើលរាងក្រាហ្វពីរ៉ាមីត អ្នកភូមិវិទ្យាអាចទាយស្ថានភាពសាលារៀន ការងារ និងមន្ទីរពេទ្យប្រទេសមួយបានភ្លាម!",
    ),
  ],
  "les-g8-geo-u4-exam": [
    ex(
      "ex-g8gu4-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៨៖ សំយោគ GDP & កំណើន",
      "Final Economic Growth Calculation",
      "បើ GDP/មនុស្សនៃប្រទេសមួយបច្ចុប្បន្នគឺ $\$2\\,000$ ហើយកើន $10\\%$ ក្នុងឆ្នាំបន្ទាប់ តើ GDP/មនុស្សថ្មីស្មើប៉ុន្មាន?",
      "If GDP per capita stands at $2,000 and grows 10% next year, what is the new GDP per capita?",
      "2\\,000 \\times 1.10",
      [
        ["$2,200", "$2,200"],
        ["$2,010", "$2,010"],
        ["$2,500", "$2,500"],
        ["$4,000", "$4,000"],
      ],
      "**ជំហានទី ១៖** $2\\,000 + (2\\,000 \\times 0.10) = 2\\,000 + 200 = \\$2\\,200$!\nអបអរសាទរ! អ្នកបានបញ្ចប់មុខវិជ្ជា **ភូមិវិទ្យា ថ្នាក់ទី ៨** យ៉ាងល្អប្រសើរ!",
      "2,000 × 1.10 = $2,200! Congratulations on completing Grade 8 MoEYS Geography.",
      "ត្រៀមខ្លួនរួចរាល់សម្រាប់ភូមិវិទ្យាថ្នាក់ទី ៩ និងឌីប្លូម!",
    ),
  ],
};

export function getG8GeographyInlinePractice(
  lessonId: string,
): PracticeExercise[] | null {
  return G8_GEOGRAPHY_PRACTICE_EXERCISES[lessonId] || null;
}
