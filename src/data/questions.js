/**
 * Quantum Code Quiz — Bilingual question bank (EN | AR).
 * Every selectable topic has >= 20 unique questions (88 total).
 * Options are stored with the correct answer first for authoring convenience;
 * `prepareQuizQuestions()` shuffles BOTH questions and options at runtime.
 */
export const QUESTIONS = [
  {
    "id": 1,
    "topic": "History & Science",
    "category": "History of Algeria | تاريخ الجزائر",
    "question": "Who is the national hero of the Algerian resistance against French colonization in the 19th century? | من هو البطل القومي للمقاومة الجزائرية ضد الاستعمار الفرنسي في القرن التاسع عشر؟",
    "options": [
      "Emir Abdelkader | الأمير عبد القادر",
      "Ahmed Bey | أحمد باي",
      "Lalla Fatma N'Soumer | لالة فاطمة نسومر",
      "Mustapha Ben Boulaid | مصطفى بن بولعيد"
    ],
    "answer": "Emir Abdelkader | الأمير عبد القادر"
  },
  {
    "id": 2,
    "topic": "History & Science",
    "category": "Scientists & Thinkers | علماء ومفكرون",
    "question": "Which prominent Algerian scholar founded the Association of Algerian Muslim Ulema? | أي عالم جزائري بارز أسس جمعية العلماء المسلمين الجزائريين؟",
    "options": [
      "Abdelhamid Ben Badis | عبد الحميد بن باديس",
      "Malek Bennabi | مالك بن نبي",
      "Mouloud Feraoun | مولود فرعون",
      "Assia Djebar | آسيا جبار"
    ],
    "answer": "Abdelhamid Ben Badis | عبد الحميد بن باديس"
  },
  {
    "id": 3,
    "topic": "IT",
    "category": "Computer Science | علوم الحاسوب",
    "question": "What does 'CPU' stand for in computer architecture? | ماذا يعني اختصار 'CPU' في هندسة الحاسوب؟",
    "options": [
      "Central Processing Unit | وحدة المعالجة المركزية",
      "Computer Personal Unit | وحدة الكمبيوتر الشخصية",
      "Central Power Utility | أداة الطاقة المركزية",
      "Core Processing User | معالج النواة للمستخدم"
    ],
    "answer": "Central Processing Unit | وحدة المعالجة المركزية"
  },
  {
    "id": 4,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies. | إذا كانت كل الـ Bloops هي Razzies وكل الـ Razzies هي Lazzies، فإن كل الـ Bloops هي بالتأكيد Lazzies.",
    "options": [
      "True | صحيح",
      "False | خطأ",
      "Maybe | ربما",
      "Depends on the Bloops | يعتمد على الـ Bloops"
    ],
    "answer": "True | صحيح"
  },
  {
    "id": 5,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "Where is the Quantum Code Club located? | أين يقع مقر نادي كوانتوم كود؟",
    "options": [
      "University Center El Bayadh | المركز الجامعي البيض",
      "University of Algiers | جامعة الجزائر",
      "USTHB | جامعة هواري بومدين",
      "University of Oran | جامعة وهران"
    ],
    "answer": "University Center El Bayadh | المركز الجامعي البيض"
  },
  {
    "id": 6,
    "topic": "Coding",
    "category": "Coding | البرمجة",
    "question": "Which programming language is often called the 'mother of all languages'? | أي لغة برمجة غالباً ما تسمى 'أم اللغات'؟",
    "options": [
      "C | لغة سي",
      "Python | بايثون",
      "Java | جافا",
      "Assembly | لغة التجميع"
    ],
    "answer": "C | لغة سي"
  },
  {
    "id": 7,
    "topic": "History & Science",
    "category": "History of Algeria | تاريخ الجزائر",
    "question": "In which year did Algeria gain its independence? | في أي عام نالت الجزائر استقلالها؟",
    "options": [
      "1962",
      "1954",
      "1960",
      "1965"
    ],
    "answer": "1962"
  },
  {
    "id": 8,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "What is the primary mission of the Quantum Code Club? | ما هي المهمة الأساسية لنادي كوانتوم كود؟",
    "options": [
      "Empowering tech minds | تمكين العقول التقنية",
      "Playing video games | لعب ألعاب الفيديو",
      "Selling hardware | بيع الأجهزة",
      "Teaching history | تدريس التاريخ"
    ],
    "answer": "Empowering tech minds | تمكين العقول التقنية"
  },
  {
    "id": 9,
    "topic": "History & Science",
    "category": "Quantum Physics | فيزياء الكم",
    "question": "What is the basic unit of light in quantum theory? | ما هي الوحدة الأساسية للضوء في نظرية الكم؟",
    "options": [
      "Proton | بروتون",
      "Neutron | نيترون",
      "Photon | فوتون",
      "Electron | إلكترون"
    ],
    "answer": "Photon | فوتون"
  },
  {
    "id": 10,
    "topic": "IT",
    "category": "Computer Science | علوم الحاسوب",
    "question": "Which data structure follows the LIFO (Last In First Out) principle? | أي هيكل بيانات يتبع مبدأ 'آخر من يدخل هو أول من يخرج'؟",
    "options": [
      "Queue | طابور",
      "Stack | مكدس",
      "Linked List | قائمة مرتبطة",
      "Tree | شجرة"
    ],
    "answer": "Stack | مكدس"
  },
  {
    "id": 11,
    "topic": "IT",
    "category": "Technology | تقنية",
    "question": "Who is known as the father of the World Wide Web? | من يعرف بأنه 'أبو الشبكة العنكبوتية العالمية'؟",
    "options": [
      "Bill Gates | بيل غيتس",
      "Steve Jobs | ستيف جوبز",
      "Tim Berners-Lee | تيم بيرنرز لي",
      "Alan Turing | آلان تورينج"
    ],
    "answer": "Tim Berners-Lee | تيم بيرنرز لي"
  },
  {
    "id": 12,
    "topic": "Riddles",
    "category": "Logic | منطق",
    "question": "If all A are B, and all B are C, then all A are C. This is an example of: | إذا كان كل أ هو ب، وكل ب هو ج، فإن كل أ هو ج. هذا مثال على:",
    "options": [
      "Induction | استقراء",
      "Syllogism | قياس منطقي",
      "Paradox | مفارقة",
      "Fallacy | مغالطة"
    ],
    "answer": "Syllogism | قياس منطقي"
  },
  {
    "id": 13,
    "topic": "IT",
    "category": "Quantum Computing | حوسبة الكم",
    "question": "What is the quantum equivalent of a classical bit? | ما هو المعادل الكمي للبت الكلاسيكي؟",
    "options": [
      "Qubit | كيوبت",
      "Byte | بايت",
      "Transistor | ترانزستور",
      "Pixel | بكسل"
    ],
    "answer": "Qubit | كيوبت"
  },
  {
    "id": 14,
    "topic": "IT",
    "category": "Artificial Intelligence | الذكاء الاصطناعي",
    "question": "What does 'ML' stand for in technology? | ماذا يعني اختصار 'ML' في التكنولوجيا؟",
    "options": [
      "Machine Learning | تعلم الآلة",
      "Main Logic | المنطق الرئيسي",
      "Meta Language | لغة ميتا",
      "Mobile Link | رابط الهاتف"
    ],
    "answer": "Machine Learning | تعلم الآلة"
  },
  {
    "id": 15,
    "topic": "IT",
    "category": "Cybersecurity | الأمن السيبراني",
    "question": "What is the primary purpose of a Firewall? | ما هو الغرض الأساسي من جدار الحماية؟",
    "options": [
      "Speed up internet | تسريع الإنترنت",
      "Block unauthorized access | منع الوصول غير المصرح به",
      "Store passwords | تخزين كلمات المرور",
      "Clean viruses | تنظيف الفيروسات"
    ],
    "answer": "Block unauthorized access | منع الوصول غير المصرح به"
  },
  {
    "id": 16,
    "topic": "History & Science",
    "category": "History of Science | تاريخ العلم",
    "question": "Which scientist developed the theory of general relativity? | أي عالم طور نظرية النسبية العامة؟",
    "options": [
      "Isaac Newton | إسحاق نيوتن",
      "Albert Einstein | ألبرت أينشتاين",
      "Nikola Tesla | نيكولا تسلا",
      "Marie Curie | ماري كوري"
    ],
    "answer": "Albert Einstein | ألبرت أينشتاين"
  },
  {
    "id": 17,
    "topic": "Coding",
    "category": "Coding | البرمجة",
    "question": "What does 'HTML' stand for? | ماذا يعني اختصار 'HTML'؟",
    "options": [
      "HyperText Markup Language | لغة توصيف النص الفائق",
      "High Tech Modern Language | لغة حديثة عالية التقنية",
      "Hyperlink Text Management | إدارة نص الارتباط التشعبي",
      "Home Tool Markup Language | لغة توصيف أداة المنزل"
    ],
    "answer": "HyperText Markup Language | لغة توصيف النص الفائق"
  },
  {
    "id": 18,
    "topic": "Coding",
    "category": "Coding | البرمجة",
    "question": "Which of these is NOT a programming language? | أي من هذه ليست لغة برمجة؟",
    "options": [
      "Python | بايثون",
      "Java | جافا",
      "HTML | إتش تي إم إل",
      "C++ | سي بلس بلس"
    ],
    "answer": "HTML | إتش تي إم إل"
  },
  {
    "id": 19,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What has keys but can't open locks? | ما الذي له مفاتيح ولكنه لا يفتح الأقفال؟",
    "options": [
      "Piano | بيانو",
      "Map | خريطة",
      "Book | كتاب",
      "Clock | ساعة"
    ],
    "answer": "Piano | بيانو"
  },
  {
    "id": 20,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "The more of this there is, the less you see. What is it? | كلما زاد هذا، قل ما تراه. ما هو؟",
    "options": [
      "Darkness | الظلام",
      "Light | الضوء",
      "Fog | الضباب",
      "Smoke | الدخان"
    ],
    "answer": "Darkness | الظلام"
  },
  {
    "id": 21,
    "topic": "IT",
    "category": "Networking | الشبكات",
    "question": "What does 'IP' stand for in networking? | ماذا يعني اختصار 'IP' في الشبكات؟",
    "options": [
      "Internet Protocol | بروتوكول الإنترنت",
      "Internal Process | عملية داخلية",
      "Index Page | صفحة الفهرس",
      "Instant Port | منفذ فوري"
    ],
    "answer": "Internet Protocol | بروتوكول الإنترنت"
  },
  {
    "id": 22,
    "topic": "Coding",
    "category": "Algorithms | الخوارزميات",
    "question": "What is a 'Binary Search'? | ما هو 'البحث الثنائي'؟",
    "options": [
      "Searching in a sorted list | البحث في قائمة مرتبة",
      "Searching in a random list | البحث في قائمة عشوائية",
      "Searching for zeros and ones | البحث عن الأصفار والآحاد",
      "Searching in a circle | البحث في دائرة"
    ],
    "answer": "Searching in a sorted list | البحث في قائمة مرتبة"
  },
  {
    "id": 23,
    "topic": "History & Science",
    "category": "Space | الفضاء",
    "question": "Which planet is known as the Red Planet? | أي كوكب يعرف بالكوكب الأحمر؟",
    "options": [
      "Mars | المريخ",
      "Venus | الزهرة",
      "Jupiter | المشتري",
      "Saturn | زحل"
    ],
    "answer": "Mars | المريخ"
  },
  {
    "id": 24,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "Who can join the Quantum Code Club? | من يمكنه الانضمام إلى نادي كوانتوم كود؟",
    "options": [
      "All students | جميع الطلاب",
      "Only IT students | طلاب تكنولوجيا المعلومات فقط",
      "Only professors | الأساتذة فقط",
      "Only Algerians | الجزائريون فقط"
    ],
    "answer": "All students | جميع الطلاب"
  },
  {
    "id": 25,
    "topic": "Riddles",
    "category": "Logic | منطق",
    "question": "What comes once in a minute, twice in a moment, but never in a thousand years? | ما الذي يأتي مرة في الدقيقة، ومرتين في اللحظة، ولكن ليس في ألف سنة؟",
    "options": [
      "The letter M | حرف الميم",
      "The letter A | حرف الألف",
      "A second | ثانية",
      "The sun | الشمس"
    ],
    "answer": "The letter M | حرف الميم"
  },
  {
    "id": 26,
    "topic": "IT",
    "category": "Hardware | الأجهزة",
    "question": "What is the main circuit board of a computer called? | ما هو اسم لوحة الدائرة الرئيسية للكمبيوتر؟",
    "options": [
      "Motherboard | اللوحة الأم",
      "Hard Drive | القرص الصلب",
      "RAM | ذاكرة الوصول العشوائي",
      "Graphics Card | بطاقة الرسوميات"
    ],
    "answer": "Motherboard | اللوحة الأم"
  },
  {
    "id": 27,
    "topic": "Coding",
    "category": "Web Development | تطوير الويب",
    "question": "Which CSS property is used to change the text color? | أي خاصية CSS تستخدم لتغيير لون النص؟",
    "options": [
      "color",
      "text-color",
      "font-color",
      "background-color"
    ],
    "answer": "color"
  },
  {
    "id": 28,
    "topic": "History & Science",
    "category": "Biology | علم الأحياء",
    "question": "What is the 'powerhouse' of the cell? | ما هو 'بيت الطاقة' في الخلية؟",
    "options": [
      "Mitochondria | الميتوكوندريا",
      "Nucleus | النواة",
      "Ribosome | الريبوسوم",
      "Cytoplasm | السيتوبلازم"
    ],
    "answer": "Mitochondria | الميتوكوندريا"
  },
  {
    "id": 29,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "What color is primarily associated with the Quantum Code Club logo? | ما هو اللون المرتبط بشكل أساسي بشعار نادي كوانتوم كود؟",
    "options": [
      "Purple | الأرجواني",
      "Red | الأحمر",
      "Green | الأخضر",
      "Yellow | الأصفر"
    ],
    "answer": "Purple | الأرجواني"
  },
  {
    "id": 30,
    "topic": "Riddles",
    "category": "Logic | منطق",
    "question": "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I? | أتحدث بدون فم وأسمع بدون أذنين. ليس لدي جسد، لكني أبعث حياً مع الريح. من أنا؟",
    "options": [
      "An echo | صدى",
      "A cloud | سحابة",
      "A shadow | ظل",
      "A whistle | صفارة"
    ],
    "answer": "An echo | صدى"
  },
  {
    "id": 31,
    "topic": "IT",
    "category": "Networking | الشبكات",
    "question": "What protocol secures HTTPS traffic using encryption? | ما البروتوكول الذي يؤمّن حركة HTTPS بالتشفير؟",
    "options": [
      "TLS | تي إل إس",
      "FTP | إف تي بي",
      "HTML | إتش تي إم إل",
      "SMTP | إس إم تي بي"
    ],
    "answer": "TLS | تي إل إس"
  },
  {
    "id": 32,
    "topic": "IT",
    "category": "Operating Systems | أنظمة التشغيل",
    "question": "Which of these is an open-source operating system kernel? | أي مما يلي هو نواة نظام تشغيل مفتوحة المصدر؟",
    "options": [
      "Linux | لينكس",
      "Windows | ويندوز",
      "macOS | ماك أو إس",
      "MS-DOS | إم إس دوس"
    ],
    "answer": "Linux | لينكس"
  },
  {
    "id": 33,
    "topic": "IT",
    "category": "Databases | قواعد البيانات",
    "question": "Which language is used to query relational databases? | ما اللغة المستخدمة للاستعلام من قواعد البيانات العلائقية؟",
    "options": [
      "SQL | إس كيو إل",
      "CSS | سي إس إس",
      "HTML | إتش تي إم إل",
      "XML | إكس إم إل"
    ],
    "answer": "SQL | إس كيو إل"
  },
  {
    "id": 34,
    "topic": "IT",
    "category": "Cybersecurity | الأمن السيبراني",
    "question": "What is 'phishing' in cybersecurity? | ما هو 'التصيّد الاحتيالي' في الأمن السيبراني؟",
    "options": [
      "Tricking users into revealing sensitive data | خداع المستخدمين لكشف بيانات حساسة",
      "Cooling down a server | تبريد الخادم",
      "Speeding up Wi-Fi | تسريع الواي فاي",
      "Defragmenting a disk | إلغاء تجزئة القرص"
    ],
    "answer": "Tricking users into revealing sensitive data | خداع المستخدمين لكشف بيانات حساسة"
  },
  {
    "id": 35,
    "topic": "IT",
    "category": "Hardware | العتاد",
    "question": "Which component provides fast, temporary working memory for the CPU? | أي مكوّن يوفّر ذاكرة عمل مؤقتة وسريعة للمعالج؟",
    "options": [
      "RAM | ذاكرة الوصول العشوائي",
      "SSD | القرص الصلب",
      "Power Supply | مزود الطاقة",
      "Monitor | الشاشة"
    ],
    "answer": "RAM | ذاكرة الوصول العشوائي"
  },
  {
    "id": 36,
    "topic": "IT",
    "category": "Cloud Computing | الحوسبة السحابية",
    "question": "What does 'SaaS' stand for? | ماذا يعني اختصار 'SaaS'؟",
    "options": [
      "Software as a Service | البرمجيات كخدمة",
      "System as a Server | النظام كخادم",
      "Storage and Security | التخزين والأمان",
      "Simple Application Setup | إعداد تطبيق بسيط"
    ],
    "answer": "Software as a Service | البرمجيات كخدمة"
  },
  {
    "id": 37,
    "topic": "IT",
    "category": "Number Systems | أنظمة العد",
    "question": "What is the decimal value of the binary number 1010? | ما القيمة العشرية للعدد الثنائي 1010؟",
    "options": [
      "10",
      "8",
      "12",
      "5"
    ],
    "answer": "10"
  },
  {
    "id": 38,
    "topic": "IT",
    "category": "Networking | الشبكات",
    "question": "Which protocol automatically assigns IP addresses to devices on a network? | ما البروتوكول الذي يوزّع عناوين IP تلقائياً على الأجهزة؟",
    "options": [
      "DHCP | دي إتش سي بي",
      "HTTP | إتش تي تي بي",
      "FTP | إف تي بي",
      "SSH | إس إس إتش"
    ],
    "answer": "DHCP | دي إتش سي بي"
  },
  {
    "id": 39,
    "topic": "IT",
    "category": "Artificial Intelligence | الذكاء الاصطناعي",
    "question": "Artificial neural networks are loosely inspired by what? | الشبكات العصبية الاصطناعية مستوحاة بشكل مبسّط ممّا؟",
    "options": [
      "The human brain | الدماغ البشري",
      "The solar system | المجموعة الشمسية",
      "A combustion engine | محرك الاحتراق",
      "Telephone cables | كابلات الهاتف"
    ],
    "answer": "The human brain | الدماغ البشري"
  },
  {
    "id": 40,
    "topic": "IT",
    "category": "Developer Tools | أدوات المطورين",
    "question": "Which tool is most widely used for distributed version control? | ما الأداة الأكثر استخداماً لإدارة الإصدارات الموزعة؟",
    "options": [
      "Git | غيت",
      "Docker | دوكر",
      "Node.js | نود",
      "Figma | فيغما"
    ],
    "answer": "Git | غيت"
  },
  {
    "id": 41,
    "topic": "IT",
    "category": "Networking | الشبكات",
    "question": "Which port does HTTPS use by default? | ما المنفذ الافتراضي الذي يستخدمه HTTPS؟",
    "options": [
      "443",
      "80",
      "21",
      "22"
    ],
    "answer": "443"
  },
  {
    "id": 42,
    "topic": "IT",
    "category": "Computer Basics | أساسيات الحاسوب",
    "question": "How many bits are in one byte? | كم بتّاً يوجد في البايت الواحد؟",
    "options": [
      "8 | ثمانية",
      "4 | أربعة",
      "16 | ستة عشر",
      "32 | اثنان وثلاثون"
    ],
    "answer": "8 | ثمانية"
  },
  {
    "id": 43,
    "topic": "History & Science",
    "category": "History of Algeria | تاريخ الجزائر",
    "question": "In which year did the Algerian Liberation Revolution begin? | في أي عام اندلعت الثورة التحريرية الجزائرية؟",
    "options": [
      "1954",
      "1962",
      "1945",
      "1970"
    ],
    "answer": "1954"
  },
  {
    "id": 44,
    "topic": "History & Science",
    "category": "Scientists & Thinkers | علماء ومفكرون",
    "question": "Which physicist born in Constantine, Algeria won the 1997 Nobel Prize in Physics? | أي فيزيائي وُلد في قسنطينة بالجزائر وفاز بجائزة نوبل للفيزياء عام 1997؟",
    "options": [
      "Claude Cohen-Tannoudji | كلود كوهين طنوجي",
      "Albert Einstein | ألبرت أينشتاين",
      "Marie Curie | ماري كوري",
      "Isaac Newton | إسحاق نيوتن"
    ],
    "answer": "Claude Cohen-Tannoudji | كلود كوهين طنوجي"
  },
  {
    "id": 45,
    "topic": "History & Science",
    "category": "Physics | الفيزياء",
    "question": "What is the SI unit of force? | ما وحدة قياس القوة في النظام الدولي؟",
    "options": [
      "Newton | نيوتن",
      "Joule | جول",
      "Watt | واط",
      "Pascal | باسكال"
    ],
    "answer": "Newton | نيوتن"
  },
  {
    "id": 46,
    "topic": "History & Science",
    "category": "Chemistry | الكيمياء",
    "question": "What is the chemical symbol for gold? | ما الرمز الكيميائي للذهب؟",
    "options": [
      "Au",
      "Ag",
      "Fe",
      "Pb"
    ],
    "answer": "Au"
  },
  {
    "id": 47,
    "topic": "History & Science",
    "category": "Biology | علم الأحياء",
    "question": "Which molecule carries genetic instructions in living organisms? | أي جزيء يحمل التعليمات الوراثية في الكائنات الحية؟",
    "options": [
      "DNA | الحمض النووي",
      "Glucose | الغلوكوز",
      "Chlorophyll | الكلوروفيل",
      "Hemoglobin | الهيموغلوبين"
    ],
    "answer": "DNA | الحمض النووي"
  },
  {
    "id": 48,
    "topic": "History & Science",
    "category": "Space | الفضاء",
    "question": "What is the closest star to Earth? | ما أقرب نجم إلى الأرض؟",
    "options": [
      "The Sun | الشمس",
      "Proxima Centauri | بروكسيما القنطور",
      "Sirius | الشعرى اليمانية",
      "Polaris | النجم القطبي"
    ],
    "answer": "The Sun | الشمس"
  },
  {
    "id": 49,
    "topic": "History & Science",
    "category": "History of Science | تاريخ العلم",
    "question": "Who formulated the laws of motion and universal gravitation? | من صاغ قوانين الحركة والجاذبية الكونية؟",
    "options": [
      "Isaac Newton | إسحاق نيوتن",
      "Thomas Edison | توماس إديسون",
      "Charles Darwin | تشارلز داروين",
      "Alexander Bell | ألكسندر بيل"
    ],
    "answer": "Isaac Newton | إسحاق نيوتن"
  },
  {
    "id": 50,
    "topic": "History & Science",
    "category": "Quantum & Physics | الفيزياء",
    "question": "What does Einstein's equation E = mc² express? | ماذا تعبّر معادلة أينشتاين E = mc²؟",
    "options": [
      "Mass-energy equivalence | تكافؤ الكتلة والطاقة",
      "Electrical resistance | المقاومة الكهربائية",
      "Wave reflection | انعكاس الموجات",
      "Thermal expansion | التمدد الحراري"
    ],
    "answer": "Mass-energy equivalence | تكافؤ الكتلة والطاقة"
  },
  {
    "id": 51,
    "topic": "History & Science",
    "category": "Earth Science | علوم الأرض",
    "question": "Which gas do plants absorb from the air for photosynthesis? | ما الغاز الذي تمتصه النباتات من الهواء للقيام بالتركيب الضوئي؟",
    "options": [
      "Carbon dioxide | ثاني أكسيد الكربون",
      "Oxygen | الأكسجين",
      "Nitrogen | النيتروجين",
      "Helium | الهيليوم"
    ],
    "answer": "Carbon dioxide | ثاني أكسيد الكربون"
  },
  {
    "id": 52,
    "topic": "History & Science",
    "category": "History of Mathematics | تاريخ الرياضيات",
    "question": "Which scholar is known as the father of algebra? | أي عالم يُلقّب بأبي الجبر؟",
    "options": [
      "Al-Khwarizmi | الخوارزمي",
      "Euclid | إقليدس",
      "Pythagoras | فيثاغورس",
      "Archimedes | أرخميدس"
    ],
    "answer": "Al-Khwarizmi | الخوارزمي"
  },
  {
    "id": 53,
    "topic": "History & Science",
    "category": "Space | الفضاء",
    "question": "How many planets are officially recognized in our Solar System? | كم عدد الكواكب المعترف بها رسمياً في مجموعتنا الشمسية؟",
    "options": [
      "8 | ثمانية",
      "7 | سبعة",
      "9 | تسعة",
      "10 | عشرة"
    ],
    "answer": "8 | ثمانية"
  },
  {
    "id": 54,
    "topic": "History & Science",
    "category": "Human Biology | بيولوجيا الإنسان",
    "question": "What is the approximate normal core body temperature of a healthy human? | ما درجة حرارة جسم الإنسان السليم الطبيعية تقريباً؟",
    "options": [
      "37°C | 37 درجة مئوية",
      "25°C | 25 درجة مئوية",
      "42°C | 42 درجة مئوية",
      "30°C | 30 درجة مئوية"
    ],
    "answer": "37°C | 37 درجة مئوية"
  },
  {
    "id": 55,
    "topic": "History & Science",
    "category": "Geography of Algeria | جغرافيا الجزائر",
    "question": "Which sea borders northern Algeria? | ما البحر الذي يحدّ الجزائر من الشمال؟",
    "options": [
      "Mediterranean Sea | البحر الأبيض المتوسط",
      "Red Sea | البحر الأحمر",
      "Caspian Sea | بحر قزوين",
      "Black Sea | البحر الأسود"
    ],
    "answer": "Mediterranean Sea | البحر الأبيض المتوسط"
  },
  {
    "id": 56,
    "topic": "Coding",
    "category": "JavaScript | جافاسكريبت",
    "question": "Which keyword declares a block-scoped constant in JavaScript? | أي كلمة مفتاحية تعرّف ثابتاً محلياً في جافاسكريبت؟",
    "options": [
      "const",
      "var",
      "let",
      "function"
    ],
    "answer": "const"
  },
  {
    "id": 57,
    "topic": "Coding",
    "category": "Python | بايثون",
    "question": "Which function prints output to the console in Python 3? | أي دالة تطبع مخرجات على الشاشة في بايثون 3؟",
    "options": [
      "print()",
      "echo()",
      "console.log()",
      "printf()"
    ],
    "answer": "print()"
  },
  {
    "id": 58,
    "topic": "Coding",
    "category": "Data Types | أنواع البيانات",
    "question": "In Python 3, what is the resulting type of 7 / 2? | في بايثون 3، ما نوع ناتج العملية 7 / 2؟",
    "options": [
      "float | عدد عشري",
      "int | عدد صحيح",
      "str | نص",
      "bool | منطقي"
    ],
    "answer": "float | عدد عشري"
  },
  {
    "id": 59,
    "topic": "Coding",
    "category": "C Language | لغة سي",
    "question": "What is the entry-point function of a standard C program? | ما هي دالة البداية في برنامج C القياسي؟",
    "options": [
      "main()",
      "start()",
      "init()",
      "run()"
    ],
    "answer": "main()"
  },
  {
    "id": 60,
    "topic": "Coding",
    "category": "Web Development | تطوير الويب",
    "question": "Which HTML tag creates a hyperlink? | أي وسم في HTML ينشئ رابطاً تشعبياً؟",
    "options": [
      "<a>",
      "<link>",
      "<p>",
      "<div>"
    ],
    "answer": "<a>"
  },
  {
    "id": 61,
    "topic": "Coding",
    "category": "Web Development | تطوير الويب",
    "question": "Which language is used to style the layout and colors of web pages? | ما اللغة المستخدمة لتنسيق تصميم وألوان صفحات الويب؟",
    "options": [
      "CSS | سي إس إس",
      "HTML | إتش تي إم إل",
      "SQL | إس كيو إل",
      "Bash | باش"
    ],
    "answer": "CSS | سي إس إس"
  },
  {
    "id": 62,
    "topic": "Coding",
    "category": "Algorithms | الخوارزميات",
    "question": "What is the worst-case time complexity of binary search? | ما التعقيد الزمني في أسوأ حالة للبحث الثنائي؟",
    "options": [
      "O(log n)",
      "O(n)",
      "O(n²)",
      "O(1)"
    ],
    "answer": "O(log n)"
  },
  {
    "id": 63,
    "topic": "Coding",
    "category": "Data Structures | هياكل البيانات",
    "question": "Which data structure follows FIFO (First In, First Out)? | أي هيكل بيانات يتبع مبدأ 'أول من يدخل هو أول من يخرج'؟",
    "options": [
      "Queue | طابور",
      "Stack | مكدس",
      "Tree | شجرة",
      "Graph | مخطط"
    ],
    "answer": "Queue | طابور"
  },
  {
    "id": 64,
    "topic": "Coding",
    "category": "Git | غيت",
    "question": "Which Git command downloads a copy of a remote repository? | أي أمر في Git ينزّل نسخة من مستودع بعيد؟",
    "options": [
      "git clone",
      "git push",
      "git commit",
      "git status"
    ],
    "answer": "git clone"
  },
  {
    "id": 65,
    "topic": "Coding",
    "category": "Boolean Logic | المنطق البولياني",
    "question": "What does the expression 'true AND false' evaluate to? | ما قيمة التعبير المنطقي 'صحيح AND خطأ'؟",
    "options": [
      "false | خطأ",
      "true | صحيح",
      "null | فارغ",
      "1 | واحد"
    ],
    "answer": "false | خطأ"
  },
  {
    "id": 66,
    "topic": "Coding",
    "category": "Control Flow | التحكم في التدفق",
    "question": "Which loop in C/Java guarantees its body runs at least once? | أي حلقة في C/Java تضمن تنفيذ جسمها مرة واحدة على الأقل؟",
    "options": [
      "do...while",
      "while",
      "for",
      "if"
    ],
    "answer": "do...while"
  },
  {
    "id": 67,
    "topic": "Coding",
    "category": "JavaScript | جافاسكريبت",
    "question": "Which method converts a JSON string into a JavaScript value? | أي دالة تحوّل نص JSON إلى قيمة في جافاسكريبت؟",
    "options": [
      "JSON.parse()",
      "JSON.stringify()",
      "Number()",
      "Object.keys()"
    ],
    "answer": "JSON.parse()"
  },
  {
    "id": 68,
    "topic": "Coding",
    "category": "Debugging | تصحيح الأخطاء",
    "question": "A program compiles and runs, but produces the wrong result because of flawed reasoning. What kind of bug is this? | برنامج يعمل لكنه يعطي نتيجة خاطئة بسبب خلل في التفكير. ما نوع هذا الخطأ؟",
    "options": [
      "Logic error | خطأ منطقي",
      "Syntax error | خطأ نحوي",
      "Missing semicolon | فاصلة منقوطة مفقودة",
      "Font error | خطأ في الخط"
    ],
    "answer": "Logic error | خطأ منطقي"
  },
  {
    "id": 69,
    "topic": "Coding",
    "category": "React | رياكت",
    "question": "Which React hook manages local state in a function component? | أي خطاف (Hook) في React يدير الحالة المحلية داخل مكوّن دالي؟",
    "options": [
      "useState",
      "useStyle",
      "useFetch",
      "useNavigateOnly"
    ],
    "answer": "useState"
  },
  {
    "id": 70,
    "topic": "Coding",
    "category": "Complexity | التعقيد",
    "question": "What does the Big-O notation O(1) describe? | ماذا يصف الترميز O(1)؟",
    "options": [
      "Constant time regardless of input size | وقت ثابت مهما كان حجم المدخلات",
      "Time doubling with input | وقت يتضاعف مع المدخلات",
      "Infinite loop | حلقة لا نهائية",
      "Zero memory always | لا يستخدم الذاكرة أبداً"
    ],
    "answer": "Constant time regardless of input size | وقت ثابت مهما كان حجم المدخلات"
  },
  {
    "id": 71,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "I have hands but cannot clap. What am I? | لي عقارب (يدان) لكني لا أصفّق. من أنا؟",
    "options": [
      "A clock | ساعة",
      "A robot | روبوت",
      "A statue | تمثال",
      "A piano | بيانو"
    ],
    "answer": "A clock | ساعة"
  },
  {
    "id": 72,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What must be broken before you can use it? | ما الشيء الذي يجب كسره قبل أن تستخدمه؟",
    "options": [
      "An egg | بيضة",
      "A bottle | زجاجة",
      "A key | مفتاح",
      "A book | كتاب"
    ],
    "answer": "An egg | بيضة"
  },
  {
    "id": 73,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "If there are 3 apples on the table and you take away 2, how many apples do YOU have? | إذا كانت هناك 3 تفاحات على الطاولة وأخذت منها 2، فكم تفاحة صارت معك أنت؟",
    "options": [
      "2 | اثنتان",
      "1 | واحدة",
      "3 | ثلاث",
      "0 | صفر"
    ],
    "answer": "2 | اثنتان"
  },
  {
    "id": 74,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What gets wetter the more it dries? | ما الشيء الذي يبتلّ أكثر كلما جفّف غيره؟",
    "options": [
      "A towel | منشفة",
      "Rain | مطر",
      "Ice | ثلج",
      "A mirror | مرآة"
    ],
    "answer": "A towel | منشفة"
  },
  {
    "id": 75,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What has a neck but no head? | ما الشيء الذي له عنق وليس له رأس؟",
    "options": [
      "A bottle | زجاجة",
      "A hammer | مطرقة",
      "A bridge | جسر",
      "A shoe | حذاء"
    ],
    "answer": "A bottle | زجاجة"
  },
  {
    "id": 76,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "A farmer has 10 sheep, and all but 7 run away. How many are left? | لدى مزارع 10 أغنام، هربت جميعها إلا 7. كم خروفاً تبقّى؟",
    "options": [
      "7 | سبعة",
      "3 | ثلاثة",
      "10 | عشرة",
      "0 | صفر"
    ],
    "answer": "7 | سبعة"
  },
  {
    "id": 77,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What always goes up but never comes down? | ما الشيء الذي يزيد دائماً ولا ينقص أبداً؟",
    "options": [
      "Your age | عمرك",
      "A balloon | منطاد",
      "Smoke | دخان",
      "Temperature | درجة الحرارة"
    ],
    "answer": "Your age | عمرك"
  },
  {
    "id": 78,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "Which is heavier: one kilogram of iron or one kilogram of cotton? | أيهما أثقل: كيلوغرام من الحديد أم كيلوغرام من القطن؟",
    "options": [
      "They weigh the same | لهما نفس الوزن",
      "Iron | الحديد",
      "Cotton | القطن",
      "Impossible to know | مستحيل المعرفة"
    ],
    "answer": "They weigh the same | لهما نفس الوزن"
  },
  {
    "id": 79,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "I have cities but no houses, mountains but no trees, and water but no fish. What am I? | فيّ مدن بلا بيوت، وجبال بلا أشجار، ومياه بلا أسماك. من أنا؟",
    "options": [
      "A map | خريطة",
      "A television | تلفاز",
      "A mirror | مرآة",
      "A window | نافذة"
    ],
    "answer": "A map | خريطة"
  },
  {
    "id": 80,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "How many months of the year have at least 28 days? | كم شهراً في السنة يحتوي على 28 يوماً على الأقل؟",
    "options": [
      "All 12 months | كل الأشهر الـ 12",
      "Only 1 month | شهر واحد فقط",
      "2 months | شهران",
      "6 months | 6 أشهر"
    ],
    "answer": "All 12 months | كل الأشهر الـ 12"
  },
  {
    "id": 81,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What has one eye but cannot see? | ما الشيء الذي له عين واحدة لكنه لا يرى؟",
    "options": [
      "A needle | إبرة",
      "A mirror | مرآة",
      "A lamp | مصباح",
      "A telescope | تلسكوب"
    ],
    "answer": "A needle | إبرة"
  },
  {
    "id": 82,
    "topic": "Riddles",
    "category": "Logic Puzzles | ألغاز منطقية",
    "question": "In a race, you overtake the runner in 2nd place. What position are you in now? | في سباق، تجاوزت العدّاء صاحب المركز الثاني. في أي مركز أصبحت؟",
    "options": [
      "2nd place | المركز الثاني",
      "1st place | المركز الأول",
      "3rd place | المركز الثالث",
      "Last place | المركز الأخير"
    ],
    "answer": "2nd place | المركز الثاني"
  },
  {
    "id": 83,
    "topic": "Riddles",
    "category": "Riddles | ألغاز",
    "question": "What can travel around the world while staying in one corner? | ما الشيء الذي يسافر حول العالم وهو باقٍ في الزاوية؟",
    "options": [
      "A postage stamp | طابع بريدي",
      "A shadow | ظل",
      "A compass | بوصلة",
      "A battery | بطارية"
    ],
    "answer": "A postage stamp | طابع بريدي"
  },
  {
    "id": 84,
    "topic": "Riddles",
    "category": "Math Puzzles | ألغاز رياضية",
    "question": "Divide 30 by one-half (1/2) and add 10. What is the result? | اقسم 30 على النصف (1/2) ثم أضف 10. ما الناتج؟",
    "options": [
      "70",
      "25",
      "40",
      "55"
    ],
    "answer": "70"
  },
  {
    "id": 85,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "Which fields does Quantum Code Club focus on? | ما المجالات التي يركّز عليها نادي كوانتوم كود؟",
    "options": [
      "Computer science, coding & innovation | علوم الحاسوب والبرمجة والابتكار",
      "Agriculture & farming | الفلاحة والزراعة",
      "Sports medicine | الطب الرياضي",
      "Mechanics only | الميكانيك فقط"
    ],
    "answer": "Computer science, coding & innovation | علوم الحاسوب والبرمجة والابتكار"
  },
  {
    "id": 86,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "What is the slogan of Quantum Code Club? | ما هو شعار نادي كوانتوم كود؟",
    "options": [
      "Innovating through logic | الابتكار بالمنطق",
      "Silence is golden | الصمت من ذهب",
      "Fast and furious | سريع وغاضب",
      "Play without thinking | العب بدون تفكير"
    ],
    "answer": "Innovating through logic | الابتكار بالمنطق"
  },
  {
    "id": 87,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "What kind of activities does Quantum Code Club organize? | ما نوع النشاطات التي ينظّمها نادي كوانتوم كود؟",
    "options": [
      "Workshops, coding challenges & exhibitions | ورشات وتحديات برمجية ومعارض",
      "Only sports matches | مباريات رياضية فقط",
      "Cooking contests | مسابقات طبخ",
      "No student activities | لا نشاطات طلابية"
    ],
    "answer": "Workshops, coding challenges & exhibitions | ورشات وتحديات برمجية ومعارض"
  },
  {
    "id": 88,
    "topic": "Club",
    "category": "Quantum Code Club | نادي كوانتوم كود",
    "question": "Which values does Quantum Code Club encourage among students? | ما القيم التي يشجّعها نادي كوانتوم كود بين الطلبة؟",
    "options": [
      "Curiosity, logic & collaboration | الفضول والمنطق والتعاون",
      "Memorizing without understanding | الحفظ دون فهم",
      "Working in isolation | العزلة الدائمة",
      "Avoiding questions | تجنّب الأسئلة"
    ],
    "answer": "Curiosity, logic & collaboration | الفضول والمنطق والتعاون"
  }
];
