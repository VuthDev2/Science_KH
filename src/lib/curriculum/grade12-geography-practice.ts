import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_GEOGRAPHY_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-geo-01": chk(
    "g12g01-chk",
    "តើវិស័យចម្បងទាំង ៤ ណាខ្លះដែលជាសសរស្តម្ភទ្រទ្រង់កំណើនសេដ្ឋកិច្ចរបស់កម្ពុជា?",
    "Which four core sectors represent the pillar drivers of Cambodia's economic growth?",
    [
      ["កាត់ដេរ/ស្បែកជើង ទេសចរណ៍ សំណង់/អចលនទ្រព្យ និងកសិកម្ម", "Garments/footwear, Tourism, Construction/real estate, and Agriculture"],
      ["ឧស្សាហកម្មយានអវកាស និងនុយក្លេអ៊ែរ", "Aerospace and nuclear power"],
      ["ការរុករករ៉ែមាសពេជ្រតែមួយមុខ", "Gold and gem mining alone"],
      ["វិស័យធនាគារអន្តរជាតិតែមួយមុខ", "Offshore banking alone"],
    ],
    "សសរស្តម្ភសេដ្ឋកិច្ចទាំង ៤ របស់កម្ពុជាគឺ ៖ កាត់ដេរ ទេសចរណ៍ សំណង់ និងកសិកម្ម!",
    "Cambodia's four pillars of economic growth are garments, tourism, construction, and agriculture."
  ),
  "les-g12-geo-02": chk(
    "g12g02-chk",
    "តើកម្ពុជាបានចូលជាសមាជិកពេញសិទ្ធិនៃសមាគមប្រជាជាតិអាស៊ីអាគ្នេយ៍ (អាស៊ាន) នៅថ្ងៃខែឆ្នាំណា?",
    "On what date was Cambodia admitted as a full member state of ASEAN?",
    [
      ["ថ្ងៃទី ៣០ ខែមេសា ឆ្នាំ ១៩៩៩ (សមាជិកទី ១០)", "April 30, 1999 (10th member state)"],
      ["ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ១៩៩១", "October 23, 1991"],
      ["ថ្ងៃទី ៨ ខែសីហា ឆ្នាំ ១៩៦៧", "August 8, 1967"],
      ["ថ្ងៃទី ៧ ខែមករា ឆ្នាំ ១៩៧៩", "January 7, 1979"],
    ],
    "កម្ពុជាបានចូលជាសមាជិកទី ១០ នៃអាស៊ាន នៅថ្ងៃទី ៣០ ខែមេសា ឆ្នាំ ១៩៩៩ នៅទីក្រុងហាណូយ!",
    "Cambodia was inducted into ASEAN on April 30, 1999, completing the ASEAN-10 vision."
  ),
  "les-g12-geo-03": chk(
    "g12g03-chk",
    "តើបឹងទន្លេសាបមានផ្ទៃក្រឡារីកមាឌប៉ុន្មានដងនៅរដូវវស្សាធៀបនឹងរដូវប្រាំង?",
    "How many times does the surface area of the Tonle Sap Lake expand in wet season compared to dry season?",
    [
      ["ជិត ៥ ដង (ពី ២,៥០០ km² ដល់ជាង ១២,០០០ km²)", "Nearly 5 times (from 2,500 km² to 12,000+ km²)"],
      ["២ ដង", "2 times"],
      ["១០ ដង", "10 times"],
      ["មិនប្រែប្រួលឡើយ", "Does not change"],
    ],
    "នៅរដូវវស្សា ទឹកទន្លេមេគង្គហូរបញ្ច្រាសចូលបឹងទន្លេសាប ធ្វើឱ្យបឹងរីកមាឌជិត ៥ ដង (ពី ២,៥០០ km² ដល់ជាង ១២,០០០ km²)!",
    "The Tonle Sap Lake expands nearly fivefold, from ~2,500 km² in dry season to over 12,000 km² in peak wet season."
  ),
  "les-g12-geo-04": chk(
    "g12g04-chk",
    "យោងតាមទិន្នន័យប្រជាសាស្ត្រ តើរាជធានីភ្នំពេញមានប្រជាជនរស់នៅប្រមាណប៉ុន្មាននាក់?",
    "According to urban demographic statistics, what is the estimated population of Phnom Penh?",
    [
      ["ជាង ២.២ លាននាក់ (Over 2.2 million)", "Over 2.2 million"],
      ["ប្រហែល ៥០ ម៉ឺននាក់", "Around 500,000"],
      ["ប្រហែល ១ លាននាក់", "Around 1 million"],
      ["ជាង ៥ លាននាក់", "Over 5 million"],
    ],
    "រាជធានីភ្នំពេញមានប្រជាជនរស់នៅជាង ២.២ លាននាក់ ដោយសារកំណើនសេដ្ឋកិច្ច និងការធ្វើចំណាកស្រុកមករកការងារ និងការសិក្សា!",
    "Phnom Penh has an urban population exceeding 2.2 million residents due to rural-to-urban economic migration."
  ),
  "les-g12-geo-05": chk(
    "g12g05-chk",
    "តើរមណីយដ្ឋានប្រាសាទបុរាណណាដែលត្រូវបានចុះបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO ចុងក្រោយគេបង្អស់ក្នុងខែកញ្ញា ឆ្នាំ ២០២៣?",
    "Which ancient temple complex was inscribed as Cambodia's fourth UNESCO World Heritage Cultural Site in September 2023?",
    [
      ["រមណីយដ្ឋានប្រាសាទកោះកេរ្តិ៍ (Koh Ker)", "Koh Ker Temple Resort"],
      ["ប្រាសាទព្រះវិហារ", "Preah Vihear Temple"],
      ["រមណីយដ្ឋានអង្គរ", "Angkor Archaeological Park"],
      ["ប្រាសាទសម្បូរព្រៃគុក", "Sambor Prei Kuk"],
    ],
    "រមណីយដ្ឋានប្រាសាទកោះកេរ្តិ៍ (ខេត្តព្រះវិហារ) ត្រូវបានចុះក្នុងបញ្ជីបេតិកភណ្ឌពិភពលោក UNESCO នៅថ្ងៃទី ១៧ កញ្ញា ២០២៣!",
    "Koh Ker was inscribed on UNESCO's World Heritage list in September 2023 as Cambodia's fourth cultural site."
  ),
  "les-g12-geo-06": chk(
    "g12g06-chk",
    "តើរាជធានីភ្នំពេញបង្កើតកាកសំណល់រឹង (សំរាម) ប្រមាណប៉ុន្មានតោនក្នុងមួយថ្ងៃ?",
    "Approximately how many tons of municipal solid waste does Phnom Penh produce each day?",
    [
      ["ជាង ៣,០០០ ទៅ ៣,៥០០ តោន/ថ្ងៃ", "Over 3,000 to 3,500 tons/day"],
      ["ប្រហែល ៥០០ តោន/ថ្ងៃ", "Around 500 tons/day"],
      ["ប្រហែល ១,០០០ តោន/ថ្ងៃ", "Around 1,000 tons/day"],
      ["លើស ១០,០០០ តោន/ថ្ងៃ", "Over 10,000 tons/day"],
    ],
    "រាជធានីភ្នំពេញបង្កើតសំរាមជាង ៣,០០០ ទៅ ៣,៥០០ តោនក្នុងមួយថ្ងៃ ដែលទាមទារការញែក និងកែច្នៃជាថាមពល (Waste-to-Energy)!",
    "Phnom Penh produces over 3,000 to 3,500 tons of municipal garbage daily."
  ),
};

export const RAW_G12_GEOGRAPHY_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-geo-01": [
    ex(
      "ex-g12-geo-01-1",
      "ការគណនាចំណែកនាំចេញនៃវិស័យកាត់ដេរក្នុងពាណិជ្ជកម្មជាតិ",
      "Garment Export Share Economic Analysis Drill",
      "ការនាំចេញសរុបរបស់កម្ពុជាមានតម្លៃ ២២ ពាន់លានដុល្លារ ($22B)។ បើវិស័យកាត់ដេរ និងស្បែកជើងរួមចំណែក ៥០% នៃទំហំនាំចេញសរុប គណនាតម្លៃនាំចេញនៃវិស័យនេះ៖",
      "Cambodia's total merchandise export volume equals $22 billion. If garments and footwear constitute 50%, calculate the export value of the garment sector:",
      "V_{\\text{garment}} = V_{\\text{total}} \\cdot 50\\%",
      [
        ["១១ ពាន់លានដុល្លារ ($11 Billion)", "$11 Billion"],
        ["១០ ពាន់លានដុល្លារ ($10 Billion)", "$10 Billion"],
        ["១២ ពាន់លានដុល្លារ ($12 Billion)", "$12 Billion"],
        ["៥.៥ ពាន់លានដុល្លារ ($5.5 Billion)", "$5.5 Billion"],
      ],
      "តម្លៃនាំចេញកាត់ដេរ = ២២ ពាន់លានដុល្លារ × ៥០% = ១១ ពាន់លានដុល្លារ ដែលជាកម្លាំងចលករនាំចេញចម្បងរបស់ប្រទេស!",
      "Garment export = $22 billion * 0.50 = $11 billion, representing the cornerstone of manufactured merchandise trade.",
      "តម្លៃ = ២២ × ៥០% = ១១ ពាន់លានដុល្លារ!"
    ),
  ],
  "les-g12-geo-02": [
    ex(
      "ex-g12-geo-02-1",
      "ការគណនាផលប្រយោជន៍ពន្ធគយពីកិច្ចព្រមព្រៀង RCEP",
      "RCEP Tariff Elimination Economic Savings Drill",
      "សហគ្រាសកម្ពុជានាំចេញអង្ករ និងកសិផលតម្លៃ ៨ លានដុល្លារ ($8M) ទៅកាន់ទីផ្សារ RCEP។ បើអត្រាពន្ធដើមគឺ ១០% ហើយត្រូវបញ្ចុះមក ០% គណនាប្រាក់ពន្ធគយដែលបានសន្សំ៖",
      "A Cambodian agricultural exporter ships $8 million in fragrant rice to an RCEP member. If tariffs drop from 10% to 0%, calculate tariff savings:",
      "S_{\\text{tariff}} = V_{\\text{export}} \\cdot \\text{Tariff Rate}",
      [
        ["៨០០,០០០ ដុល្លារ ($800,000)", "$800,000"],
        ["៤០០,០០០ ដុល្លារ ($400,000)", "$400,000"],
        ["១,០០០,០០០ ដុល្លារ ($1,000,000)", "$1,000,000"],
        ["៥០០,០០០ ដុល្លារ ($500,000)", "$500,000"],
      ],
      "ប្រាក់ពន្ធសន្សំ = ៨,០០០,០០០ ដុល្លារ × ១០% = ៨០០,០០០ ដុល្លារ ដែលជួយបង្កើនភាពប្រកួតប្រជែងនៃកសិផលខ្មែរលើទីផ្សារអន្តរជាតិ!",
      "Tariff savings = $8,000,000 * 0.10 = $800,000, significantly boosting the price competitiveness of Cambodian agricultural exports.",
      "ប្រាក់ពន្ធសន្សំ = ៨,០០០,០០០ × ១០% = ៨០០,០០០ ដុល្លារ!"
    ),
  ],
  "les-g12-geo-03": [
    ex(
      "ex-g12-geo-03-1",
      "ការគណនាមាឌទឹកនៃបឹងទន្លេសាបនៅរដូវវស្សា",
      "Tonle Sap Wet Season Water Volume Calculation Drill",
      "នៅរដូវវស្សា បឹងទន្លេសាបមានផ្ទៃក្រឡា ១២,០០០ km² ដោយមានជម្រៅទឹកជាមធ្យម ៩ m (ស្មើនឹង ០.០០៩ km)។ គណនាមាឌទឹកសរុបនៃបឹងគិតជាគីឡូម៉ែត្រគូប (km³):",
      "In peak monsoon season, Tonle Sap covers 12,000 km² with an average water depth of 9m (= 0.009 km). Calculate the total lake water volume V in km³:",
      "V = A \\cdot d",
      [
        ["១០៨ km³ (108 Cubic Kilometers)", "108 km³"],
        ["៩៦ km³", "96 km³"],
        ["១២០ km³", "120 km³"],
        ["៨៤ km³", "84 km³"],
      ],
      "មាឌទឹក V = ផ្ទៃក្រឡា × ជម្រៅ = ១២,០០០ km² × ០.០០៩ km = ១០៨ km³! ទឹកជំនន់ធម្មជាតិនេះជាប្រភពទ្រទ្រង់ជីវចម្រុះ និងមច្ឆាជាតិដ៏ធំធេង។",
      "Volume V = Area * Depth = 12,000 km² * 0.009 km = 108 km³, sustaining Cambodia's rich freshwater fishery habitat.",
      "មាឌ = ១២,០០០ × ០.០០៩ = ១០៨ km³!"
    ),
  ],
  "les-g12-geo-04": [
    ex(
      "ex-g12-geo-04-1",
      "ការគណនាដង់ស៊ីតេប្រជាជនរាជធានីភ្នំពេញ",
      "Phnom Penh Population Density Demographic Drill",
      "រាជធានីភ្នំពេញមានផ្ទៃក្រឡា ៦៨០ km² និងមានប្រជាជនរស់នៅ ២,៣៨០,០០០ នាក់។ គណនាដង់ស៊ីតេប្រជាជនជាមធ្យម (នាក់/km²):",
      "Phnom Penh spans 680 km² with a population of 2,380,000 residents. Calculate average population density (people/km²):",
      "D = \\frac{P}{A}",
      [
        ["៣,៥០០ នាក់/km² (3,500 people/km²)", "3,500 people/km²"],
        ["២,៨០០ នាក់/km²", "2,800 people/km²"],
        ["៤,០០០ នាក់/km²", "4,000 people/km²"],
        ["៣,០០០ នាក់/km²", "3,000 people/km²"],
      ],
      "ដង់ស៊ីតេ D = ២,៣៨០,០០០ / ៦៨០ = ៣,៥០០ នាក់/km²! កំហាប់ប្រជាជនខ្ពស់ទាមទារផែនការមេហេដ្ឋារចនាសម្ព័ន្ធ និងប្រព័ន្ធដឹកជញ្ជូនសាធារណៈឆ្លាតវៃ។",
      "Density = Population / Area = 2,380,000 / 680 km² = 3,500 persons/km², requiring smart urban zoning and transit infrastructure.",
      "ដង់ស៊ីតេ = ២,៣៨០,០០០ / ៦៨០ = ៣,៥០០ នាក់/km²!"
    ),
  ],
  "les-g12-geo-05": [
    ex(
      "ex-g12-geo-05-1",
      "ការគណនាចំណូលសរុបពីទេសចរណ៍អន្តរជាតិ",
      "International Tourism Foreign Exchange Revenue Drill",
      "កម្ពុជាទទួលភ្ញៀវទេសចរអន្តរជាតិចំនួន ៥ លាននាក់ក្នុងមួយឆ្នាំ។ ប្រសិនបើទេសចរម្នាក់ចំណាយជាមធ្យម ៨០០ ដុល្លារក្នុងដំណើរកម្សាន្ត គណនាចំណូលទេសចរណ៍សរុប៖",
      "Cambodia welcomes 5 million international visitors annually. If each tourist spends an average of $800 during their stay, compute total tourism revenue:",
      "R_{\\text{tourism}} = N_{\\text{tourists}} \\cdot S_{\\text{avg}}",
      [
        ["៤ ពាន់លានដុល្លារ ($4.0 Billion)", "$4.0 Billion"],
        ["៣ ពាន់លានដុល្លារ ($3.0 Billion)", "$3.0 Billion"],
        ["៥ ពាន់លានដុល្លារ ($5.0 Billion)", "$5.0 Billion"],
        ["៣.៥ ពាន់លានដុល្លារ ($3.5 Billion)", "$3.5 Billion"],
      ],
      "ចំណូលទេសចរណ៍ = ៥,០០០,០០០ នាក់ × ៨០០ ដុល្លារ = ៤,០០០,០០០,០០០ ដុល្លារ = ៤ ពាន់លានដុល្លារ (មាសបៃតងទ្រទ្រង់សេដ្ឋកិច្ច)! ",
      "Total tourism revenue = 5,000,000 * $800 = $4,000,000,000 = $4.0 billion in direct foreign exchange receipts.",
      "ចំណូល = ៥,០០០,០០០ × ៨០០ = ៤ ពាន់លានដុល្លារ!"
    ),
  ],
  "les-g12-geo-06": [
    ex(
      "ex-g12-geo-06-1",
      "ការគណនាបរិមាណសំរាមកែច្នៃតាមគោលការណ៍ 3R",
      "Urban Waste Recycling & 3R Diversion Drill",
      "ទីក្រុងមួយបង្កើតកាកសំណល់រឹង ៣,៦០០ តោន/ថ្ងៃ។ តាមរយៈយុទ្ធនាការ 3R ទីក្រុងអាចកាត់បន្ថយ និងកែច្នៃឡើងវិញបាន ៣០%។ គណនាបរិមាណសំរាមដែលសង្គ្រោះបានពីទីលានចាក់សំរាម (តោន/ថ្ងៃ)៖",
      "A city generates 3,600 tons/day of solid municipal waste. Through 3R recycling campaigns, 30% is diverted. Calculate daily diverted waste in tons/day:",
      "W_{\\text{diverted}} = W_{\\text{total}} \\cdot 30\\%",
      [
        ["១,០៨០ តោន/ថ្ងៃ (1,080 tons/day)", "1,080 tons/day"],
        ["៩០០ តោន/ថ្ងៃ", "900 tons/day"],
        ["១,២០០ តោន/ថ្ងៃ", "1,200 tons/day"],
        ["៧៥០ តោន/ថ្ងៃ", "750 tons/day"],
      ],
      "បរិមាណសំរាមកែច្នៃ = ៣,៦០០ តោន × ៣០% = ៣,៦០០ × ០.៣០ = ១,០៨០ តោន/ថ្ងៃ! ជួយសន្សំសំចៃទីលានចាក់សំរាម និងកាត់បន្ថយការបំពុលបរិស្ថាន។",
      "Diverted waste = 3,600 * 0.30 = 1,080 tons/day diverted from municipal landfills into circular economy processing.",
      "កែច្នៃបាន = ៣,៦០០ × ៣០% = ១,០៨០ តោន/ថ្ងៃ!"
    ),
  ],
};

export function getG12GeographyInlinePractice(
  lessonId: string,
): PracticeExercise[] | undefined {
  return RAW_G12_GEOGRAPHY_EXERCISES[lessonId];
}
