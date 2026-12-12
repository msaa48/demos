// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر Focus التعليمي",
  "kind": "سنتر",
  "about": "سنتر Focus التعليمي — سنتر في المنشاة. الكورسات والمواد: كل المواد (عربي، رياضيات، علوم، إنجليزي، دراسات) — ابتدائي/إعدادي/ثانوي.",
  "phone": "01080358669",
  "whatsapp": "201080358669",
  "address": "شارع صلاح سالم امام مدرسة السلام",
  "facebook": "facebook.com/122093506088017867",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01080358669",
    "آخر بوست على الصفحة: 07/08/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "شارع صلاح سالم امام مدرسة السلام"
    },
    {
      "name": "التليفون",
      "note": "01080358669"
    },
    {
      "name": "آخر بوست",
      "note": "07/08/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/122093506088017867"
    }
  ],
  "courses": [
    {
      "name": "كل المواد (عربي",
      "facts": [
        "المادة: كل المواد (عربي",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
      ]
    },
    {
      "name": "رياضيات",
      "facts": [
        "المادة: رياضيات",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
      ]
    },
    {
      "name": "علوم",
      "facts": [
        "المادة: علوم",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
      ]
    },
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
      ]
    },
    {
      "name": "دراسات)",
      "facts": [
        "المادة: دراسات)",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
      ]
    },
    {
      "name": "ابتدائي",
      "facts": [
        "المادة: ابتدائي",
        "المكان: شارع صلاح سالم امام مدرسة السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080358669"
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
  "slug": "focus-42",
  "short": "سنتر Focus التعليمي",
  "sub": "سنتر — المنشاة",
  "of": "سنتر Focus التعليمي",
  "chips": [
    "كل المواد (عربي",
    "رياضيات",
    "علوم",
    "إنجليزي",
    "دراسات)"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap');\nbody{font-family:'Baloo Bhaijaan 2',Cairo,sans-serif;background:#fff8f2;color:#3a2418}\n.nav{background:#fff;border-bottom:3px dotted #ffd9bd;box-shadow:none}\n.logo{color:#c04d12;font-size:1.15rem}\n.logo small{color:#1f9ec9}\n.nav a{color:#f2762e;font-size:.85rem}\n.hero{background:#ffe9d6;background-image:radial-gradient(#ffd0ad 2px,transparent 2px);background-size:18px 18px;padding:30px 18px 34px;text-align:center;border-radius:0 0 60px 60px;border-bottom:4px solid #ffd0ad}\n.hero .lg{width:112px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 10px 0 #ffcfae;margin:0 auto 10px}\n.hero .wm{font-size:2.1rem;background:none;-webkit-text-fill-color:#f2762e;color:#f2762e;text-shadow:3px 3px 0 #fff}\n.hero p{color:#6b4326}\n.hero .btn{background:#f2762e;color:#fff;border-radius:22px;box-shadow:0 4px 0 #c04d12}\n.hero .btn.o{background:#fff;border:2px solid #1f9ec9;color:#1f9ec9;border-radius:22px;box-shadow:none}\n.chips span{border:2px dashed #ffb98a;color:#c04d12;background:#fff;border-radius:16px;font-weight:700}\nh2.s{border:0;padding:0;color:#c04d12;font-size:1.15rem}\n.pc{background:#fff;color:#3a2418;border-radius:24px;border:3px dashed #ffd0ad;box-shadow:0 8px 0 #ffe9d6;padding:18px}\n.pc h3{color:#f2762e;font-size:1.2rem}\n.pc .tg{color:#1f9ec9;font-weight:700}\n.pc summary{background:#1f9ec9;color:#fff;border-radius:18px}\n.pc img{display:none}\n.pt{background:#fff;border:3px dotted #ffd0ad;border-radius:18px;box-shadow:none}\n.pt b{color:#c04d12}\n.contact{background:#fff;color:#3a2418;border:3px dashed #ffd0ad;border-radius:24px}\n.contact h2{color:#c04d12}\n.contact input,.contact textarea{background:#fff8f2;border:2px solid #ffd9bd}\n.bar{background:#fff;border-top:3px dotted #ffd0ad;box-shadow:0 -4px 14px #f2762e1f}\n.bar .c{background:#ffe9d6;color:#c04d12}\n.bar .a{background:#f2762e;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:2}main>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:8}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر Focus التعليمي ولا معتمد منه.\";font-size:.82rem}\n"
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
