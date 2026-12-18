import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_GEOGRAPHY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-geo-03": chk(
    "g10g03-chk",
    "ហេតុអ្វីខេត្តបាត់ដំបង-ព្រៃវែងល្បីខាងដាំស្រូវ រីឯមណ្ឌលគិរី-រតនគិរីល្បីខាងកៅស៊ូ-កាហ្វេ-ម្រេច?",
    "Why do Battambang/Prey Veng excel in rice while Mondulkiri/Ratanakiri excel in rubber, coffee, and pepper?",
    [
      ["ទំនាបកណ្តាលមានដីល្បាប់លិចទឹកជំនន់ទន្លេសាប-មេគង្គ ចំណែកខ្ពង់រាបមានដីក្រហមបាសាល់ជ្រាបទឹកល្អមិនលិចទឹក", "Central alluvial floodplains suit flooded paddy, while well-drained red basalt plateaus nourish deep-rooted tree crops"],
      ["មណ្ឌលគិរីគ្មានទឹកភ្លៀងរដូវវស្សា", "Mondulkiri has zero wet season"],
      ["បាត់ដំបងស្ថិតនៅលើកំពូលភ្នំ 1,813 m", "Battambang sits at 1,813 m elevation"],
      ["កៅស៊ូដុះល្អតែក្នុងទឹកសមុទ្រប្រៃ", "Rubber needs salty seawater"],
    ],
    "លក្ខណៈដី-អាកាសធាតុនៃតំបន់ភូមិសាស្ត្រទាំង ៤ កំណត់ភាពសមស្របដំណាំ (Agro-ecological Suitability)។",
    "Regional soil drainage and topography dictate optimal agricultural specialization."
  ),
  "les-g10-geo-01": chk(
    "g10g01-chk",
    "ហេតុអ្វីថាមពលពន្លឺព្រះអាទិត្យ (Solar) ជួយបំពេញទំនប់វារីអគ្គិសនីកម្ពុជាបានល្អបំផុតនៅរដូវប្រាំង?",
    "Why does Solar PV pair ideally with Cambodia's hydropower dams during the dry season?",
    [
      ["រដូវប្រាំងទឹកវារីអគ្គិសនីស្រកតិច ចំពេលមេឃស្រឡះគ្មានពពកផ្តល់ពន្លឺថ្ងៃខ្លាំងបំផុតសម្រាប់ Solar", "Low dry-season river inflows coincide with cloudless sunny skies ideal for maximum Solar PV output"],
      ["Solar ដំណើរការតែពេលព្យុះមូសុងយប់ជ្រៅ", "Solar peaks during night storms"],
      ["ទំនប់វារីផលិតភ្លើងខ្លាំងបំផុតពេលគ្មានទឹក", "Dams peak when dry"],
      ["Solar ដុតធ្យូងថ្មក្នុងតំបន់ឆ្នេរ", "Solar burns coastal coal"],
    ],
    "វារីអគ្គិសនី (វស្សា) + Solar (ប្រាំង) = ប្រភពថាមពលស្អាតមានស្ថិរភាពពេញ ១២ ខែ!",
    "Monsoon hydro and sunny dry-season solar balance seasonal grid generation naturally."
  ),
  "les-g10-geo-02": chk(
    "g10g02-chk",
    "តើតំបន់រ៉ាមសារ (Ramsar) និងរបៀងអភិរក្សជីវចម្រុះមានតួនាទីខុសគ្នាយ៉ាងណា?",
    "How do Cambodia's Ramsar Sites and Biodiversity Corridors complement each other?",
    [
      ["រ៉ាមសារការពារដីសើមអន្តរជាតិ (បឹងឆ្មា ព្រែកទាល់ កោះកាពិ); របៀងតភ្ជាប់ព្រៃធំៗកុំឱ្យសត្វព្រៃដាច់ជម្រក-បង្កាត់ពូជជាន់ឈាម", "Ramsar protects international wetlands (Prek Toal, Boeung Chhmar); corridors link sanctuaries to prevent habitat fragmentation"],
      ["ទាំងពីរជាកន្លែងជីករ៉ែមាស", "Both are gold mining zones"],
      ["របៀងជាផ្លូវហាយវេសម្រាប់ឡានដឹកឈើ", "Corridors are logging highways"],
      ["រ៉ាមសារការពារតែវាលខ្សាច់ស្ងួត", "Ramsar covers dry deserts"],
    ],
    "ដីសើម + ព្រៃគោកតភ្ជាប់ = ការពារជីវចម្រុះពេញលេញទូទាំង $>40\\%$ នៃផ្ទៃប្រទេស!",
    "Wetland reserves plus connected forest corridors preserve genetic health across ecosystems."
  ),
  "les-g10-geo-u1-exam": chk(
    "g10gu1-chk",
    "តើគម្រោង REDD+ នៅកែវសីមា និងអេកូទេសចរណ៍ជីផាតបង្ហាញពីគោលការណ៍សេដ្ឋកិច្ចអភិរក្សអ្វី?",
    "What conservation-economics principle do Keo Seima REDD+ and Chi Phat ecotourism share?",
    [
      ["ប្រែក្លាយព្រៃឈើនៅរស់ឱ្យបង្កើតប្រាក់ចំណូលបន្តបន្ទាប់ដល់សហគមន៍ ដើម្បីឈ្នះការកាប់ឈើម្តងចប់", "Standing intact forests generate recurring community income (carbon credits + hospitality) outlasting one-off logging"],
      ["បិទប្រជាជនមិនឱ្យទទួលប្រាក់ចំណូល", "Forbid villagers from earning money"],
      ["កាប់ឈើលក់ទិញបន្ទះ Solar", "Log forests to buy solar"],
      ["លុបបំបាត់តំបន់ការពារទាំងអស់", "Abolish protected areas"],
    ],
    "ព្រៃរស់ = ឥណទានកាបូន REDD+ + ភ្ញៀវអេកូទេសចរណ៍ + រក្សាទឹកវារីអគ្គិសនី!",
    "Ecosystem stewardship becomes economically self-sustaining when communities reap direct rewards."
  ),
  "les-g10-geo-04": chk(
    "g10g04-chk",
    "ប្រទេសមួយមាន CBR = 22‰ និង CDR = 7‰។ តើអត្រាកំណើនធម្មជាតិ (%) ស្មើប៉ុន្មាន ហើយ DTM Stage ណា?",
    "A country has CBR = 22‰ and CDR = 7‰. Find its Natural Increase Rate (%) and likely DTM Stage:",
    [
      ["1.5% (15 ក្នុង 1,000) — កម្រិតមធ្យម DTM Stage 3 (កំណើតកំពុងថយចុះ)", "1.5% (15 per 1,000) — moderate DTM Stage 3"],
      ["2.9%", "2.9%"],
      ["15%", "15%"],
      ["0.15%", "0.15%"],
    ],
    "(22 - 7) / 1,000 = 15 / 1,000 = 1.5% (ដំណាក់កាលទី ៣ ដូចប្រទេសកម្ពុជាបច្ចុប្បន្ន)។",
    "(CBR - CDR) ÷ 10 converts per-thousand rates straight into % annual natural growth."
  ),
  "les-g10-geo-05": chk(
    "g10g05-chk",
    "តើ «ភាគលាភប្រជាសាស្ត្រ (Demographic Dividend)» របស់កម្ពុជាទាមទារលក្ខខណ្ឌអ្វីដើម្បីប្រែក្លាយជាកំណើនសេដ្ឋកិច្ចពិត?",
    "What essential condition transforms Cambodia's Demographic Dividend youth bulge into actual GDP growth?",
    [
      ["វិនិយោគលើការអប់រំ STEM ជំនាញវិជ្ជាជីវៈ សុខភាព និងការងារឧស្សាហកម្ម-សេវាកម្ម", "Investing in STEM education, vocational training, healthcare, and skilled jobs"],
      ["រង់ចាំដោយមិនបាច់បណ្តុះបណ្តាលជំនាញ", "Doing nothing until youths retire"],
      ["បង្កើនអត្រាកំណើត ១០ ដង", "Raising birth rates 10x"],
      ["កាត់បន្ថយសាលារៀនមធ្យមសិក្សា", "Cutting high schools"],
    ],
    "មនុស្សវ័យធ្វើការ (15–64 >63%) + ជំនាញបច្ចេកវិទ្យា + ការងារ = កំណើនចំណូលជាតិយ៉ាងលឿន!",
    "Education and productive employment unlock the economic dividend of a low dependency ratio."
  ),
  "les-g10-geo-06": chk(
    "g10g06-chk",
    "ហេតុអ្វីការពង្រីកផ្លូវថ្នល់តែមួយមុខនៅទីក្រុងធំមិនអាចបំបាត់ការកកស្ទះបាន បើគ្មានដឹកជញ្ជូនសាធារណៈ?",
    "Why does widening city roads alone fail to permanently cure traffic jams without public transit?",
    [
      ["ដោយសារ Induced Demand (ផ្លូវធំទាក់ទាញឡានឯកជនថែម) — រថយន្តក្រុង/រថភ្លើងក្រុងដឹកមនុស្សបានច្រើនដងលើផ្ទៃផ្លូវដដែល", "Induced demand refills extra lanes with private cars; public transit moves far more riders per lane"],
      ["ព្រោះឡានក្រុងស្ទះជាងឡាន ៤០ គ្រឿង", "One bus wastes more space than 40 cars"],
      ["ផ្លូវថ្នល់ធំបង្កើតភ្លៀងធ្លាក់ខ្លាំង", "Wide roads cause monsoon rain"],
      ["អ្នកទីក្រុងមិនចូលចិត្តធ្វើដំណើរទេ", "Urban citizens refuse to commute"],
    ],
    "Mass Transit (BRT/Rail) + ទីក្រុងបៃតង-ពហុប៉ូល ជាដំណោះស្រាយទីក្រុងប្រកបដោយចីរភាព។",
    "High-capacity public transit breaks the cycle of car-centric induced congestion."
  ),
  "les-g10-geo-u2-exam": chk(
    "g10gu2-chk",
    "ប្រទេសមួយមានកុមារ (0–14) = 22%, វ័យធ្វើការ (15–64) = 68%, ចាស់ (65+) = 10%។ គណនា Dependency Ratio:",
    "With 22% aged 0–14, 68% aged 15–64, and 10% aged 65+, compute the Total Dependency Ratio:",
    [
      ["47.1% ((22 + 10) ÷ 68 × 100)", "47.1% ((22 + 10) ÷ 68 × 100)"],
      ["32.0%", "32.0%"],
      ["68.0%", "68.0%"],
      ["14.7%", "14.7%"],
    ],
    "(22 + 10) / 68 × 100 ≈ 47.06% — សន្ទស្សន៍ចំណុះ <50% បង្ហាញពីសក្តានុពលភាគលាភប្រជាសាស្ត្រខ្លាំង!",
    "Dependent shares (32%) divided by working-age share (68%) yields ~47.1%.",
  ),
  "les-g10-geo-07": chk(
    "g10g07-chk",
    "ហេតុអ្វីកំពង់ផែទឹកជ្រៅក្រុងព្រះសីហនុ (PAS) ជួយទំនិញនាំចេញកម្ពុជាថោកជាងមុន?",
    "How does expanding Sihanoukville's deep-sea container port (PAS) make Cambodian exports more price-competitive?",
    [
      ["អនុញ្ញាតឱ្យនាវាកុងតឺន័រធំចតផ្ទាល់ មិនចាំបាច់ផ្ទេរកប៉ាល់តូច-បង់ថ្លៃ transshipment ច្រើនដង", "Direct mother-ship docking eliminates extra feeder transfers and port handling delays"],
      ["តម្រូវឱ្យដឹកអង្ករតាមយន្តហោះ", "Forces rice shipments onto airplanes"],
      ["បង្កើនពន្ធដឹកជញ្ជូន ៣ ដង", "Triples shipping tariffs"],
      ["បិទផ្លូវល្បឿនលឿនទៅភ្នំពេញ", "Closes the Phnom Penh expressway"],
    ],
    "ផ្លូវល្បឿនលឿន + ផ្លូវដែក + កំពង់ផែទឹកជ្រៅ = កាត់បន្ថយថ្លៃភស្តុភារកម្ម (Logistics Costs) យ៉ាងខ្លាំង!",
    "Direct deep-sea port calls lower freight costs and speed access to global markets."
  ),
  "les-g10-geo-08": chk(
    "g10g08-chk",
    "ប្រទេសមួយនាំចេញ 32 ពាន់លានដុល្លារ និងនាំចូល 35 ពាន់លានដុល្លារ (ភាគច្រើនជាគ្រឿងម៉ាស៊ីនសង់រោងចក្រ)។ តើ BOT ស្មើប៉ុន្មាន?",
    "Exports equal \$32B and imports equal \$35B (mostly factory equipment). Find the Balance of Trade:",
    [
      ["-$3B (ឱនភាពពាណិជ្ជកម្មបណ្តោះអាសន្ន ប៉ុន្តែនាំចូលម៉ាស៊ីនជួយផលិតនាំចេញអនាគត)", "-$3B Trade Deficit (productive capital imports boost future export capacity)"],
      ["+$3B អតិរេកពាណិជ្ជកម្ម", "+$3B Trade Surplus"],
      ["+$67B", "+$67B"],
      ["$0", "$0"],
    ],
    "BOT = Exports - Imports = 32 - 35 = -$3B; ការនាំចូលគ្រឿងម៉ាស៊ីនជាការវិនិយោគផលិតភាព។",
    "Exports minus imports gives -\$3B; capital machinery imports strengthen future exports."
  ),
  "les-g10-geo-09": chk(
    "g10g09-chk",
    "តើកម្ពុជាចូលអាស៊ានថ្ងៃណា ហើយច្រករបៀងសេដ្ឋកិច្ច GMS ភាគខាងត្បូងតភ្ជាប់ទីក្រុងណាខ្លះ?",
    "When did Cambodia join ASEAN, and which cities does the GMS Southern Economic Corridor connect?",
    [
      ["៣០ មេសា ១៩៩៩ • តភ្ជាប់ បាងកក – ប៉ោយប៉ែត – ភ្នំពេញ – បាវិត – ហូជីមិញ", "April 30, 1999 • Links Bangkok – Poipet – Phnom Penh – Bavet – Ho Chi Minh City"],
      ["៨ សីហា ១៩៦៧ • ភ្ជាប់តូក្យូ – ស៊ីដនី", "Aug 8, 1967 • Tokyo – Sydney"],
      ["៣១ ធ្នូ ២០១៥ • ភ្ជាប់ប៉ារីស – ឡុងដ៍", "Dec 31, 2015 • Paris – London"],
      ["១១ សីហា ១៨៦៣ • ភ្ជាប់ភ្នំពេញ – ឧដុង្គ", "Aug 11, 1863 • Phnom Penh – Oudong"],
    ],
    "កម្ពុជា (សមាជិកទី ១០, ១៩៩៩) ជាស្ពានគោកចំកណ្តាលច្រករបៀង GMS បាងកក–ភ្នំពេញ–ហូជីមិញ!",
    "Cambodia anchors the overland bridge inside the ASEAN Economic Community."
  ),
  "les-g10-geo-u3-exam": chk(
    "g10gu3-chk",
    "ក្នុងខ្សែច្រវាក់ឧស្សាហកម្មសំបកកង់កម្ពុជា តើជំពូក ១, ២, ៣ ភ្ជាប់គ្នាយ៉ាងណា?",
    "How do Units 1, 2, and 3 unite inside Cambodia's new rubber-to-tire export value chain?",
    [
      ["កៅស៊ូខ្ពង់រាប (U1) → យុវជនវ័យធ្វើការក្នុង SEZ (U2) → ផ្លូវល្បឿនលឿន/កំពង់ផែព្រះសីហនុនាំចេញ AEC/សកល (U3)", "Highland rubber (U1) → youth workforce in SEZs (U2) → expressway/deep-sea port exports (U3)"],
      ["នាំចូលសំបកកង់ទៅដាំកៅស៊ូ", "Import tires to plant trees"],
      ["ដឹកកៅស៊ូឆៅតាមយន្តហោះ ១០០%", "Air-freight raw sap"],
      ["កាប់ព្រៃការពារទាំងអស់", "Clear protected forests"],
    ],
    "ការតភ្ជាប់កសិកម្ម-កម្លាំងមនុស្ស-ហេដ្ឋារចនាសម្ព័ន្ធនាំមកនូវតម្លៃបន្ថែមខ្ពស់សម្រាប់ជាតិ!",
    "Vertical integration turns local commodities and skilled labor into competitive global exports."
  ),
};

const RAW_G10_GEOGRAPHY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-geo-03": [
    ex(
      "ex-g10-geo-03-1",
      "ផ្គូផ្គងដំណាំនឹងតំបន់ភូមិសាស្ត្ររូបវន្តទាំង ៤ កម្ពុជា",
      "Physiographic Agro-Zoning Drill",
      "កសិករ-វិនិយោគិនចង់ដាំ៖ (១) ស្រូវឡើងទឹក-ស្រូវក្រអូប, (២) កៅស៊ូ-កាហ្វេ-ម្រេចលើដីក្រហម, (៣) ម្រេចកំពត GI និងស្រែអំបិល។ ជ្រើសតំបន់ត្រឹមត្រូវ៖",
      "Match three investments to Cambodia's regions: (1) fragrant paddy rice, (2) basalt-soil rubber & coffee, (3) Kampot GI pepper & sea salt:",
      "Central Plains (Alluvial) | NE Plateaus (Red Basalt) | Coastal Zone",
      [
        ["(១) ទំនាបកណ្តាល (បាត់ដំបង-ព្រៃវែង) • (២) ខ្ពង់រាបឦសាន (មណ្ឌលគិរី-រតនគិរី-ត្បូងឃ្មុំ) • (៣) តំបន់ឆ្នេរសមុទ្រ", "(1) Central Plains • (2) NE Red Basalt Plateaus • (3) Coastal Zone"],
        ["(១) មណ្ឌលគិរី • (២) ភ្នំឱរ៉ាល់ • (៣) បាត់ដំបង", "(1) Mondulkiri • (2) Phnom Aural • (3) Battambang"],
        ["ទាំង ៣ ដាំនៅលើកំពូលភ្នំឱរ៉ាល់", "All 3 atop Phnom Aural"],
        ["ស្រូវដាំលើខ្សាច់ឆ្នេរប្រៃ", "Rice planted in salty beach sand"],
      ],
      "ការជ្រើសរើសដំណាំតាមលក្ខណៈដី-ទឹកនៃតំបន់ទាំង ៤ បង្កើនទិន្នផល និងចៀសវាងខូចដី!",
      "Matching crops to regional soil drainage and climate maximizes sustainable yields.",
      "ទន្ទឹមនឹងនេះ តំបន់ភ្នំនិរតី (ក្រវាញ) ផ្តល់ប្រភពវារីអគ្គិសនី និងអេកូទេសចរណ៍!"
    ),
  ],
  "les-g10-geo-01": [
    ex(
      "ex-g10-geo-01-1",
      "រៀបចំផែនការថាមពលប្រចាំឆ្នាំ វារីអគ្គិសនី + Solar",
      "Seasonal Power Grid Planning Drill",
      "នៅខែមីនា–មេសា (រដូវប្រាំងក្តៅខ្លាំង) កម្ពស់ទឹកក្នុងទំនប់វារីអគ្គិសនីធ្លាក់ទាប ឯតម្រូវការម៉ាស៊ីនត្រជាក់កើនឡើង។ តើប្រភពថាមពលបៃតងណាសង្គ្រោះបណ្តាញភ្លើងជាតិ?",
      "During peak dry-season March–April heat, reservoir inflows dip while cooling electricity demand spikes. Which clean energy covers the daytime gap?",
      "Dry Sunny Noon → Solar PV Farms Peak!",
      [
        ["**កសិដ្ឋានថាមពលពន្លឺព្រះអាទិត្យ (Solar PV Farms)** ដូចជានៅកំពង់ស្ពឺ ពោធិ៍សាត់ បាវិត (ផ្គុំជាមួយអាគុយស្តុក BESS)", "**Utility-scale Solar PV Farms** (e.g., Kampong Speu, Pursat, Bavet paired with battery storage)"],
        ["ការបន្ថែមទំនប់វារីអគ្គិសនីទទេគ្មានទឹក", "Empty hydro turbines without river flow"],
        ["ការនាំចូលម៉ាស៊ីនដុតឈើព្រៃឡង់", "Burning protected forest logs"],
        ["ការបិទអគ្គិសនីទាំងស្រុង ៦ ខែ", "6-month nationwide blackouts"],
      ],
      "កម្លាំង Solar ឡើងអតិបរមាចំពេលថ្ងៃរដូវប្រាំង — ផ្គូផ្គងល្អឥតខ្ចោះជាមួយទំនប់វារីរដូវវស្សា!",
      "Peak dry-season solar insolation complements wet-season hydroelectric generation cleanly.",
      "កត្តានេះជួយបន្ថយការពឹងផ្អែកលើធ្យូងថ្មនាំចូល និងរក្សាតម្លៃភ្លើងប្រកួតប្រជែង។"
    ),
  ],
  "les-g10-geo-02": [
    ex(
      "ex-g10-geo-02-1",
      "វិភាគសេដ្ឋកិច្ចអភិរក្ស៖ ជីផាត & REDD+ កែវសីមា",
      "Conservation Finance Case Drill",
      "ភូមិមួយនៅក្បែរដែនជម្រកសត្វព្រៃធ្លាប់កាប់ឈើ និងដាក់អន្ទាក់។ តើគម្រោង ២ ណាអាចផ្តល់ប្រាក់ចំណូលថេរឱ្យភូមិឈប់កាប់ព្រៃ?",
      "How can two market-linked conservation tools replace illegal logging and snaring with steady village income?",
      "CBET Tourism + REDD+ Forest Carbon Credits",
      [
        ["**អេកូទេសចរណ៍សហគមន៍ (CBET)** (មគ្គុទ្ទេសក៍/ផ្ទះស្នាក់) និង **ឥណទានកាបូន REDD+** (លក់តម្លៃព្រៃរក្សាកាបូន)", "**Community-Based Ecotourism (CBET)** and **REDD+ Carbon Credits** paying for living forests"],
        ["បើករោងចក្រដុតធ្យូងក្នុងព្រៃការពារ", "Open charcoal kilns inside sanctuaries"],
        ["ចែកកាំភ្លើងប្រមាញ់ដល់ភ្ញៀវទេសចរ", "Distribute hunting rifles to visitors"],
        ["បូមដីល្បាប់ព្រែកទាល់លក់ទាំងអស់", "Dredge away Prek Toal wetlands"],
      ],
      "នៅពេលព្រៃឈើនៅរស់ផ្តល់ប្រាក់ចំណូលចិញ្ចឹមគ្រួសារជាប្រចាំ អ្នកភូមិក្លាយជាឆ្មាំព្រៃការពារធម្មជាតិដ៏រឹងមាំ!",
      "Aligning conservation with steady livelihoods converts former poachers into committed rangers.",
      "គម្រោងជីផាត និងកែវសីមាជាគំរូជោគជ័យដែលទទួលស្គាល់ជាអន្តរជាតិ!"
    ),
  ],
  "les-g10-geo-u1-exam": [
    ex(
      "ex-g10-geo-u1-1",
      "សំយោគជំពូក ១ ៖ ដោះស្រាយជម្លោះអភិវឌ្ឍន៍ និងការពារដីសើម",
      "Unit 1 Sustainable Zoning Capstone",
      "សាលាខេត្តមួយចង់បង្កើនប្រាក់ចំណូលកសិកម្ម និងទេសចរណ៍នៅក្បែរតំបន់ **រ៉ាមសារព្រែកទាល់**។ តើជម្រើសណាធានាចីរភាពទាំងសេដ្ឋកិច្ច និងសត្វស្លាបកម្រ?",
      "A province bordering the Prek Toal Ramsar wetland wants higher rural incomes without harming rare waterbirds. Choose the best strategy:",
      "Ecotourism Buffer + High-Yield Existing Rice Fields + Organic Compost",
      [
        ["រៀបចំ **ទេសចរណ៍ទស្សនាសត្វស្លាបតាមរដូវ (CBET)** + បង្កើនទិន្នផលស្រែមានស្រាប់នៅតំបន់ខាងក្រៅដោយកាត់បន្ថយថ្នាំគីមីពុល", "Community birdwatching ecotourism outside core nesting zones + higher yields on existing fields with reduced toxic runoff"],
        ["បង្ហូរទឹកដីសើមព្រែកទាល់ឱ្យស្ងួតដាំដំឡូងមី", "Drain Prek Toal entirely for cassava"],
        ["សង់រោងចក្រស៊ីម៉ង់ត៍ចំកណ្តាលកន្លែងពងកូន", "Build a cement kiln inside bird rookeries"],
        ["បាញ់ថ្នាំពុលសម្លាប់ត្រីក្នុងបឹង", "Spray pesticides over lake fish"],
      ],
      "ការពារតំបន់ស្នូលរ៉ាមសារ (Core Zone) + ប្រាក់ចំណូលអេកូទេសចរណ៍ + កាត់បន្ថយជាតិពុលគីមីហូរចូលបឹង!",
      "Buffer zoning preserves critical wetland habitats while unlocking sustainable village tourism.",
      "បច្ចេកទេសត្រួតពិនិត្យតំបន់ស្នូល-តំបន់ទ្រនាប់ (Core–Buffer Zoning) ប្រើប្រាស់គ្រប់តំបន់ការពារ UNESCO/Ramsar។"
    ),
  ],
  "les-g10-geo-04": [
    ex(
      "ex-g10-geo-04-1",
      "គណនាដង់ស៊ីតេ និងអត្រាកំណើនប្រជាជនខេត្តគំរូ",
      "Density & Natural Growth Calculation",
      "ខេត្ត K មានប្រជាជន $1,200,000$ នាក់, ផ្ទៃដី $8,000\\text{ km}^2$, អត្រាកំណើត $\\text{CBR}=20\\text{‰}$, អត្រាស្លាប់ $\\text{CDR}=5\\text{‰}$។ រក **ដង់ស៊ីតេ ($D$)** និង **កំណើនធម្មជាតិ (%)**៖",
      "Province K has 1,200,000 people across 8,000 km², CBR = 20‰, CDR = 5‰. Compute Density (D) and Natural Increase (%):",
      "D = P ÷ A | R = (CBR - CDR) ÷ 10",
      [
        ["D = 150 នាក់/km² • R = 1.5% ក្នុង ១ ឆ្នាំ", "D = 150 people/km² • R = 1.5% per year"],
        ["D = 15 នាក់/km² • R = 2.5%", "D = 15/km² • R = 2.5%"],
        ["D = 960 នាក់/km² • R = 15%", "D = 960/km² • R = 15%"],
        ["D = 150 នាក់/km² • R = 0.15%", "D = 150/km² • R = 0.15%"],
      ],
      "$D = \\frac{1,200,000}{8,000} = 150\\text{ នាក់/km}^2$; $R = \\frac{20 - 5}{10} = 1.5\\%$!",
      "1,200,000 ÷ 8,000 = 150/km²; (20 − 5)/10 = 1.5% annual growth.",
      "កុំភ្លេចចែក $10$ ពេលបំប្លែងអត្រា «ក្នុង ១,០០០ នាក់» ទៅ «ភាគរយ (%)»!"
    ),
  ],
  "les-g10-geo-05": [
    ex(
      "ex-g10-geo-05-1",
      "វិភាគពីរ៉ាមីតប្រជាជន ៣ រូបរាង (Expansive vs Constrictive)",
      "Pyramid Diagnosis Lab Drill",
      "ប្រៀបធៀបប្រទេស ២៖ ប្រទេស M មានបាត $0\\text{–}14$ ធំទូលាយខ្លាំង កំពូលស្រួច; ប្រទេស N មានបាតតូចជាងក្រុមអាយុ ៤០–៦០ ឆ្នាំ។ តើមួយណាត្រូវការ **មន្ទីរពេទ្យថែទាំមនុស្សចាស់ និង Robot** ហើយមួយណាត្រូវការ **សាលាបឋមសិក្សាបន្ថែម**?",
      "Country M has a wide triangle base; Country N has an inverted/constrictive base narrower than ages 40–60. Match policy needs:",
      "Triangle (M) = Youth Schools/Jobs | Constrictive Urn (N) = Elder Care & Automation",
      [
        ["M ត្រូវការ **សាលារៀន-បណ្តុះបណ្តាលយុវជន**; N ត្រូវការ **ប្រព័ន្ធថែទាំជនចាស់-សោធន និងស្វ័យប្រវត្តិកម្ម Robot**", "M needs schools & youth training; N needs elder care, pensions & workplace automation"],
        ["M ត្រូវការបិទសាលាបឋមសិក្សាទាំងអស់", "M must close elementary schools"],
        ["N ត្រូវការមត្តេយ្យបន្ថែម ១០ ដង", "N faces kindergarten overcrowding"],
        ["ទាំងពីរមានតម្រូវការដូចគ្នាបេះបិទ", "Both need identical policies"],
      ],
      "រូបរាងពីរ៉ាមីតប្រជាជនប្រាប់អ្នករៀបចំផែនការជាតិឱ្យវិនិយោគថវិកាត្រូវនឹងក្រុមអាយុ!",
      "Reading pyramid bars directs public budgets toward youth schooling or elder healthcare accurately.",
      "កម្ពុជាស្ថិតក្នុងចន្លោះកណ្តាលកំពុងផ្លាស់ពីត្រីកោណទៅរកភាគលាភប្រជាសាស្ត្រ!"
    ),
  ],
  "les-g10-geo-06": [
    ex(
      "ex-g10-geo-06-1",
      "វិនិច្ឆ័យបញ្ហាទឹកជំនន់ក្រុង និងចរាចរណ៍ Primate City",
      "Smart Urban Planning Drill",
      "សង្កាត់មួយនៅកណ្តាលក្រុងធំលិចទឹករាល់ពេលភ្លៀងខ្លាំង ក្រោយលុបបឹងស្តុកទឹកជុំវិញអស់ហើយចាក់បេតុងពេញផ្ទៃដី។ តើគួរប្រើវិធានការទីក្រុងឆ្លាតវៃអ្វី?",
      "An urban district floods after every storm once retention lakes were filled and paved with asphalt. Select the Sponge City remedy:",
      "Permeable Surfaces + Retention Wetlands/Parks + Upgraded Storm Sewers",
      [
        ["ស្តារ-រក្សា **បឹង/ប្រឡាយស្តុកទឹក**, សួនបៃតង, ឥដ្ឋជ្រាបទឹក (Permeable Pavements) និងពង្រីកប្រព័ន្ធលូបង្ហូរទឹកភ្លៀងដាច់ពីលូស្អុយ", "Restore retention lakes/canals, permeable green parks, and upgrade separated storm-drainage infrastructure"],
        ["ចាក់កៅស៊ូបិទបន្ថែមលើផ្ទៃសួនច្បារទាំងអស់", "Pave over every remaining park"],
        ["ដំឡើងភ្លើងស្តុបកាន់តែច្រើន", "Add traffic lights to stop floodwater"],
        ["កាត់បន្ថយទំហំលូឱ្យតូចជាងមុន", "Shrink underground storm pipes"],
      ],
      "វិធីសាស្ត្រ **Sponge City** ជួយស្រូប-ពន្យឺតលំហូរទឹកភ្លៀងលើដី កាត់បន្ថយការជន់លិចភ្លាមៗ!",
      "Sponge City architecture restores natural water storage capacity across dense urban neighborhoods.",
      "ភ្ជាប់ជាមួយដឹកជញ្ជូនសាធារណៈ (BRT/រថយន្តក្រុង) បង្កើតទីក្រុងរស់នៅងាយស្រួល និងស្អាត!"
    ),
  ],
  "les-g10-geo-u2-exam": [
    ex(
      "ex-g10-geo-u2-1",
      "សំយោគជំពូក ២ ៖ ពីរ៉ាមីត + សន្ទស្សន៍ចំណុះ + កំណើនសរុប",
      "Full Demographic Synthesis Problem",
      "ទីក្រុង C មានកំណើត $24,000$, ស្លាប់ $8,000$, អ្នកចូលចំណាកស្រុក $14,000$, ចេញ $4,000$។ វ័យធ្វើការ ($15\\text{–}64$) $= 70\\%$, កុមារ $= 22\\%$, ចាស់ $= 8\\%$។ រកកំណើនសរុប និង DR៖",
      "City C logs 24k births, 8k deaths, 14k in-migrants, 4k out-migrants; age shares 22% (0–14), 70% (15–64), 8% (65+). Find Net Change & DR:",
      "ΔP = (24-8)+(14-4) | DR = (22+8)/70 × 100",
      [
        ["កំណើនសរុប **$+26,000$ នាក់** • $\\text{DR} \\approx 42.9\\%$ (ភាគលាភប្រជាសាស្ត្រខ្ពស់!)", "Net Growth **+26,000** • **DR ≈ 42.9%** (high demographic dividend)"],
        ["$+16,000$ នាក់ • $\\text{DR} = 70\\%$", "+16,000 • DR = 70%"],
        ["$+30,000$ នាក់ • $\\text{DR} = 30\\%$", "+30,000 • DR = 30%"],
        ["$+10,000$ នាក់ • $\\text{DR} = 100\\%$", "+10,000 • DR = 100%"],
      ],
      "$(24,000-8,000)+(14,000-4,000) = 16,000 + 10,000 = +26,000$; $\\text{DR} = \\frac{30}{70}\\times 100 \\approx 42.9\\%$!",
      "Combine natural growth (+16k) with net in-migration (+10k) = +26k; 30/70 = 42.9% DR.",
      "លំហាត់ ២ ជំហាននេះជួយពង្រឹងជំនាញគណនាប្រជាសាស្ត្រទិន្នន័យពិត!"
    ),
  ],
  "les-g10-geo-07": [
    ex(
      "ex-g10-geo-07-1",
      "ជ្រើសរើសប្រព័ន្ធដឹកជញ្ជូន Multimodal ពីភ្នំពេញ/ខេត្តទៅអឺរ៉ុប",
      "Export Logistics Cost Drill",
      "រោងចក្រកាត់ដេរនៅ SEZ ភ្នំពេញត្រូវនាំចេញសម្លៀកបំពាក់ ៥០ ទូកុងតឺន័រទៅអឺរ៉ុបដោយតម្លៃសមរម្យ និងទៀងពេល។ តើគួររៀបចំផ្លូវណា?",
      "A Phnom Penh SEZ garment plant exports 50 containers to Europe balancing low freight cost and speed. Choose the optimal route:",
      "Phnom Penh → Expressway/Rail/River → Sihanoukville Deep-Sea Port (PAS)",
      [
        ["**ផ្លូវល្បឿនលឿន (ឬផ្លូវដែក/ទូក PPAP) $\\rightarrow$ កំពង់ផែទឹកជ្រៅព្រះសីហនុ (PAS)** ផ្ទុកនាវាសមុទ្រទៅអឺរ៉ុប", "**Expressway/Rail/River Barge → Sihanoukville Deep-Sea Port (PAS)** ocean shipping to Europe"],
        ["ជួលយន្តហោះដឹកទាំង ៥០ កុងតឺន័រ", "Charter cargo airplanes for all 50 heavy containers"],
        ["ដឹកតាមរ៉ឺម៉កកង់បីទៅមណ្ឌលគិរី", "Haul containers to Mondulkiri by tuk-tuk"],
        ["ដឹកតាមផ្លូវជាតិទៅខេត្តកោះកុងឥតកំពង់ផែ", "Truck into roadless beaches"],
      ],
      "ផ្លូវល្បឿនលឿនភ្នំពេញ–ព្រះសីហនុ + កំពង់ផែ PAS ជាឆ្អឹងខ្នងភស្តុភារកម្មនាំចេញចម្បងរបស់កម្ពុជា!",
      "Expressway speed to Sihanoukville's ocean berths slashes export lead times and shipping cost.",
      "ចំណែកគំរូផ្លូវអាកាសប្រើសម្រាប់សំណាកតូចៗបន្ទាន់ (Sample Garments) ឬទំនិញអេឡិចត្រូនិចស្រាលថ្លៃ!"
    ),
  ],
  "les-g10-geo-08": [
    ex(
      "ex-g10-geo-08-1",
      "គណនា BOT និងវាយតម្លៃទិសដៅធ្វើពិពិធកម្ម SEZ",
      "Trade Balance & SEZ Analysis Drill",
      "ប្រទេសមួយនាំចេញសម្លៀកបំពាក់ $12\\text{B}$, អេឡិចត្រូនិច-សំបកកង់ $6\\text{B}$, កសិផល $5\\text{B}$; នាំចូលប្រេង-ក្រណាត់-ម៉ាស៊ីន $21\\text{B}$។ គណនា BOT៖",
      "Country M exports \$12B garments, \$6B electronics/tires, \$5B agri-food; imports \$21B fuel, fabric & machinery. Calculate BOT:",
      "Total X = 12 + 6 + 5 = 23B | BOT = X - M",
      [
        ["**$+2\\text{ ពាន់លានដុល្លារ}$ (អតិរេកពាណិជ្ជកម្ម Trade Surplus)** ជួយដោយវិស័យអេឡិចត្រូនិច-កសិផលថ្មីៗ", "**+$2 billion Trade Surplus**, strengthened by electronics and agro-exports"],
        ["$-2\\text{ ពាន់លានដុល្លារ}$", "-$2 billion Deficit"],
        ["$+44\\text{ ពាន់លានដុល្លារ}$", "+$44 billion"],
        ["$-11\\text{ ពាន់លានដុល្លារ}$", "-$11 billion"],
      ],
      "នាំចេញសរុប $= 12 + 6 + 5 = 23\\text{B}$; $\\text{BOT} = 23 - 21 = +2\\text{B}$ (Surplus) — បង្ហាញផលវិជ្ជមាននៃ **ការធ្វើពិពិធកម្មនាំចេញ**!",
      "Summing diversified export lines (\$23B) minus imports (\$21B) gives a +\$2B surplus.",
      "ប្រសិនបើគ្មានផលិតផលថ្មី $6\\text{B}$ ទេ ប្រទេសនឹងធ្លាក់ឱនភាព $-4\\text{B}$ — ទើបពិពិធកម្មសំខាន់ខ្លាំង!"
    ),
  ],
  "les-g10-geo-09": [
    ex(
      "ex-g10-geo-09-1",
      "វិភាគអត្ថប្រយោជន៍ទីតាំងកម្ពុជាលើច្រករបៀង GMS និង AEC",
      "GMS Corridor & Thailand+1 Drill",
      "ហេតុអ្វីរោងចក្រជប៉ុននៅបាងកកសម្រេចបើកសាខាដំឡើងខ្សែភ្លើងរថយន្តនៅ **SEZ ប៉ោយប៉ែត**?",
      "Why do Japanese automotive wire-harness makers in Bangkok open satellite assembly plants in Poipet SEZ?",
      "GMS Corridor + Youth Labor + AEC Zero Tariffs",
      [
        ["ប្រើច្រករបៀងគោក **GMS ភ្ជាប់ជិតបាងកក (៣–៤ ម៉ោង)** + **កម្លាំងយុវជនកម្ពុជា** + **ពន្ធ 0% AEC** បង្កើតគំរូ 'Thailand+1'", "GMS road proximity (~3–4 hrs to Bangkok) + young Cambodian workforce + 0% AEC tariffs ('Thailand+1')"],
        ["ប៉ោយប៉ែតជាកំពង់ផែសមុទ្រទឹកជ្រៅ", "Poipet is an ocean deep-water harbor"],
        ["ពន្ធគយអាស៊ានឡើងដល់ ១០០%", "ASEAN tariffs rose to 100%"],
        ["គ្មានផ្លូវជាតិភ្ជាប់ថៃទេ", "No highways link Poipet to Thailand"],
      ],
      "គំរូភូមិសាស្ត្រសេដ្ឋកិច្ចព្រំដែនទាញយកប្រយោជន៍ពីកម្លាំងពលកម្ម និងការតភ្ជាប់អាស៊ាន។",
      "Border SEZs capitalize on overland corridors, AEC zero tariffs, and regional cost complementarity.",
      "ដូចគ្នានេះ SEZ បាវិត (ជាប់វៀតណាម) ទាក់ទាញរោងចក្រកង់ និងគ្រឿងបង្គំច្រើនដែរ!"
    ),
  ],
  "les-g10-geo-u3-exam": [
    ex(
      "ex-g10-geo-u3-1",
      "សំយោគបញ្ចប់ថ្នាក់ទី ១០ ៖ អភិវឌ្ឍកម្ពុជាក្នុងយុគសម័យអាស៊ាន-បៃតង",
      "Grade 10 Geography National Policy Capstone",
      "ដើម្បីឱ្យកម្ពុជាឈានដល់ប្រទេសចំណូលខ្ពស់ប្រកបដោយចីរភាព តើសសរស្តម្ភទាំង ៣ ណាពីជំពូក ១, ២, ៣ ត្រូវដើរព្រមគ្នា?",
      "Which triad unifying Units 1, 2, and 3 best secures Cambodia's sustainable high-income trajectory?",
      "Clean Grid & Conservation (U1) + STEM Youth Dividend (U2) + Deep-Sea/AEC Trade Value-Add (U3)",
      [
        ["**បរិស្ថាន-ថាមពលស្អាត Solar/ព្រៃ >40% (U1) + អប់រំ STEM យុវជន (U2) + ភស្តុភារកម្ម-ឧស្សាហកម្មកែច្នៃតម្លៃខ្ពស់ AEC (U3)**", "**Clean Solar/Forest >40% (U1) + STEM-skilled Youth (U2) + Efficient Port/SEZ Value-Added Exports (U3)**"],
        ["ពឹង ១០០% លើការនាំចេញឈើឆៅ និងធ្យូងថ្ម", "100% raw timber & coal reliance"],
        ["បិទសាកលវិទ្យាល័យ និងផ្អាកកំពង់ផែព្រះសីហនុ", "Close universities and Sihanoukville Port"],
        ["លុបបឹងទាំងអស់នៅភ្នំពេញ និងកាប់ព្រៃកោងកាង", "Drain city lakes and clear coastal mangroves"],
      ],
      "ភូមិវិទ្យាបង្រៀនឱ្យមើលឃើញទំនាក់ទំនងរវាងដី-ធម្មជាតិ ប្រជាជន និងបណ្តាញសេដ្ឋកិច្ចអន្តរជាតិ!",
      "Sustainable development unites natural capital, STEM human talent, and competitive regional logistics.",
      "អបអរសាទរ! អ្នកបានបញ្ចប់គ្រប់មេរៀន និងលំហាត់ភូមិវិទ្យាថ្នាក់ទី ១០ ទាំង ១២ ប្រកបដោយភាពជោគជ័យ!"
    ),
  ],
};

export function getG10GeographyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_GEOGRAPHY_EXERCISES[lessonId];
}
