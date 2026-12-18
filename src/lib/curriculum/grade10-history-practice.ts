import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G10_HISTORY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g10-hist-01": chk(
    "g10h01-chk",
    "ក្រោយសង្គ្រាមឆ្នាំ ១៤៣១ ហេតុអ្វីព្រះបាទពញាយ៉ាតផ្លាស់រាជធានីពីទួលបាសានមកតាំងនៅចតុមុខ?",
    "After 1431, why did King Ponhea Yat move Cambodia's royal capital from Toul Basan to Chaktomuk?",
    [
      ["ទួលបាសានរងទឹកជំនន់ធំលិចរាជធានី ចំណែកចតុមុខមានទួលខ្ពស់ និងគ្រប់គ្រងប្រសព្វទន្លេ ៤ មុខ", "Toul Basan suffered severe monsoon floods, whereas Chaktomuk sat higher and controlled the 4-river junction"],
      ["ទួលបាសានគ្មានទឹកទន្លេ", "Toul Basan had no river"],
      ["ចតុមុខមានអាកាសធាតុព្រិលធ្លាក់", "Chaktomuk had cool snowfall"],
      ["បារាំងបង្ខំឱ្យផ្លាស់នៅឆ្នាំ ១៤៣៤", "France ordered the relocation in 1434"],
    ],
    "ចតុមុខផ្តល់ទាំងទួលខ្ពស់ការពារជំនន់ ផ្លូវទឹកយុទ្ធសាស្ត្រ ៤ ទិស និងច្រកពាណិជ្ជកម្មសមុទ្រ។",
    "Chaktomuk combined flood protection, strategic waterway defense, and maritime trade access."
  ),
  "les-g10-hist-02": chk(
    "g10h02-chk",
    "ក្នុងការបែកបន្ទាយលង្វែក (១៥៩៤) តើរឿងព្រេងល្បិចបាញ់ប្រាក់ដួង និងរឿងព្រះគោព្រះកែវបង្កប់មេរៀនអ្វី?",
    "What historical lessons do the silver-coin bamboo legend and Preah Ko Preah Keo symbolize in the 1594 fall of Longvek?",
    [
      ["គ្រោះថ្នាក់នៃការលោភលន់ប្រយោជន៍ផ្ទាល់ខ្លួនបំផ្លាញរបាំងជាតិ និងការបាត់បង់គម្ពីរវិជ្ជា-អ្នកប្រាជ្ញជាតិ", "Selfish greed undermining national defense plus collective grief over lost sacred texts and scholars"],
      ["ជោគជ័យនៃការកាប់ឬស្សីលក់", "Profit from chopping defensive bamboo"],
      ["បដិវត្តន៍ឧស្សាហកម្មនៅកំពង់ឆ្នាំង", "Industrial factory growth in Kampong Chhnang"],
      ["ជ័យជម្នះយោធាលើសៀម", "Military triumph over Siam"],
    ],
    "សាមគ្គីភាពផ្ទៃក្នុង និងការថែរក្សាចំណេះដឹងជាតិសំខាន់ជាងទ្រព្យភ្លាមៗ។",
    "National cohesion and preserving cultural knowledge outweigh short-term personal gain."
  ),
  "les-g10-hist-03": chk(
    "g10h03-chk",
    "តើស្នាព្រះហស្តសេដ្ឋកិច្ច-ហេដ្ឋារចនាសម្ព័ន្ធសំខាន់ ២ របស់ព្រះបាទអង្គឌួង (១៨៤៨–១៨៦០) គឺជាអ្វី?",
    "Which two flagship economic/infrastructure reforms did King Ang Duong champion (1848–1860)?",
    [
      ["បោះពុម្ពប្រាក់ដួងស្តង់ដារ និងកសាងផ្លូវគោកឧដុង្គ–កំពត រួមទាំងកំពង់ផែកំពត", "Minting national silver Prak Duong coinage and building the Oudong–Kampot highway & seaport"],
      ["កសាងផ្លូវរថភ្លើងក្រោមដីនៅសៀមរាប", "Building subways in Siem Reap"],
      ["បិទកំពង់ផែកំពតទាំងស្រុង", "Closing Kampot harbor"],
      ["លុបចោលសាស្ត្រាស្លឹករឹត", "Banning palm-leaf manuscripts"],
    ],
    "ផ្លូវឧដុង្គ–កំពតបើកច្រកសមុទ្រឯករាជ្យ ហើយប្រាក់ដួងពង្រឹងសេដ្ឋកិច្ចនិងអធិបតេយ្យ។",
    "Direct maritime access via Kampot and silver coinage restored pre-colonial economic vitality."
  ),
  "les-g10-hist-04": chk(
    "g10h04-chk",
    "តើសន្ធិសញ្ញាអាណាព្យាបាល ១៨៦៣ ខុសពីសន្ធិសញ្ញាឆ្នាំ ១៨៨៤ (Charles Thomson) យ៉ាងដូចម្តេច?",
    "How did the August 11, 1863 treaty differ from Charles Thomson's June 17, 1884 convention?",
    [
      ["១៨៦៣ រក្សាអំណាចផ្ទៃក្នុងជូនព្រះមហាក្សត្រខ្មែរ; ១៨៨៤ ដកហូតអំណាចរដ្ឋបាល-តុលាការទៅបារាំងគ្រប់គ្រងផ្ទាល់", "1863 preserved internal royal administration; 1884 imposed direct French colonial control over courts, taxes, and governance"],
      ["១៨៨៤ ប្រគល់ឯករាជ្យពេញលេញភ្លាម", "1884 granted immediate full independence"],
      ["១៨៦៣ ចុះហត្ថលេខានៅប៉ារីស", "1863 was signed in Paris"],
      ["ទាំងពីរដូចគ្នា ១០០%", "Both treaties were identical"],
    ],
    "សន្ធិសញ្ញាបង្ខំឆ្នាំ ១៨៨៤ បានប្រែក្លាយអាណាព្យាបាលទៅជាការគ្រប់គ្រងអាណានិគមផ្ទាល់។",
    "The forced 1884 convention stripped royal internal autonomy, sparking popular resistance."
  ),
  "les-g10-hist-u1-exam": chk(
    "g10hu1-chk",
    "តើលំដាប់រាជធានីសម័យកណ្តាលកម្ពុជាពីមុនទៅក្រោយមួយណាត្រឹមត្រូវ?",
    "Order Cambodia's Post-Angkor royal capitals chronologically from earliest to latest:",
    [
      ["ទួលបាសាន/ចតុមុខ (១៤៣១–៣៤) → លង្វែក (១៥១៦) → ឧដុង្គ (១៦២០) → ភ្នំពេញ (១៨៦៦)", "Toul Basan/Chaktomuk (1431–34) → Longvek (1516) → Oudong (1620) → Phnom Penh (1866)"],
      ["លង្វែក → ចតុមុខ → ឧដុង្គ", "Longvek → Chaktomuk → Oudong"],
      ["ឧដុង្គ → លង្វែក → អង្គរ", "Oudong → Longvek → Angkor"],
      ["អង្គរ → ឧដុង្គ → លង្វែក", "Angkor → Oudong → Longvek"],
    ],
    "១៤៣១/៣៤ (ចតុមុខ) → ១៥១៦ (លង្វែក) → ១៦២០ (ឧដុង្គ) → ១៨៦៦ (ភ្នំពេញ)។",
    "Tracking capital shifts provides the chronological backbone of Cambodia's Middle Period."
  ),
  "les-g10-hist-05": chk(
    "g10h05-chk",
    "តើទស្សនវិទូភ្លឺស្វាងរូបណាជាអ្នកបង្កើតទ្រឹស្តី «ការបែងចែកអំណាចទាំង ៣» (នីតិប្បញ្ញត្តិ នីតិប្រតិបត្តិ តុលាការ)?",
    "Which Enlightenment thinker proposed the Separation of Powers into legislative, executive, and judicial branches?",
    [
      ["Montesquieu", "Montesquieu"],
      ["Johannes Gutenberg", "Johannes Gutenberg"],
      ["James Watt", "James Watt"],
      ["King Louis XVI", "King Louis XVI"],
    ],
    "Montesquieu បែងចែកអំណាច ៣ ដើម្បីកុំឱ្យអំណាចផ្តុំក្នុងដៃមនុស្សម្នាក់បង្កផ្តាច់ការ។",
    "Montesquieu's 'The Spirit of the Laws' prevents tyranny through mutual branch checks."
  ),
  "les-g10-hist-06": chk(
    "g10h06-chk",
    "ហេតុអ្វីវណ្ណៈទី ៣ នៅបារាំង (៩៧% ប្រជាជន) ក្រោកឈរវាយបំបែកគុក Bastille នៅថ្ងៃ ១៤ កក្កដា ១៧៨៩?",
    "Why did France's 3rd Estate (97% of citizens) rebel and storm the Bastille on July 14, 1789?",
    [
      ["បង់ពន្ធស្ទើរទាំងស្រុងខណៈវណ្ណៈទី១–២ រួចពន្ធ, ខ្វះអាហារ-នំប៉័ង និងគ្មានសំឡេងនយោបាយស្មើភាព", "Crushing taxes while Clergy/Nobility stayed exempt, famine bread shortages, and denied equal political votes"],
      ["ចង់ដំឡើងពន្ធលើខ្លួនឯង", "To raise their own taxes"],
      ["ចង់ការពាររបបសក្តិភូមិផ្តាច់ការ", "To preserve absolute feudalism"],
      ["ចង់ជួយអាល្លឺម៉ង់ក្នុង WWI", "To aid Germany in WWI"],
    ],
    "អយុត្តិធម៌សង្គម ៣ Estates + វិបត្តិហិរញ្ញវត្ថុ + គំនិតសិទ្ធិមនុស្សភ្លឺស្វាងបំផ្ទុះបដិវត្តន៍ ១៧៨៩។",
    "Tax injustice, hunger, and Enlightenment ideas drove the 1789 democratic upheaval."
  ),
  "les-g10-hist-07": chk(
    "g10h07-chk",
    "ញែកឱ្យដាច់រវាងបដិវត្តន៍ឧស្សាហកម្មទី ១ និងទី ២ តាមប្រភពថាមពលស្នូល៖",
    "Distinguish the First vs Second Industrial Revolutions by their core energy & materials:",
    [
      ["ទី១ (~១៧៦០ អង់គ្លេស)៖ ធ្យូងថ្ម និងម៉ាស៊ីនចំហាយទឹក • ទី២ (~១៨៧០)៖ អគ្គិសនី ប្រេង និងដែកថែប", "1st (~1760 Britain): Coal & Steam Engine • 2nd (~1870): Electricity, Petroleum & Bessemer Steel"],
      ["ទី១ ប្រើអគ្គិសនី • ទី២ ប្រើធ្យូងថ្ម", "1st used electricity; 2nd used coal"],
      ["ទាំងពីរប្រើតែកប៉ាល់ក្តោងឈើ", "Both used wooden sails"],
      ["ទាំងពីរកើតនៅសតវត្សទី ២១", "Both began in the 21st century"],
    ],
    "ទី១ = ចំហាយទឹក/ធ្យូងថ្ម; ទី២ = អគ្គិសនី/ប្រេង/ដែកថែប/ទូរស័ព្ទ-ខ្សែសង្វាក់ផលិតកម្ម។",
    "Steam and coal powered the 1st wave; electricity, oil, and steel accelerated the 2nd."
  ),
  "les-g10-hist-u2-exam": chk(
    "g10hu2-chk",
    "ហេតុអ្វីបដិវត្តន៍ឧស្សាហកម្មនៅអឺរ៉ុបបង្កើនសន្ទុះចក្រពត្តិនិយមដណ្តើមអាណានិគមនៅអាស៊ី?",
    "Why did Europe's Industrial Revolution trigger intensified colonization across 19th-century Asia?",
    [
      ["រោងចក្រត្រូវការវត្ថុធាតុដើមថោក (កៅស៊ូ រ៉ែ កប្បាស) និងទីផ្សារលក់ទំនិញសម្រេច", "Factories demanded cheap raw materials (rubber, tin, cotton) and captive consumer markets"],
      ["រោងចក្រអឺរ៉ុបបញ្ឈប់ផលិតទំនិញ", "European factories stopped producing"],
      ["អឺរ៉ុបចង់បិទទ្វារពាណិជ្ជកម្ម", "Europe sought complete trade isolation"],
      ["អាស៊ីផលិតម៉ាស៊ីនចំហាយមុនអង់គ្លេស", "Asia industrialized first"],
    ],
    "វត្ថុធាតុដើម + ទីផ្សារ + អានុភាពនាវាចំហាយ-អាវុធទំនើប បង្កើតរលក New Imperialism។",
    "Industrial supply/market needs combined with machine-age weaponry drove global empire building."
  ),
  "les-g10-hist-08": chk(
    "g10h08-chk",
    "ហេតុអ្វីជប៉ុន (មេជី ១៨៦៨) រក្សាឯករាជ្យ និងឈ្នះរុស្ស៊ីឆ្នាំ ១៩០៥ ខណៈចិនរាជវង្សឈីងចាញ់សង្គ្រាមអាភៀន?",
    "Why did Meiji Japan (1868) modernize and defeat Russia (1905) while Qing China fell to unequal treaties?",
    [
      ["ជប៉ុនធ្វើកំណែទម្រង់រដ្ឋបាល ឧស្សាហកម្ម អប់រំ និងយោធាទំនើបរហ័ស ឯចិនឈីងអភិរក្សនិយមយឺតយ៉ាវ", "Meiji Japan aggressively adopted modern industry, constitutional law, and armies, while Qing conservatism delayed reform"],
      ["ជប៉ុនមានប្រជាជនច្រើនជាងចិន", "Japan had a larger population than China"],
      ["ចិនមានរ៉ែប្រេង ១០០% រួចហើយ", "China already ran electric factories"],
      ["អង់គ្លេសជួយចិនវាយជប៉ុន", "Britain helped Qing conquer Tokyo"],
    ],
    "ការផ្លាស់ប្តូរស្ថាប័នរដ្ឋទាន់ពេល (Meiji Restoration) ជួយជប៉ុនរួចផុតពីអាណានិគម។",
    "Rapid institutional reform saved Japan from semi-colonial partition."
  ),
  "les-g10-hist-09": chk(
    "g10h09-chk",
    "តើមូលហេតុឫសគល់ MAIN ៤ នៃ WWI គឺអ្វី ហើយសន្ធិសញ្ញា Versailles ១៩១៩ បរាជ័យដោយសារអ្វី?",
    "What were WWI's MAIN causes, and why did the 1919 Treaty of Versailles fail to secure lasting peace?",
    [
      ["Militarism, Alliances, Imperialism, Nationalism; Versailles បន្ទោស-ផាកពិន័យអាល្លឺម៉ង់ធ្ងន់ហួស បង្កើតកំហឹងជាតិនិយម", "Militarism, Alliances, Imperialism, Nationalism; Versailles overly punished Germany, fueling vengeful extremism"],
      ["Money, Agriculture, Internet, Navy; Versailles ជួយអាល្លឺម៉ង់ក្លាយជាមហាអំណាចភ្លាម", "Money, Agriculture, Internet, Navy"],
      ["Versailles បង្កើតអង្គការ UN", "Versailles created the UN"],
      ["Sarajevo កើតនៅឆ្នាំ ១៩៤៥", "Sarajevo happened in 1945"],
    ],
    "សន្ធិសញ្ញាដាក់ទោសធ្ងន់លើអាល្លឺម៉ង់ (Article 231) និងភាពទន់ខ្សោយ League of Nations បង្កវិបត្តិ WWII។",
    "Harsh Versailles reparations and a weak League failed to prevent German revanchism."
  ),
  "les-g10-hist-10": chk(
    "g10h10-chk",
    "ប្រៀបធៀបការឆ្លើយតបនឹងវិបត្តិសេដ្ឋកិច្ច ១៩២៩៖ អាមេរិក (FDR) vs អាល្លឺម៉ង់ (Hitler)៖",
    "Contrast how the US (FDR) vs Germany (Hitler) responded to the 1929 Great Depression:",
    [
      ["អាមេរិកប្រើ New Deal រក្សាប្រជាធិបតេយ្យ និងបង្កើតការងារសាធារណៈ; អាល្លឺម៉ង់ងាកទៅរបបផ្តាច់ការណាស៊ី និងសេដ្ឋកិច្ចសង្គ្រាម", "USA used the democratic New Deal public works; Germany fell into Nazi totalitarianism and military rearmament"],
      ["អាមេរិកបង្កើតរបបហ្វាស៊ីស", "USA became fascist"],
      ["អាល្លឺម៉ង់អនុវត្តប្រជាធិបតេយ្យសេរី ១៩៣៤", "Germany expanded democracy in 1934"],
      ["ទាំងពីរប្រគល់អំណាចឱ្យអ៊ីតាលី", "Both handed power to Italy"],
    ],
    "វិបត្តិ ១៩២៩ បង្ហាញថាជម្រើសនយោបាយខុសគ្នា (New Deal vs Fascism) កំណត់វាសនាសន្តិភាពសកល។",
    "Democratic economic recovery stabilized the US, whereas Nazi militarism led toward 1939 war."
  ),
  "les-g10-hist-11": chk(
    "g10h11-chk",
    "ហេតុអ្វីព្រឹត្តិការណ៍ WWII (១៩៣៩–១៩៤៥) និង ៩ មីនា ១៩៤៥ ពន្លឿនចលនាទាមទារឯករាជ្យនៅកម្ពុជា និងអាស៊ី?",
    "How did WWII (1939–45) and the March 9, 1945 Japanese coup accelerate Cambodian and Asian independence?",
    [
      ["មហាអំណាចអឺរ៉ុបទន់ខ្សោយ បាត់កិត្យានុភាព ឯ ៩ មីនា ដកអំណាចបារាំងបើកផ្លូវប្រកាសឯករាជ្យដំបូង និងបំផុសចលនាឆ្នាំ ១៩៥៣", "European powers grew weakened and discredited, while the March 1945 ousting of France sparked Sihanouk's 1945–1953 independence drive"],
      ["បារាំងកាន់តែរឹងមាំ ១០ ដងក្រោយ WWII", "France emerged 10x stronger militarily"],
      ["UN ហាមប្រទេសអាស៊ីមិនឱ្យឯករាជ្យ", "UN banned Asian independence"],
      ["ជប៉ុនគ្រប់គ្រងអឺរ៉ុបដល់ឆ្នាំ ១៩៩០", "Japan ruled Europe until 1990"],
    ],
    "ការដួលរលំកិត្យានុភាពអាណានិគម + ធម្មនុញ្ញ UN ១៩៤៥ បញ្ឆេះឯករាជ្យអាស៊ីទូទាំងតំបន់។",
    "Weakened colonial empires could not contain post-1945 Asian nationalist liberation movements."
  ),
  "les-g10-hist-u3-exam": chk(
    "g10hu3-chk",
    "តើប្រទេស ២ ណាប្តូរខាងពី «សម្ព័ន្ធមិត្ត Entente» (WWI) ទៅជា «បក្សអ័ក្ស Axis» (WWII)?",
    "Which two countries switched from the winning Entente in WWI to the Axis Powers in WWII?",
    [
      ["អ៊ីតាលី និង ជប៉ុន", "Italy and Japan"],
      ["អង់គ្លេស និង បារាំង", "Britain and France"],
      ["អាមេរិក និង រុស្ស៊ី", "USA and USSR"],
      ["អាល្លឺម៉ង់ និង អូទ្រីស", "Germany and Austria"],
    ],
    "ទាំងអ៊ីតាលី និងជប៉ុនឈរខាង Entente ក្នុង WWI (១៩១៤–១៨) រួចចូលបក្ស Axis ជាមួយអាល្លឺម៉ង់ក្នុង WWII!",
    "Italy and Japan flipped alignments between 1918 and 1939 due to fascist/militarist ambitions."
  ),
};

const RAW_G10_HISTORY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g10-hist-01": [
    ex(
      "ex-g10-hist-01-1",
      "វិភាគមូលហេតុពហុវិស័យនៃការចាកចេញពីអង្គរ ១៤៣១",
      "1431 Transition Analysis Drill",
      "ហេតុអ្វីក្រោយការវាយលុកឆ្នាំ ១៤៣១ ព្រះបាទពញាយ៉ាតមិនត្រឡប់ទៅស្តារអង្គរធំជារាជធានីវិញ តែជ្រើស **ចតុមុខ (១៤៣៤)**?",
      "Why did King Ponhea Yat establish Chaktomuk (1434) rather than rebuilding Angkor Thom as the main royal capital after 1431?",
      "សន្តិសុខព្រំដែន + វិបត្តិប្រព័ន្ធធារាសាស្ត្រ + ច្រកពាណិជ្ជកម្មទន្លេ-សមុទ្រ",
      [
        ["អង្គរជិតព្រំដែនអយុធ្យា ប្រព័ន្ធបារាយណ៍រងផលប៉ះពាល់អាកាសធាតុ ហើយចតុមុខភ្ជាប់ផ្លូវទឹក ៤ ទិសទៅពាណិជ្ជកម្មសមុទ្រ", "Angkor faced Ayutthaya exposure and hydraulic climate strain, while Chaktomuk commanded 4 rivers toward maritime trade"],
        ["អង្គរគ្មានប្រាសាទថ្មភក់", "Angkor had zero sandstone temples"],
        ["បារាំងជួយសង់ក្រុងភ្នំពេញនៅឆ្នាំ ១៤៣៤", "France built Phnom Penh in 1434"],
        ["ទន្លេសាបរីងស្ងួតទាំងស្រុង", "Tonle Sap dried completely"],
      ],
      "ការផ្លាស់ប្តូរមកចតុមុខជាការសម្របខ្លួនយុទ្ធសាស្ត្រទៅរកភូមិសាស្ត្រនយោបាយ និងសេដ្ឋកិច្ចសមុទ្រថ្មី។",
      "Moving to Chaktomuk was a strategic adaptation to both security threats and maritime commerce.",
      "អង្គរវត្តមិនបានបាត់បង់ទេ — នៅតែជាទីបូជាព្រះពុទ្ធសាសនាថេរវាទរហូត!"
    ),
  ],
  "les-g10-hist-02": [
    ex(
      "ex-g10-hist-02-1",
      "សង្គ្រាម និងការទូតលង្វែក (១៥១៦–១៥៩៤)",
      "Longvek Trade & 1594 Fall Drill",
      "នៅឆ្នាំ ១៥៩៣ មុនពេលបន្ទាយលង្វែកបែក ព្រះបាទសត្ថាទី ១ បានទាក់ទងទេសាភិបាលអឺរ៉ុបនៅម៉ានីល។ តើប្រទេសណា និងហេតុអ្វីមិនអាចសង្គ្រោះលង្វែក ១៥៩៤ បាន?",
      "Before Longvek fell in 1594, King Satha I sought artillery aid from Manila. Which European power was it, and why did relief fail?",
      "អេស្ប៉ាញនៅម៉ានីល | ជំនួយមកយឺត (១៥៩៦) + ខ្វះសាមគ្គីផ្ទៃក្នុង",
      [
        ["អេស្ប៉ាញនៅម៉ានីល — ទ័ពជំនួយមកដល់ **យឺតពេល** (១៥៩៦ ក្រោយលង្វែកបែកឆ្នាំ ១៥៩៤ រួច)", "Spain in Manila — the expedition arrived **too late** (1596) after Longvek fell in 1594"],
        ["អង់គ្លេសនៅសិង្ហបុរី", "Britain in Singapore"],
        ["បារាំងនៅប៉ារីស", "France in Paris"],
        ["ជំនួយមកដល់ទាន់ និងឈ្នះនៅឆ្នាំ ១៥៩៣", "Aid arrived on time and won in 1593"],
      ],
      "ការពឹងកម្លាំងពីចម្ងាយដោយខ្វះសាមគ្គីភាពផ្ទៃក្នុង និងប្រហែសការពារបន្ទាយនាំទៅដល់ការបែក ១៥៩៤។",
      "Slow foreign logistics could not substitute for domestic unity and fortress security.",
      "ប្រៀបធៀបសម័យមាសព្រះបាទអង្គចន្ទទី ១ ជាមួយការបែកបាក់ក្រោយរជ្ជកាលព្រះអង្គ!"
    ),
  ],
  "les-g10-hist-03": [
    ex(
      "ex-g10-hist-03-1",
      "វាយតម្លៃកំណែទម្រង់ព្រះបាទអង្គឌួង (១៨៤៨–១៨៦០)",
      "Ang Duong Modernization Drill",
      "ហេតុអ្វីការសាងសង់ផ្លូវឧដុង្គ–កំពត និងការបោះពុម្ព «ប្រាក់ដួង» របស់ព្រះបាទអង្គឌួងបញ្ជាក់ពីចក្ខុវិស័យឯករាជ្យជាតិ?",
      "Why did Ang Duong's Oudong–Kampot highway and Prak Duong coinage signify sovereign nation-building?",
      "ច្រកសមុទ្រឯករាជ្យ + រូបិយវត្ថុជាតិឯកភាព",
      [
        ["ផ្លូវកំពតបើកច្រកនាំចេញផ្ទាល់គេចពន្ធបរទេសនៅដីសណ្តរ ឯប្រាក់ដួងបង្កើតស្ថិរភាពរូបិយវត្ថុជាតិ", "The Kampot road bypassed foreign Mekong Delta tariffs while Prak Duong standardized national currency"],
        ["ដើម្បីលក់ដីឱ្យប្រទេសជិតខាង", "To sell land to neighbors"],
        ["ដើម្បីបោះបង់សមុទ្រឈូងថៃ", "To abandon coastal ports"],
        ["ដើម្បីលុបអក្សរសិល្ប៍ខ្មែរ", "To erase Khmer literature"],
      ],
      "ហេដ្ឋារចនាសម្ព័ន្ធផ្លូវថ្នល់ + រូបិយវត្ថុជាតិ + ការទូតអឺរ៉ុប គឺជាមូលដ្ឋានស្តាររដ្ឋទំនើបមុនអាណានិគម។",
      "Infrastructure, currency, and multi-vector diplomacy defined Ang Duong's renewal era.",
      "ព្រះអង្គក៏និពន្ធស្នាដៃអក្សរសិល្ប៍ *រឿងកាកី* និងកាត់បន្ថយអំពើពុករលួយក្នុងតុលាការ។"
    ),
  ],
  "les-g10-hist-04": [
    ex(
      "ex-g10-hist-04-1",
      "ប្រៀបធៀបសន្ធិសញ្ញា ១៨៦៣, ១៨៨៤ និង ១៩០៧",
      "Treaties 1863–1907 Chronology Drill",
      "ផ្គូផ្គងឆ្នាំសន្ធិសញ្ញាទាំង ៣ នៃប្រវត្តិសាស្ត្រការទូតកម្ពុជា៖ **១៨៦៣ • ១៨៨៤ • ១៩០៧**៖",
      "Match Cambodia's diplomatic milestones: 1863 • 1884 • 1907:",
      "១៨៦៣ (អាណាព្យាបាល) | ១៨៨៤ (អាណានិគមផ្ទាល់) | ១៩០៧ (ទាមទារបាត់ដំបង-សៀមរាប)",
      [
        ["១៨៦៣ (សន្ធិសញ្ញា ១១ សីហា នរោត្តម) • ១៨៨៤ (Charles Thomson ដកអំណាចផ្ទៃក្នុង) • ១៩០៧ (សៀមរាប-បាត់ដំបងមកវិញ)", "1863 (Aug 11 Protectorate) • 1884 (Direct colonial rule under Thomson) • 1907 (Angkor/Battambang restored)"],
        ["១៨៦៣ (១៩០៧ ទាមទារអង្គរ) • ១៨៨៤ (ឯករាជ្យ)", "1863 (Angkor recovery) • 1884 (Independence)"],
        ["១៩០៧ (សន្ធិសញ្ញាដកអំណាចស្តេច)", "1907 (Stripped royal power)"],
        ["១៨៦៣ នៅក្រុងបាងកក", "1863 signed in Bangkok"],
      ],
      "១៨៦៣ → ១៨៨៤ (បង្ខំកាន់កាប់ផ្ទាល់) → ១៩០៤/១៩០៧ (ទាមទារខេត្តពាយ័ព្យនិងឧត្តរមកវិញ)!",
      "Knowing 1863 vs 1884 vs 1907 prevents confusing protection, colonization, and border recovery.",
      "ចលនាតស៊ូខ្មែរប្រឆាំងបារាំង (១៨៨៥–៨៦) កើតឡើងភ្លាមក្រោយសន្ធិសញ្ញាបង្ខំឆ្នាំ ១៨៨៤!"
    ),
  ],
  "les-g10-hist-u1-exam": [
    ex(
      "ex-g10-hist-u1-1",
      "សំយោគជំពូក ១ ៖ ហេតុផលផ្លាស់ប្តូរសេដ្ឋកិច្ច-នយោបាយ ១៤៣១–១៨៦៣",
      "Unit 1 Statecraft Synthesis",
      "ប្រសិនបើអ្នកជាប្រវត្តិវិទូវិភាគពីសម័យកណ្តាល (១៤៣១–១៨៦៣), តើកត្តាផ្ទៃក្នុង និងខាងក្រៅណារួមគ្នានាំកម្ពុជាទៅកាន់អាណាព្យាបាល ១៨៦៣?",
      "Synthesize how internal and external forces converged from 1431 to bring Cambodia into the 1863 Protectorate:",
      "Internal Division → Neighbor Intervention → Territorial Shrinkage → Balance-of-Power Seeking",
      [
        ["ជម្លោះរាជវង្សផ្ទៃក្នុងអូសទាញសៀម-អណ្ណាមចូលជ្រៀតជ្រែក បាត់បង់ទឹកដីជាបន្តបន្ទាប់ ទើបព្រះមហាក្សត្រស្វែងរកមហាអំណាចបារាំងទប់លំនឹង", "Chronic dynastic feuds drew Siamese/Vietnamese intervention and territory loss, driving kings to seek French counterweight protection"],
        ["កម្ពុជាចុះហត្ថលេខាដើម្បីលេបទឹកដីអឺរ៉ុប", "Cambodia signed in order to annex Europe"],
        ["កម្ពុជាគ្មានទន្លេមេគង្គមុនឆ្នាំ ១៨៦៣", "Cambodia had no Mekong River before 1863"],
        ["ឧដុង្គត្រូវបំផ្លាញដោយព្យុះទឹកកក", "Oudong froze in an ice storm"],
      ],
      "ការយល់ពីបុព្វហេតុជាខ្សែសង្វាក់ (Cause-and-Effect) ប្រសើរជាងការទន្ទេញឆ្នាំដាច់ដោយឡែក!",
      "Causal linkage connects 17th-century civil wars directly to 1863 diplomatic survival.",
      "បូកផ្សំនឹងសារៈសំខាន់នៃផ្លូវឧដុង្គ-កំពតក្នុងការថែរក្សាដង្ហើមសេដ្ឋកិច្ចជាតិ!"
    ),
  ],
  "les-g10-hist-05": [
    ex(
      "ex-g10-hist-05-1",
      "ផ្គូផ្គងទស្សនវិទូយុគភ្លឺស្វាងនឹងរដ្ឋធម្មនុញ្ញទំនើប",
      "Enlightenment Theorist Matching",
      "ផ្គូផ្គងទស្សនវិទូ៖ (១) John Locke, (២) Montesquieu, (៣) J.J. Rousseau ទៅនឹងខ្លឹមសាររដ្ឋធម្មនុញ្ញទំនើប៖",
      "Match Enlightenment thinkers to modern constitutional clauses: (1) Locke, (2) Montesquieu, (3) Rousseau:",
      "Natural Rights | Separation of 3 Powers | Popular Sovereignty",
      [
        ["(១) សិទ្ធិធម្មជាតិ (ជីវិត សេរីភាព កម្មសិទ្ធិ) • (២) បែងចែកអំណាច ៣ • (៣) អធិបតេយ្យភាពរបស់ប្រជាពលរដ្ឋ", "(1) Natural rights (life, liberty, property) • (2) Separation of 3 powers • (3) Popular sovereignty"],
        ["(១) បែងចែកអំណាច ៣ • (២) ម៉ាស៊ីនចំហាយទឹក", "(1) 3 branches • (2) Steam engine"],
        ["(៣) សិទ្ធិទេវៈផ្តាច់ការរបស់ស្តេច", "(3) Divine absolute monarchy"],
        ["ទាំង ៣ គាំទ្រវណ្ណៈសក្តិភូមិ", "All three supported feudalism"],
      ],
      "Locke (សិទ្ធិពលរដ្ឋ) + Montesquieu (តុល្យភាពអំណាច ៣) + Rousseau (អំណាចជារបស់រាស្ត្រ) = គ្រឹះប្រជាធិបតេយ្យទំនើប!",
      "Together these three philosophers laid the blueprint for modern constitutional republics.",
      "ចាំពាក្យគន្លឹះម្នាក់ ១ ម៉ាត់៖ Locke = **Natural Rights** | Montesquieu = **3 Branches** | Rousseau = **Social Contract**!"
    ),
  ],
  "les-g10-hist-06": [
    ex(
      "ex-g10-hist-06-1",
      "វិភាគមូលហេតុ-ផលបដិវត្តន៍បារាំង ១៧៨៩",
      "French Revolution Estates Drill",
      "ហេតុអ្វីក្នុងសភា Estates-General ឆ្នាំ ១៧៨៩ វណ្ណៈទី ៣ ទាមទារបោះឆ្នោត **«តាមក្បាលតំណាង (Vote by Head)»** ជំនួស **«តាមវណ្ណៈ (Vote by Order)»**?",
      "Why did France's 3rd Estate demand voting 'by head' instead of traditional voting 'by estate order' in May 1789?",
      "Vote by Order = (1+2) បោះឈ្នះ 2 ទល់ 1 ជានិច្ច | Vote by Head = សំឡេងស្មើភាព",
      [
        ["ក្នុង Vote by Order វណ្ណៈទី ១ និងទី ២ តែងរួមគ្នាឈ្នះ **២ ទល់ ១** រហូត បើទោះវណ្ណៈទី ៣ តំណាង **៩៧% នៃប្រជាជន** ក៏ដោយ!", "Voting 'by order' let the 1st and 2nd Estates outvote the 3rd Estate 2–1 every time, despite representing under 3% of France"],
        ["ដើម្បីលើកលែងពន្ធឱ្យអភិជន", "To keep nobles tax-exempt"],
        ["ព្រោះវណ្ណៈទី ៣ មានតំណាងតែ ១០ នាក់", "Because 3rd Estate had only 10 deputies"],
        ["ដើម្បីប្រគល់ប៉ារីសឱ្យអូទ្រីស", "To cede Paris to Austria"],
      ],
      "ពេលស្តេចល្វីសទី ១៦ បដិសេធ Vote by Head, វណ្ណៈទី ៣ ក៏បំបែកខ្លួនបង្កើត **សភាជាតិ (National Assembly)** និងស្បថ Tennis Court Oath!",
      "Refusal of fair voting pushed the 3rd Estate to declare itself France's true National Assembly.",
      "អយុត្តិធម៌ ២ ទល់ ១ នេះជាផ្កាភ្លើងនយោបាយផ្ទាល់មុនការវាយ Bastille ១៤ កក្កដា ១៧៨៩!"
    ),
  ],
  "les-g10-hist-07": [
    ex(
      "ex-g10-hist-07-1",
      "ផ្គូផ្គងអ្នកច្នៃប្រឌិត និងបដិវត្តន៍ឧស្សាហកម្ម ១–២",
      "Industrial Inventors Matching Drill",
      "ផ្គូផ្គងស្នាដៃឱ្យត្រូវតាមសម័យឧស្សាហកម្មទី១ ឬទី២៖ James Watt • Henry Bessemer • Thomas Edison / Nikola Tesla • Karl Marx៖",
      "Match pioneers accurately: James Watt • Henry Bessemer • Edison/Tesla • Karl Marx:",
      "Steam (1st) | Steel/Electricity (2nd) | Socialism (Labor Response)",
      [
        ["Watt (ម៉ាស៊ីនចំហាយទី១) • Bessemer (ដែកថែបទី២) • Edison/Tesla (អគ្គិសនីទី២) • Marx (សង្គមនិយមតបនឹងរោងចក្រ)", "Watt (1st steam) • Bessemer (2nd steel) • Edison/Tesla (2nd electricity) • Marx (socialist response)"],
        ["Watt (អគ្គិសនី) • Edison (ចំហាយទឹក)", "Watt (electricity) • Edison (steam)"],
        ["Marx (មូលធននិយមទីផ្សារសេរី)", "Marx (free-market capitalism)"],
        ["ទាំងអស់ជារបស់បដិវត្តន៍ទី ១", "All belong strictly to Wave 1"],
      ],
      "ចំហាយទឹក & ធ្យូងថ្ម = ជំហានទី១; ដែកថែប & អគ្គិសនី & ប្រេង = ជំហានទី២; សហជីព & សង្គមនិយម = ប្រតិកម្មសង្គម!",
      "Connecting inventors to each wave keeps technological and social developments clear.",
      "ប្រៀបធៀបលក្ខណៈការងារ ១៦ ម៉ោងមុនមានសហជីពជាមួយស្តង់ដារ ៨ ម៉ោងសព្វថ្ងៃ!"
    ),
  ],
  "les-g10-hist-u2-exam": [
    ex(
      "ex-g10-hist-u2-1",
      "សំយោគជំពូក ២ ៖ ភាពផ្ទុយគ្នារវាង ១៧៨៩ និងអាណានិគមនិយម",
      "Enlightenment vs Empire Synthesis",
      "ហេតុអ្វីគំនិត *សិទ្ធិមនុស្ស ១៧៨៩* របស់អឺរ៉ុបផ្ទាល់ បានក្លាយជាអាវុធបញ្ញារបស់ជនជាតិអាស៊ីក្នុងការទាមទារឯករាជ្យពីអាណានិគមនៅសតវត្សទី ២០?",
      "How did European 1789 liberty ideals boomerang back as an ideological tool for Asian anti-colonial leaders?",
      "Liberty/Equality in Paris vs Colonial Taxation in Indochina → Independence Legitimacy",
      [
        ["អ្នកដឹកនាំអាស៊ីបានប្រើពាក្យ *សេរីភាព និងសមភាព* ពីអឺរ៉ុបបង្ហាញពីភាពអយុត្តិធម៌នៃរបបអាណានិគម ទាមទារសិទ្ធិស្វ័យសម្រេច", "Asian leaders cited Europe's own universal equality principles to expose colonial hypocrisy and justify self-rule"],
        ["អឺរ៉ុបបានប្រគល់ឯករាជ្យភ្លាមក្នុងឆ្នាំ ១៧៩០", "Europe freed all colonies in 1790"],
        ["១៧៨៩ អះអាងថាមនុស្សមិនស្មើគ្នា", "1789 rejected human equality"],
        ["អាស៊ីមិនចាប់អារម្មណ៍នឹងសិទ្ធិមនុស្សទេ", "Asia ignored human rights concepts"],
      ],
      "តម្លៃសកលនៃសេរីភាពមិនអាចចាក់សោត្រឹមព្រំដែនអឺរ៉ុបបានទេ — វាបំផុសការរំដោះខ្លួនទូទាំងពិភពលោក!",
      "Universal human rights principles inspired anti-colonial leaders worldwide.",
      "ស្មារតីនេះបន្តផ្សារភ្ជាប់មកធម្មនុញ្ញអង្គការសហប្រជាជាតិ ឆ្នាំ ១៩៤៥ ក្នុងជំពូក ៣!"
    ),
  ],
  "les-g10-hist-08": [
    ex(
      "ex-g10-hist-08-1",
      "ប្រៀបធៀបយុទ្ធសាស្ត្រអាស៊ីទប់អាណានិគម (ជប៉ុន vs ថៃ vs ចិន)",
      "Asian Survival Strategies Drill",
      "ប្រៀបធៀបជោគវាសនាសតវត្សទី ១៩ នៃប្រទេសអាស៊ីទាំង ៣៖ **ជប៉ុនមេជី • សៀម (ថៃ) • ចិនឈីង**៖",
      "Compare 19th-century responses to imperialism: Meiji Japan • Siam (Thailand) • Qing China:",
      "Japan (Industrial Power) | Siam (Buffer Diplomacy) | Qing (Unequal Treaties)",
      [
        ["ជប៉ុន (កំណែទម្រង់មេជីក្លាយជាមហាអំណាច) • សៀម (ការទូត Buffer State + កំណែទម្រង់) • ចិនឈីង (អភិរក្ស → សន្ធិសញ្ញាមិនស្មើភាព)", "Japan (Meiji industrial power) • Siam (buffer diplomacy + reforms) • Qing China (delayed reform → unequal treaties)"],
        ["ចិនក្លាយជាមហាអំណាចឧស្សាហកម្មមុនជប៉ុនឆ្នាំ ១៨៧០", "China industrialized ahead of Japan in 1870"],
        ["ជប៉ុនធ្លាក់ជាអាណានិគមបារាំង", "Japan fell under French rule"],
        ["សៀមក្លាយជាអាណានិគមហូឡង់", "Siam fell to the Dutch"],
      ],
      "ល្បឿនកំណែទម្រង់ផ្ទៃក្នុង (Meiji) និងស្ថានភាពភូមិសាស្ត្រនយោបាយ (Buffer State) កំណត់លទ្ធផលខុសគ្នា!",
      "Domestic reform speed and geopolitical location produced starkly different outcomes across Asia.",
      "១៩០៥ ជប៉ុនឈ្នះរុស្ស៊ីបញ្ជាក់ពីជោគជ័យនៃការផ្លាស់ប្តូរខ្លួនរបស់មេជី!"
    ),
  ],
  "les-g10-hist-09": [
    ex(
      "ex-g10-hist-09-1",
      "វិភាគឥទ្ធិពល Domino នៃសម្ព័ន្ធភាពឆ្នាំ ១៩១៤",
      "1914 Alliance Escalation Drill",
      "រឿងឃាតកម្មនៅ Sarajevo (២៨ មិថុនា ១៩១៤) កើតរវាងអូទ្រីស-ហុងគ្រី និងស៊ែប៊ីប៉ុណ្ណោះ — ហេតុអ្វីត្រឹមខែសីហា ១៩១៤ ប្រទេសបារាំង អាល្លឺម៉ង់ រុស្ស៊ី និងអង់គ្លេសសុទ្ធតែវាយគ្នា?",
      "The June 28, 1914 assassination involved Austria-Hungary and Serbia. Why were Russia, Germany, France, and Britain all at war by August?",
      "សន្ធិសញ្ញាសម្ព័ន្ធភាពអូតូម៉ាទិច (Alliance Domino Chain)",
      [
        ["ប្រព័ន្ធសម្ព័ន្ធភាពអឺរ៉ុប (**Triple Entente vs Central Powers**) ចងកាតព្វកិច្ចជួយគ្នា ទាញមហាអំណាចទាំងអស់ចូលសង្គ្រាមជាបន្តបន្ទាប់", "Entangling defensive pacts (Entente vs Central Powers) triggered domino mobilizations across Europe within weeks"],
        ["ស៊ែប៊ីវាយលុកទីក្រុងឡុងដ៍", "Serbia invaded London"],
        ["ជប៉ុនទម្លាក់គ្រាប់បែកលើសៀម", "Japan bombed Bangkok"],
        ["អាមេរិកចាប់ផ្តើមសង្គ្រាមនៅខែកក្កដា ១៩១៤", "The US started the war in July 1914"],
      ],
      "អូទ្រីសវាយស៊ែប៊ី $\\rightarrow$ រុស្ស៊ីជួយស៊ែប៊ី $\\rightarrow$ អាល្លឺម៉ង់ប្រកាសសង្គ្រាមរុស្ស៊ី & បារាំង $\\rightarrow$ ចូលបែលហ្ស៊ិក $\\rightarrow$ អង់គ្លេសចូលសង្គ្រាម!",
      "Strict mobilization timetables and treaty pacts converted a Balkan crisis into World War I.",
      "ប្រព័ន្ធសម្ព័ន្ធសម្ងាត់ (Alliances) គឺជាអក្សរ **A** ក្នុង MAIN Causes!"
    ),
  ],
  "les-g10-hist-10": [
    ex(
      "ex-g10-hist-10-1",
      "វិភាគផលប៉ះពាល់ ១៩២៩ លើអឺរ៉ុប និងកម្ពុជា",
      "1929 Economic-Political Domino Drill",
      "ភ្ជាប់ទំនាក់ទំនងសេដ្ឋកិច្ច-នយោបាយ៖ ការដួលរលំ Wall Street ១៩២៩ $\\rightarrow$ ហេតុអ្វីបង្កើនភាពជ្រុលនិយមនៅអឺរ៉ុប និងទុក្ខលំបាកនៅកម្ពុជា?",
      "Connect the 1929 Wall Street Crash to BOTH German extremism and rural Cambodian distress:",
      "US Loan Recall + Commodity Price Collapse → Political Polarization & Rural Debt",
      [
        ["អាមេរិកដកប្រាក់កម្ចីធ្វើឱ្យអាល្លឺម៉ង់អត់ការងារ ៦ លាននាក់ជួយ Hitler ឡើងអំណាច; នៅកម្ពុជាតម្លៃស្រូវ-កៅស៊ូធ្លាក់ថ្លៃជួបពន្ធអាណានិគមថេរ", "Loan recalls drove 6M German unemployed toward Hitler; collapsing rice/rubber prices met rigid colonial taxes in Cambodia"],
        ["អាល្លឺម៉ង់ទទួលជំនួយមាសពីអាមេរិក ១០ ដង", "US sent Germany 10x more gold loans"],
        ["កសិករខ្មែរក្លាយជាសេដ្ឋីនៅឆ្នាំ ១៩៣១", "Khmer farmers grew wealthy in 1931"],
        ["គ្មានប្រទេសណាក្រៅពីអាមេរិករងគ្រោះទេ", "No nation outside the US suffered"],
      ],
      "សេដ្ឋកិច្ចសកលភ្ជាប់គ្នា៖ វិបត្តិ Wall Street ជះឥទ្ធិពលទាំងរោងចក្រអាល្លឺម៉ង់ និងវាលស្រែ-ចម្ការកៅស៊ូកម្ពុជា!",
      "Capital withdrawals and crashing commodity prices bound industrial Europe and colonial Asia in one crisis.",
      "មេរៀន៖ ការតស៊ូសេដ្ឋកិច្ច-ពន្ធដារក្នុងទសវត្សរ៍ ១៩៣០ បានរួមចំណែកបង្កើតស្មារតីប្រឆាំងអាណានិគម។"
    ),
  ],
  "les-g10-hist-11": [
    ex(
      "ex-g10-hist-11-1",
      "តម្រៀបកាលប្បវត្តិប្រឡង WWII & UN (១៩៣៩–១៩៤៥)",
      "WWII Milestone Ordering Drill",
      "រៀបលំដាប់ព្រឹត្តិការណ៍ WWII ពី **មុនទៅក្រោយ**៖ Pearl Harbor • ប៉ូឡូញ • ៩ មីនា (កម្ពុជា) • D-Day Normandy • អង្គការ UN៖",
      "Order these five WWII milestones earliest to latest: Pearl Harbor • Poland • March 9 Cambodia • D-Day • UN Charter:",
      "1939 → 1941 → 1944 → Mar 1945 → Oct 1945",
      [
        ["ប៉ូឡូញ (១ កញ្ញា ១៩៣៩) → Pearl Harbor (៧ ធ្នូ ១៩៤១) → D-Day (៦ មិថុនា ១៩៤៤) → ៩ មីនា ១៩៤៥ → UN (២៤ តុលា ១៩៤៥)", "Poland (Sept 1939) → Pearl Harbor (Dec 1941) → D-Day (June 1944) → March 9, 1945 → UN (Oct 1945)"],
        ["Pearl Harbor (១៩៣៩) → ប៉ូឡូញ (១៩៤៤)", "Pearl Harbor (1939) → Poland (1944)"],
        ["D-Day (១៩៤១) → UN (១៩៣៩)", "D-Day (1941) → UN (1939)"],
        ["៩ មីនា (១៩៤១) → Pearl Harbor (១៩៤៥)", "March 9 (1941) → Pearl Harbor (1945)"],
      ],
      "១៩៣៩ (ប៉ូឡូញ) → ១៩៤១ (Pearl Harbor) → ១៩៤៤ (Normandy) → មីនា ១៩៤៥ (រដ្ឋប្រហារជប៉ុននៅកម្ពុជា) → តុលា ១៩៤៥ (UN)!",
      "Five anchor dates trace WWII from Nazi invasion through Asian decolonization and UN birth.",
      "កត់ចាំថា ព្រឹត្តិការណ៍ ៩ មីនា ១៩៤៥ នៅកម្ពុជាកើតមុនថ្ងៃចុះចាញ់ជប៉ុន (សីហា ១៩៤៥) ចំនួន ៥ ខែ!"
    ),
  ],
  "les-g10-hist-u3-exam": [
    ex(
      "ex-g10-hist-u3-1",
      "សំយោគបញ្ចប់ថ្នាក់ទី ១០ ៖ WWI vs WWII និងការប្រឡងប្រវត្តិវិទ្យា",
      "WWI vs WWII & UN Comparison Capstone",
      "ប្រៀបធៀបសង្គ្រាមលោកទាំង ២ និងសណ្តាប់ធ្នាប់ក្រោយសង្គ្រាម៖ ហេតុអ្វី **UN (១៩៤៥)** ជោគជ័យជាង **League of Nations (១៩១៩)** ក្នុងការការពារសន្តិភាពសកល?",
      "Compare post-WWI and post-WWII peace architectures: Why did the 1945 UN endure where the 1919 League of Nations failed?",
      "US + USSR Participation + Security Council + Human Rights Charter (1948)",
      [
        ["UN មាន **អាមេរិក-សូវៀត និងមហាអំណាចធំចូលរួមគ្រប់គ្នា**, មានកម្លាំងរក្សាសន្តិភាព Blue Helmets និងច្បាប់សិទ្ធិមនុស្ស ១៩៤៨ (League គ្មានអាមេរិក និងគ្មានកងទ័ព)", "UN included both superpowers (US/USSR), a Security Council with peacekeepers, and the 1948 Rights Declaration (unlike the US-less, toothless League)"],
        ["League of Nations មានអាវុធនុយក្លេអ៊ែរ តែ UN គ្មាន", "League held atomic weapons while UN did not"],
        ["UN បង្កើតដោយអាល្លឺម៉ង់នៅឆ្នាំ ១៩១៩", "Germany founded the UN in 1919"],
        ["អាមេរិកបដិសេធមិនចូលជាសមាជិក UN ទេ", "The US refused UN membership"],
      ],
      "មេរៀនពីបរាជ័យឆ្នាំ ១៩១៩ បានជួយមនុស្សជាតិកសាងអង្គការ UN នៅឆ្នាំ ១៩៤៥ ដែលកម្ពុជាបានចូលជាសមាជិកនៅឆ្នាំ **១៩៥៥**!",
      "Learning from the League's collapse forged the UN system, which Cambodia proudly joined in 1955.",
      "សូមអបអរសាទរសម្រាប់ការបញ្ចប់ប្រវត្តិវិទ្យាថ្នាក់ទី ១០ ទាំង ៣ ជំពូក (១៤ មេរៀនពេញលេញ)!"
    ),
  ],
};

export function getG10HistoryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G10_HISTORY_EXERCISES[lessonId];
}
