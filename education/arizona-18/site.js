// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية أريزونا للغات Arizona",
  "kind": "أكاديمية لغات",
  "about": "أكاديمية أريزونا للغات Arizona — أكاديمية لغات في شارع الجمهورية بجوار توكيل اتصالات. الكورسات والمواد: إنجليزي، إيطالي، فرنسي، أسباني، ألماني، TOEFL وIELTS وSAT، MBA، HR، محاسبة، فوتوشوب.",
  "phone": "01094115712",
  "whatsapp": "201094115712",
  "address": "شارع الجمهورية بجوار توكيل اتصالات",
  "facebook": "facebook.com/724488244337423",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01094115712",
    "آخر بوست على الصفحة: 25 أغسطس 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية لغات"
    },
    {
      "name": "العنوان",
      "note": "شارع الجمهورية بجوار توكيل اتصالات"
    },
    {
      "name": "التليفون",
      "note": "01094115712 — 01125471719 — 01012888232"
    },
    {
      "name": "آخر بوست",
      "note": "25 أغسطس 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/724488244337423"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    },
    {
      "name": "إيطالي",
      "facts": [
        "المادة: إيطالي",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    },
    {
      "name": "فرنسي",
      "facts": [
        "المادة: فرنسي",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    },
    {
      "name": "أسباني",
      "facts": [
        "المادة: أسباني",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    },
    {
      "name": "ألماني",
      "facts": [
        "المادة: ألماني",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    },
    {
      "name": "TOEFL وIELTS وSAT",
      "facts": [
        "المادة: TOEFL وIELTS وSAT",
        "المكان: شارع الجمهورية بجوار توكيل اتصالات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094115712"
      ]
    }
  ],
  "phone2": "01125471719",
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
  "projectsTitle": "الكورسات",
  "pulseRe": "المركز|واتساب|CCL",
  "vars": {
    "n": "#12356b",
    "n2": "#0a2148",
    "gd": "#c8a24a",
    "bg": "#faf8f3",
    "t": "#22314d",
    "h": "#1c4b91",
    "g2": "#c8a24a",
    "lt": "#fdf9ee"
  },
  "keepWm": true,
  "slug": "arizona-18",
  "short": "أكاديمية أريزونا للغات",
  "sub": "أكاديمية لغات — شارع الجمهورية بجوار توكيل اتصالات",
  "of": "أكاديمية أريزونا للغات",
  "chips": [
    "إنجليزي",
    "إيطالي",
    "فرنسي",
    "أسباني",
    "ألماني"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap');\nbody{font-family:Almarai,Cairo,sans-serif;background:#faf8f3;color:#22314d}\n.nav{background:#faf8f3;border-bottom:1px solid #e8e0cc;box-shadow:none}\n.logo{color:#12356b}\n.logo small{color:#8a7a55}\n.nav a{color:#12356b;font-size:.85rem}\n.hero{background:#fffdf8;color:#12356b;padding:32px 18px 26px;text-align:center;border-bottom:1px solid #eee6d2}\n.hero .lg{width:148px;border-radius:6px;background:#fff;padding:12px;border:1px solid #e2d7bd;box-shadow:0 0 0 5px #fffdf8,0 0 0 6px #c8a24a66;margin-bottom:14px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#12356b;color:#12356b}\n.hero p{color:#3c4a63}\n.chips span{border-radius:4px;border-color:#c8a24a;color:#12356b;background:#fff}\n.btn{background:#c8a24a;color:#3a2c05;border-radius:4px}\n.btn.o{border-color:#12356b;color:#12356b;border-radius:4px}\nh2.s{border-inline-start:0;border-bottom:2px solid #c8a24a;padding:0 0 6px;color:#12356b;font-size:1.1rem}\n.pc{background:#fff;color:#22314d;border-radius:8px;border:1px solid #e6dcc4;box-shadow:0 6px 18px #12356b0a;padding:18px}\n.pc h3{color:#12356b;font-size:1.2rem}\n.pc .tg{color:#6b6a5a}\n.pc summary{background:#12356b;color:#fff;border-radius:4px}\n.pc img{display:none}\n.pt{border:1px solid #e6dcc4;border-radius:8px;box-shadow:none}\n.contact{background:#12356b;border-radius:8px;border:2px solid #c8a24a}\n.bar{background:#12356b}\n.bar .a{background:#c8a24a;color:#3a2c05}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}#sx0{order:4}main>h2.s:not(#pj0){order:3}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية أريزونا للغات Arizona ولا معتمد منه.\";font-size:.82rem}\n"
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
