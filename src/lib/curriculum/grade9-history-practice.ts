// ==============================================================================
// ScienceKH — Grade 9 History Inline Concept Checks & Practice Drills
// Distinct from 6-Stage Quiz Decks (All 14 Grade 9 History Blocks, MoEYS + Brevet)
// ==============================================================================

import { chk, ex, type LessonConceptCheck } from "./practice-builders";
import type { PracticeExercise } from "./types";

export const G9_HISTORY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  // Unit 1: World Wars & Peace Organizations
  "les-g9-hist-01": chk(
    "chk-g9h-01",
    "តើសន្ធិសញ្ញាសន្តិភាពណាដែលបញ្ចប់សង្គ្រាមលោកលើកទី ១ ជាផ្លូវការ និងដាក់ទណ្ឌកម្មធ្ងន់ធ្ងរលើអាល្លឺម៉ង់នៅឆ្នាំ ១៩១៩?",
    "Which 1919 peace treaty formally ended WWI and imposed severe reparations on Germany?",
    [
      ["សន្ធិសញ្ញាវែរសៃ (Treaty of Versailles)", "Treaty of Versailles"],
      ["កិច្ចព្រមព្រៀងប៉ារីស ១៩៩១", "1991 Paris Accords"],
      ["សេចក្តីប្រកាសបាងកក ១៩៦៧", "1967 Bangkok Declaration"],
      ["សន្ធិសញ្ញាអាណាព្យាបាល ១៨៦៣", "1863 Protectorate Treaty"],
    ],
    "សន្ធិសញ្ញាវែរសៃថ្ងៃ ២៨ មិថុនា ១៩១៩ កាត់ទឹកដី-ទ័ព និងបង្ខំសងសំណងធ្ងន់លើអាល្លឺម៉ង់ ។",
    "Signed June 28, 1919, the Treaty of Versailles placed war guilt and heavy reparations on Germany.",
  ),
  "les-g9-hist-03": chk(
    "chk-g9h-03",
    "ព្រឹត្តិការណ៍ **៩ មីនា ១៩៤៥** នៅឥណ្ឌូចិន-កម្ពុជា បង្ហាញពីការផ្លាស់ប្តូរយោធាអ្វី?",
    "What happened in Cambodia and French Indochina on 9 March 1945?",
    [
      ["ជប៉ុនធ្វើរដ្ឋប្រហារផ្តួលរំលំអាជ្ញាធរអាណានិគមបារាំង", "Japan overthrew French colonial control across Indochina"],
      ["បារាំងផ្តួលរំលំសាធារណរដ្ឋខ្មែរ", "France overthrew Lon Nol"],
      ["អាមេរិកបង្កើត UN នៅភ្នំពេញ", "The US founded the UN in Phnom Penh"],
      ["ជប៉ុនចុះសន្ធិសញ្ញាប៉ារីស", "Japan signed the Paris Accords"],
    ],
    "នៅថ្ងៃ ៩ មីនា ១៩៤៥ ជប៉ុនដកអាវុធបារាំង ដែលជំរុញចលនាទាមទារឯករាជ្យក្រោយសង្គ្រាម ។",
    "Imperial Japan's March 9, 1945 coup shattered French colonial authority in Indochina.",
  ),
  "les-g9-hist-04": chk(
    "chk-g9h-04",
    "ប្រទេសកម្ពុជាបានចូលជាសមាជិក **អង្គការសហប្រជាជាតិ (UN)** នៅថ្ងៃទី ១៤ ធ្នូ ១៩៥៥ និងចូលជាសមាជិកទី ១០ នៃ **អាស៊ាន (ASEAN)** នៅថ្ងៃណា?",
    "Cambodia joined the UN on 14 Dec 1955. On what date did Cambodia join ASEAN as its 10th member?",
    [
      ["៣០ មេសា ១៩៩៩", "30 April 1999"],
      ["៨ សីហា ១៩៦៧", "8 August 1967"],
      ["៩ វិច្ឆិកា ១៩៥៣", "9 November 1953"],
      ["២៤ តុលា ១៩៤៥", "24 October 1945"],
    ],
    "កម្ពុជាចូលជាសមាជិកអាស៊ានទី ១០ នៅទីក្រុងហាណូយ ថ្ងៃទី ៣០ មេសា ១៩៩៩ ។",
    "Cambodia became the 10th member of ASEAN on April 30, 1999.",
  ),
  "les-g9-hist-u1-exam": chk(
    "chk-g9h-u1",
    "តើអង្គការ UN ស្ថាប័នណាមួយកាត់សេចក្តីឱ្យប្រាសាទព្រះវិហារស្ថិតនៅក្រោមអធិបតេយ្យភាពកម្ពុជានៅថ្ងៃ ១៥ មិថុនា ១៩៦២?",
    "Which UN principal organ ruled in Cambodia's favor over Preah Vihear Temple on 15 June 1962?",
    [
      ["តុលាការយុត្តិធម៌អន្តរជាតិ (ICJ ទីក្រុងឡាអេ)", "International Court of Justice (ICJ, The Hague)"],
      ["ក្រុមប្រឹក្សាសេដ្ឋកិច្ច-សង្គម", "Economic and Social Council"],
      ["សង្គមប្រជាជាតិ", "League of Nations"],
      ["លេខាធិការដ្ឋានអាស៊ាន", "ASEAN Secretariat"],
    ],
    "តុលាការ ICJ សម្រេចដោយសំឡេង ៩ ទល់ ៣ ឱ្យថៃដកទ័ពចេញពីប្រាសាទព្រះវិហារ ។",
    "The UN International Court of Justice upheld Cambodia's sovereignty over Preah Vihear.",
  ),

  // Unit 2: Modern Cambodian History (1863–Present)
  "les-g9-hist-02": chk(
    "chk-g9h-02",
    "ព្រះបាទ **នរោត្តម** ចុះសន្ធិសញ្ញាអាណាព្យាបាលបារាំងថ្ងៃ ១១ សីហា ១៨៦៣ ហើយព្រះបាទ **នរោត្តម សីហនុ** ទទួលឯករាជ្យពេញលេញថ្ងៃណា?",
    "King Norodom signed the 1863 French protectorate treaty. When did King Norodom Sihanouk win full independence?",
    [
      ["៩ វិច្ឆិកា ១៩៥៣", "9 November 1953"],
      ["១៧ មិថុនា ១៨៨៤", "17 June 1884"],
      ["២០ កក្កដា ១៩៤២", "20 July 1942"],
      ["១៥ មិថុនា ១៩៦២", "15 June 1962"],
    ],
    "ព្រះរាជបូជនីយកិច្ចដណ្តើមឯករាជ្យដោយសន្តិវិធីសម្រេចជោគជ័យនៅថ្ងៃ ៩ វិច្ឆិកា ១៩៥៣ ។",
    "Cambodia regained complete peaceful independence on November 9, 1953.",
  ),
  "les-g9-hist-05": chk(
    "chk-g9h-05",
    "ស្ថាបត្យករដ៏ល្បីសម័យ **សង្គមរាស្ត្រនិយម (១៩៥៥–១៩៧០)** ដែលរចនាវិមានឯករាជ្យ និងពហុកីឡដ្ឋានអូឡាំពិកគឺលោកណា?",
    "Who designed the Independence Monument and Olympic Stadium during the Sangkum Reastr Niyum era?",
    [
      ["លោក វណ្ណ មូលីវណ្ណ (Vann Molyvann)", "Vann Molyvann"],
      ["សម្តេច ជួន ណាត", "Venerable Chuon Nath"],
      ["អាចារ្យហែម ចៀវ", "Achar Hem Chieu"],
      ["ស្ទែមហ្វដ រ៉ាហ្វល", "Stamford Raffles"],
    ],
    "លោកតា វណ្ណ មូលីវណ្ណ ជាស្ថាបត្យករឯកនៃ «ស្ថាបត្យកម្មខ្មែរទំនើប» ។",
    "Vann Molyvann led the New Khmer Architecture movement.",
  ),
  "les-g9-hist-06": chk(
    "chk-g9h-06",
    "ព្រឹត្តិការណ៍ថ្ងៃ **១៨ មីនា ១៩៧០** បង្កឱ្យមានការផ្លាស់ប្តូររបបនយោបាយអ្វីនៅកម្ពុជា?",
    "What political shift began with the March 18, 1970 ouster of Prince Norodom Sihanouk?",
    [
      ["បង្កើត **សាធារណរដ្ឋខ្មែរ (១៩៧០–១៩៧៥)** ដឹកនាំដោយ លន់ នល់ និងផ្ទុះសង្គ្រាមស៊ីវិល", "Establishment of the Khmer Republic (1970–1975) under Lon Nol and civil war"],
      ["ចាប់ផ្តើមយុគមាសសង្គមរាស្ត្រនិយម", "Start of Sangkum golden age"],
      ["ចុះកិច្ចព្រមព្រៀងប៉ារីស", "Signing of Paris Accords"],
      ["ស្តារព្រះរាជាណាចក្រទី ២", "Restoration of 2nd Kingdom"],
    ],
    "រដ្ឋប្រហារ ១៨ មីនា ១៩៧០ បើកផ្លូវដល់សាធារណរដ្ឋខ្មែរ និងសង្គ្រាមស៊ីវិល ៥ ឆ្នាំ ។",
    "The 1970 coup established the Khmer Republic and triggered devastating civil war.",
  ),
  "les-g9-hist-07": chk(
    "chk-g9h-07",
    "របបប្រល័យពូជសាសន៍កម្ពុជាប្រជាធិបតេយ្យ (១៧ មេសា ១៩៧៥ – ៧ មករា ១៩៧៩) មានរយៈពេលប៉ុន្មាន និងត្រូវបានផ្តួលរំលំនៅថ្ងៃណា?",
    "How long did the Khmer Rouge regime rule, and on what date was Phnom Penh liberated?",
    [
      ["៣ ឆ្នាំ ៨ ខែ ២០ ថ្ងៃ — ផ្តួលរំលំនៅ **៧ មករា ១៩៧៩**", "3 years, 8 months, 20 days — liberated **7 January 1979**"],
      ["១៥ ឆ្នាំ — ផ្តួលរំលំនៅ ១៩៩១", "15 years — ended 1991"],
      ["៥ ឆ្នាំ — ផ្តួលរំលំនៅ ១៩៧៥", "5 years — ended 1975"],
      ["១ ឆ្នាំ — ផ្តួលរំលំនៅ ១៩៧៦", "1 year — ended 1976"],
    ],
    "ថ្ងៃជ័យជម្នះ ៧ មករា ១៩៧៩ បានសង្គ្រោះប្រជាជនខ្មែរចេញពីរបបប្រល័យពូជសាសន៍ ។",
    "Lasting 3 years, 8 months, and 20 days, the regime fell on January 7, 1979.",
  ),
  "les-g9-hist-08": chk(
    "chk-g9h-08",
    "ព្រឹត្តិការណ៍ **២៣ តុលា ១៩៩១** និង **២៩ ធ្នូ ១៩៩៨** ផ្គូផ្គងត្រូវនឹងព្រឹត្តិការណ៍ណាខ្លះ?",
    "Pair the milestones of 23 October 1991 and 29 December 1998 in Cambodia:",
    [
      ["១៩៩១៖ កិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស | ១៩៩៨៖ នយោបាយឈ្នះ-ឈ្នះ សន្តិភាពពេញលេញ", "1991: Paris Peace Accords | 1998: Win-Win Policy full peace"],
      ["១៩៩១៖ ឈ្នះក្តីព្រះវិហារ | ១៩៩៨៖ ឯករាជ្យពីបារាំង", "1991: ICJ | 1998: French exit"],
      ["១៩៩១៖ រដ្ឋប្រហារ | ១៩៩៨៖ បោះឆ្នោត UNTAC", "1991: Coup | 1998: UNTAC"],
      ["១៩៩១៖ ចូល UN | ១៩៩៨៖ បង្កើតសង្គមរាស្ត្រនិយម", "1991: UN entry | 1998: Sangkum"],
    ],
    "ប៉ារីស ២៣ តុលា ១៩៩១ នាំដល់ការបោះឆ្នោត UNTAC ១៩៩៣ ហើយ ២៩ ធ្នូ ១៩៩៨ បញ្ចប់សង្គ្រាមស៊ីវិលទាំងស្រុង ។",
    "Paris Accords (1991) enabled 1993 elections; Win-Win Policy (1998) brought total peace.",
  ),
  "les-g9-hist-u2-exam": chk(
    "chk-g9h-u2",
    "ថ្ងៃទី **២៤ ខែកញ្ញា ឆ្នាំ ១៩៩៣** ជាថ្ងៃប្រវត្តិសាស្ត្រអ្វីនៅកម្ពុជា?",
    "What landmark constitutional event took place in Cambodia on 24 September 1993?",
    [
      [
        "ប្រកាសប្រើរដ្ឋធម្មនុញ្ញប្រជាធិបតេយ្យ និងស្តារព្រះរាជាណាចក្រកម្ពុជាទី ២",
        "Promulgated the democratic Constitution restoring the 2nd Kingdom of Cambodia",
      ],
      ["បោះពុម្ពប្រាក់រៀលឆ្នាំ ១៩៨០", "Reintroduced the Riel in 1980"],
      ["ចុះសន្ធិសញ្ញាឆ្នាំ ១៨៦៣", "Signed 1863 Protectorate"],
      ["ចូលសមាជិកអាស៊ាន", "Joined ASEAN"],
    ],
    "ក្រោយការបោះឆ្នោត UNTAC រដ្ឋធម្មនុញ្ញថ្ងៃ ២៤ កញ្ញា ១៩៩៣ បង្កើតរបបប្រជាធិបតេយ្យសេរីពហុបក្ស និងរាជាធិបតេយ្យអាស្រ័យរដ្ឋធម្មនុញ្ញ ។",
    "The 24 September 1993 Constitution re-established the Kingdom under multi-party democracy.",
  ),

  // Unit 3: Regional ASEAN History & Brevet Capstone
  "les-g9-hist-09": chk(
    "chk-g9h-09",
    "គោលការណ៍ ៥ ចំណុច **ប៉ាន់កាស៊ីឡា (Pancasila)** ត្រូវបានបង្កើតដើម្បីឯកភាពជាតិក្នុងប្រទេសណា?",
    "The unifying five-principle state philosophy PANCASILA was formulated for which archipelago nation?",
    [
      ["ឥណ្ឌូណេស៊ី (Sukarno ១៩៤៥)", "Indonesia (Sukarno, 1945)"],
      ["ម៉ាឡេស៊ី", "Malaysia"],
      ["ថៃ", "Thailand"],
      ["សិង្ហបុរី", "Singapore"],
    ],
    "ស៊ូកាណូប្រើប៉ាន់កាស៊ីឡាបង្រួបបង្រួមកោះជាង ១៧,០០០ និងជនជាតិចម្រុះនៃឥណ្ឌូណេស៊ី ។",
    "Pancasila unified Indonesia's diverse island populations starting in 1945.",
  ),
  "les-g9-hist-10": chk(
    "chk-g9h-10",
    "តើកត្តាណាមួយជួយឱ្យ **សិង្ហបុរី** ក្លាយជាមជ្ឈមណ្ឌលសេដ្ឋកិច្ចអាស៊ី ទោះបីគ្មានធនធានរ៉ែ ឬដីកសិកម្ម?",
    "How did Singapore achieve high-income development despite lacking oil, minerals, and farmland?",
    [
      [
        "អភិបាលកិច្ចស្អាតស្អំ-នីតិរដ្ឋ, វិនិយោគការអប់រំ STEM-ភាសា, និងកំពង់ផែពាណិជ្ជកម្មសកល",
        "Corruption-free rule of law, heavy investment in bilingual STEM education, and port-finance openness",
      ],
      ["ការជីករ៉ែមាសនិងពេជ្រធម្មជាតិ", "Vast domestic gold and diamond mines"],
      ["ការបិទកំពង់ផែពាណិជ្ជកម្មទាំងអស់", "Closing all international shipping"],
      ["ពឹងផ្អែកតែលើដំណាំស្រូវ", "Reliance on rice exports alone"],
    ],
    "សិង្ហបុរីប្រើធនធានមនុស្ស ច្បាប់ស្អាតស្អំ និងទីតាំងកំពង់ផែជាទ្រព្យសម្បត្តិស្នូល ។",
    "Human capital, strict anti-corruption, and maritime trade drove Singapore's transformation.",
  ),
  "les-g9-hist-11": chk(
    "chk-g9h-11",
    "ប្រទេសអាស៊ីអាគ្នេយ៍ណាតែមួយគត់មិនធ្លាប់រងអាណានិគមអឺរ៉ុប និងប្រទេសណាអនុវត្តកំណែទម្រង់សេដ្ឋកិច្ច **ដូយម៉ឺយ (Doi Moi ១៩៨៦)**?",
    "Which nation avoided European colonization, and which launched the 1986 DOI MOI market reforms?",
    [
      ["ថៃ (គ្មានអាណានិគម) និង វៀតណាម (ដូយម៉ឺយ ១៩៨៦)", "Thailand (uncolonized) and Vietnam (Doi Moi 1986)"],
      ["ម៉ាឡេស៊ី និង ឥណ្ឌូណេស៊ី", "Malaysia and Indonesia"],
      ["វៀតណាម និង សិង្ហបុរី", "Vietnam and Singapore"],
      ["ហ្វីលីពីន និង ឡាវ", "Philippines and Laos"],
    ],
    "ថៃរក្សាអធិបតេយ្យដោយការទូតតុល្យភាព; វៀតណាមបើកសេដ្ឋកិច្ចទីផ្សារដូយម៉ឺយឆ្នាំ ១៩៨៦ ។",
    "Siam/Thailand remained uncolonized; Vietnam opened its market economy via Doi Moi in 1986.",
  ),
  "les-g9-hist-u3-exam": chk(
    "chk-g9h-u3",
    "កាលប្បវត្តិដំណើរឯករាជ្យ និងអាស៊ាន៖ ១៩៤៥ ឥណ្ឌូណេស៊ី/វៀតណាម, _____ កម្ពុជា, _____ ម៉ាឡេស៊ី, _____ សិង្ហបុរី ៖",
    "Fill in the three exact independence years: Indonesia/Vietnam (1945), Cambodia (____), Malaysia (____), Singapore (____):",
    [
      ["១៩៥៣ — ១៩៥៧ — ១៩៦៥", "1953 — 1957 — 1965"],
      ["១៩៥៧ — ១៩៥៣ — ១៩៦៥", "1957 — 1953 — 1965"],
      ["១៩៦៥ — ១៩៥៧ — ១៩៥៣", "1965 — 1957 — 1953"],
      ["១៩៧៥ — ១៩៧៩ — ១៩៩១", "1975 — 1979 — 1991"],
    ],
    "កម្ពុជា (៩ វិច្ឆិកា ១៩៥៣) → ម៉ាឡេស៊ី (៣១ សីហា ១៩៥៧) → សិង្ហបុរី (៩ សីហា ១៩៦៥) ។",
    "Cambodia 1953, Malaysia 1957, and Singapore 1965.",
  ),
};

const RAW_G9_HISTORY_EXERCISES: Record<string, PracticeExercise[]> = {
  // Unit 1: World Wars & Peace Organizations
  "les-g9-hist-01": [
    ex(
      "ex-g9h-01-1",
      "វិភាគមូលហេតុ M.A.I.N. នៃសង្គ្រាមលោកលើកទី ១",
      "Analyzing M.A.I.N. Root Causes of WWI",
      "អក្សរកាត់ **M-A-I-N** តំណាងឱ្យមូលហេតុរយៈពេលវែង ៤ នៃ WWI (១៩១៤–១៩១៨) ។ ផ្គូផ្គង M, A, I, N ឱ្យត្រឹមត្រូវ៖",
      "Match the 4 structural M.A.I.N. causes behind WWI's outbreak in 1914:",
      "M = \\text{Militarism},\\ A = \\text{Alliances},\\ I = \\text{Imperialism},\\ N = \\text{Nationalism}",
      [
        [
          "ប្រណាំងអាវុធយោធា + សម្ព័ន្ធភាពរ rival + ប្រជែងអាណានិគម + ជាតិនិយមជ្រុល",
          "Militarism arms race + rival Alliances + colonial Imperialism + aggressive Nationalism",
        ],
        [
          "ទីផ្សារសេរី + UN + អាស៊ាន + ការអប់រំ",
          "Free markets + UN + ASEAN + education",
        ],
        [
          "រ៉ែប្រេងកាតប្លុក A តែមួយគត់",
          "Only offshore oil competition",
        ],
        [
          "វិបត្តិឆ្នាំ ១៩២៩ និង WWII",
          "1929 Great Depression",
        ],
      ],
      "ការប្រណាំងសព្វាវុធ (M) ប្រព័ន្ធសម្ព័ន្ធភាព ២ ប្លុក (A) ដណ្តើមអាណានិគម (I) និងជាតិនិយម (N) ធ្វើឱ្យទ្វីបអឺរ៉ុបដូចធុងរំសេវរង់ចាំតែផ្កាភ្លើង Sarajevo! ",
      "Militarism, Alliances, Imperialism, and Nationalism turned Europe into a powder keg ignited at Sarajevo.",
      "ប្រើអក្សរកាត់ **M-A-I-N** ដើម្បីសរសេរអត្ថាធិប្បាយមូលហេតុ WWI ក្នុងប្រឡងឌីប្លូម!",
    ),
  ],
  "les-g9-hist-03": [
    ex(
      "ex-g9h-03-1",
      "ប្រៀបធៀបសង្គ្រាមលោកទី ១ (១៩១៤–១៨) និងទី ២ (១៩៣៩–៤៥)",
      "Comparing WWI vs. WWII Impacts",
      "វិភាគភាពខុសគ្នាសំខាន់រវាង WWI និង WWII ចំពោះបច្ចេកវិទ្យាសង្គ្រាម និងផែនទីអាស៊ីអាគ្នេយ៍៖",
      "Compare WWI (1914–18) vs. WWII (1939–45) in warfare nature and Southeast Asian impact:",
      "\\text{WWI (Trenches, Europe)} \\to \\text{WWII (Global Total War + Nuclear + Decolonization)}",
      [
        [
          "WWI ប្រយុទ្ធលេណដ្ឋានអឺរ៉ុប | WWII ពង្រីកដល់អាស៊ី-ប៉ាស៊ីហ្វិក មានបរមាណូ និងដាស់ចលនាឯករាជ្យអាស៊ី",
          "WWI centered on European trenches | WWII spanned Asia-Pacific, introduced atomic weapons, & sparked decolonization",
        ],
        [
          "WWII គ្មានការចូលរួមពីជប៉ុន និងអាមេរិកទេ",
          "Neither Japan nor USA fought in WWII",
        ],
        [
          "WWI បង្កើត UN និងអាស៊ាន",
          "WWI directly created ASEAN",
        ],
        [
          "WWII ចាញ់ដោយសម្ព័ន្ធមិត្ត",
          "The Allies lost WWII",
        ],
      ],
      "WWII ជះឥទ្ធិពលផ្ទាល់លើអាស៊ីអាគ្នេយ៍ (ជប៉ុនផ្តួលអឺរ៉ុប ១៩៤២–៤៥) ធ្វើឱ្យប្រទេសអាស៊ីងើបទាមទារឯករាជ្យភ្លាមៗក្រោយ ១៩៤៥ ។",
      "WWII directly disrupted European rule in Asia, catalyzing immediate post-1945 independence movements.",
      "ផ្តោតលើផលវិបាក WWII ចំពោះឥណ្ឌូចិន-កម្ពុជា (ព្រឹត្តិការណ៍ ៩ មីនា ១៩៤៥)!",
    ),
  ],
  "les-g9-hist-04": [
    ex(
      "ex-g9h-04-1",
      "វិភាគអត្ថប្រយោជន៍កម្ពុជាក្នុងអង្គការ UN និងអាស៊ាន",
      "Cambodia's Gains from UN & ASEAN Membership",
      "ហេតុអ្វីប្រទេសតូចដូចកម្ពុជា (ចូល UN ១៩៥៥ និងអាស៊ាន ១៩៩៩) ទទួលប្រយោជន៍ធំធេងពីស្ថាប័នពហុភាគីទាំងពីរនេះ?",
      "Why do UN (joined 1955) and ASEAN (joined 1999) memberships strongly empower Cambodia?",
      "\\text{Sovereign Equality} + \\text{ICJ Rule of Law} + \\text{AEC Free Market}",
      [
        [
          "ការពារអធិបតេយ្យភាពស្មើមុខច្បាប់អន្តរជាតិ (ICJ ១៩៦២), ជំនួយអភិវឌ្ឍន៍ និងទីផ្សារសេដ្ឋកិច្ចអាស៊ាន ៦៥០+ លាននាក់",
          "Protects sovereign equality under international law (1962 ICJ), opens 650M+ ASEAN market access & UN aid",
        ],
        [
          "អនុញ្ញាតឱ្យកម្ពុជាដាក់ទណ្ឌកម្មប្រទេសធំៗតែឯង",
          "Lets Cambodia unilaterally veto P5 powers",
        ],
        [
          "ប្តូររូបិយវត្ថុប្រាក់រៀលទៅជាដុល្លារអាស៊ាន",
          "Abolishes the Cambodian Riel",
        ],
        [
          "លុបបំបាត់ព្រំដែនអន្តរជាតិទាំងអស់",
          "Erases all national borders",
        ],
      ],
      "ច្បាប់អន្តរជាតិ UN ការពាររដ្ឋតូចពីការឈ្លានពាន ខណៈទីផ្សារ AEC អាស៊ានបើកច្រកនាំចេញអង្ករ កសិផល និងទាក់ទាញវិនិយោគមកកម្ពុជា ។",
      "Multilateral legal protections uphold territorial integrity while AEC expands export markets and investment.",
      "កម្ពុជាធ្វើជាប្រធានអាស៊ានប្រកបដោយជោគជ័យនៅឆ្នាំ ២០០២, ២០១២ និង ២០២២!",
    ),
  ],
  "les-g9-hist-u1-exam": [
    ex(
      "ex-g9h-u1-1",
      "វិញ្ញាសាសំយោគជំពូក ១ ៖ ភ្ជាប់ហេតុ-ផលសតវត្សរ៍ទី ២០",
      "Unit 1 Capstone: Global Cause-and-Effect Chain",
      "ពន្យល់ការតភ្ជាប់ប្រវត្តិសាស្ត្រពី **សន្ធិសញ្ញាវែរសៃ ១៩១៩** → **វិបត្តិ ១៩២៩** → **WWII** → **អង្គការ UN ១៩៤៥**៖",
      "Select the statement accurately linking Versailles (1919) → 1929 Crash → WWII → UN (1945):",
      "1919\\text{ Punitive} \\to 1929\\text{ Crash} \\to \\text{WWII} \\to 1945\\text{ UN}",
      [
        [
          "វែរសៃដាក់បន្ទុកអាល្លឺម៉ង់ + វិបត្តិ ១៩២៩ ជួយហ្វាស៊ីសឡើងកាន់អំណាច → WWII ៦០ លាននាក់ស្លាប់ → បង្កើត UN រក្សាសន្តិភាពពិត",
          "Versailles strain + 1929 crash boosted fascism → WWII tragedy forced founders to build a stronger UN",
        ],
        [
          "វិបត្តិ ១៩២៩ កើតឡើងក្រោយសង្គ្រាមលោកទី ២",
          "1929 Crash occurred after WWII",
        ],
        [
          "វែរសៃ ១៩១៩ បង្កើតសមាគមអាស៊ាន",
          "Versailles created ASEAN",
        ],
        [
          "សង្គមប្រជាជាតិដាក់ទ័ពរារាំងហ៊ីត្លែរជោគជ័យ ១០០%",
          "The League stopped Hitler militarily",
        ],
      ],
      "ប្រវត្តិសាស្ត្រតភ្ជាប់គ្នាជាច្រវាក់៖ សន្តិភាពអយុត្តិធម៌ ១៩១៩ បូកវិបត្តិសេដ្ឋកិច្ចបង្ក WWII រួចបទពិសោធន៍ជូរចត់បង្កើត UN ឆ្នាំ ១៩៤៥ ។",
      "Punitive peace and economic depression fueled WWII; its devastation finally produced the stronger UN charter.",
      "តែងតែសួរ «ហេតុអ្វី?» ដើម្បីចងចាំហេតុ-ផលជំនួសការទន្ទេញឆ្នាំដាច់ដោយឡែក!",
    ),
  ],

  // Unit 2: Modern Cambodian History (1863–Present)
  "les-g9-hist-02": [
    ex(
      "ex-g9h-02-1",
      "ប្រៀបធៀបសន្ធិសញ្ញា ១៨៦៣ ទល់នឹងអនុសញ្ញា ១៨៨៤",
      "Comparing 1863 Treaty vs. 1884 Convention",
      "តើអ្វីជាភាពខុសគ្នាធំបំផុតរវាង **សន្ធិសញ្ញា ១១ សីហា ១៨៦៣** និង **អនុសញ្ញា ១៧ មិថុនា ១៨៨៤**?",
      "What fundamental change happened between the August 1863 Treaty and the June 1884 Convention?",
      "1863\\ (\\text{Protectorate}) \\to 1884\\ (\\text{Direct Colonial Administration})",
      [
        [
          "១៨៦៣ រក្សាអំណាចគ្រប់គ្រងផ្ទៃក្នុងជូនព្រះមហាក្សត្រខ្មែរ; ១៨៨៤ បារាំងរឹបអូសអំណាចរដ្ឋបាល-ពន្ធដារ-ទាសភាព",
          "1863 preserved King Norodom's domestic authority; 1884 transferred direct tax, land & administrative control to France",
        ],
        [
          "១៨៨៤ ប្រគល់ឯករាជ្យពេញលេញឱ្យកម្ពុជា",
          "1884 granted complete Cambodian independence",
        ],
        [
          "១៨៦៣ បារាំងប្រគល់ខេត្តបាត់ដំបងមកថៃ",
          "1863 ceded Phnom Penh to France",
        ],
        [
          "ទាំងពីរគ្មានការប្រឆាំងតស៊ូពីប្រជាជនខ្មែរទេ",
          "Neither provoked resistance",
        ],
      ],
      "អនុសញ្ញា ១៨៨៤ ធ្វើឱ្យបារាំងគ្រប់គ្រងផ្ទាល់តាមខេត្ត (Résidents) បង្កឱ្យផ្ទុះចលនាតស៊ូប្រដាប់អាវុធទូទាំងប្រទេស (១៨៨៥–៨៧) ។",
      "French encroachment in the 1884 Convention provoked the major 1885–87 nationwide uprising.",
      "១៨៦៣ (ការពារខាងក្រៅ) → ១៨៨៤ (ត្រួតត្រារដ្ឋបាលផ្ទៃក្នុង) → ១៩៥៣ (ឯករាជ្យពេញលេញ)!",
    ),
  ],
  "les-g9-hist-05": [
    ex(
      "ex-g9h-05-1",
      "ប្រមូលស្នាដៃល្បីទាំង ៤ វិស័យនៃសង្គមរាស្ត្រនិយម (១៩៥៥–៧០)",
      "Sangkum 4-Pillar Achievement Synthesis",
      "ផ្គូផ្គងសមិទ្ធផលសង្គមរាស្ត្រនិយមទៅនឹងវិស័យ៖ (១) ស្ថាបត្យកម្ម (២) អប់រំ (៣) សេដ្ឋកិច្ច-ដឹកជញ្ជូន (៤) យុត្តិធម៌ទឹកដី៖",
      "Match Sangkum milestones to sectors: (1) Architecture, (2) Higher Ed, (3) Maritime Trade, (4) Legal Sovereignty:",
      "\\text{Vann Molyvann} + \\text{Universities} + \\text{Port} + \\text{ICJ 1962}",
      [
        [
          "(១) អូឡាំពិក-ចតុមុខ | (២) តិចណូ-ភូមិន្ទភ្នំពេញ | (៣) កំពង់ផែក្រុងព្រះសីហនុ | (៤) ឈ្នះក្តីព្រះវិហារ ICJ ១៩៦២",
          "(1) Olympic/Chaktomuk | (2) ITC/RUPP | (3) Sihanoukville Port | (4) 1962 ICJ Preah Vihear win",
        ],
        [
          "(១) ប្រាសាទបាយ័ន | (៤) UNTAC ១៩៩៣",
          "(1) Bayon | (4) 1993 UNTAC",
        ],
        [
          "(៣) បិទសាលារៀន | (៤) បង់ពន្ធបារាំង",
          "(3) Closed schools | (4) Paid French taxes",
        ],
        [
          "គ្មានកំពង់ផែសមុទ្រទេក្នុងឆ្នាំ ១៩៦០",
          "No deepwater port existed in 1960",
        ],
      ],
      "សង្គមរាស្ត្រនិយមសាងសង់ហេដ្ឋារចនាសម្ព័ន្ធទំនើប (វណ្ណ មូលីវណ្ណ), សាកលវិទ្យាល័យ, កំពង់ផែសមុទ្រ និងឈ្នះក្តីប្រាសាទព្រះវិហារ ១៩៦២ ។",
      "All four sectors saw landmark nation-building achievements from 1955 to 1969.",
      "ចាំសមិទ្ធផលទាំង ៤ នេះឱ្យច្បាស់សម្រាប់សំណួរអត្ថាធិប្បាយឌីប្លូម!",
    ),
  ],
  "les-g9-hist-06": [
    ex(
      "ex-g9h-06-1",
      "វិភាគផលប៉ះពាល់សេដ្ឋកិច្ច-សង្គមនៃសង្គ្រាម ១៩៧០–១៩៧៥",
      "Civil War Economic & Humanitarian Impact",
      "ហេតុអ្វីសាធារណរដ្ឋខ្មែរមានដីសណ្តទន្លេមេគង្គជីជាតិ តែបែរជាខ្វះអង្ករធ្ងន់ធ្ងរនៅឆ្នាំ ១៩៧៣–១៩៧៥ ត្រូវពឹងជំនួយទម្លាក់ឆ័ត្រយោង?",
      "Why did fertile rice-growing Cambodia suffer severe urban rice shortages by 1973–75?",
      "\\text{Rural Combat + Bombing} \\to \\text{Abandoned Farms} \\to \\text{Urban Famine/Inflation}",
      [
        [
          "កសិករជម្លៀសពីស្រែចម្ការរត់ចូលក្រុង ផ្លូវដឹកជញ្ជូនដាច់ និងដីស្រែខូចដោយគ្រាប់បែក",
          "Farmers fled bombed fields into overcrowded cities while combat severed transport roads",
        ],
        [
          "ទឹកទន្លេមេគង្គហួតអស់ ៥ ឆ្នាំជាប់គ្នា",
          "The Mekong ran dry for 5 years",
        ],
        [
          "កសិករឈប់ដាំស្រូវដាំតែម្រេចកំពត",
          "Farmers switched solely to pepper",
        ],
        [
          "បារាំងនាំចេញអង្ករទាំងអស់ទៅអឺរ៉ុប",
          "France exported all rice in 1974",
        ],
      ],
      "ប្រទេសនាំចេញអង្ករកំពូលឆ្នាំ ១៩៦៥ ប្រែជាខ្វះស្បៀងដោយសារសង្គ្រាមស៊ីវិល និងការទម្លាក់គ្រាប់បែកបំផ្លាញជនបទ ។",
      "War displacement abandoned rice paddies and broke transport supply corridors.",
      "សង្គ្រាមស៊ីវិលតែងបំផ្លាញកម្លាំងផលិតកម្មកសិកម្មមុនគេ!",
    ),
  ],
  "les-g9-hist-07": [
    ex(
      "ex-g9h-07-1",
      "ការពារសិទ្ធិមនុស្ស ៖ វិភាគលក្ខណៈរបបកម្ពុជាប្រជាធិបតេយ្យ",
      "Human Rights Contrast: 1975–79 vs. 1993 Constitution",
      "ប្រៀបធៀបសិទ្ធិពលរដ្ឋ ៤ យ៉ាងរវាងសម័យ **ខ្មែរក្រហម (១៩៧៥–៧៩)** ទល់នឹង **រដ្ឋធម្មនុញ្ញ ១៩៩៣**：",
      "Contrast citizen rights under 1975–79 Democratic Kampuchea vs. the 1993 Constitution:",
      "1975\\text{–}79\\ (\\text{Total Deprivation}) \\to 1993\\ (\\text{UDHR Rights Guaranteed})",
      [
        [
          "១៩៧៥–៧៩៖ ហាមសាសនា-អប់រំ-កម្មសិទ្ធិ-ធ្វើដំណើរ | ១៩៩៣៖ ធានាសិទ្ធិជំនឿ-សិក្សា-ទ្រព្យសម្បត្តិ-រស់រានមានជីវិត",
          "1975–79 banned religion, schools, property & travel | 1993 guarantees life, faith, education & property rights",
        ],
        [
          "១៩៧៥–៧៩ មានការបោះឆ្នោតពហុបក្សរាល់ឆ្នាំ",
          "1975–79 held multi-party elections yearly",
        ],
        [
          "១៩៩៣ លុបបំបាត់ប្រាក់រៀល",
          "1993 abolished the Riel",
        ],
        [
          "ទាំងពីរដូចគ្នាលើការគ្រប់គ្រងវត្តអារាម",
          "Both eras closed pagodas identically",
        ],
      ],
      "រដ្ឋធម្មនុញ្ញ ១៩៩៣ រួមបញ្ចូលសេចក្តីប្រកាសសិទ្ធិមនុស្ស UN ១៩៤៨ ដើម្បីធានាកុំឱ្យសោកនាដកម្ម ១៩៧៥–៧៩ កើតឡើងម្តងទៀត ។",
      "The 1993 Constitution explicitly embeds UN human rights protections in reaction to 1975–79 atrocities.",
      "ការយល់ដឹងសិទ្ធិមនុស្សជួយឱ្យសង្គមមានយុត្តិធម៌ និងសន្តិភាពយូរអង្វែង!",
    ),
  ],
  "les-g9-hist-08": [
    ex(
      "ex-g9h-08-1",
      "រៀបដំណាក់កាលសន្តិភាពជាតិ (១៩៧៩–១៩៩៨)",
      "Cambodia Peacebuilding Timeline Drill",
      "តម្រៀបឆ្នាំ និងព្រឹត្តិការណ៍ដំណើរសន្តិភាពកម្ពុជាឱ្យត្រឹមត្រូវបំផុត៖",
      "Select the exact chronological sequence of Cambodia's 1979–1998 peace restoration:",
      "1979 \\to 1991\\text{ Paris} \\to 1993\\text{ Constitution} \\to 1998\\text{ Win-Win}",
      [
        [
          "៧ មករា ១៩៧៩ (រំដោះ) → ២៣ តុលា ១៩៩១ (ប៉ារីស) → ២៤ កញ្ញា ១៩៩៣ (រដ្ឋធម្មនុញ្ញ) → ២៩ ធ្នូ ១៩៩៨ (ឈ្នះ-ឈ្នះ)",
          "7 Jan 1979 (Liberation) → 23 Oct 1991 (Paris) → 24 Sep 1993 (Constitution) → 29 Dec 1998 (Win-Win)",
        ],
        [
          "២៣ តុលា ១៩៩១ → ៧ មករា ១៩៧៩ → ២៩ ធ្នូ ១៩៩៨",
          "1991 → 1979 → 1998",
        ],
        [
          "២៤ កញ្ញា ១៩៩៣ → ២៣ តុលា ១៩៩១ → ២៩ ធ្នូ ១៩៩៨",
          "1993 → 1991 → 1998",
        ],
        [
          "២៩ ធ្នូ ១៩៩៨ → ២៤ កញ្ញា ១៩៩៣ → ៧ មករា ១៩៧៩",
          "1998 → 1993 → 1979",
        ],
      ],
      "២០ ឆ្នាំនៃការតស៊ូស្វែងរកសន្តិភាព (១៩៧៩–១៩៩៨) បានសម្រេចជាស្ថាពរនៅថ្ងៃ ២៩ ធ្នូ ១៩៩៨ ក្រោមនយោបាយឈ្នះ-ឈ្នះ ។",
      "Nearly 20 years of diplomatic and internal reconciliation culminated on December 29, 1998.",
      "វិមានឈ្នះ-ឈ្នះ នៅជាយក្រុងភ្នំពេញកត់ត្រាដំណើរប្រវត្តិសាស្ត្រសន្តិភាពនេះ!",
    ),
  ],
  "les-g9-hist-u2-exam": [
    ex(
      "ex-g9h-u2-1",
      "វិញ្ញាសាសំយោគជំពូក ២ ៖ កំណត់អត្តសញ្ញាណសម័យកាលទាំង ៤",
      "Unit 2 Capstone: Identifying Era Clues",
      "ភស្តុតាងប្រវត្តិសាស្ត្រ ៣៖ (ក) កសាងកំពង់ផែក្រុងព្រះសីហនុ និងឈ្នះក្តីព្រះវិហារ; (ខ) បោះប្រាក់រៀលឡើងវិញឆ្នាំ ១៩៨០; (គ) បង្រួបបង្រួមទឹកដីពេញលេញដោយគ្មានបង្ហូរឈាមឆ្នាំ ១៩៩៨ ។ ផ្គូផ្គង៖",
      "Identify each clue's era: (a) Sihanoukville Port & 1962 ICJ win, (b) 1980 Riel revival, (c) 1998 peaceful integration:",
      "(a)\\text{ Sangkum},\\ (b)\\text{ PRK Reconstruction},\\ (c)\\text{ Win-Win Kingdom}",
      [
        [
          "(ក) សង្គមរាស្ត្រនិយម | (ខ) សាធារណរដ្ឋប្រជាមានិតកម្ពុជា | (គ) ព្រះរាជាណាចក្រកម្ពុជាទី ២ (ឈ្នះ-ឈ្នះ)",
          "(a) Sangkum Reastr Niyum | (b) PRK Reconstruction | (c) 2nd Kingdom Win-Win Policy",
        ],
        [
          "(ក) សាធារណរដ្ឋខ្មែរ | (ខ) ខ្មែរក្រហម | (គ) អាណាព្យាបាលបារាំង",
          "(a) Khmer Republic | (b) Khmer Rouge | (c) Protectorate",
        ],
        [
          "(ក) អង្គរ | (ខ) លង្វែក | (គ) ឧដុង្គ",
          "(a) Angkor | (b) Longvek | (c) Oudong",
        ],
        [
          "ទាំងបីកើតក្នុងឆ្នាំ ១៩៥៣",
          "All three occurred in 1953",
        ],
      ],
      "សមិទ្ធផល និងលក្ខណៈពិសេសនីមួយៗឆ្លុះបញ្ចាំងពីសម័យកាលប្រវត្តិសាស្ត្រខ្មែរជាក់លាក់ ។",
      "Distinct infrastructure, monetary, and peace milestones anchor each Cambodian historical era.",
      "ប្រើ *ភស្តុតាងស្នាដៃ* ដើម្បីផ្ទៀងផ្ទាត់សម័យកាលឱ្យបានរហ័ស!",
    ),
  ],

  // Unit 3: Regional ASEAN History & Brevet Capstone
  "les-g9-hist-09": [
    ex(
      "ex-g9h-09-1",
      "ប្រៀបធៀបស៊ូកាណូ (ឥណ្ឌូណេស៊ី) និងតុងគូ អាប់ឌុល រ៉ាម៉ាន់ (ម៉ាឡេស៊ី)",
      "Comparing Archipelago vs. Peninsula Decolonization",
      "ហេតុអ្វីម៉ាឡេស៊ីទទួលឯករាជ្យឆ្នាំ ១៩៥៧ ដោយមិនបាច់ច្បាំងធំដូចឥណ្ឌូណេស៊ី (១៩៤៥–៤៩)?",
      "Why did Malaya achieve peaceful 1957 independence while Indonesia had to fight a 4-year war (1945–49)?",
      "\\text{British Negotiation (1957)} \\text{ vs. } \\text{Dutch Military Reoccupation Attempt (1945)}",
      [
        [
          "អង់គ្លេសព្រមចរចាផ្ទេរអំណាចសន្តិវិធីជូនរដ្ឋាភិបាល Tunku Abdul Rahman; ឯហូឡង់បញ្ជូនទ័ពប៉ុនប៉ងដាក់អាណានិគមវិញ",
          "Britain negotiated a constitutional transfer in Malaya; the Netherlands tried to reconquer Indonesia by force",
        ],
        [
          "ឥណ្ឌូណេស៊ីមិនចង់បានឯករាជ្យទេ",
          "Indonesia refused independence",
        ],
        [
          "ហូឡង់ប្រគល់ឥណ្ឌូណេស៊ីភ្លាមនៅឆ្នាំ ១៩៤៥",
          "Dutch left peacefully in Aug 1945",
        ],
        [
          "ម៉ាឡេស៊ីធ្លាប់ជាអាណានិគមបារាំង",
          "Malaya was ruled by France",
        ],
      ],
      "ក្រោយ WWII អង់គ្លេសយល់ព្រមដកថយដោយសន្តិវិធី (ឥណ្ឌា ១៩៤៧, ម៉ាឡាយ៉ា ១៩៥៧) ខណៈហូឡង់ និងបារាំងប៉ុនប៉ងដាក់អាណានិគមឡើងវិញ ។",
      "Britain pivoted toward negotiated decolonization while Dutch military efforts triggered war in Indonesia.",
      "ប្រៀបធៀបរវាងការទូតសន្តិវិធី (កម្ពុជា-ម៉ាឡេស៊ី) ទល់នឹងសង្គ្រាមឯករាជ្យ (ឥណ្ឌូណេស៊ី-វៀតណាម)!",
    ),
  ],
  "les-g9-hist-10": [
    ex(
      "ex-g9h-10-1",
      "វិភាគកត្តាសិង្ហបុរីគ្មានធនធានធម្មជាតិ តែក្លាយជាប្រទេសជឿនលឿន",
      "Singapore Human Capital & Governance Case Study",
      "តើគោលនយោបាយណាខ្លះរបស់សិង្ហបុរីក្រោយឆ្នាំ ១៩៦៥ ដែលយុវជនកម្ពុជាអាចរៀនសូត្រយកមកអភិវឌ្ឍប្រទេស?",
      "Which core post-1965 Singaporean development lessons apply directly to youth and nation-building today?",
      "\\text{Meritocracy} + \\text{Anti-Corruption} + \\text{STEM Education} + \\text{Open Trade}",
      [
        [
          "អប់រំគុណភាពខ្ពស់ (STEM+អង់គ្លេស), គ្មានអំពើពុករលួយ, គោរពច្បាប់ស្មើភាព, និងនវានុវត្តន៍បច្ចេកវិទ្យា",
          "High-quality STEM & language education, zero-tolerance anti-corruption, strict rule of law, and tech innovation",
        ],
        [
          "ពឹងតែលើការជីករ៉ែប្រេងកាត",
          "Relying exclusively on domestic oil wells",
        ],
        [
          "បិទសាកលវិទ្យាល័យ និងហាមពាណិជ្ជកម្ម",
          "Closing universities and trade ports",
        ],
        [
          "លុបបំបាត់ការប្រកួតប្រជែងចំណេះដឹង",
          "Eliminating meritocracy",
        ],
      ],
      "ធនធានមនុស្សឆ្លាតវៃ និងស្ថាប័នស្អាតស្អំគឺជា «រ៉ែមាសដ៏មានតម្លៃបំផុត» ដែលមិនចេះរីងស្ងួត! ",
      "Honest institutions, meritocracy, and STEM education transform human minds into lasting wealth.",
      "រៀនវិទ្យាសាស្ត្រ និងភាសាបរទេសឱ្យពូកែគឺជាការចូលរួមកសាងប្រទេសជាតិ!",
    ),
  ],
  "les-g9-hist-11": [
    ex(
      "ex-g9h-11-1",
      "វិភាគយុទ្ធសាស្ត្ររក្សាឯករាជ្យថៃ និងកំណែទម្រង់សេដ្ឋកិច្ចវៀតណាម",
      "Thailand Buffer Diplomacy vs. Vietnam Doi Moi",
      "ប្រៀបធៀបសកម្មភាពសំខាន់ ២ ក្នុងតំបន់៖ (១) ហេតុអ្វីអង់គ្លេស-បារាំងព្រមរក្សាប្រទេសថៃឯករាជ្យនៅឆ្នាំ ១៨៩៦? និង (២) លទ្ធផលអ្វីពីកំណែទម្រង់ Doi Moi ១៩៨៦ នៅវៀតណាម?",
      "Pair two regional benchmarks: (1) Why Britain & France preserved Siamese sovereignty (1896), and (2) What Vietnam's 1986 Doi Moi achieved:",
      "\\text{Buffer Diplomacy (Siam)} \\; | \\; \\text{Market Opening (Doi Moi)}",
      [
        [
          "(១) ធ្វើជារដ្ឋទ្រនាប់ការពារការប៉ះទង្គិចអង់គ្លេស-បារាំង + កំណែទម្រង់រ៉ាម៉ាទី ៥ | (២) វៀតណាមកើនសេដ្ឋកិច្ចទីផ្សារ និងក្លាយជាអ្នកនាំចេញធំ",
          "(1) Served as a neutral buffer separating British & French empires + Rama V reforms | (2) Market opening transformed Vietnam into a major exporter",
        ],
        [
          "(១) ថៃឈ្នះសង្គ្រាមលើអង់គ្លេស | (២) វៀតណាមបិទទីផ្សារទាំងស្រុង",
          "(1) Siam defeated Britain militarily | (2) Vietnam banned private farms",
        ],
        [
          "(១) ថៃជារដ្ឋអាណានិគមហូឡង់ | (២) ហូជីមិញបង្កើតដូយម៉ឺយឆ្នាំ ១៩៤៥",
          "(1) Dutch ruled Siam | (2) Doi Moi began in 1945",
        ],
        [
          "ទាំងពីរជាព្រឹត្តិការណ៍ឆ្នាំ ១៩៩៩",
          "Both occurred in 1999",
        ],
      ],
      "ប្រវត្តិសាស្ត្រតំបន់បង្ហាញពីសារៈសំខាន់នៃការទូតវៃឆ្លាត (រក្សាឯករាជ្យ) និងកំណែទម្រង់សេដ្ឋកិច្ចតាមសម័យកាល (ដូយម៉ឺយ) ។",
      "Buffer diplomacy + modernization preserved Thailand; Doi Moi market reform revitalized Vietnam.",
      "ភ្ជាប់ព្រឹត្តិការណ៍នយោបាយ (១៨៩៦/១៩៣២) នឹងការផ្លាស់ប្តូរសេដ្ឋកិច្ច (១៩៨៦)!",
    ),
  ],
  "les-g9-hist-u3-exam": [
    ex(
      "ex-g9h-u3-1",
      "វិញ្ញាសាបញ្ចប់ថ្នាក់ទី ៩ ៖ ប្រវត្តិវិទ្យាឌីប្លូមសំយោគ",
      "Grade 9 Brevet Final History Capstone",
      "ពិនិត្យតារាងប្រវត្តិសាស្ត្រទាំង ៤ ព្រឹត្តិការណ៍៖ (១) ២៤ តុលា ១៩៤៥, (២) ៩ វិច្ឆិកា ១៩៥៣, (៣) ២៣ តុលា ១៩៩១, (៤) ៣០ មេសា ១៩៩៩ ។ ផ្គូផ្គងឱ្យត្រូវទាំង ៤៖",
      "Match all 4 Brevet dates: (1) 24 Oct 1945, (2) 9 Nov 1953, (3) 23 Oct 1991, (4) 30 Apr 1999:",
      "1945\\text{ UN} \\to 1953\\text{ Indep.} \\to 1991\\text{ Paris} \\to 1999\\text{ ASEAN-10}",
      [
        [
          "(១) បង្កើត UN | (២) ឯករាជ្យកម្ពុជា | (៣) កិច្ចព្រមព្រៀងសន្តិភាពប៉ារីស | (៤) កម្ពុជាចូលអាស៊ានទី ១០",
          "(1) UN Founding | (2) Cambodian Independence | (3) Paris Peace Accords | (4) Cambodia joins ASEAN-10",
        ],
        [
          "(១) វែរសៃ | (២) សាធារណរដ្ឋខ្មែរ | (៣) ឈ្នះ-ឈ្នះ | (៤) UN ភ្នំពេញ",
          "(1) Versailles | (2) Republic | (3) Win-Win | (4) UN Phnom Penh",
        ],
        [
          "(២) សន្ធិសញ្ញា ១៨៦៣ | (៤) ដួលរលំខ្មែរក្រហម",
          "(2) 1863 Treaty | (4) Fall of Khmer Rouge",
        ],
        [
          "(១) អាស៊ាន | (៣) សង្គ្រាមលោកទី ២",
          "(1) ASEAN | (3) WWII",
        ],
      ],
      "ថ្ងៃទាំង ៤ នេះជាសសរស្តម្ភកាលប្បវត្តិសំខាន់បំផុតនៃប្រវត្តិវិទ្យាថ្នាក់ទី ៩ សម្រាប់ការប្រឡងឌីប្លូម ។",
      "These four milestone dates summarize Cambodia's post-WWII journey into international and ASEAN peace.",
      "កត់ចាំកាលប្បវត្តិស្នូលទាំងនេះទុកក្នុងខួរក្បាលជានិច្ច៖ ១៩៤៥–១៩៥៣–១៩៩១–១៩៩៨–១៩៩៩!",
    ),
  ],
};

export function getG9HistoryInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G9_HISTORY_EXERCISES[lessonId];
}
