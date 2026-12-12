// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية سوهاج الدولية S.I.A",
  "kind": "أكاديمية متعددة",
  "about": "أكاديمية سوهاج الدولية S.I.A — أكاديمية متعددة في الزهراء خلف البنك الأهلي. الكورسات والمواد: لغات وترجمة، مساحة وخرائط، إدارة ومحاسبة، تمريض، تحاليل طبية.",
  "phone": "01098078503",
  "whatsapp": "201098078503",
  "address": "الزهراء خلف البنك الأهلي",
  "facebook": "facebook.com/100979578400633",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01098078503",
    "آخر بوست على الصفحة: 16 سبتمبر 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية متعددة"
    },
    {
      "name": "العنوان",
      "note": "الزهراء خلف البنك الأهلي"
    },
    {
      "name": "التليفون",
      "note": "01098078503"
    },
    {
      "name": "آخر بوست",
      "note": "16 سبتمبر 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/100979578400633"
    }
  ],
  "courses": [
    {
      "name": "لغات وترجمة",
      "facts": [
        "المادة: لغات وترجمة",
        "المكان: الزهراء خلف البنك الأهلي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01098078503"
      ]
    },
    {
      "name": "مساحة وخرائط",
      "facts": [
        "المادة: مساحة وخرائط",
        "المكان: الزهراء خلف البنك الأهلي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01098078503"
      ]
    },
    {
      "name": "إدارة ومحاسبة",
      "facts": [
        "المادة: إدارة ومحاسبة",
        "المكان: الزهراء خلف البنك الأهلي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01098078503"
      ]
    },
    {
      "name": "تمريض",
      "facts": [
        "المادة: تمريض",
        "المكان: الزهراء خلف البنك الأهلي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01098078503"
      ]
    },
    {
      "name": "تحاليل طبية",
      "facts": [
        "المادة: تحاليل طبية",
        "المكان: الزهراء خلف البنك الأهلي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01098078503"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [
    {
      "title": "معلومات سريعة",
      "points": [
        "info"
      ]
    }
  ],
  "calls": [],
  "projectsTitle": "البرامج",
  "pulseRe": "الأكاديمية|واتساب|ليدرز",
  "vars": {
    "n": "#0e3b34",
    "n2": "#07231e",
    "gd": "#8ee6c8",
    "bg": "#f1f7f5",
    "t": "#173b35",
    "h": "#1d6b5c",
    "g2": "#8ee6c8",
    "lt": "#e6f7f1"
  },
  "keepWm": true,
  "slug": "s-i-a-19",
  "short": "أكاديمية سوهاج الدولية",
  "sub": "أكاديمية متعددة — الزهراء خلف البنك الأهلي",
  "of": "أكاديمية سوهاج الدولية",
  "chips": [
    "لغات وترجمة",
    "مساحة وخرائط",
    "إدارة ومحاسبة",
    "تمريض",
    "تحاليل طبية"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@400;700;800&display=swap');\nbody{font-family:Tajawal,Cairo,sans-serif;background:#f1f7f5;color:#173b35}\n.nav{background:#0e3b34;box-shadow:none}\n.logo{color:#fff}\n.logo small{color:#8ee6c8}\n.nav a{color:#8ee6c8;font-size:.85rem}\n.hero{margin:10px 10px 0;border-radius:22px;background:linear-gradient(160deg,#0e3b34,#1d6b5c);padding:26px 18px 28px;text-align:center}\n.hero .lg{width:98px;border-radius:26px;background:#fff;padding:9px;box-shadow:0 12px 28px #04231d66;margin-bottom:8px}\n.hero .wm{font-size:2.1rem;background:linear-gradient(#eafff7,#8ee6c8);-webkit-background-clip:text;background-clip:text;color:transparent}\n.hero p{color:#cdeee4}\n.chips span{border-radius:16px;border-color:#8ee6c866;color:#d6f7ee;background:#ffffff10}\n.btn{background:#8ee6c8;color:#08312a;border-radius:14px}\n.btn.o{border-color:#8ee6c8;color:#d6f7ee;border-radius:14px}\nh2.s{border-inline-start:0;padding:0;color:#0e3b34;font-size:1.08rem}\n.pc{background:#fff;color:#173b35;border-radius:18px;box-shadow:0 10px 24px #0e3b3414;padding:16px;border-bottom:4px solid #8ee6c8}\n.pc h3{color:#0e3b34;font-size:1.18rem}\n.pc .tg{color:#4a6f68}\n.pc summary{background:#0e3b34;color:#8ee6c8}\n.pc img{display:none}\n.contact{background:#0e3b34;border-radius:18px}\n.bar{background:#0e3b34}\n.bar .a{background:#8ee6c8;color:#08312a}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية سوهاج الدولية S.I.A ولا معتمد منه.\";font-size:.82rem}\n"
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
