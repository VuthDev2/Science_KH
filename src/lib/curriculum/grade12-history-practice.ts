import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_HISTORY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-hist-01": chk(
    "g12h01-chk",
    "តើកិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅថ្ងៃណា ដោយមានប្រទេសហត្ថលេខីចំនួនប៉ុន្មានចូលរួម?",
    "On what date was the Paris Peace Agreement signed, and by how many signatory nations?",
    [
      ["ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១ ដោយមានប្រទេសហត្ថលេខី ១៨ ប្រទេស", "October 23, 1991, with 18 signatory nations"],
      ["ថ្ងៃទី ៧ ខែមករា ឆ្នាំ ១៩៧៩ ដោយមាន ៥ ប្រទេស", "January 7, 1979, with 5 nations"],
      ["ថ្ងៃទី ២៤ ខែកញ្ញា ឆ្នាំ ១៩៩៣ ដោយមាន ១០ ប្រទេស", "September 24, 1993, with 10 nations"],
      ["ថ្ងៃទី ២៩ ខែធ្នូ ឆ្នាំ ១៩៩៨ ដោយមាន ២ ប្រទេស", "December 29, 1998, with 2 nations"],
    ],
    "កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅថ្ងៃទី ២៣ តុលា ១៩៩១ ដោយភាគីខ្មែរទាំង ៤ និងប្រទេសហត្ថលេខីចំនួន ១៨!",
    "Signed on October 23, 1991, by the 4 Cambodian factions and 18 international witness nations."
  ),
  "les-g12-hist-02": chk(
    "g12h02-chk",
    "តើសសរស្តម្ភទាំងបីនៃនយោបាយឈ្នះ-ឈ្នះរបស់សម្តេចតេជោ ហ៊ុន សែន រួមមានអ្វីខ្លះ?",
    "What are the three pillars of the Win-Win Policy formulated by Samdech Techo Hun Sen?",
    [
      ["ការធានាអាយុជីវិត ការធានាអាជីព-មុខរបរ និងការធានាកម្មសិទ្ធិទ្រព្យសម្បត្តិ", "Guarantee of life, vocation/career, and property ownership"],
      ["ការធានាប្រាក់ខែ ការធានារថយន្ត និងការធានាផ្ទះ", "Guarantee of salary, automobile, and villa"],
      ["ការផ្ទេរទ័ពទៅបរទេស ការរឹបអូសដី និងការកាត់ទោស", "Troop deportation, land confiscation, and sentencing"],
      ["ការបិទព្រំដែន ការទាមទារសំណង និងការឃុំខ្លួន", "Border closure, reparations, and internment"],
    ],
    "នយោបាយឈ្នះ-ឈ្នះមាន ៣ សសរស្តម្ភ ៖ ១. ធានាអាយុជីវិត និងរូបកាយ ២. ធានាអាជីព និងមុខរបរ ៣. ធានាកម្មសិទ្ធិ និងទ្រព្យសម្បត្តិ!",
    "The 3 pillars guaranteed physical safety, military rank/career continuity, and property preservation."
  ),
  "les-g12-hist-03": chk(
    "g12h03-chk",
    "តើបេសកកម្មអ៊ុនតាក់ (UNTAC) បានរៀបចំការបោះឆ្នោតសកលនៅកម្ពុជានៅខែនិងឆ្នាំណា?",
    "In which month and year did the UNTAC mission organize the historic democratic elections in Cambodia?",
    [
      ["ខែឧសភា ឆ្នាំ ១៩៩៣ (May 1993)", "May 1993"],
      ["ខែតុលា ឆ្នាំ ១៩៩១", "October 1991"],
      ["ខែមករា ឆ្នាំ ១៩៧៩", "January 1979"],
      ["ខែធ្នូ ឆ្នាំ ១៩៩៨", "December 1998"],
    ],
    "ការបោះឆ្នោតសកលរៀបចំដោយ UNTAC បានប្រព្រឹត្តទៅនៅខែឧសភា ឆ្នាំ ១៩៩៣ ដោយមានពលរដ្ឋចូលរួមជិត ៩០% បង្កើតសភាធម្មនុញ្ញ!",
    "UNTAC held the general elections in May 1993 with an extraordinary voter turnout of nearly 90%."
  ),
  "les-g12-hist-04": chk(
    "g12h04-chk",
    "តើកាលបរិច្ឆេទជាប្រវត្តិសាស្ត្រណាដែលកម្ពុជាសម្រេចបានសន្តិភាពពេញលេញ និងឯកភាពជាតិ ១០០% តាមរយៈនយោបាយឈ្នះ-ឈ្នះ?",
    "What historic date marks Cambodia's total pacification and 100% territorial unity via the Win-Win Policy?",
    [
      ["ថ្ងៃទី ២៩ ខែធ្នូ ឆ្នាំ ១៩៩៨ (December 29, 1998)", "December 29, 1998"],
      ["ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១", "October 23, 1991"],
      ["ថ្ងៃទី ២៤ ខែកញ្ញា ឆ្នាំ ១៩៩៣", "September 24, 1993"],
      ["ថ្ងៃទី ៧ ខែមករា ឆ្នាំ ១៩៧៩", "January 7, 1979"],
    ],
    "នៅថ្ងៃទី ២៩ ធ្នូ ១៩៩៨ អង្គការចាត់តាំងខ្មែរក្រហមត្រូវបានរំលាយទាំងស្រុង នាំមកនូវសន្តិភាពពេញលេញជាលើកដំបូងក្នុងប្រវត្តិសាស្ត្រជាង ៥០០ ឆ្នាំ!",
    "On December 29, 1998, the final Khmer Rouge structures disbanded, achieving complete peace for the first time in 500 years."
  ),
  "les-g12-hist-05": chk(
    "g12h05-chk",
    "តើទិវាជ័យជម្នះ ៧ មករា ១៩៧៩ មានអត្ថន័យជាប្រវត្តិសាស្ត្រយ៉ាងដូចម្តេចចំពោះប្រជាជនកម្ពុជា?",
    "What historical significance does January 7, 1979 Victory Day hold for the Cambodian people?",
    [
      ["ផ្តួលរំលំរបបប្រល័យពូជសាសន៍ ប៉ុល ពត សង្គ្រោះអាយុជីវិត និងជាថ្ងៃកំណើតទីពីររបស់ប្រជាជាតិ", "Overthrowing the genocidal Pol Pot regime and marking the rebirth of the nation"],
      ["ការចាប់ផ្តើមសង្គ្រាមលោកលើកទីពីរ", "The outbreak of World War II"],
      ["ការបង្កើតរបបខ្មែរក្រហម", "The founding of the Khmer Rouge regime"],
      ["ការចុះហត្ថលេខាលើសន្ធិសញ្ញាបារាំង", "The signing of the French protectorate treaty"],
    ],
    "ថ្ងៃ ៧ មករា ១៩៧៩ បានផ្តួលរំលំរបបប្រល័យពូជសាសន៍ ប៉ុល ពត សង្គ្រោះប្រជាជនឱ្យរស់រានមានជីវិតឡើងវិញ!",
    "January 7, 1979, overthrew the Khmer Rouge genocidal regime, saving millions of lives."
  ),
  "les-g12-hist-06": chk(
    "g12h06-chk",
    "តើស្ថាប័នតុលាការពិសេសណាដែលត្រូវបានបង្កើតឡើងនៅភ្នំពេញដើម្បីកាត់ទោសមេដឹកនាំជាន់ខ្ពស់ខ្មែរក្រហម?",
    "What special tribunal was established in Phnom Penh to try senior Khmer Rouge leaders for international crimes?",
    [
      ["អង្គជំនុំជម្រះវិសាមញ្ញក្នុងតុលាការកម្ពុជា (ECCC / សាលាក្តីខ្មែរក្រហម)", "Extraordinary Chambers in the Courts of Cambodia (ECCC)"],
      ["តុលាការយោធាអន្តរជាតិក្រុងតូក្យូ", "International Military Tribunal for the Far East"],
      ["តុលាការកំពូលអាមេរិក", "United States Supreme Court"],
      ["សាលាក្តីអន្តរជាតិក្រុងឡាអេតែមួយមុខ", "International Court of Justice alone"],
    ],
    "ECCC (សាលាក្តីខ្មែរក្រហម) ជាតុលាការកូនកាត់រវាងកម្ពុជា និង UN ដើម្បីស្វែងរកយុត្តិធម៌ជូនជនរងគ្រោះនៃរបបខ្មែរក្រហម!",
    "The ECCC hybrid tribunal convicted surviving senior leaders of crimes against humanity and genocide."
  ),
  "les-g12-hist-07": chk(
    "g12h07-chk",
    "ក្រោយសង្គ្រាមលោកលើកទី ២ តើសហរដ្ឋអាមេរិកបានដាក់ចេញផែនការជំនួយសេដ្ឋកិច្ចអ្វីដើម្បីស្តារអឺរ៉ុបខាងលិច?",
    "After WWII, what US economic recovery plan helped rebuild Western Europe?",
    [
      ["ផែនការម៉ាស្យាល់ (Marshall Plan)", "The Marshall Plan"],
      ["កតិកាសញ្ញាវ៉ាសូវី", "The Warsaw Pact"],
      ["ផែនការ Perestroika", "Perestroika"],
      ["សន្ធិសញ្ញាហ្សឺណែវ", "Geneva Accords"],
    ],
    "ផែនការ Marshall (1947) បានផ្តល់ជំនួយហិរញ្ញវត្ថុយ៉ាងច្រើនដើម្បីស្តារសេដ្ឋកិច្ចអឺរ៉ុបខាងលិច!",
    "The Marshall Plan provided massive US economic aid to reconstruct Western Europe."
  ),
  "les-g12-hist-08": chk(
    "g12h08-chk",
    "តើជញ្ជាំងប៊ែរឡាំងបានដួលរលំនៅឆ្នាំណា ដែលឈានទៅរកការបង្រួបបង្រួមអាល្លឺម៉ង់?",
    "In what year did the Berlin Wall fall, paving the way for German reunification?",
    [
      ["ឆ្នាំ ១៩៨៩ (៩ វិច្ឆិកា ១៩៨៩)", "1989 (November 9, 1989)"],
      ["ឆ្នាំ ១៩៧៥", "1975"],
      ["ឆ្នាំ ១៩៦១", "1961"],
      ["ឆ្នាំ ១៩៩៩", "1999"],
    ],
    "ជញ្ជាំងប៊ែរឡាំងដួលរលំនៅថ្ងៃទី ៩ វិច្ឆិកា ១៩៨៩ ហើយអាល្លឺម៉ង់បង្រួបបង្រួមនៅ ៣ តុលា ១៩៩០!",
    "The Berlin Wall fell on November 9, 1989, followed by reunification in October 1990."
  ),
  "les-g12-hist-09": chk(
    "g12h09-chk",
    "តើគោលនយោបាយកែទម្រង់សេដ្ឋកិច្ច និងការបើកចំហព័ត៌មានរបស់លោក Gorbachev មានឈ្មោះថាអ្វី?",
    "What were Mikhail Gorbachev's economic restructuring and political openness policies called?",
    [
      ["Perestroika និង Glasnost", "Perestroika and Glasnost"],
      ["New Deal និង Marshall", "New Deal and Marshall"],
      ["Đổi Mới និង SEATO", "Doi Moi and SEATO"],
      ["នយោបាយឈ្នះ-ឈ្នះ", "Win-Win Policy"],
    ],
    "Perestroika (កែទម្រង់រចនាសម្ព័ន្ធសេដ្ឋកិច្ច) និង Glasnost (បើកចំហព័ត៌មាន)!",
    "Perestroika (restructuring) and Glasnost (openness) transformed the late Soviet Union."
  ),
  "les-g12-hist-10": chk(
    "g12h10-chk",
    "តើអ្វីជាកត្តាជំរុញចម្បងនៃសកលភាវូបនីយកម្មសេដ្ឋកិច្ច និងវប្បធម៌នាសម័យទំនើប?",
    "What primarily drives modern economic and cultural globalization?",
    [
      ["ពាណិជ្ជកម្មឆ្លងដែន និងបច្ចេកវិទ្យាព័ត៌មាន-គមនាគមន៍", "Cross-border trade and digital information/communication technologies"],
      ["ការបិទព្រំដែនជាតិទាំងស្រុង", "Total border closures"],
      ["ការផ្តាច់ប្រព័ន្ធអ៊ីនធឺណិត", "Disconnecting global internet"],
      ["ការប្រើប្រាស់រូបិយប័ណ្ណតែក្នុងភូមិ", "Village-only barter"],
    ],
    "ការរីកចម្រើនផ្នែកដឹកជញ្ជូន អ៊ីនធឺណិត និងពាណិជ្ជកម្មសេរីភ្ជាប់ពិភពលោកទាំងមូល!",
    "Advances in telecommunications, transport, and liberalized trade drive globalization."
  ),
  "les-g12-hist-11": chk(
    "g12h11-chk",
    "តើកម្ពុជាទទួលបានឯករាជ្យពេញលេញពីអាណានិគមបារាំងនៅថ្ងៃខែឆ្នាំណា?",
    "On what date did Cambodia gain full independence from France?",
    [
      ["ថ្ងៃទី ៩ វិច្ឆិកា ១៩៥៣", "November 9, 1953"],
      ["ថ្ងៃទី ១១ សីហា ១៨៦៣", "August 11, 1863"],
      ["ថ្ងៃទី ១៨ មីនា ១៩៧០", "March 18, 1970"],
      ["ថ្ងៃទី ២៣ តុលា ១៩៩១", "October 23, 1991"],
    ],
    "ថ្ងៃទី ៩ វិច្ឆិកា ១៩៥៣ ក្រោមព្រះរាជបូជនីយកិច្ចរបស់ព្រះបាទនរោត្តម សីហនុ!",
    "Cambodia achieved full independence on November 9, 1953."
  ),
  "les-g12-hist-12": chk(
    "g12h12-chk",
    "តើនយោបាយការបរទេសចម្បងរបស់កម្ពុជាក្នុងរបបសង្គមរាស្ត្រនិយម (1955–1970) គឺជាអ្វី?",
    "What was Cambodia's primary foreign policy during the Sangkum Reastr Niyum era (1955–1970)?",
    [
      ["នយោបាយអព្យាក្រឹត (Neutrality)", "Strict Neutrality (Non-Alignment)"],
      ["ចូលរួមក្នុងសន្ធិសញ្ញា SEATO", "Joining SEATO military alliance"],
      ["ចូលរួមកតិកាសញ្ញាវ៉ាសូវី", "Joining the Warsaw Pact"],
      ["ផ្តាច់ទំនាក់ទំនងការទូតទាំងអស់", "Total diplomatic isolation"],
    ],
    "សម្តេចព្រះនរោត្តម សីហនុ ប្រកាន់នយោបាយអព្យាក្រឹតមិនចូលបក្សសម្ព័ន្ធ!",
    "Sangkum Reastr Niyum pursued a policy of non-aligned neutrality."
  ),
  "les-g12-hist-13": chk(
    "g12h13-chk",
    "តើកម្ពុជាបានចូលជាសមាជិកទី ១០ នៃសមាគមអាស៊ាន (ASEAN) នៅថ្ងៃខែឆ្នាំណា?",
    "When did Cambodia join ASEAN as its 10th member state?",
    [
      ["ថ្ងៃទី ៣០ មេសា ១៩៩៩", "April 30, 1999"],
      ["ថ្ងៃទី ៨ សីហា ១៩៦៧", "August 8, 1967"],
      ["ថ្ងៃទី ២៣ តុលា ១៩៩១", "October 23, 1991"],
      ["ថ្ងៃទី ៩ វិច្ឆិកា ១៩៥៣", "November 9, 1953"],
    ],
    "ASEAN បង្កើតនៅ ៨ សីហា ១៩៦៧ ហើយកម្ពុជាចូលជាសមាជិកទី ១០ នៅ ៣០ មេសា ១៩៩៩!",
    "Cambodia became ASEAN's 10th member on April 30, 1999."
  ),
  "les-g12-hist-14": chk(
    "g12h14-chk",
    "តើកិច្ចព្រមព្រៀងអន្តរជាតិឆ្នាំ ១៩៥៤ បានបែងចែកប្រទេសវៀតណាមបណ្តោះអាសន្ននៅខ្សែស្របទីប៉ុន្មាន?",
    "At which latitude parallel did the 1954 Geneva Accords temporarily divide Vietnam?",
    [
      ["ខ្សែស្របទី ១៧ (17th Parallel)", "17th Parallel"],
      ["ខ្សែស្របទី ៣៨ (38th Parallel)", "38th Parallel"],
      ["ខ្សែអេក្វាទ័រ", "Equator"],
      ["ខ្សែស្របទី ៤៥", "45th Parallel"],
    ],
    "កិច្ចព្រមព្រៀងហ្សឺណែវ ១៩៥៤ បែងចែកវៀតណាមនៅខ្សែស្របទី ១៧!",
    "The 1954 Geneva Accords divided Vietnam along the 17th parallel."
  ),
  "les-g12-hist-15": chk(
    "g12h15-chk",
    "តើអង្គការ OPEC ដែលបង្កើតនៅឆ្នាំ ១៩៦០ ជាអង្គការរបស់ប្រទេសនាំចេញទំនិញយុទ្ធសាស្ត្រអ្វី?",
    "What strategic commodity do OPEC member nations (founded 1960) export?",
    [
      ["ប្រេងកាត (Petroleum)", "Petroleum (Oil)"],
      ["អង្ករ", "Rice"],
      ["ឈើ", "Timber"],
      ["មាស", "Gold"],
    ],
    "OPEC ជាអង្គការប្រទេសនាំចេញប្រេងកាត ដែលមានសមាជិកសំខាន់ៗនៅតំបន់មជ្ឈិមបូព៌ា!",
    "OPEC coordinates petroleum production and pricing among major oil-exporting nations."
  ),
};

export const RAW_G12_HISTORY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-hist-01": [
    ex(
      "ex-g12-hist-01-1",
      "ការវិភាគកាលប្បវត្តិ និងផលវិបាកជាប្រវត្តិសាស្ត្រនៃកិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស",
      "Paris Peace Accords Chronological & Legal Impact Drill",
      "កិច្ចព្រមព្រៀងសន្តិភាពទីក្រុងប៉ារីសត្រូវបានចុះហត្ថលេខានៅថ្ងៃទី ២៣ តុលា ១៩៩១។ ចូរជ្រើសរើសខ្សែចង្វាក់ព្រឹត្តិការណ៍ជាប្រវត្តិសាស្ត្រដែលត្រឹមត្រូវបំផុត៖",
      "The Paris Peace Accords were signed on October 23, 1991. Select the historically accurate sequence of resulting events:",
      "\\text{ចង្វាក់ប្រវត្តិសាស្ត្រ} ៖ \\text{កិច្ចព្រមព្រៀងប៉ារីស (១៩៩១)} \\rightarrow \\text{បេសកកម្ម UNTAC (១៩៩២-១៩៩៣)} \\rightarrow \\text{រដ្ឋធម្មនុញ្ញថ្មី (២៤ កញ្ញា ១៩៩៣)}",
      [
        ["កិច្ចព្រមព្រៀងប៉ារីស (១៩៩១) -> បេសកកម្ម UNTAC និងការបោះឆ្នោត (ឧសភា ១៩៩៣) -> រដ្ឋធម្មនុញ្ញថ្មី និងព្រះរាជាណាចក្រកម្ពុជាទីពីរ (២៤ កញ្ញា ១៩៩៣)", "Paris Accords (1991) -> UNTAC & Elections (May 1993) -> Constitution & 2nd Kingdom (Sept 24, 1993)"],
        ["កិច្ចព្រមព្រៀងប៉ារីស -> សង្គ្រាមលោក -> ការលុបបំបាត់រាជានិយម", "Paris Accords -> World War -> Abolition of monarchy"],
        ["ការបោះឆ្នោត -> កិច្ចព្រមព្រៀងប៉ារីស -> របបខ្មែរក្រហម", "Elections -> Paris Accords -> Khmer Rouge regime"],
        ["កិច្ចព្រមព្រៀងប៉ារីស -> ការបង្កើតរបបសាធារណរដ្ឋខ្មែរ", "Paris Accords -> Formation of Khmer Republic"],
      ],
      "កិច្ចព្រមព្រៀងប៉ារីស ២៣ តុលា ១៩៩១ បើកផ្លូវឱ្យ UNTAC រៀបចំការបោះឆ្នោតខែឧសភា ១៩៩៣ ហើយបង្កើតរដ្ឋធម្មនុញ្ញថ្ងៃទី ២៤ កញ្ញា ១៩៩៣!",
      "The 1991 Paris Accords led directly to UNTAC elections in May 1993 and the new Constitution on September 24, 1993.",
      "កិច្ចព្រមព្រៀងប៉ារីស (១៩៩១) -> ការបោះឆ្នោតអ៊ុនតាក់ (១៩៩៣) -> រដ្ឋធម្មនុញ្ញថ្មី (២៤ កញ្ញា ១៩៩៣)!"
    ),
  ],
  "les-g12-hist-02": [
    ex(
      "ex-g12-hist-02-1",
      "ការវិភាគយុទ្ធសាស្ត្រនយោបាយឈ្នះ-ឈ្នះ ក្នុងការរំលាយអង្គការចាត់តាំងខ្មែរក្រហម",
      "Win-Win Strategic Pacification Analysis Drill",
      "ប្រធានបាក់ឌុប ៖ «នយោបាយឈ្នះ-ឈ្នះជាគំរូដ៏ពិសិដ្ឋនៃការផ្សះផ្សាជាតិ»។ ចូរជ្រើសរើសការវិភាគសសរស្តម្ភទាំងបីដែលត្រឹមត្រូវបំផុត៖",
      "Bac II Prompt: 'The Win-Win Policy is a model of national reconciliation.' Select the most accurate analytical breakdown of its three pillars:",
      "\\text{ឈ្នះ-ឈ្នះ} = \\text{ធានាជីវិត (គ្មានការសងសឹក)} + \\text{ធានាអាជីព (បញ្ចូលកងទ័ព)} + \\text{ធានាទ្រព្យសម្បត្តិ (រក្សាដីធ្លី)}",
      [
        ["ធានាជីវិត (ដកការភ័យខ្លាច) + ធានាអាជីព (រក្សាកិត្តិយស និងប្រាក់ចំណូល) + ធានាទ្រព្យសម្បត្តិ (រក្សាស្ថិរភាពគ្រួសារ) នាំឱ្យខ្មែរក្រហមទម្លាក់អាវុធទាំងស្រុង", "Guaranteed life (removes fear) + career (preserves rank/income) + property (secures homes) yielded complete disarmament"],
        ["ការប្រើប្រាស់កម្លាំងយោធាបោសសម្អាតទាំងស្រុងដោយគ្មានការចរចា", "Deploying overwhelming military force without negotiation"],
        ["ការបង់ប្រាក់សំណងទៅប្រទេសមហាអំណាចដើម្បីបញ្ចប់សង្គ្រាម", "Paying financial reparations to global superpowers"],
        ["ការឃុំខ្លួនកងទ័ពខ្មែរក្រហមទាំងអស់ក្នុងជំរំអន្តរជាតិ", "Interning all Khmer Rouge soldiers in international detention camps"],
      ],
      "នយោបាយឈ្នះ-ឈ្នះ ផ្តល់ការធានា ៣ យ៉ាងជាក់ស្តែង ដែលដកចេញនូវការភ័យខ្លាច និងផ្តល់អនាគតកក់ក្តៅដល់អតីតកងទ័ពខ្មែរក្រហម នាំមកនូវសន្តិភាពពេញលេញ!",
      "By guaranteeing personal safety, military rank, and property, the Win-Win Policy peacefully dissolved the insurgency.",
      "ធានាជីវិត + ធានាអាជីព + ធានាទ្រព្យសម្បត្តិ = សន្តិភាពពេញលេញ!"
    ),
  ],
  "les-g12-hist-03": [
    ex(
      "ex-g12-hist-03-1",
      "ការវាយតម្លៃតួនាទីបេសកកម្មអ៊ុនតាក់ (UNTAC) ក្នុងការកសាងលទ្ធិប្រជាធិបតេយ្យ",
      "Evaluating UNTAC's Role in Democratic Reconstruction Drill",
      "ប្រធានបាក់ឌុប ៖ «ចូរវាយតម្លៃតួនាទី និងសមិទ្ធផលរបស់បេសកកម្ម UNTAC នៅកម្ពុជា (១៩៩២-១៩៩៣)»។ ជ្រើសរើសការវាយតម្លៃដែលមានទម្ងន់ទឡ្ហីករណ៍ខ្ពស់បំផុត៖",
      "Bac II Prompt: 'Evaluate the role and achievements of UNTAC in Cambodia (1992-1993).' Select the most historically rigorous evaluation:",
      "\\text{ការវាយតម្លៃ} = \\text{សមិទ្ធផល (ជនភៀសខ្លួន + បោះឆ្នោត + រដ្ឋធម្មនុញ្ញ)} + \\text{បញ្ហាប្រឈម (ខ្មែរក្រហមបន្តសង្គ្រាម)}",
      [
        ["សមិទ្ធផល៖ ធ្វើមាតុភូមិនិវត្តន៍ជនភៀសខ្លួន ៣៦ ម៉ឺននាក់ និងរៀបចំការបោះឆ្នោត ១៩៩៣ បង្កើតរដ្ឋធម្មនុញ្ញ; បញ្ហាប្រឈម៖ មិនអាចរំលាយខ្មែរក្រហមបានទាំងស្រុង", "Achievements: Repatriated 360,000 refugees, ran 1993 elections creating Constitution; Challenge: Left Khmer Rouge insurgency unresolved"],
        ["UNTAC មិនបានសម្រេចសមិទ្ធផលអ្វីទាល់តែសោះនៅកម្ពុជា", "UNTAC accomplished zero positive achievements in Cambodia"],
        ["UNTAC បានបញ្ចប់សង្គ្រាមស៊ីវិលទាំងស្រុងដោយគ្មានសេសសល់ខ្មែរក្រហម", "UNTAC completely eradicated the Khmer Rouge without any remaining fighting"],
        ["UNTAC បានកាន់កាប់កម្ពុជាជារៀងរហូតរហូតមកដល់បច្ចុប្បន្ន", "UNTAC continues to govern Cambodia directly today"],
      ],
      "UNTAC ជោគជ័យក្នុងការធ្វើមាតុភូមិនិវត្តន៍ជនភៀសខ្លួន និងការបោះឆ្នោតបង្កើតរដ្ឋធម្មនុញ្ញ ប៉ុន្តែសន្តិភាពពេញលេញត្រូវការនយោបាយឈ្នះ-ឈ្នះឆ្នាំ ១៩៩៨!",
      "UNTAC successfully oversaw repatriation, the 1993 ballot, and constitutional rebirth, but could not disarm the Khmer Rouge.",
      "សមិទ្ធផល (ជនភៀសខ្លួន, ការបោះឆ្នោត, រដ្ឋធម្មនុញ្ញ) + បញ្ហាប្រឈម (ខ្មែរក្រហមបន្តតស៊ូ)!"
    ),
  ],
  "les-g12-hist-04": [
    ex(
      "ex-g12-hist-04-1",
      "ការវិភាគដំណាក់កាលអនុវត្តនយោបាយឈ្នះ-ឈ្នះ (១៩៩៦-១៩៩៨)",
      "Win-Win Phased Implementation Timeline Drill",
      "ចូររៀបចំដំណាក់កាលជាប្រវត្តិសាស្ត្រនៃការអនុវត្តនយោបាយឈ្នះ-ឈ្នះពីឆ្នាំ ១៩៩៦ ដល់ ១៩៩៨ តាមលំដាប់លំដោយត្រឹមត្រូវ៖",
      "Arrange the historical phases of the Win-Win Policy from 1996 to 1998 in accurate chronological order:",
      "\\text{ដំណាក់កាល} ៖ \\text{ប៉ៃលិន-ម៉ាឡៃ (១៩៩៦)} \\rightarrow \\text{សំឡូត-ភ្នំវល្លិ៍ (១៩៩៧-១៩៩៨)} \\rightarrow \\text{អន្លង់វែង (២៩ ធ្នូ ១៩៩៨)}",
      [
        ["១៩៩៦ ៖ ផ្តាច់ខ្លួនប៉ៃលិន និងម៉ាឡៃ -> ១៩៩៧-១៩៩៨ ៖ សមាហរណកម្មសំឡូត កំរៀង និងភ្នំវល្លិ៍ -> ២៩ ធ្នូ ១៩៩៨ ៖ ដួលរលំអន្លង់វែង និងរំលាយខ្មែរក្រហមទាំងស្រុង", "1996: Pailin-Malai defection -> 1997-1998: Samlot & Phnom Voar integration -> Dec 29, 1998: Anlong Veng surrender"],
        ["១៩៩៨ ៖ ប៉ៃលិន -> ១៩៩៦ ៖ អន្លង់វែង -> ១៩៩៧ ៖ ម៉ាឡៃ", "1998: Pailin -> 1996: Anlong Veng -> 1997: Malai"],
        ["១៩៩១ ៖ ប៉ារីស -> ១៩៩៣ ៖ អន្លង់វែង -> ១៩៩៦ ៖ ប៉ៃលិន", "1991: Paris -> 1993: Anlong Veng -> 1996: Pailin"],
        ["១៩៧៩ ៖ រំដោះភ្នំពេញ -> ១៩៩៨ ៖ ប៉ៃលិន -> ១៩៩៦ ៖ អន្លង់វែង", "1979: Liberation -> 1998: Pailin -> 1996: Anlong Veng"],
      ],
      "នយោបាយឈ្នះ-ឈ្នះ អនុវត្តជា ៣ ជំហាន ៖ ចាប់ផ្តើមពីប៉ៃលិន-ម៉ាឡៃ (១៩៩៦) បន្តទៅសំឡូត-ភ្នំវល្លិ៍ (១៩៩៧-៩៨) និងបញ្ចប់នៅអន្លង់វែង (២៩ ធ្នូ ១៩៩៨)!",
      "The strategy unfolded methodically: splitting Pailin in 1996, absorbing southwestern pockets, and completing dissolution at Anlong Veng.",
      "ប៉ៃលិន-ម៉ាឡៃ (១៩៩៦) -> សំឡូត-ភ្នំវល្លិ៍ (១៩៩៧-៩៨) -> អន្លង់វែង (២៩ ធ្នូ ១៩៩៨)!"
    ),
  ],
  "les-g12-hist-05": [
    ex(
      "ex-g12-hist-05-1",
      "ការវិភាគឧក្រិដ្ឋកម្មនៃរបបកម្ពុជាប្រជាធិបតេយ្យ និងភាពចាំបាច់នៃទិវា ៧ មករា",
      "Democratic Kampuchea Atrocities & Jan 7 Liberation Drill",
      "ប្រធានបាក់ឌុប ៖ «៧ មករា ១៩៧៩ ជាថ្ងៃកំណើតទីពីររបស់ប្រជាជាតិកម្ពុជា»។ ចូរជ្រើសរើសទឡ្ហីករណ៍ និងភស្តុតាងប្រវត្តិសាស្ត្រគាំទ្រដ៏ត្រឹមត្រូវ៖",
      "Bac II Prompt: 'January 7, 1979 is the second rebirth of the Cambodian nation.' Select the most accurate historical arguments and evidence:",
      "\\text{ទឡ្ហីករណ៍} = \\text{ឧក្រិដ្ឋកម្មខ្មែរក្រហម (ស្លាប់ជាង ២ លាននាក់)} \\implies \\text{៧ មករា សង្គ្រោះជីវិត និងបើកទំព័ររស់ឡើងវិញ}",
      [
        ["របប ប៉ុល ពត បានបំផ្លាញហេដ្ឋារចនាសម្ព័ន្ធ លុបបំបាត់សិទ្ធិ និងសម្លាប់មនុស្សជាង ២ លាននាក់; ៧ មករា ១៩៧៩ បានសង្គ្រោះប្រជាជន និងស្តារសិទ្ធិសេរីភាពឡើងវិញ", "Pol Pot destroyed institutions and killed over 2 million; Jan 7, 1979 saved survivors and restored fundamental human rights"],
        ["របប ប៉ុល ពត បានជួយឱ្យកម្ពុជាក្លាយជាប្រទេសអភិវឌ្ឍន៍ខ្លាំង", "The Pol Pot regime developed Cambodia into an advanced prosperous power"],
        ["៧ មករា ១៩៧៩ ជាការចាប់ផ្តើមនៃរបបអាណានិគមនិយមបារាំង", "January 7, 1979 marked the beginning of French colonial rule"],
        ["ប្រជាជនកម្ពុជារស់នៅប្រកបដោយសេចក្តីសុខក្នុងរបបកម្ពុជាប្រជាធិបតេយ្យ", "Cambodians enjoyed peace and prosperity under Democratic Kampuchea"],
      ],
      "៧ មករា ១៩៧៩ បានជួយសង្គ្រោះប្រជាជនចេញពីរណ្តៅមរណៈ បញ្ចប់របបប្រល័យពូជសាសន៍ និងបើកផ្លូវឱ្យប្រជាជាតិរស់ឡើងវិញគ្រប់វិស័យ!",
      "The liberation of January 7, 1979, halted the genocide of over two million Cambodians, enabling cultural, economic, and institutional revival.",
      "៧ មករា បញ្ចប់របបវាលពិឃាត និងសង្គ្រោះអាយុជីវិតប្រជាជាតិឱ្យរស់ឡើងវិញ!"
    ),
  ],
  "les-g12-hist-06": [
    ex(
      "ex-g12-hist-06-1",
      "ការសំយោគកិច្ចព្រមព្រៀងប៉ារីស ១៩៩១ និងនយោបាយឈ្នះ-ឈ្នះ ១៩៩៨",
      "Synthesizing 1991 Paris Accords and 1998 Win-Win Policy Drill",
      "ប្រធានបាក់ឌុប ៖ «ចូរប្រៀបធៀប និងសំយោគតម្លៃនៃកិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស ១៩៩១ និងនយោបាយឈ្នះ-ឈ្នះ ១៩៩៨ ចំពោះសន្តិភាពកម្ពុជា»។ ជ្រើសរើសប្លង់សំយោគ៖",
      "Bac II Prompt: 'Compare and synthesize the value of the 1991 Paris Accords and 1998 Win-Win Policy.' Select the correct comparative synthesis outline:",
      "\\text{ការសំយោគ} = \\text{ប៉ារីស (ក្របខ័ណ្ឌអន្តរជាតិ + រដ្ឋធម្មនុញ្ញ)} + \\text{ឈ្នះ-ឈ្នះ (ដំណោះស្រាយផ្ទៃក្នុងបញ្ចប់សង្គ្រាម)} \\implies \\text{សន្តិភាពពេញលេញ}",
      [
        ["ប៉ារីស ១៩៩១ ៖ បង្កើតគ្រឹះច្បាប់អន្តរជាតិ រៀបចំការបោះឆ្នោត និងរដ្ឋធម្មនុញ្ញ; ឈ្នះ-ឈ្នះ ១៩៩៨ ៖ រំលាយខ្មែរក្រហម បញ្ចប់សង្គ្រាមស៊ីវិល និងបង្រួបបង្រួមទឹកដី ១០០%; សំយោគ ៖ ទាំងពីរបំពេញបន្ថែមឱ្យគ្នាដើម្បីសន្តិភាពពេញលេញ", "Paris 1991: International law, elections, Constitution; Win-Win 1998: Dissolved Khmer Rouge, 100% peace; Synthesis: Complementary pillars of total peace"],
        ["ប៉ារីស និងឈ្នះ-ឈ្នះ ប្រឆាំងគ្នាទាំងស្រុងដោយគ្មានចំណុចរួម", "Paris and Win-Win completely contradict each other with no common ground"],
        ["កិច្ចព្រមព្រៀងប៉ារីសបានដោះស្រាយបញ្ហាទាំងអស់ ឈ្នះ-ឈ្នះគ្មានតួនាទីអ្វីឡើយ", "Paris Accords solved everything; Win-Win had zero historical role"],
        ["នយោបាយឈ្នះ-ឈ្នះកើតឡើងមុនកិច្ចព្រមព្រៀងប៉ារីស", "The Win-Win Policy took place prior to the Paris Accords"],
      ],
      "កិច្ចព្រមព្រៀងប៉ារីសផ្តល់កំណើតដល់រដ្ឋធម្មនុញ្ញ ចំណែកនយោបាយឈ្នះ-ឈ្នះជាដំណោះស្រាយជាក់ស្តែងរបស់ខ្មែរដែលបញ្ចប់សង្គ្រាមស៊ីវិលទាំងស្រុង!",
      "A complete synthesis shows Paris established constitutional democracy, while Win-Win achieved total demilitarization and lasting peace.",
      "ប៉ារីស (ក្របខ័ណ្ឌអន្តរជាតិ, រដ្ឋធម្មនុញ្ញ) + ឈ្នះ-ឈ្នះ (រំលាយខ្មែរក្រហម, សន្តិភាព ១០០%)!"
    ),
  ],
};

export function getG12HistoryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_HISTORY_EXERCISES[lessonId];
}
