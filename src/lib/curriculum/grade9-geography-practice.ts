import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G9_GEOGRAPHY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g9-geo-01": chk(
    "g9geo01-chk",
    "ប្រសិនបើខេត្តមួយមាន CBR = 20‰ និង CDR = 5‰ តើអត្រាកំណើនធម្មជាតិ (RNI) គិតជា % ស្មើប៉ុន្មាន?",
    "If a province has CBR = 20‰ and CDR = 5‰, what is its Rate of Natural Increase (RNI) in percent?",
    [
      ["1.5%", "1.5%"],
      ["15%", "15%"],
      ["2.5%", "2.5%"],
      ["0.15%", "0.15%"],
    ],
    "RNI = 20‰ − 5‰ = 15‰; ចែកនឹង 10 ដើម្បីបម្លែងទៅភាគរយ → 1.5%។",
    "RNI = 20‰ − 5‰ = 15‰; divide by 10 to get 1.5%."
  ),
  "les-g9-geo-03": chk(
    "g9geo03-chk",
    "តើតំបន់ភូមិសាស្ត្រណាដែលល្បីល្បាញខាងរ៉ែថ្មកំបោរសម្រាប់ស៊ីម៉ង់ត៍ និងរ៉ែមាសឧស្សាហកម្មនៅកម្ពុជារៀងគ្នា?",
    "Which provinces respectively hold major cement limestone and industrial gold deposits in Cambodia?",
    [
      ["កំពត-បាត់ដំបង (ថ្មកំបោរ) និង មណ្ឌលគិរី (មាសអូរខ្វាវ)", "Kampot–Battambang (limestone) and Mondulkiri (Okvau gold)"],
      ["ប៉ៃលិន (ថ្មកំបោរ) និង ស្វាយរៀង (មាស)", "Pailin (limestone) and Svay Rieng (gold)"],
      ["ព្រៃវែង (ថ្មកំបោរ) និង កែប (មាស)", "Prey Veng (limestone) and Kep (gold)"],
      ["កណ្តាល (ថ្មកំបោរ) និង តាកែវ (មាស)", "Kandal (limestone) and Takeo (gold)"],
    ],
    "ភ្នំថ្មកំបោរនៅកំពត-បាត់ដំបងផលិតស៊ីម៉ង់ត៍ ចំណែកអូរខ្វាវនៅមណ្ឌលគិរីជាអណ្តូងមាសខ្នាតឧស្សាហកម្ម។",
    "Kampot/Battambang karst supplies cement limestone, while Okvau in Mondulkiri hosts industrial gold."
  ),
  "les-g9-geo-02": chk(
    "g9geo02-chk",
    "តើកំពង់ផែណាជាច្រកសមុទ្រទឹកជ្រៅតែមួយគត់របស់កម្ពុជាសម្រាប់នាវាកុងតឺន័រអន្តរជាតិធំៗ?",
    "Which facility serves as Cambodia's sole deep-water seaport for large international cargo ships?",
    [
      ["កំពង់ផែស្វយ័តក្រុងព្រះសីហនុ", "Sihanoukville Autonomous Port"],
      ["កំពង់ផែស្វយ័តភ្នំពេញ", "Phnom Penh Autonomous Port"],
      ["កំពង់ផែកំពង់ឆ្នាំង", "Kampong Chhnang Port"],
      ["កំពង់ផែក្រចេះ", "Kratie Port"],
    ],
    "កំពង់ផែស្វយ័តក្រុងព្រះសីហនុស្ថិតលើឈូងសមុទ្រថៃជាកំពង់ផែទឹកជ្រៅតែមួយគត់របស់កម្ពុជា។",
    "Sihanoukville Autonomous Port on the Gulf of Thailand is Cambodia's sole deep-water maritime gateway."
  ),
  "les-g9-geo-u1-exam": chk(
    "g9geou1-chk",
    "ប្រសិនបើកម្ពុជាមានប្រជាជនអាយុ 15–64 ឆ្នាំលើស 60% តើកត្តាអ្វីធ្វើឱ្យភាគលាភប្រជាសាស្ត្រក្លាយជាកំណើនសេដ្ឋកិច្ចពិតប្រាកដ?",
    "With >60% of Cambodians aged 15–64, what turns that demographic dividend into sustained income growth?",
    [
      ["វិនិយោគលើអប់រំ STEM ជំនាញវិជ្ជាជីវៈ និងឧស្សាហកម្មកែច្នៃតម្លៃបន្ថែម", "Investing in STEM/TVET skills and higher-value processing industries"],
      ["កាត់បន្ថយការអប់រំវិទ្យាល័យ", "Cutting secondary education"],
      ["បិទតំបន់សេដ្ឋកិច្ចពិសេសទាំងអស់", "Closing all Special Economic Zones"],
      ["បញ្ឈប់ពាណិជ្ជកម្មតាមកំពង់ផែក្រុងព្រះសីហនុ", "Halting Sihanoukville Port trade"],
    ],
    "កម្លាំងពលកម្មវ័យក្មេងទាមទារជំនាញខ្ពស់ និងការងារតម្លៃបន្ថែមទើបបង្កើនផលិតភាពជាតិ។",
    "Skilled training plus value-added industrial/service jobs convert a young labor pool into higher productivity."
  ),
  "les-g9-geo-04": chk(
    "g9geo04-chk",
    "តើសណ្ឋានដីប្រទេសចិនទេរតាមទិសដៅណា ហើយទន្លេយ៉ាងសេ និងហួងហេហូរទៅមហាសមុទ្រណា?",
    "In which direction does China's three-step terrain slope, and into which ocean do the Yangtze and Yellow rivers flow?",
    [
      ["ទេរពីលិចទៅកើត ហូរចូលមហាសមុទ្រប៉ាស៊ីហ្វិក", "West to east, flowing into the Pacific Ocean"],
      ["ទេរពីកើតទៅលិច ហូរចូលមហាសមុទ្រអាត្លង់ទិក", "East to west, flowing into the Atlantic Ocean"],
      ["ទេរពីត្បូងទៅជើង ហូរចូលមហាសមុទ្រអាកទិក", "South to north into the Arctic"],
      ["រាបស្មើទាំងស្រុងគ្មានខ្ពង់រាប", "Completely flat with no plateaus"],
    ],
    "ខ្ពង់រាបទីបេនៅខាងលិចខ្ពស់បំផុត ទេរចុះទៅវាលទំនាបខាងកើតជាប់មហាសមុទ្រប៉ាស៊ីហ្វិក។",
    "From the western Tibetan Plateau down to eastern Pacific coastal plains."
  ),
  "les-g9-geo-05": chk(
    "g9geo05-chk",
    "តើ «បដិវត្តន៍បៃតង (Green Revolution)» ទសវត្សរ៍ ១៩៦០ នៅឥណ្ឌាបានប្រើបច្ចេកវិទ្យាសំខាន់អ្វីខ្លះដើម្បីបង្កើនផលិតកម្មស្បៀង?",
    "Which core inputs powered India's 1960s Green Revolution to achieve food security?",
    [
      ["ពូជដំណាំទិន្នផលខ្ពស់ (HYV) ប្រព័ន្ធធារាសាស្ត្រ និងជីគីមី", "High-Yield Variety (HYV) seeds, irrigation, and chemical fertilizers"],
      ["ការកាត់បន្ថយផ្ទៃដីដាំដុះស្រូវសាលី 90%", "Cutting wheat farmland by 90%"],
      ["ការនាំចូលអាហារទាំងស្រុងពីចិន", "Importing 100% of food from China"],
      ["ការបញ្ឈប់ប្រព័ន្ធស្រោចស្រពទាំងអស់", "Eliminating irrigation systems"],
    ],
    "HYV seeds + irrigation + fertilizers + mechanization raised wheat and rice yields dramatically in Punjab and Haryana.",
    "HYV seeds, irrigation, and fertilizers transformed India into a net grain producer."
  ),
  "les-g9-geo-06": chk(
    "g9geo06-chk",
    "តើទីក្រុងណារបស់ឥណ្ឌាត្រូវបានហៅថា «Silicon Valley of India» ហើយកម្លាំងស្នូលសេដ្ឋកិច្ចចិនខុសពីឥណ្ឌាយ៉ាងដូចម្តេច?",
    "Which city is the 'Silicon Valley of India', and how does China's core specialization differ from India's?",
    [
      ["បាងហ្គាឡូ (Bengaluru); ចិននាំមុខផលិតកម្មឧស្សាហកម្ម ឯឥណ្ឌានាំមុខសេវាកម្ម IT", "Bengaluru; China leads in manufacturing exports while India leads in IT software/services"],
      ["មុំបៃ; ចិនគ្មានរោងចក្រ ឯឥណ្ឌាផលិតដែកច្រើនបំផុត", "Mumbai; China has zero factories while India dominates heavy manufacturing"],
      ["ដេលី; ប្រទេសទាំងពីរពឹងតែលើទេសចរណ៍ឆ្នេរ", "Delhi; both rely purely on beach tourism"],
      ["ហ្សៃពួរ; ប្រទេសទាំងពីរមានសេដ្ឋកិច្ចដូចគ្នាទាំងស្រុង", "Jaipur; both have identical economic splits"],
    ],
    "Bengaluru ជាមជ្ឈមណ្ឌល IT ឥណ្ឌា; ចិនល្បីខាងរោងចក្រឧស្សាហកម្ម និងហេដ្ឋារចនាសម្ព័ន្ធ ឯឥណ្ឌាល្បីខាងសូហ្វវែរ-ឱសថ។",
    "Bengaluru anchors India's IT boom; China is the 'World's Factory' while India excels in IT, software, and pharmaceuticals."
  ),
  "les-g9-geo-u2-exam": chk(
    "g9geou2-chk",
    "តើការបង្កើតតំបន់ SEZ នៅឆ្នេរចិន (ឧ. ស៊ិនជិន ១៩៧៨) និងបដិវត្តន៍បៃតងនៅឥណ្ឌាមានភាពខុសគ្នាស្នូលយ៉ាងដូចម្តេច?",
    "How did China's 1978 coastal SEZs differ from India's Green Revolution in strategic objective?",
    [
      ["SEZ ចិនផ្តោតលើឧស្សាហកម្មនាំចេញនិងទុនបរទេស; បដិវត្តន៍បៃតងឥណ្ឌាផ្តោតលើស្បៀងអាហារកសិកម្ម", "China's SEZs targeted export manufacturing & FDI; India's Green Revolution solved staple grain shortages"],
      ["ទាំងពីរជាគម្រោងជីកប្រេងឆៅ", "Both targeted crude oil drilling"],
      ["SEZ ចិនផ្តោតលើស្រូវសាលីសុទ្ធ; ឥណ្ឌាផ្តោតលើបន្ទះឈីបឆ្នាំ ១៩៦៥", "China's SEZs farmed wheat; India built microchips in 1965"],
      ["គ្មានមួយណាជួយសេដ្ឋកិច្ចជាតិទេ", "Neither contributed to national growth"],
    ],
    "ចិនចាប់ផ្តើមពីឧស្សាហកម្ម SEZ ឆ្នេរសមុទ្រ រីឯបដិវត្តន៍បៃតងដោះស្រាយវិបត្តិស្បៀងនៅឥណ្ឌា។",
    "China's SEZs catalyzed export manufacturing, whereas India's Green Revolution secured staple food production."
  ),
  "les-g9-geo-07": chk(
    "g9geo07-chk",
    "ប្រៀបធៀបម៉ាឡេស៊ី និងប្រ៊ុយណេ៖ តើប្រទេសណាមានសេដ្ឋកិច្ចចម្រុះជាង (អេឡិចត្រូនិក + ប្រេងដូង + ថាមពល) និងប្រទេសណាពឹងលើប្រេង-ឧស្ម័ន >90%?",
    "Comparing Malaysia and Brunei, which has a broader diversified economy and which relies >90% on oil & gas exports?",
    [
      ["ម៉ាឡេស៊ីសេដ្ឋកិច្ចចម្រុះ (E&E + ប្រេងដូង + ថាមពល); ប្រ៊ុយណេពឹងលើប្រេង-LNG >90%", "Malaysia is diversified (E&E + palm oil + energy); Brunei relies >90% on crude oil & LNG"],
      ["ប្រ៊ុយណេសេដ្ឋកិច្ចចម្រុះបំផុត; ម៉ាឡេស៊ីគ្មានរោងចក្រ", "Brunei is highly diversified; Malaysia lacks factories"],
      ["ទាំងពីរពឹងតែលើអង្ករ", "Both depend solely on rice exports"],
      ["ម៉ាឡេស៊ីមិនផលិតប្រេងដូងទេ", "Malaysia produces zero palm oil"],
    ],
    "ម៉ាឡេស៊ីអភិវឌ្ឍទាំងបន្ទះឈីប E&E ប្រេងដូង និងប្រេង-ឧស្ម័ន; ប្រ៊ុយណេពឹងផ្អែកខ្លាំងលើប្រេង-LNG និងកំពុងអនុវត្ត Wawasan 2035។",
    "Malaysia diversified into E&E manufacturing and palm oil alongside oil/gas, while Brunei derives >90% of exports from hydrocarbons."
  ),
  "les-g9-geo-08": chk(
    "g9geo08-chk",
    "តើទន្លេណាជាសរសៃឈាមកណ្តាលនៃមីយ៉ាន់ម៉ា ហើយច្រករបៀង GMS ណាដែលកាត់កណ្តាលកម្ពុជា (ប៉ោយប៉ែត–ភ្នំពេញ–បាវិត)?",
    "Which river anchors central Myanmar, and which GMS economic corridor crosses Cambodia via Poipet–Phnom Penh–Bavet?",
    [
      ["ទន្លេអ៊ីរ៉ាវ៉ាឌី និង ច្រករបៀងសេដ្ឋកិច្ចភាគខាងត្បូង (SEC)", "Irrawaddy River and Southern Economic Corridor (SEC)"],
      ["ទន្លេគង្គា និង ច្រករបៀងអាកទិក", "Ganges River and Arctic Corridor"],
      ["ទន្លេយ៉ាងសេ និង EWEC", "Yangtze River and EWEC"],
      ["ទន្លេនីល និង ច្រកសមុទ្រម៉ាឡាកា", "Nile River and Malacca Corridor"],
    ],
    "អ៊ីរ៉ាវ៉ាឌីជាទន្លេធំជាងគេនៅមីយ៉ាន់ម៉ា ហើយ SEC តភ្ជាប់ថៃ–កម្ពុជា–វៀតណាមឆ្លងកាត់ភ្នំពេញ។",
    "The Irrawaddy anchors Myanmar's delta/plains, and the SEC connects Thailand–Cambodia–Vietnam through Phnom Penh."
  ),
  "les-g9-geo-02-p1": chk(
    "g9geop1-chk",
    "ប្រទេសមួយមាន 0–14 = 20%, 15–64 = 70%, 65+ = 10%។ តើអនុបាតបន្ទុក (Dependency Ratio) ស្មើប៉ុន្មាន?",
    "A country has 20% aged 0–14, 70% aged 15–64, and 10% aged 65+. Calculate its dependency ratio.",
    [
      ["42.9% [គឺ (20+10)/70 × 100%]", "42.9% [(20+10)/70 × 100%]"],
      ["30.0%", "30.0%"],
      ["70.0%", "70.0%"],
      ["23.3%", "23.3%"],
    ],
    "DR = (P0-14 + P65+) / P15-64 × 100% = 30 / 70 × 100% ≈ 42.9%។",
    "Divide dependent shares (20 + 10 = 30) by working-age share (70) times 100% ≈ 42.9%."
  ),
  "les-g9-geo-u3-exam": chk(
    "g9geou3-chk",
    "ក្នុងការប្រឡងឌីប្លូម បើប្រទេសមួយនាំចេញ 18 ពាន់លាន USD និងនាំចូល 21 ពាន់លាន USD ហើយមាន GDP កសិកម្ម 5% ឧស្សាហកម្ម 40% សេវាកម្ម 55% តើការបកស្រាយណាត្រឹមត្រូវ?",
    "If a nation exports $18B, imports $21B, and has GDP shares of 5% agriculture, 40% industry, and 55% services, which summary holds?",
    [
      ["មានឱនភាពពាណិជ្ជកម្ម −3B USD និងរចនាសម្ព័ន្ធសេដ្ឋកិច្ចពឹងលើឧស្សាហកម្ម-សេវាកម្មទំនើប", "Trade deficit of −$3B with a modern industry-and-services-driven economy"],
      ["មានអតិរេក +3B USD និងសេដ្ឋកិច្ចកសិកម្មបុរាណ", "Trade surplus of +$3B and agrarian economy"],
      ["មានឱនភាព −39B USD", "Trade deficit of −$39B"],
      ["កសិកម្មជាវិស័យធំជាងគេក្នុង GDP", "Agriculture is the largest GDP sector"],
    ],
    "Balance = 18 − 21 = −3B USD (ឱនភាព); កសិកម្មត្រឹម 5% ខណៈឧស្សាហកម្ម-សេវាកម្មស្មើ 95% បង្ហាញពីសេដ្ឋកិច្ចឧស្សាហូបនីយកម្ម-សេវាកម្ម។",
    "Exports − Imports = −$3B (deficit), and 95% industry + services indicates an industrialized/service economy."
  ),
};

const RAW_G9_GEOGRAPHY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g9-geo-01": [
    ex(
      "ex-g9-geo-01-1",
      "គណនា RNI និងកំណើនប្រជាជនប្រចាំឆ្នាំ",
      "Calculate RNI & Annual Population Growth",
      "ខេត្តមួយមានប្រជាជន 1,200,000 នាក់ កំណើត 24,000 នាក់/ឆ្នាំ និងស្លាប់ 7,200 នាក់/ឆ្នាំ។ រក RNI (%) និងចំនួនកើនសុទ្ធប្រចាំឆ្នាំ។",
      "A province of 1,200,000 records 24,000 births and 7,200 deaths in a year. Find RNI (%) and net natural growth.",
      "CBR = (B/P)×1000; RNI = CBR − CDR",
      [
        ["CBR = 20‰, CDR = 6‰ → RNI = 1.4% (កើន 16,800 នាក់)", "CBR = 20‰, CDR = 6‰ → RNI = 1.4% (+16,800 people)"],
        ["CBR = 24‰, CDR = 7‰ → RNI = 1.7%", "CBR = 24‰, CDR = 7‰ → RNI = 1.7%"],
        ["RNI = 14% (កើន 168,000 នាក់)", "RNI = 14% (+168,000 people)"],
        ["CBR = 6‰, CDR = 20‰ → RNI = −1.4%", "CBR = 6‰, CDR = 20‰ → RNI = −1.4%"],
      ],
      "ជំហានទី ១៖ កំណើនសុទ្ធ = 24,000 − 7,200 = 16,800 នាក់។\nជំហានទី ២៖ CBR = (24,000/1,200,000)×1000 = 20‰; CDR = 6‰ → RNI = 14‰ = 1.4%។",
      "Step 1: Net gain = 24,000 − 7,200 = 16,800.\nStep 2: CBR = 20‰, CDR = 6‰ → RNI = 14‰ = 1.4%.",
      "១% នៃ ១,២០០,០០០ គឺ ១២,០០០ នាក់!"
    ),
  ],
  "les-g9-geo-03": [
    ex(
      "ex-g9-geo-03-1",
      "ផ្គូផ្គងខេត្ត និងធនធានរ៉ែ-ទេសចរណ៍កម្ពុជា",
      "Match Cambodian Provinces with Minerals & Ecotourism",
      "សិស្សម្នាក់គូសផែនទីរ៉ែកម្ពុជា។ តើគូខេត្ត–ធនធានណាមួយត្រឹមត្រូវទាំងស្រុង?",
      "Which province-to-resource matching across Cambodia is 100% accurate?",
      "មណ្ឌលគិរី (មាស) • ព្រះវិហារ (ដែក) • កំពត (ថ្មកំបោរ) • ប៉ៃលិន (ត្បូង)",
      [
        ["អូរខ្វាវ/មណ្ឌលគិរី = មាស; ភ្នំដែក/ព្រះវិហារ = ដែក; កំពត = ថ្មកំបោរ; ប៉ៃលិន = ត្បូងទទឹម", "Okvau/Mondulkiri = Gold; Phnom Dek/Preah Vihear = Iron; Kampot = Limestone; Pailin = Gems"],
        ["ប៉ៃលិន = ស៊ីម៉ង់ត៍; កំពត = មាស; ព្រៃវែង = ផ្កាថ្ម", "Pailin = Cement; Kampot = Gold; Prey Veng = Coral"],
        ["កណ្តាល = រ៉ែដែក; ស្វាយរៀង = ប៉ៃលិន", "Kandal = Iron; Svay Rieng = Rubies"],
        ["មណ្ឌលគិរី = អំបិលសមុទ្រ; កែប = មាស", "Mondulkiri = Sea salt; Kep = Gold"],
      ],
      "អូរខ្វាវ (មណ្ឌលគិរី) ជាអណ្តូងមាស, ភ្នំដែក (ព្រះវិហារ) ជារ៉ែដែក, កំពត-បាត់ដំបង មានថ្មកំបោរផលិតស៊ីម៉ង់ត៍ និងប៉ៃលិនល្បីត្បូងទទឹម-កណ្តៀង។",
      "Okvau holds industrial gold, Phnom Dek iron ore, Kampot limestone, and Pailin rubies/sapphires.",
      "ចំណាំឈ្មោះទីកន្លែងភ្ជាប់នឹងខេត្ត៖ អូរខ្វាវ→មណ្ឌលគិរី, ភ្នំដែក→ព្រះវិហារ។"
    ),
  ],
  "les-g9-geo-02": [
    ex(
      "ex-g9-geo-02-1",
      "វិភាគជញ្ជីងពាណិជ្ជកម្ម និង SEZ",
      "Trade Balance & SEZ Analysis",
      "ប្រទេសមួយនាំចេញទំនិញកាត់ដេរ $15B អេឡិចត្រូនិក-កង់ SEZ $4B កសិផល $5B ហើយនាំចូល $26B។ រកតុល្យភាពពាណិជ្ជកម្ម និងសមាមាត្រកាត់ដេរក្នុងការនាំចេញ។",
      "Exports are $15B garments, $4B SEZ electronics/bikes, and $5B agro-goods against $26B imports. Compute trade balance and garment export share.",
      "Exports = 15+4+5; Balance = Exports − Imports",
      [
        ["ឱនភាព −$2B; កាត់ដេរ 62.5% នៃការនាំចេញ", "Deficit −$2B; garments = 62.5% of exports"],
        ["អតិរេក +$2B; កាត់ដេរ 50%", "Surplus +$2B; garments = 50%"],
        ["ឱនភាព −$11B; កាត់ដេរ 75%", "Deficit −$11B; garments = 75%"],
        ["តុល្យភាព $0; កាត់ដេរ 60%", "Balanced $0; garments = 60%"],
      ],
      "Exports សរុប = 15+4+5 = $24B → Balance = 24 − 26 = −$2B (ឱនភាព)។ ចំណែកកាត់ដេរ = 15/24 × 100% = 62.5%។",
      "Total Exports = $24B → Balance = 24 − 26 = −$2B (deficit). Garment share = 15/24 = 62.5%.",
      "បូកមុខទំនិញនាំចេញទាំងអស់សិន មុនដកការនាំចូល!"
    ),
  ],
  "les-g9-geo-u1-exam": [
    ex(
      "ex-g9-geo-u1-1",
      "សំណួរអភិវឌ្ឍន៍ជំពូកទី ១",
      "Unit 1 Synthesis Drill",
      "ប្រសិនបើដំឡើងផលិតកម្មកែច្នៃស្វាយចន្ទី និងអង្ករក្នុងស្រុកជំនួសការនាំចេញឆៅ តើវាប៉ះពាល់វិស័យណា និងជញ្ជីងពាណិជ្ជកម្មយ៉ាងដូចម្តេច?",
      "Processing cashew nuts and aromatic rice domestically instead of exporting raw crops impacts which sectors and trade balance?",
      "កសិកម្ម (Primary) + កែច្នៃ (Secondary) → Value-Added Exports",
      [
        ["ភ្ជាប់កសិកម្មទៅឧស្សាហកម្មកែច្នៃ បង្កើនតម្លៃនាំចេញ និងបន្ថយឱនភាពពាណិជ្ជកម្ម", "Links agriculture to agro-industry, boosting export value and narrowing trade deficits"],
        ["បំផ្លាញវិស័យកសិកម្មទាំងស្រុង", "Destroys farming jobs entirely"],
        ["ធ្វើឱ្យប្រាក់ចំណូលកសិករថយចុះ", "Reduces farm incomes"],
        ["បង្កើនការនាំចូលផលិតផលកសិកម្មឆៅ", "Increases raw food imports"],
      ],
      "ការកែច្នៃក្នុងស្រុកបង្កើតការងាររោងចក្រ និងលក់ផលិតផលសម្រេចក្នុងតម្លៃខ្ពស់ជាងកសិផលឆៅ ជួយបង្កើន Exports។",
      "Domestic agro-processing creates factory jobs and captures higher export value per ton, improving trade balance.",
      "គិតពី «Value Addition» — ផលិតផលកែច្នៃលក់បានថ្លៃជាងវត្ថុធាតុដើមឆៅ!"
    ),
  ],
  "les-g9-geo-04": [
    ex(
      "ex-g9-geo-04-1",
      "សណ្ឋានដី និង SEZ ប្រទេសចិន",
      "China Relief Steps & Coastal SEZs",
      "តើលំដាប់ពីលិចទៅកើតនៃសណ្ឋានដី ៣ ថ្នាក់របស់ចិន និងហេតុផលដែល SEZ ដំបូង (ស៊ិនជិន...) ត្រូវបានបង្កើតនៅឆ្នេរខាងកើតគឺអ្វី?",
      "Order China's relief west-to-east and explain why initial 1978 SEZs (like Shenzhen) opened on the eastern coast.",
      "លិច (ខ្ពស់) → កណ្តាល → កើត (វាលទំនាបឆ្នេរ)",
      [
        ["ទីបេ → ខ្ពង់រាបឡូស/អាងតារីម → វាលទំនាបខាងកើត; ឆ្នេរសមុទ្រងាយដឹកកប៉ាល់នាំចេញ និងជិតហុងកុង-តៃវ៉ាន់", "Tibet → Central plateaus/basins → Eastern plains; coast offered port shipping access and proximity to Hong Kong/global trade"],
        ["វាលទំនាប → ទីបេ → វាលខ្សាច់; ស៊ិនជិននៅលើកំពូលភ្នំហិមាល័យ", "Plains → Tibet → Desert; Shenzhen sits atop the Himalayas"],
        ["គ្មានជណ្តើរ ៣ ថ្នាក់ទេ មានតែកោះសមុទ្រ", "China has no elevation steps"],
        ["បង្កើតនៅភាគលិចដើម្បីជៀសវាងសមុទ្រ", "Opened in the far west to avoid oceans"],
      ],
      "ទីបេជាថ្នាក់ទី ១ ទេរចុះទៅអាង-ខ្ពង់រាបកណ្តាល ហើយចុះដល់វាលទំនាបមាត់សមុទ្រប៉ាស៊ីហ្វិក ដែលងាយបើកកំពង់ផែពាណិជ្ជកម្ម SEZ។",
      "Elevation drops in 3 steps from Tibet eastward to Pacific coastal plains ideal for port-linked SEZs like Shenzhen.",
      "ភូមិសាស្ត្រឆ្នេរសមុទ្រ + ទុនពីហុងកុង-ពិភពលោក = ជោគជ័យ SEZ!"
    ),
  ],
  "les-g9-geo-05": [
    ex(
      "ex-g9-geo-05-1",
      "វិភាគមូសុង និងបដិវត្តន៍បៃតងឥណ្ឌា",
      "India Monsoon & Green Revolution Analysis",
      "ហេតុអ្វីភាគច្រើននៃរដ្ឋផលិតស្រូវសាលីជោគជ័យក្នុងបដិវត្តន៍បៃតងឥណ្ឌា (Punjab, Haryana) ត្រូវការទាំងពូជ HYV និងប្រព័ន្ធធារាសាស្ត្រ?",
      "Why did India's Green Revolution hubs (Punjab, Haryana) pair HYV seeds with reliable canal/tube-well irrigation?",
      "HYV + Water Control + Fertilizer → High Yield",
      [
        ["ពូជ HYV ត្រូវការទឹកទៀងទាត់ និងជីគ្រប់គ្រាន់ ខណៈខ្យល់មូសុងនិរតីមានពេលមិនទៀងទាត់", "HYV crops require controlled moisture and fertilizer, whereas monsoon rainfall fluctuates year to year"],
        ["ពូជ HYV មិនត្រូវការទឹកទាល់តែសោះ", "HYV seeds need zero water"],
        ["រដ្ឋ Punjab ស្ថិតនៅក្រោមបាតសមុទ្រ", "Punjab is submerged underwater"],
        ["ប្រើធារាសាស្ត្រដើម្បីបញ្ឈប់ការដាំស្រូវសាលី", "Irrigation was built to halt wheat farming"],
      ],
      "ពូជ HYV ផ្តល់ទិន្នផលខ្ពស់លុះត្រាតែមានទឹកស្រោចស្រពទាន់ពេល ទោះបីភ្លៀងមូសុងយឺត ឬតិចក៏ដោយ។",
      "HYV varieties reach high yields only with reliable irrigation and nutrients that buffer monsoon variability.",
      "កញ្ចប់បដិវត្តន៍បៃតង = ពូជ HYV + ទឹកធារាសាស្ត្រ + ជី!"
    ),
  ],
  "les-g9-geo-06": [
    ex(
      "ex-g9-geo-06-1",
      "ប្រៀបធៀបសូចនាករសេដ្ឋកិច្ច ចិន vs ឥណ្ឌា",
      "Comparing China & India Economic Profiles",
      "បើអ្នកវិនិយោគបើករោងចក្រអេឡិចត្រូនិកប្រើផ្លូវដែកល្បឿនលឿន និងកំពង់ផែធំៗ vs ក្រុមហ៊ុនសូហ្វវែរ Cloud ត្រូវការវិស្វករចេះភាសាអង់គ្លេស តើទីក្រុងណាត្រូវគ្នា?",
      "Contrast matching a hardware factory needing bullet-train port logistics vs a cloud software center needing English-fluent STEM engineers:",
      "Hardware/SEZ → Shenzhen (China) | IT/Software → Bengaluru (India)",
      [
        ["រោងចក្រផ្នែករឹង → ស៊ិនជិន (ចិន); មជ្ឈមណ្ឌលសូហ្វវែរ → បាងហ្គាឡូ (ឥណ្ឌា)", "Hardware factory → Shenzhen (China); Software hub → Bengaluru (India)"],
        ["រោងចក្រផ្នែករឹង → ទីបេ; សូហ្វវែរ → ព្រៃវែង", "Hardware → Tibet; Software → Prey Veng"],
        ["ទាំងពីរទៅខ្ពង់រាបទីបេ", "Both locate on the Tibetan Plateau"],
        ["ស៊ិនជិនគ្មានកំពង់ផែ ឯបាងហ្គាឡូផលិតតែប្រេងឆៅ", "Shenzhen has no port; Bengaluru refines crude oil"],
      ],
      "ស៊ិនជិនស្ថិតក្នុងតំបន់ដីសណ្តទន្លេគុជជិតកំពង់ផែសមុទ្រ; បាងហ្គាឡូជា Silicon Valley របស់ឥណ្ឌាដែលមានវិស្វករ IT និងភាសាអង់គ្លេសខ្លាំង។",
      "Shenzhen anchors China's Pearl River Delta hardware/port cluster; Bengaluru anchors India's English-fluent IT ecosystem.",
      "ចិន = Hardware/Infrastructure; ឥណ្ឌា = Software/IT & Pharma!"
    ),
  ],
  "les-g9-geo-u2-exam": [
    ex(
      "ex-g9-geo-u2-1",
      "ទស្សន៍ទាយសេដ្ឋកិច្ច-ប្រជាសាស្ត្រ ចិន និងឥណ្ឌា",
      "Projecting Demographic Futures: China vs India",
      "នៅឆ្នាំ ២០៣០–២០៤០ ហេតុអ្វីចិនផ្តោតខ្លាំងលើមនុស្សយន្តស្វ័យប្រវត្តិ ខណៈឥណ្ឌាផ្តោតលើការបង្កើតការងារយុវជន?",
      "Into the 2030s, why does China invest heavily in industrial robotics while India prioritizes mass youth job creation?",
      "Aging China (Robotics) vs Youthful India (Employment Scale)",
      [
        ["កម្លាំងពលកម្មចិនថយចុះដោយសារប្រជាជនចាស់ ឯឥណ្ឌាមានយុវជនថ្មីរាប់លាននាក់ចូលទីផ្សារការងាររាល់ឆ្នាំ", "China's workforce shrinks as it ages, while millions of young Indians enter the labor force annually"],
        ["ចិនមានអត្រាកំណើតខ្ពស់បំផុតលើលោក", "China currently has the highest birth rate in the world"],
        ["ឥណ្ឌាមិនមានប្រជាជនអាយុក្រោម 30 ឆ្នាំទេ", "India has no population under age 30"],
        ["ទាំងពីរមានរចនាសម្ព័ន្ធអាយុដូចគ្នា", "Both have identical age pyramids"],
      ],
      "ភាពខុសគ្នានៃពីរ៉ាមីតប្រជាជន៖ ចិនចាស់ទុំលឿនទាមទារស្វ័យប្រវត្តិកម្ម ឯឥណ្ឌាវ័យក្មេងទាមទាររោងចក្រ-សេវាកម្មបង្កើតការងារ។",
      "Divergent age pyramids require China to boost output per older worker via automation, and India to absorb vast youth cohorts.",
      "គន្លឹះប្រឡង៖ ប្រជាសាស្ត្រកំណត់យុទ្ធសាស្ត្រសេដ្ឋកិច្ច!"
    ),
  ],
  "les-g9-geo-07": [
    ex(
      "ex-g9-geo-07-1",
      "វិភាគម៉ាឡេស៊ី និងប្រ៊ុយណេលើកោះប័រណេអូ",
      "Malaysia & Brunei on Borneo",
      "តើខេត្ត/រដ្ឋណារបស់ម៉ាឡេស៊ីស្ថិតនៅលើកោះប័រណេអូ (ហ៊ុមព័ទ្ធប្រទេសប្រ៊ុយណេ) និងតើចំណុចខុសគ្នាសេដ្ឋកិច្ចរបស់ប្រទេសទាំងពីរជាអ្វី?",
      "Which Malaysian states sit on Borneo surrounding Brunei, and how do their export structures diverge?",
      "Sabah & Sarawak (Borneo) • Malaysia (E&E + Palm Oil) vs Brunei (>90% Oil/Gas)",
      [
        ["Sabah និង Sarawak; ម៉ាឡេស៊ីនាំចេញ E&E-ប្រេងដូងចម្រុះ ចំណែកប្រ៊ុយណេពឹងលើប្រេង-LNG >90%", "Sabah & Sarawak; Malaysia exports diversified E&E & palm oil, whereas Brunei relies >90% on oil & LNG"],
        ["Penang និង Johor; ប្រ៊ុយណេនាំចេញបន្ទះឈីប 90%", "Penang & Johor; Brunei exports 90% microchips"],
        ["Sabah នៅឧបទ្វីបជាប់ថៃ", "Sabah borders Thailand on the peninsula"],
        ["ប្រ៊ុយណេជាកោះនៅមហាសមុទ្រឥណ្ឌា", "Brunei is an island in the Indian Ocean"],
      ],
      "រដ្ឋ Sabah និង Sarawak ស្ថិតនៅម៉ាឡេស៊ីខាងកើតលើកោះប័រណេអូ; ប្រ៊ុយណេជារដ្ឋតូចហ៊ុមព័ទ្ធដោយរដ្ឋ Sarawak នៃម៉ាឡេស៊ី។",
      "Sabah and Sarawak form East Malaysia on Borneo, bordering Brunei along Sarawak.",
      "ចំណាំឈ្មោះរដ្ឋលើកោះប័រណេអូ៖ Sabah + Sarawak!"
    ),
  ],
  "les-g9-geo-08": [
    ex(
      "ex-g9-geo-08-1",
      "ច្រករបៀង GMS និងសេដ្ឋកិច្ចមីយ៉ាន់ម៉ា",
      "GMS Corridors & Myanmar Geography",
      "ហេតុអ្វីទាំងមីយ៉ាន់ម៉ា (EWEC) និងកម្ពុជា (SEC) ទទួលផលប្រយោជន៍ពីការកសាងស្ពាន-ផ្លូវហាយវេក្នុងក្របខណ្ឌ GMS?",
      "Why do both Myanmar (EWEC) and Cambodia (SEC) benefit from GMS highway/bridge integration?",
      "GMS = កម្ពុជា ឡាវ មីយ៉ាន់ម៉ា ថៃ វៀតណាម ចិន (យូណាន-ក្វាងស៊ី)",
      [
        ["កាត់បន្ថយពេលវេលាដឹកជញ្ជូនឆ្លងដែន បើកច្រកចូលកំពង់ផែ-ទីផ្សារក្នុងតំបន់ និងទាក់ទាញវិនិយោគ SEZ", "Cuts cross-border transit times, connects inland producers to ports, and draws SEZ investment"],
        ["បង្កើនពន្ធគយទំនិញឆ្លងដែន 300%", "Triples border customs tariffs"],
        ["ផ្តាច់ផ្លូវរថភ្លើងអន្តរជាតិ", "Disconnects regional railways"],
        ["ហាមពាណិជ្ជកម្មរវាងប្រទេសអាស៊ាន", "Bans intra-ASEAN trade"],
      ],
      "ច្រករបៀង SEC តភ្ជាប់បាងកក–ប៉ោយប៉ែត–ភ្នំពេញ–បាវិត–ហូជីមិញ ជំរុញពាណិជ្ជកម្មនិងទេសចរណ៍ក្នុងតំបន់មេគង្គ។",
      "Cross-border corridors turn landlocked borders into connected manufacturing and logistics hubs.",
      "GMS បង្វែរសមរភូមិព្រំដែនពីអតីតកាល ទៅជាច្រករបៀងទីផ្សារ!"
    ),
  ],
  "les-g9-geo-02-p1": [
    ex(
      "ex-g9-geo-02-p1-1",
      "លំហាត់គណនាប្រជាសាស្ត្រ និងពាណិជ្ជកម្មពេញលេញ",
      "Full Demographic & Trade Balance Problem",
      "ទីក្រុង C មានផ្ទៃដី 2,000 km², ប្រជាជន 900,000 នាក់ (0–14 = 22%, 15–64 = 72%, 65+ = 6%), CBR = 16‰, CDR = 6‰។ គណនា៖ (ក) ដង់ស៊ីតេ, (ខ) RNI (%), (គ) អនុបាតបន្ទុក។",
      "City C spans 2,000 km² with 900,000 people (0–14: 22%, 15–64: 72%, 65+: 6%), CBR = 16‰, CDR = 6‰. Compute Density, RNI (%), and Dependency Ratio.",
      "D = P/S | RNI = CBR−CDR | DR = (P₀₋₁₄+P₆₅₊)/P₁₅₋₆₄ × 100%",
      [
        ["D = 450 នាក់/km², RNI = 1.0%, DR ≈ 38.9%", "D = 450/km², RNI = 1.0%, DR ≈ 38.9%"],
        ["D = 45 នាក់/km², RNI = 10%, DR = 28%", "D = 45/km², RNI = 10%, DR = 28%"],
        ["D = 450 នាក់/km², RNI = 2.2%, DR = 72%", "D = 450/km², RNI = 2.2%, DR = 72%"],
        ["D = 900 នាក់/km², RNI = 1.0%, DR = 30%", "D = 900/km², RNI = 1.0%, DR = 30%"],
      ],
      "(ក) D = 900,000 / 2,000 = 450 នាក់/km²។\n(ខ) RNI = 16‰ − 6‰ = 10‰ = 1.0%។\n(គ) DR = (22 + 6)/72 × 100% = 28/72 × 100% ≈ 38.89% ≈ 38.9%។",
      "Density = 900,000/2,000 = 450/km².\nRNI = 16‰ − 6‰ = 10‰ = 1.0%.\nDR = 28/72 × 100% ≈ 38.9%.",
      "ត្រួតពិនិត្យឯកតា ‰ → % ជានិច្ចដោយចែកនឹង 10!"
    ),
  ],
  "les-g9-geo-u3-exam": [
    ex(
      "ex-g9-geo-u3-1",
      "វិញ្ញាសាសមាសប្រឡងឌីប្លូម ភូមិវិទ្យា",
      "Brevet Final Geo-Economic Synthesis",
      "ប្រសិនបើវិញ្ញាសាសួរឱ្យរៀបរាប់ភាពខុសគ្នារវាង កម្ពុជា ចិន ឥណ្ឌា និងប្រ៊ុយណេ លើវិស័យនាំចេញស្នូល តើជម្រើសណាសរសេរត្រឹមត្រូវបំផុត?",
      "On the Brevet exam, which summary accurately contrasts primary export anchors across Cambodia, China, India, and Brunei?",
      "Cambodia (GFT/Agro/SEZ) • China (Manufacturing) • India (IT/Pharma) • Brunei (Oil/LNG)",
      [
        ["កម្ពុជា៖ កាត់ដេរ-កសិផល-SEZ; ចិន៖ ឧស្សាហកម្មផលិតកម្ម; ឥណ្ឌា៖ សូហ្វវែរ IT-ឱសថ; ប្រ៊ុយណេ៖ ប្រេង-ឧស្ម័ន", "Cambodia: GFT/agro/SEZ; China: industrial manufacturing; India: IT/software & pharma; Brunei: oil & LNG"],
        ["កម្ពុជា៖ ប្រេងឆៅ; ចិន៖ ត្បូងប៉ៃលិន; ឥណ្ឌា៖ ប្រេងដូង", "Cambodia: crude oil; China: Pailin gems; India: palm oil"],
        ["ទាំង ៤ ប្រទេសពឹងលើនេសាទទឹកសាប 90%", "All 4 rely 90% on freshwater fishing"],
        ["ប្រ៊ុយណេនាំមុខខាងបច្ចេកវិទ្យាអវកាសនិងរ៉ែដែក", "Brunei leads in spacecraft and iron ore"],
      ],
      "ចំណុចពិសេសនីមួយៗ៖ កម្ពុជា (GFT-កសិផល-ទេសចរណ៍), ចិន (រោងចក្រពិភពលោក), ឥណ្ឌា (IT Bengaluru + ឱសថ + ស្រូវ), ប្រ៊ុយណេ (ប្រេង-LNG)។",
      "Each country's core comparative advantage matches its physical endowments, human capital, and economic policy.",
      "រៀបជាតារាងប្រៀបធៀបខ្លីៗពេលសរសេរសំណួរអត្ថាធិប្បាយប្រឡងឌីប្លូម!"
    ),
  ],
};

export function getG9GeographyInlinePractice(
  lessonId: string
): PracticeExercise[] | undefined {
  return RAW_G9_GEOGRAPHY_EXERCISES[lessonId];
}
