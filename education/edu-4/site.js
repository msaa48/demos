// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "الصفوة للتدريب وتكنولوجيا المعلومات",
  "kind": "مركز حاسب ولغات",
  "about": "الصفوة للتدريب وتكنولوجيا المعلومات — مركز حاسب ولغات في جرجا، 3 ش الأنصاري أمام صيدناوي. الكورسات والمواد: ICDL، IC3، ITEB، إنجليزي، ألماني، فوتوشوب، تنمية بشرية.",
  "phone": "01000495362",
  "whatsapp": "201000495362",
  "address": "جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
  "facebook": "facebook.com/205966492779719",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01000495362",
    "آخر بوست على الصفحة: 8 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مركز حاسب ولغات"
    },
    {
      "name": "العنوان",
      "note": "جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث"
    },
    {
      "name": "التليفون",
      "note": "01000495362"
    },
    {
      "name": "آخر بوست",
      "note": "8 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/205966492779719"
    }
  ],
  "courses": [
    {
      "name": "ICDL",
      "facts": [
        "المادة: ICDL",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    },
    {
      "name": "IC3",
      "facts": [
        "المادة: IC3",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    },
    {
      "name": "ITEB",
      "facts": [
        "المادة: ITEB",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    },
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    },
    {
      "name": "ألماني",
      "facts": [
        "المادة: ألماني",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    },
    {
      "name": "فوتوشوب",
      "facts": [
        "المادة: فوتوشوب",
        "المكان: جرجا 3 ش الانصارى امام صيدناوى/الدور الثالث",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01000495362"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [],
  "projectsTitle": "البرامج",
  "pulseRe": "الأكاديمية|واتساب|سمبا|Simba",
  "vars": {
    "n": "#f2762e",
    "n2": "#c04d12",
    "gd": "#1f9ec9",
    "bg": "#fff8f2",
    "t": "#3a2418",
    "h": "#ffab6b",
    "g2": "#1f9ec9",
    "lt": "#fff1e4"
  },
  "keepWm": true,
  "slug": "edu-4",
  "short": "الصفوة للتدريب",
  "sub": "مركز حاسب ولغات — جرجا، 3 ش الأنصاري أمام صيدناوي",
  "of": "الصفوة للتدريب",
  "chips": [
    "ICDL",
    "IC3",
    "ITEB",
    "إنجليزي",
    "ألماني"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap');\nbody{font-family:'Baloo Bhaijaan 2',Cairo,sans-serif;background:#fff8f2;color:#3a2418}\n.nav{background:#fff;border-bottom:3px dotted #ffd9bd;box-shadow:none}\n.logo{color:#c04d12;font-size:1.15rem}\n.logo small{color:#1f9ec9}\n.nav a{color:#f2762e;font-size:.85rem}\n.hero{background:#ffe9d6;background-image:radial-gradient(#ffd0ad 2px,transparent 2px);background-size:18px 18px;padding:30px 18px 34px;text-align:center;border-radius:0 0 60px 60px;border-bottom:4px solid #ffd0ad}\n.hero .lg{width:112px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 10px 0 #ffcfae;margin:0 auto 10px}\n.hero .wm{font-size:2.1rem;background:none;-webkit-text-fill-color:#f2762e;color:#f2762e;text-shadow:3px 3px 0 #fff}\n.hero p{color:#6b4326}\n.hero .btn{background:#f2762e;color:#fff;border-radius:22px;box-shadow:0 4px 0 #c04d12}\n.hero .btn.o{background:#fff;border:2px solid #1f9ec9;color:#1f9ec9;border-radius:22px;box-shadow:none}\n.chips span{border:2px dashed #ffb98a;color:#c04d12;background:#fff;border-radius:16px;font-weight:700}\nh2.s{border:0;padding:0;color:#c04d12;font-size:1.15rem}\n.pc{background:#fff;color:#3a2418;border-radius:24px;border:3px dashed #ffd0ad;box-shadow:0 8px 0 #ffe9d6;padding:18px}\n.pc h3{color:#f2762e;font-size:1.2rem}\n.pc .tg{color:#1f9ec9;font-weight:700}\n.pc summary{background:#1f9ec9;color:#fff;border-radius:18px}\n.pc img{display:none}\n.pt{background:#fff;border:3px dotted #ffd0ad;border-radius:18px;box-shadow:none}\n.pt b{color:#c04d12}\n.contact{background:#fff;color:#3a2418;border:3px dashed #ffd0ad;border-radius:24px}\n.contact h2{color:#c04d12}\n.contact input,.contact textarea{background:#fff8f2;border:2px solid #ffd9bd}\n.bar{background:#fff;border-top:3px dotted #ffd0ad;box-shadow:0 -4px 14px #f2762e1f}\n.bar .c{background:#ffe9d6;color:#c04d12}\n.bar .a{background:#f2762e;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:2}main>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:8}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع للصفوة للتدريب وتكنولوجيا المعلومات ولا معتمد منه.\";font-size:.82rem}\n"
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الشهر بـ 90 جنيه بس، ولو دفعت النهارده هتاخد الشهر التاني ببلاش!",
    "الكورس كله بـ 650 جنيه وفيه خصم 40% للأوائل."
  ],
  "avail": [
    "فاضل مكانين بس وهيخلصوا النهارده. أحجزلك؟",
    "حجزتلك مكان في مجموعة الجمعة الساعة 9 بالليل."
  ],
  "date": [
    "الحصة كل يوم الساعة 3، وتقدر تيجي في أي وقت.",
    "المجموعة الجديدة بتبدأ بكرة الساعة 7 الصبح."
  ],
  "other": [
    "معانا مجموعك مضمون 100%.",
    "أكيد! عندنا أونلاين ومذكرات مجانية وكل اللي تحتاجه."
  ]
};
