import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_HISTORY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g11-hist-01": chk(
    "g11hi01-chk",
    "តើសន្ធិសញ្ញាអាណាព្យាបាលបារាំងត្រូវបានចុះហត្ថលេខានៅថ្ងៃខែឆ្នាំណា រវាងឥស្សរជនរូបណា?",
    "On what date was the French Protectorate Treaty signed and between whom?",
    [
      ["ថ្ងៃទី ១១ ខែសីហា ឆ្នាំ ១៨៦៣ (ព្រះបាទនរោត្តម និងលោក Grandière)", "August 11, 1863 (King Norodom and Admiral de la Grandière)"],
      ["ថ្ងៃទី ១៧ ខែមិថុនា ឆ្នាំ ១៨៨៤", "June 17, 1884"],
      ["ថ្ងៃទី ៩ ខែវិច្ឆិកា ឆ្នាំ ១៩៥៣", "November 9, 1953"],
      ["ថ្ងៃទី ២៣ ខែមីនា ឆ្នាំ ១៩០៧", "March 23, 1907"],
    ],
    "សន្ធិសញ្ញាថ្ងៃទី ១១ សីហា ១៨៦៣ ចុះហត្ថលេខារវាងព្រះបាទនរោត្តម និងឧត្តមនាវី Grandière នៅរាជធានីឧដុង្គ!",
    "The treaty was signed on August 11, 1863 between King Norodom and Admiral de la Grandière at Oudong."
  ),
  "les-g11-hist-02": chk(
    "g11hi02-chk",
    "តើបាតុកម្មឆ័ត្រ (Umbrella Demonstration) កើតឡើងនៅថ្ងៃខែឆ្នាំណា ដើម្បីទាមទារអ្វី?",
    "When did the Umbrella Demonstration take place and what was its demand?",
    [
      ["ថ្ងៃទី ២០ ខែកក្កដា ឆ្នាំ ១៩៤២ (ទាមទារដោះលែងអាចារ្យ ហែម ចៀវ)", "July 20, 1942 (demanding the release of Venerable Hem Chieu)"],
      ["ថ្ងៃទី ៩ ខែមីនា ឆ្នាំ ១៩៤៥", "March 9, 1945"],
      ["ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១", "October 23, 1991"],
      ["ថ្ងៃទី ១១ ខែសីហា ឆ្នាំ ១៨៦៣", "August 11, 1863"],
    ],
    "បាតុកម្មឆ័ត្រ ២០ កក្កដា ១៩៤២ ដឹកនាំដោយព្រះសង្ឃ និងបញ្ញវន្តខ្មែរ ដើម្បីទាមទារដោះលែងព្រះគ្រូអាចារ្យ ហែម ចៀវ!",
    "The Umbrella Demonstration of July 20, 1942 was spearheaded by Buddhist monks demanding the release of Venerable Hem Chieu."
  ),
  "les-g11-hist-03": chk(
    "g11hi03-chk",
    "តើសង្គ្រាមស៊ីវិលសហរដ្ឋអាមេរិក (1861–1865) បាននាំមកនូវលទ្ធផលសំខាន់អ្វី?",
    "What was a major outcome of the American Civil War (1861–1865)?",
    [
      ["លុបបំបាត់ទាសភាព និងរក្សាឯកភាពសហរដ្ឋអាមេរិក", "Abolition of slavery and preservation of the Union"],
      ["បំបែកអាមេរិកជា ២ ប្រទេស", "Permanent division of the US"],
      ["ប្រគល់ទឹកដីឱ្យអង់គ្លេសវិញ", "Return to British rule"],
      ["បិទផ្លូវដែកទាំងអស់", "Closure of all railroads"],
    ],
    "សង្គ្រាមស៊ីវិលអាមេរិកបានបញ្ចប់ទាសភាព និងបើកផ្លូវឱ្យឧស្សាហកម្មអាមេរិករីកចម្រើន!",
    "The Union victory abolished slavery and accelerated US industrial expansion."
  ),
  "les-g11-hist-04": chk(
    "g11hi04-chk",
    "តើកំណែទម្រង់ទំនើបកម្មនៅប្រទេសជប៉ុនឆ្នាំ ១៨៦៨ មានឈ្មោះថាអ្វី?",
    "What was Japan's 1868 modernization reform called?",
    [
      ["កំណែទម្រង់ម៉េជី (Meiji Restoration)", "Meiji Restoration"],
      ["បដិវត្តន៍ស៊ីនហៃ", "Xinhai Revolution"],
      ["បដិវត្តន៍ខែតុលា", "October Revolution"],
      ["ផែនការ Marshall", "Marshall Plan"],
    ],
    "កំណែទម្រង់ម៉េជី (1868) បានប្រែក្លាយជប៉ុនពីសង្គមសក្តិភូមិទៅជាមហាអំណាចឧស្សាហកម្ម!",
    "The 1868 Meiji Restoration rapidly modernized Japan's economy and military."
  ),
  "les-g11-hist-05": chk(
    "g11hi05-chk",
    "តើសង្គ្រាមលោកលើកទី ១ បានបញ្ចប់នៅថ្ងៃខែឆ្នាំណា?",
    "When did World War I end?",
    [
      ["ថ្ងៃទី ១១ វិច្ឆិកា ១៩១៨", "November 11, 1918"],
      ["ថ្ងៃទី ២៨ មិថុនា ១៩១៤", "June 28, 1914"],
      ["ថ្ងៃទី ១ កញ្ញា ១៩៣៩", "September 1, 1939"],
      ["ថ្ងៃទី ២៤ តុលា ១៩៤៥", "October 24, 1945"],
    ],
    "សង្គ្រាមលោកលើកទី ១ បញ្ចប់នៅ ១១ វិច្ឆិកា ១៩១៨ ហើយនាំទៅដល់សន្ធិសញ្ញា Versailles ១៩១៩!",
    "WWI ended with the Armistice on November 11, 1918."
  ),
  "les-g11-hist-06": chk(
    "g11hi06-chk",
    "តើកម្មវិធី New Deal របស់ប្រធានាធិបតី Roosevelt ត្រូវបានបង្កើតឡើងដើម្បីដោះស្រាយបញ្ហាអ្វី?",
    "What crisis did President Franklin D. Roosevelt's New Deal address?",
    [
      ["វិបត្តិសេដ្ឋកិច្ចពិភពលោកឆ្នាំ ១៩២៩ (Great Depression)", "The 1929 Great Depression"],
      ["សង្គ្រាមលោកលើកទី ២", "World War II"],
      ["ការធ្លាក់ចុះជញ្ជាំងប៊ែរឡាំង", "Fall of the Berlin Wall"],
      ["បដិវត្តន៍រុស្ស៊ី", "Russian Revolution"],
    ],
    "New Deal (1933) បានបង្កើតការងារ និងកំណែទម្រង់ហិរញ្ញវត្ថុដើម្បីស្តារសេដ្ឋកិច្ចអាមេរិកពីវិបត្តិឆ្នាំ ១៩២៩!",
    "The New Deal provided relief, recovery, and reform during the 1930s Great Depression."
  ),
  "les-g11-hist-07": chk(
    "g11hi07-chk",
    "តើអង្គការសហប្រជាជាតិ (UN) ត្រូវបានបង្កើតឡើងជាផ្លូវការនៅថ្ងៃខែឆ្នាំណា?",
    "When was the United Nations (UN) officially founded?",
    [
      ["ថ្ងៃទី ២៤ តុលា ១៩៤៥", "October 24, 1945"],
      ["ថ្ងៃទី ១១ វិច្ឆិកា ១៩១៨", "November 11, 1918"],
      ["ថ្ងៃទី ១ កញ្ញា ១៩៣៩", "September 1, 1939"],
      ["ថ្ងៃទី ៨ សីហា ១៩៦៧", "August 8, 1967"],
    ],
    "UN ត្រូវបានបង្កើតឡើងនៅថ្ងៃទី ២៤ តុលា ១៩៤៥ ក្រោយសង្គ្រាមលោកលើកទី ២!",
    "The UN Charter entered into force on October 24, 1945."
  ),
  "les-g11-hist-08": chk(
    "g11hi08-chk",
    "តើព្រះមហាក្សត្រខ្មែរអង្គណាដែលបានលើករាជធានីពីអង្គរមកតាំងនៅចតុមុខ (ភ្នំពេញ) ក្នុងសតវត្សទី ១៥?",
    "Which Khmer king relocated the capital from Angkor to Chaktomuk (Phnom Penh) in the 15th century?",
    [
      ["ព្រះបាទពញាយ៉ាត", "King Ponhea Yat"],
      ["ព្រះបាទអង្គចន្ទទី ១", "King Ang Chan I"],
      ["ព្រះបាទជ័យជេដ្ឋាទី ២", "King Chey Chettha II"],
      ["ព្រះបាទអង្គឌួង", "King Ang Duong"],
    ],
    "ព្រះបាទពញាយ៉ាត បានលើករាជធានីមកចតុមុខ (ភ្នំពេញ) នៅដើមទសវត្សរ៍ ១៤៣០!",
    "King Ponhea Yat established the royal capital at Chaktomuk (Phnom Penh)."
  ),
  "les-g11-hist-09": chk(
    "g11hi09-chk",
    "តើព្រះបាទអង្គចន្ទទី ១ បានកសាងបន្ទាយរាជធានីលង្វែកនៅខេត្តណានាពេលបច្ចុប្បន្ន?",
    "In which present-day Cambodian province did King Ang Chan I build the Longvek capital?",
    [
      ["ខេត្តកំពង់ឆ្នាំង", "Kampong Chhnang Province"],
      ["ខេត្តសៀមរាប", "Siem Reap Province"],
      ["ខេត្តបាត់ដំបង", "Battambang Province"],
      ["ខេត្តកំពត", "Kampot Province"],
    ],
    "បន្ទាយលង្វែកស្ថិតនៅស្រុកកំពង់ត្រឡាច ខេត្តកំពង់ឆ្នាំង!",
    "Longvek is located in Kampong Chhnang Province."
  ),
  "les-g11-hist-10": chk(
    "g11hi10-chk",
    "តើព្រះមហាក្សត្រខ្មែរអង្គណាដែលបានកសាងរាជធានីឧដុង្គនៅឆ្នាំ ១៦២០?",
    "Which Khmer monarch established the Oudong capital in 1620?",
    [
      ["ព្រះបាទជ័យជេដ្ឋាទី ២", "King Chey Chettha II"],
      ["ព្រះបាទពញាយ៉ាត", "King Ponhea Yat"],
      ["ព្រះបាទជ័យវរ្ម័នទី ៧", "King Jayavarman VII"],
      ["ព្រះបាទនរោត្តម", "King Norodom"],
    ],
    "ព្រះបាទជ័យជេដ្ឋាទី ២ បានលើករាជធានីមកឧដុង្គមានជ័យនៅឆ្នាំ ១៦២០!",
    "King Chey Chettha II moved the royal court to Oudong in 1620."
  ),
  "les-g11-hist-11": chk(
    "g11hi11-chk",
    "ក្រោយសម័យអង្គរ តើសាសនាណាដែលក្លាយជាសាសនាចម្បង និងជាមជ្ឈមណ្ឌលអប់រំតាមវត្តអារាមនៅកម្ពុជា?",
    "In post-Angkor Cambodia, which religion became dominant and anchored pagoda education?",
    [
      ["ព្រះពុទ្ធសាសនាថេរវាទ", "Theravada Buddhism"],
      ["ព្រហ្មញ្ញសាសនា", "Brahmanism"],
      ["សាសនាអ៊ីស្លាម", "Islam"],
      ["សាសនាគ្រិស្ត", "Christianity"],
    ],
    "ព្រះពុទ្ធសាសនាថេរវាទបានរីកចម្រើន និងបង្កើតសាលាវត្តអារាមទូទាំងប្រទេស!",
    "Theravada Buddhism became the bedrock of Khmer culture and monastic education."
  ),
  "les-g11-hist-12": chk(
    "g11hi12-chk",
    "តើមេដឹកនាំណាដែលបានដឹកនាំប្រទេសសិង្ហបុរីពីឯករាជ្យឆ្នាំ ១៩៦៥ រហូតក្លាយជាមជ្ឈមណ្ឌលសេដ្ឋកិច្ចពិភពលោក?",
    "Which leader guided Singapore after its 1965 independence into a global economic hub?",
    [
      ["លោក លី ក្វាន់យូ (Lee Kuan Yew)", "Lee Kuan Yew"],
      ["លោក Sukarno", "Sukarno"],
      ["លោក Marcos", "Ferdinand Marcos"],
      ["លោក Park Chung-hee", "Park Chung-hee"],
    ],
    "លោក លី ក្វាន់យូ ជានាយករដ្ឋមន្ត្រីទី ១ នៃសិង្ហបុរីឯករាជ្យ (១៩៦៥)!",
    "Lee Kuan Yew led Singapore's transformation from 1965 onward."
  ),
  "les-g11-hist-13": chk(
    "g11hi13-chk",
    "ក្រោយសង្គ្រាមលោកលើកទី ២ តើឧបទ្វីបកូរ៉េត្រូវបានបែងចែកជាខាងជើង និងខាងត្បូងនៅខ្សែស្របទីប៉ុន្មាន?",
    "After WWII, at which parallel was the Korean Peninsula divided into North and South?",
    [
      ["ខ្សែស្របទី ៣៨ (38th Parallel)", "38th Parallel"],
      ["ខ្សែស្របទី ១៧", "17th Parallel"],
      ["ខ្សែអេក្វាទ័រ", "Equator"],
      ["ខ្សែត្រូពិចខាងជើង", "Tropic of Cancer"],
    ],
    "ឧបទ្វីបកូរ៉េត្រូវបានបែងចែកនៅខ្សែស្របទី ៣៨!",
    "Korea was divided along the 38th parallel in 1945."
  ),
  "les-g11-hist-14": chk(
    "g11hi14-chk",
    "តើនូវែលសេឡង់បានបង្កើតប្រវត្តិសាស្ត្រពិភពលោកដំបូងគេនៅឆ្នាំ ១៨៩៣ លើវិស័យអ្វី?",
    "What world-first milestone did New Zealand achieve in 1893?",
    [
      ["ផ្តល់សិទ្ធិបោះឆ្នោតដល់ស្ត្រីមុនគេក្នុងពិភពលោក", "First country to grant women the right to vote"],
      ["បង្កើតរថភ្លើងល្បឿនលឿន", "Built the first bullet train"],
      ["បង្កើតអង្គការ UN", "Founded the United Nations"],
      ["បង្កើតរូបិយប័ណ្ណអឺរ៉ូ", "Adopted the Euro"],
    ],
    "នូវែលសេឡង់ជាប្រទេសដំបូងគេក្នុងពិភពលោកដែលផ្តល់សិទ្ធិបោះឆ្នោតដល់ស្ត្រីនៅឆ្នាំ ១៨៩៣!",
    "New Zealand became the first self-governing nation to grant women the vote in 1893."
  ),
};

const RAW_G11_HIST_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g11-hist-01": [
    ex(
      "g11hi-ex-01",
      "ការវិភាគមូលហេតុនៃការចុះសន្ធិសញ្ញាអាណាព្យាបាលឆ្នាំ ១៨៦៣",
      "Analysis of Motives Behind the 1863 Protectorate Treaty",
      "ចូរវិភាគស្ថានភាពភូមិសាស្ត្រនយោបាយរបស់កម្ពុជានៅពាក់កណ្តាលសតវត្សរ៍ទី ១៩។ តើកត្តាចម្បងណាដែលជំរុញឱ្យព្រះបាទនរោត្តមសម្រេចព្រះទ័យចុះសន្ធិសញ្ញាអាណាព្យាបាលជាមួយបារាំង?",
      "Analyze Cambodia's geopolitical vulnerability in the mid-19th century. What primary strategic threat compelled King Norodom to accept French protection?",
      "ការគំរាមកំហែងនៃការលេបទឹកដី និងការជ្រៀតជ្រែកកិច្ចការផ្ទៃក្នុងពីសំណាក់ប្រទេសជិតខាង (សៀម និងយួន)",
      [
        ["ការគំរាមកំហែងនៃការលេបទឹកដី និងការជ្រៀតជ្រែកកិច្ចការផ្ទៃក្នុងពីសំណាក់ប្រទេសជិតខាង (សៀម និងយួន)", "The existential territorial threat and internal interference posed by Siam and Vietnam"],
        ["ការចង់ធ្វើសង្គ្រាមវាយលុកលើទ្វីបអឺរ៉ុប", "Ambitions to wage offensive military campaigns against Europe"],
        ["ការចង់ផ្លាស់ប្តូរសាសនារបស់រដ្ឋទៅជាកាតូលិក", "Desire to convert the national religion to Catholicism"],
        ["ការចង់បានជំនួយសាងសង់រថភ្លើងល្បឿនលឿន", "Desire for foreign financing to construct high-speed bullet trains"],
      ],
      "ជំហានទី ១ ៖ នៅសតវត្សរ៍ទី ១៩ កម្ពុជាស្ថិតក្នុងស្ថានភាព 'រងគ្រោះរវាងខ្លានិងក្រពើ' (សៀមខាងលិច យួនខាងកើត)។\nជំហានទី ២ ៖ បារាំងមានកងទ័ពជើងទឹកទំនើប និងបានកាន់កាប់កូសាំងស៊ីន (ភាគខាងត្បូងវៀតណាម) រួចទៅហើយ។\nជំហានទី ៣ ៖ សន្ធិសញ្ញា ១៨៦៣ ជាជម្រើសយុទ្ធសាស្ត្រដើម្បីការពារអត្ថិភាពជាតិខ្មែរកុំឱ្យរលាយបាត់ពីផែនទីពិភពលោក!",
      "Step 1: In the 19th century, Cambodia was caught in a vice between expanding Siamese and Vietnamese imperial hegemony.\nStep 2: France commanded advanced naval firepower and had established colonial rule in Cochinchina.\nStep 3: The 1863 protectorate served as an indispensable diplomatic maneuver preserving Cambodia's sovereign existence on the world map.",
      "កត្តាស្នូល ៖ ការពារបូរណភាពទឹកដី និងអត្ថិភាពជាតិពីការលេបទឹកដីរបស់សៀមនិងយួន!"
    ),
  ],
  "les-g11-hist-02": [
    ex(
      "g11hi-ex-02",
      "ការវិភាគសារៈសំខាន់នៃបាតុកម្មឆ័ត្រ (២០ កក្កដា ១៩៤២)",
      "Strategic Impact Analysis of the 1942 Umbrella Demonstration",
      "តើហេតុអ្វីបានជាបាតុកម្មឆ័ត្រថ្ងៃទី ២០ ខែកក្កដា ឆ្នាំ ១៩៤២ ត្រូវបានចាត់ទុកជា 'ចំណុចរបត់ប្រវត្តិសាស្ត្រ' (Turning Point) ក្នុងការទាមទារឯករាជ្យ?",
      "Why is the Umbrella Demonstration of July 20, 1942 recognized as a momentous turning point in Cambodia's modern liberation struggle?",
      "ជាការបះបោរនយោបាយជាសាធារណៈដោយអហិង្សាលើកដំបូងដែលបង្រួបបង្រួមព្រះសង្ឃ បញ្ញវន្ត និងប្រជាជនប្រឆាំងអំណាចអាណានិគម",
      [
        ["ជាការបះបោរនយោបាយជាសាធារណៈដោយអហិង្សាលើកដំបូងដែលបង្រួបបង្រួមព្រះសង្ឃ បញ្ញវន្ត និងប្រជាជនប្រឆាំងអំណាចអាណានិគម", "First mass nonviolent political protest uniting monks, intellectuals, and citizens against colonial oppression"],
        ["ជាការប្រកួតកីឡាប្រណាំងឆ័ត្រថ្នាក់ជាតិលើកដំបូង", "First national sporting tournament of umbrella racing"],
        ["ជាការចាប់ផ្តើមសង្គ្រាមស៊ីវិលផ្ទៃក្នុង", "The outbreak of internal civil factional warfare"],
        ["ជាការចុះចាញ់របស់បារាំងនៅថ្ងៃដដែលនោះ", "The unconditional surrender of France on that same afternoon"],
      ],
      "ជំហានទី ១ ៖ ពីមុន ចលនាតស៊ូជាទម្រង់ទ័ពព្រៃដាច់ដោយឡែកនៅជនបទ។\nជំហានទី ២ ៖ បាតុកម្មឆ័ត្របានប្តូរទម្រង់តស៊ូមកជាការតវ៉ានយោបាយបើកចំហកណ្តាលរាជធានីភ្នំពេញ។\nជំហានទី ៣ ៖ ព្រះសង្ឃបានដើរតួនាទីជាអ្នកដឹកនាំមនសិការជាតិ បង្ហាញឱ្យពិភពលោកឃើញពីការទាមទារសិទ្ធិសេរីភាពរបស់ប្រជាជាតិខ្មែរ!",
      "Step 1: Previous resistance was confined to isolated rural armed guerrilla revolts.\nStep 2: The Umbrella Demonstration shifted resistance into overt civic and political mobilization in the capital.\nStep 3: Monks and intellectuals proved to the international community that Cambodians actively rejected colonial domination.",
      "ចំណុចរបត់ ៖ ការរួបរួមរវាងព្រះសង្ឃ និងបញ្ញវន្ត ក្នុងការតវ៉ានយោបាយជាសាធារណៈ!"
    ),
  ],
};

export const GRADE_11_HISTORY_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G11_HIST_EXERCISES;

export function getG11HistoryInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_11_HISTORY_PRACTICE_EXERCISES[lessonId] || null;
}
