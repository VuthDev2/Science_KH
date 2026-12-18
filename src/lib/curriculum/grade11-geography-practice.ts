import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G11_GEOGRAPHY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g11-geo-01": chk(
    "g11ge01-chk",
    "តើកត្តាចម្បងណាខ្លះដែលជំរុញកំណើននគរូបនីយកម្ម និងការរីកលូតលាស់នៃរាជធានីភ្នំពេញ?",
    "Which core drivers accelerate Phnom Penh's urbanization and spatial expansion?",
    [
      ["កំណើនសេដ្ឋកិច្ច ការធ្វើចំណាកស្រុកមករកការងារ និងការប្រមូលផ្តុំគ្រឹះស្ថានឧត្តមសិក្សា", "Economic growth, rural-to-urban labor migration, and higher education clustering"],
      ["ការថយចុះនៃចំនួនប្រជាជនទីក្រុង", "Contraction in urban demographic figures"],
      ["ការបិទរោងចក្រទាំងអស់នៅទីក្រុង", "Closing all urban manufacturing facilities"],
      ["ការធ្វើស្រែចំការក្នុងទីក្រុង", "Subsistence farming within downtown quarters"],
    ],
    "រាជធានីភ្នំពេញជាបេះដូងសេដ្ឋកិច្ចដែលស្រូបយកកម្លាំងពលកម្មរាប់សែននាក់ក្នុងវិស័យរោងចក្រ សំណង់ សេវាកម្ម និងការអប់រំ!",
    "Phnom Penh acts as the national economic engine, absorbing labor across manufacturing, construction, services, and higher education."
  ),
  "les-g11-geo-02": chk(
    "g11ge02-chk",
    "តើផ្លូវល្បឿនលឿនភ្នំពេញ-ព្រះសីហនុ និងកំពង់ផែស្វយ័តក្រុងព្រះសីហនុ (PAS) ផ្តល់ផលប្រយោជន៍អ្វីដល់សេដ្ឋកិច្ចជាតិ?",
    "What strategic economic benefit do the expressway and Sihanoukville Port provide?",
    [
      ["កាត់បន្ថយពេលវេលាដឹកជញ្ជូនមកត្រឹម ២ ម៉ោង និងគ្រប់គ្រងទំនិញកុងតឺន័រនាំចេញ-ចូលជាង ៧០% នៃប្រទេស", "Slashing transit time to 2 hours and handling >70% of national container trade"],
      ["ប្រើសម្រាប់តែរថយន្តទេសចរណ៍តូចៗ", "Used exclusively by small tourist passenger cars"],
      ["កាត់បន្ថយការនាំចេញទំនិញទៅក្រៅប្រទេស", "Reducing foreign goods exportation"],
      ["ធ្វើឱ្យទំនិញឡើងថ្លៃដឹកជញ្ជូនទ្វេដង", "Doubling logistics freight expenses"],
    ],
    "ផ្លូវល្បឿនលឿន និងកំពង់ផែទឹកជ្រៅក្រុងព្រះសីហនុ ជាសរសៃឈាមសេដ្ឋកិច្ចស្នូលសម្រាប់ពាណិជ្ជកម្មអន្តរជាតិរបស់កម្ពុជា!",
    "The expressway and deep-sea port form the backbone artery for Cambodia's international maritime trade and logistics."
  ),
};

const RAW_G11_GEO_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g11-geo-01": [
    ex(
      "g11ge-ex-01",
      "ការវិភាគតួនាទីតំបន់សេដ្ឋកិច្ចពិសេស (SEZ) ក្នុងការទាក់ទាញ FDI",
      "Special Economic Zone (SEZ) Foreign Direct Investment Analysis",
      "ពិនិត្យតំបន់សេដ្ឋកិច្ចពិសេសភ្នំពេញ (PPSEZ) និងក្រុងព្រះសីហនុ (SSEZ)។ តើកត្តាលើកទឹកចិត្តសំខាន់អ្វីខ្លះដែលទាក់ទាញក្រុមហ៊ុនអន្តរជាតិមកបណ្តាក់ទុន?",
      "Examine the Phnom Penh (PPSEZ) and Sihanoukville (SSEZ) industrial parks. Which core incentives attract multinational corporations to invest?",
      "ការលើកលែងពន្ធនាំចូលវត្ថុធាតុដើម ហេដ្ឋារចនាសម្ព័ន្ធអគ្គិសនី-ទឹកពេញលេញ និងសេវាច្រកចេញចូលតែមួយ (One-Window Service)",
      [
        ["ការលើកលែងពន្ធនាំចូលវត្ថុធាតុដើម ហេដ្ឋារចនាសម្ព័ន្ធអគ្គិសនី-ទឹកពេញលេញ និងសេវាច្រកចេញចូលតែមួយ (One-Window Service)", "Duty-free raw material imports, turnkey utilities, and expedited one-stop administrative clearances"],
        ["ការតម្រូវឱ្យបង់ពន្ធខ្ពស់ជាងគេក្នុងតំបន់", "Mandatory tax rates higher than any regional competitor"],
        ["កង្វះខាតហេដ្ឋារចនាសម្ព័ន្ធផ្លូវថ្នល់", "Deficient transportation road networks"],
        ["ការហាមឃាត់ការនាំចេញទំនិញទៅសហរដ្ឋអាមេរិក និងអឺរ៉ុប", "Prohibitions against exporting to US and European markets"],
      ],
      "ជំហានទី ១ ៖ តំបន់ SEZ ផ្តល់ការលើកលែងពន្ធលើម៉ាស៊ីន និងវត្ថុធាតុដើមនាំចូលសម្រាប់ផលិតកម្មនាំចេញ។\nជំហានទី ២ ៖ មានប្រព័ន្ធឡូជីស្ទីក ស្ថានីយអគ្គិសនី និងប្រព្រឹត្តិកម្មទឹកស្អាត-ទឹកកខ្វក់ស្រាប់។\nជំហានទី ៣ ៖ សេវា One-Window Service សម្រួលបែបបទគយ និងច្បាប់វិនិយោគយ៉ាងឆាប់រហ័ស!",
      "Step 1: SEZs grant duty exemptions on imported manufacturing equipment and production inputs.\nStep 2: Turnkey power substations, clean water supplies, and wastewater treatment are provided.\nStep 3: On-site One-Window administrative clearance streamlines customs and investment paperwork.",
      "កត្តាលើកទឹកចិត្ត SEZ ៖ អត្ថប្រយោជន៍ពន្ធដារ + ហេដ្ឋារចនាសម្ព័ន្ធពេញលេញ + One-Window Service!"
    ),
  ],
  "les-g11-geo-02": [
    ex(
      "g11ge-ex-02",
      "ការវិភាគប្រសិទ្ធភាពច្រករបៀងដឹកជញ្ជូនផ្លូវល្បឿនលឿន និងកំពង់ផែទឹកជ្រៅ",
      "Expressway Corridor and Deep-Sea Port Logistics Efficiency Analysis",
      "រថយន្តកុងតឺន័រមួយដឹកជញ្ជូនទំនិញពីភ្នំពេញទៅកំពង់ផែស្វយ័តក្រុងព្រះសីហនុតាមផ្លូវជាតិលេខ ៤ ចំណាយពេល ៦ ម៉ោង។ ក្រោយពីមានផ្លូវល្បឿនលឿន ពេលវេលាកាត់បន្ថយមកត្រឹម ២ ម៉ោង។ ចូរគណនាភាគរយនៃពេលវេលាដែលត្រូវបានសន្សំ និងផលចំណេញសេដ្ឋកិច្ច។",
      "A container truck transported goods from Phnom Penh to Sihanoukville Port via National Road 4 in 6 hours. With the expressway, transit dropped to 2 hours. Calculate the percentage of transit time saved and its logistics significance.",
      "សន្សំពេលវេលាបាន ៦៦.៧% (កាត់បន្ថយ ៤ ម៉ោង ជួយបន្ថយថ្លៃប្រេង និងបង្កើនជើងដឹកជញ្ជូនទ្វេដង)",
      [
        ["សន្សំពេលវេលាបាន ៦៦.៧% (កាត់បន្ថយ ៤ ម៉ោង ជួយបន្ថយថ្លៃប្រេង និងបង្កើនជើងដឹកជញ្ជូនទ្វេដង)", "66.7% time saved (4-hour reduction, saving fuel and doubling daily fleet turnaround)"],
        ["សន្សំពេលវេលាបាន ២០%", "20% time saved"],
        ["សន្សំពេលវេលាបាន ៥០%", "50% time saved"],
        ["មិនមានការសន្សំពេលវេលាឡើយ", "Zero time saved"],
      ],
      "ជំហានទី ១ ៖ ពេលវេលាសន្សំបាន = ៦ ម៉ោង - ២ ម៉ោង = ៤ ម៉ោង។\nជំហានទី ២ ៖ ភាគរយសន្សំ = (៤ / ៦) × ១០០% = ៦៦.៦៧% (ប្រមាណ ៦៦.៧%)។\nជំហានទី ៣ ៖ ការសន្សំពេល ៤ ម៉ោងក្នុងមួយជើង ជួយឱ្យឡានកុងតឺន័រអាចរត់បាន ២ ជើងក្នុងមួយថ្ងៃ កាត់បន្ថយការស៊ីប្រេង និងបញ្ចុះថ្លៃដើមដឹកជញ្ជូនទំនិញកម្ពុជា!",
      "Step 1: Time saved = 6 hours - 2 hours = 4 hours.\nStep 2: Percentage saved = (4 / 6) * 100% = 66.67% (~66.7%).\nStep 3: Saving 4 hours per trip enables container trucks to double daily fleet utilization, lowering fuel overheads and boosting trade competitiveness.",
      "រូបមន្តសន្សំពេល ៖ (ពេលដើម - ពេលថ្មី) / ពេលដើម × ១០០% = ៦៦.៧%!"
    ),
  ],
};

export const GRADE_11_GEOGRAPHY_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G11_GEO_EXERCISES;

export function getG11GeographyInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_11_GEOGRAPHY_PRACTICE_EXERCISES[lessonId] || null;
}
