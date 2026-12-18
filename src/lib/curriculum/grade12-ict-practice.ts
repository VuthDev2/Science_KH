import type { PracticeExercise } from "./types";
import { chk, ex, type LessonConceptCheck } from "./practice-builders";

export const G12_ICT_CONCEPT_CHECKS: Record<string, LessonConceptCheck> = {
  "les-g12-ict-01": chk(
    "g12ict01-chk",
    "នៅក្នុងប្រព័ន្ធ RDBMS តើលក្ខណៈសម្បត្តិអ្វីខ្លះដែលកូនសោចម្បង (Primary Key) ត្រូវតែមានជាចាំបាច់?",
    "In a relational database system, which mandatory properties must a Primary Key (PK) strictly exhibit?",
    [
      ["តម្លៃប្លែកពីគេជានិច្ច និងមិនអាចទទេ (Unique and NOT NULL)", "Unique and NOT NULL values for each row"],
      ["អាចស្ទួនគ្នាបានតាមចិត្ត", "May contain duplicates freely"],
      ["ត្រូវតែជាទិន្នន័យរូបភាពប៉ុណ្ណោះ", "Must exclusively be an image blob"],
      ["ត្រូវតែផ្លាស់ប្តូរតម្លៃរាល់ថ្ងៃ", "Must change value daily"],
    ],
    "កូនសោចម្បង (Primary Key) ត្រូវតែមានតម្លៃប្លែកពីគេ (Unique) និងមិនអាចទទេ (NOT NULL) ដើម្បីសម្គាល់ទិន្នន័យនីមួយៗឱ្យច្បាស់លាស់!",
    "A Primary Key must strictly be unique across all tuples and must never be NULL."
  ),
  "les-g12-ict-02": chk(
    "g12ict02-chk",
    "តើស្រទាប់ទី ៣ ក្នុងគំរូ OSI 7 Layers គឺជាស្រទាប់អ្វី ហើយប្រើប្រាស់អាសយដ្ឋានប្រភេទណា?",
    "What is Layer 3 in the OSI model, and which addressing format does it utilize?",
    [
      ["Network Layer ដែលប្រើប្រាស់អាសយដ្ឋាន IP (IP Address)", "Network Layer utilizing logical IP Addresses"],
      ["Data Link Layer ដែលប្រើ MAC Address", "Data Link Layer utilizing physical MAC addresses"],
      ["Transport Layer ដែលប្រើ Port Number", "Transport Layer utilizing Port numbers"],
      ["Physical Layer ដែលប្រើប្រាស់ខ្សែ Fiber", "Physical Layer utilizing optical fiber cables"],
    ],
    "Layer 3 គឺ Network Layer ដែលទទួលខុសត្រូវលើ Routing កញ្ចប់ទិន្នន័យ (Packets) ដោយប្រើប្រាស់ Logical IP Address!",
    "Layer 3 is the Network Layer, handling packet routing between subnets using logical IP addressing."
  ),
  "les-g12-ict-03": chk(
    "g12ict03-chk",
    "នៅក្នុងភាសា Python តើលទ្ធផលនៃកូដ `x = [1, 2, 3]; x.append(4); print(len(x))` ស្មើនឹងប៉ុន្មាន?",
    "In Python, what is the output value of `x = [1, 2, 3]; x.append(4); print(len(x))`?",
    [
      ["4", "4"],
      ["3", "3"],
      ["5", "5"],
      ["[1, 2, 3, 4]", "[1, 2, 3, 4]"],
    ],
    "`append(4)` បន្ថែមធាតុលេខ 4 ទៅចុងបញ្ជី ធ្វើឱ្យ List មាន ៤ ធាតុ ដូច្នេះ `len(x)` ស្មើ 4!",
    "Appending 4 increases the list size from 3 to 4 elements, so len(x) returns 4."
  ),
  "les-g12-ict-04": chk(
    "g12ict04-chk",
    "តើវិធានការណាដែលជួយការពារគណនីឌីជីថលពីការលួចចូល (Unauthorized Access) បានរឹងមាំបំផុត?",
    "Which security measure provides the strongest defense against unauthorized account takeover?",
    [
      ["ការបើក Two-Factor Authentication (2FA) ជាមួយពាក្យសម្ងាត់ស្មុគស្មាញ និងប្លែកៗគ្នា", "Enabling 2FA alongside strong, unique credentials across accounts"],
      ["ការប្រើពាក្យសម្ងាត់តែមួយដូចគ្នាលើគ្រប់វេបសាយ", "Reusing a single password across all websites"],
      ["ការកត់ត្រាលេខសម្ងាត់លើក្រដាសបិទលើអេក្រង់", "Writing passwords on sticky notes attached to screens"],
      ["ការចែករំលែកលេខសម្ងាត់ជាមួយមិត្តភក្តិជិតស្និទ្ធ", "Sharing passwords with close friends"],
    ],
    "ការប្រើ 2FA រួមជាមួយ Password ស្មុគស្មាញ និងខុសៗគ្នាលើគ្រប់គណនី គឺជាខែលការពារដ៏រឹងមាំបំផុតប្រឆាំងនឹងការលួចចូល!",
    "Multi-factor authentication (2FA) coupled with strong, unique passwords provides optimal protection against credential theft."
  ),
};

const RAW_G12_ICT_EXERCISES: Record<string, PracticeExercise[]> = {
  "les-g12-ict-01": [
    ex(
      "g12ict-ex-01",
      "ការសរសេរសំណួរ SQL ទាញយកទិន្នន័យ (SQL Data Querying)",
      "SQL Data Querying and Filtering Execution",
      "ចូរវិភាគតារាង `employees` ដែលមាន fields: `id, name, department, salary`។ តើសំណួរ SQL ណាដែលត្រឹមត្រូវសម្រាប់ទាញយកឈ្មោះ និងប្រាក់ខែបុគ្គលិកផ្នែក 'IT' ដែលមានប្រាក់ខែលើសពី $1000 តម្រៀបតាមប្រាក់ខែពីខ្ពស់មកទាប?",
      "Analyze the `employees` table with fields `id, name, department, salary`. Which SQL query retrieves the name and salary of 'IT' department staff with salary exceeding $1000, ordered by salary descending?",
      "SELECT name, salary FROM employees WHERE department = 'IT' AND salary > 1000 ORDER BY salary DESC;",
      [
        ["SELECT name, salary FROM employees WHERE department = 'IT' AND salary > 1000 ORDER BY salary DESC;", "SELECT name, salary FROM employees WHERE department = 'IT' AND salary > 1000 ORDER BY salary DESC;"],
        ["SELECT * FROM employees WHERE department = 'IT' OR salary > 1000 SORT BY salary;", "SELECT * FROM employees WHERE department = 'IT' OR salary > 1000 SORT BY salary;"],
        ["GET name, salary FROM employees IF department = 'IT' AND salary > 1000;", "GET name, salary FROM employees IF department = 'IT' AND salary > 1000;"],
        ["SELECT name, salary IN employees WHERE department = 'IT' ORDER BY ASC;", "SELECT name, salary IN employees WHERE department = 'IT' ORDER BY ASC;"],
      ],
      "ជំហានទី ១ ៖ ជ្រើសរើសជួរឈរ ៖ `SELECT name, salary`\nជំហានទី ២ ៖ បញ្ជាក់ប្រភពតារាង ៖ `FROM employees`\nជំហានទី ៣ ៖ កំណត់លក្ខខណ្ឌចម្រោះពីរភ្ជាប់ដោយ AND ៖ `WHERE department = 'IT' AND salary > 1000`\nជំហានទី ៤ ៖ តម្រៀបពីធំទៅតូច ៖ `ORDER BY salary DESC;`",
      "Step 1: Select requested columns with SELECT name, salary.\nStep 2: Designate table source with FROM employees.\nStep 3: Filter conditions using WHERE department = 'IT' AND salary > 1000.\nStep 4: Sort descending with ORDER BY salary DESC.",
      "ក្បួន SQL ៖ SELECT ... FROM ... WHERE ... ORDER BY [col] DESC;"
    ),
  ],
  "les-g12-ict-02": [
    ex(
      "g12ict-ex-02",
      "ការគណនាកញ្ចប់ទិន្នន័យ និង Subnetting ក្នុងបណ្តាញ IPv4",
      "IPv4 Network Subnetting Calculation",
      "បណ្តាញកុំព្យូទ័រមួយមាន Subnet Mask `255.255.255.0` (/24)។ តើបណ្តាញនេះអាចផ្តល់អាសយដ្ឋាន IP សម្រាប់ឧបករណ៍ Host ប្រើប្រាស់ជាក់ស្តែង (Usable Hosts) បានចំនួនអតិបរមាប៉ុន្មាន?",
      "A local network uses subnet mask `255.255.255.0` (/24). What is the maximum number of usable host IP addresses available on this subnet?",
      "254 Hosts (2^8 - 2 = 256 - 2)",
      [
        ["254 Hosts (ដោយដក Network ID និង Broadcast Address ចេញ)", "254 Usable Hosts (256 minus Network ID and Broadcast IP)"],
        ["256 Hosts", "256 Hosts"],
        ["128 Hosts", "128 Hosts"],
        ["512 Hosts", "512 Hosts"],
      ],
      "ជំហានទី ១ ៖ Subnet Mask /24 នៅសល់ 8 bits សម្រាប់ Host (32 - 24 = 8 bits)។\nជំហានទី ២ ៖ ចំនួនអាសយដ្ឋានសរុបគឺ 2^8 = 256 IPs។\nជំហានទី ៣ ៖ ត្រូវដក 2 អាសយដ្ឋានចេញជាចាំបាច់ (អាសយដ្ឋានបណ្តាញ Network Address គឺ .0 និងអាសយដ្ឋានផ្សាយ Broadcast Address គឺ .255)។\nជំហានទី ៤ ៖ ចំនួន Usable Hosts = 256 - 2 = 254 Hosts!",
      "Step 1: Subnet mask /24 leaves 32 - 24 = 8 host bits.\nStep 2: Total address space is 2^8 = 256 addresses.\nStep 3: Two addresses are reserved (Network ID .0 and Broadcast IP .255).\nStep 4: Usable host addresses = 256 - 2 = 254 usable hosts.",
      "រូបមន្ត Usable Hosts = 2^h - 2 (ដែល h ជាចំនួន Host bits)!"
    ),
  ],
  "les-g12-ict-03": [
    ex(
      "g12ict-ex-03",
      "ការវិភាគកូដ Python គណនាមធ្យមភាគពិន្ទុ (Python Data Analysis Drill)",
      "Python Score Average Calculation Analysis",
      "ពិនិត្យកូដ Python ខាងក្រោម ៖\n```python\nscores = [80, 90, 70]\ndef calc_avg(arr):\n    return sum(arr) / len(arr)\nprint(calc_avg(scores))\n```\nតើលទ្ធផលបង្ហាញលើអេក្រង់ស្មើនឹងប៉ុន្មាន?",
      "Examine the Python code snippet:\n```python\nscores = [80, 90, 70]\ndef calc_avg(arr):\n    return sum(arr) / len(arr)\nprint(calc_avg(scores))\n```\nWhat is printed to standard output?",
      "80.0",
      [
        ["80.0", "80.0"],
        ["80", "80"],
        ["240", "240"],
        ["75.0", "75.0"],
      ],
      "ជំហានទី ១ ៖ អនុគមន៍ `sum(scores)` គណនាផលបូក ៖ 80 + 90 + 70 = 240។\nជំហានទី ២ ៖ អនុគមន៍ `len(scores)` រាប់ចំនួនធាតុ ៖ 3។\nជំហានទី ៣ ៖ ប្រមាណវិធីចែក 240 / 3 ក្នុង Python 3 ផ្តល់ផលចែកជាប្រភេទទសភាគ (Float) គឺ 80.0!",
      "Step 1: sum(scores) calculates 80 + 90 + 70 = 240.\nStep 2: len(scores) evaluates to 3 elements.\nStep 3: Standard division in Python produces float 240 / 3 = 80.0.",
      "ផលចែក `/` ក្នុង Python តែងតែផ្តល់តម្លៃជាទសភាគ float!"
    ),
  ],
  "les-g12-ict-04": [
    ex(
      "g12ict-ex-04",
      "ការវាយតម្លៃសុវត្ថិភាពពាក្យសម្ងាត់ និងការការពារទិន្នន័យ (Cyber Hygiene Drill)",
      "Password Entropy and Credential Defense Evaluation",
      "អ្នកជំនាញសន្តិសុខព័ត៌មានបានធ្វើតេស្តពាក្យសម្ងាត់ ៤ ប្រភេទ។ តើពាក្យសម្ងាត់មួយណាដែលមានភាពធន់ទ្រាំខ្លាំងបំផុតប្រឆាំងនឹងការវាយប្រហារ Brute-Force?",
      "A cybersecurity auditor evaluates four password policies. Which password exhibits the highest entropy and resistance against Brute-Force dictionary attacks?",
      "K#9m$P2!xL@7qW (១៤ តួអក្សរ លាយអក្សរធំ តូច លេខ និងនិមិត្តសញ្ញា)",
      [
        ["K#9m$P2!xL@7qW (១៤ តួអក្សរ លាយអក្សរធំ តូច លេខ និងសញ្ញាពិសេស)", "K#9m$P2!xL@7qW (14 chars mixing uppercase, lowercase, digits, and symbols)"],
        ["password123456", "password123456"],
        ["Admin2024!", "Admin2024!"],
        ["12345678901234", "12345678901234"],
      ],
      "ជំហានទី ១ ៖ ពាក្យសម្ងាត់ខ្លាំងទាមទារប្រវែងយ៉ាងតិច ១២ ទៅ ១៤ តួអក្សរឡើងទៅ។\nជំហានទី ២ ៖ ត្រូវតែលាយបញ្ចូលគ្នារវាងអក្សរធំ (A-Z) អក្សរតូច (a-z) លេខ (0-9) និងនិមិត្តសញ្ញាពិសេស (!@#$%^&*)។\nជំហានទី ៣ ៖ មិនត្រូវមានពាក្យក្នុងវចនានុក្រម (ដូចជា password, admin) ឬលំដាប់លេខងាយៗ (1234) ឡើយ!",
      "Step 1: Optimal passwords require 14+ characters of length.\nStep 2: High entropy necessitates mixing character classes (uppercase, lowercase, digits, symbols).\nStep 3: Avoid dictionary words and predictable patterns.",
      "ពាក្យសម្ងាត់ខ្លាំង ៖ ប្រវែងវែង (14+ chars) + លាយ 4 ប្រភេទតួអក្សរ + គ្មាន Dictionary Words!"
    ),
  ],
};

export const GRADE_12_ICT_PRACTICE_EXERCISES: Record<string, PracticeExercise[]> = RAW_G12_ICT_EXERCISES;

export function getG12ICTInlinePractice(lessonId: string): PracticeExercise[] | null {
  return GRADE_12_ICT_PRACTICE_EXERCISES[lessonId] || null;
}
