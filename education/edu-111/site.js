// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر التميز التعليمي",
  "kind": "سنتر دروس",
  "about": "سنتر التميز التعليمي — سنتر دروس في سيتي. الكورسات والمواد: كل المواد، مجموعات 8 طلاب.",
  "phone": "01020355846",
  "whatsapp": "201020355846",
  "address": "سيتي، شارع كافيه علي مزاجك",
  "facebook": "facebook.com/113112681866727",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01020355846",
    "آخر بوست على الصفحة: 16 أكتوبر 2024"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر دروس"
    },
    {
      "name": "العنوان",
      "note": "سيتي، شارع كافيه علي مزاجك"
    },
    {
      "name": "التليفون",
      "note": "01020355846 — 01126341180"
    },
    {
      "name": "آخر بوست",
      "note": "16 أكتوبر 2024"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/113112681866727"
    }
  ],
  "courses": [
    {
      "name": "كل المواد",
      "facts": [
        "المادة: كل المواد",
        "المكان: سيتي، شارع كافيه علي مزاجك",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01020355846"
      ]
    },
    {
      "name": "مجموعات 8 طلاب",
      "facts": [
        "المادة: مجموعات 8 طلاب",
        "المكان: سيتي، شارع كافيه علي مزاجك",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01020355846"
      ]
    }
  ],
  "phone2": "01126341180",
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
  "slug": "edu-111",
  "short": "سنتر التميز التعليمي",
  "sub": "سنتر دروس — سيتي",
  "of": "سنتر التميز التعليمي",
  "chips": [
    "كل المواد",
    "مجموعات 8 طلاب"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap');\nbody{font-family:'Baloo Bhaijaan 2',Cairo,sans-serif;background:#fff8f2;color:#3a2418}\n.nav{background:#fff;border-bottom:3px dotted #ffd9bd;box-shadow:none}\n.logo{color:#c04d12;font-size:1.15rem}\n.logo small{color:#1f9ec9}\n.nav a{color:#f2762e;font-size:.85rem}\n.hero{background:#ffe9d6;background-image:radial-gradient(#ffd0ad 2px,transparent 2px);background-size:18px 18px;padding:30px 18px 34px;text-align:center;border-radius:0 0 60px 60px;border-bottom:4px solid #ffd0ad}\n.hero .lg{width:112px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 10px 0 #ffcfae;margin:0 auto 10px}\n.hero .wm{font-size:2.1rem;background:none;-webkit-text-fill-color:#f2762e;color:#f2762e;text-shadow:3px 3px 0 #fff}\n.hero p{color:#6b4326}\n.hero .btn{background:#f2762e;color:#fff;border-radius:22px;box-shadow:0 4px 0 #c04d12}\n.hero .btn.o{background:#fff;border:2px solid #1f9ec9;color:#1f9ec9;border-radius:22px;box-shadow:none}\n.chips span{border:2px dashed #ffb98a;color:#c04d12;background:#fff;border-radius:16px;font-weight:700}\nh2.s{border:0;padding:0;color:#c04d12;font-size:1.15rem}\n.pc{background:#fff;color:#3a2418;border-radius:24px;border:3px dashed #ffd0ad;box-shadow:0 8px 0 #ffe9d6;padding:18px}\n.pc h3{color:#f2762e;font-size:1.2rem}\n.pc .tg{color:#1f9ec9;font-weight:700}\n.pc summary{background:#1f9ec9;color:#fff;border-radius:18px}\n.pc img{display:none}\n.pt{background:#fff;border:3px dotted #ffd0ad;border-radius:18px;box-shadow:none}\n.pt b{color:#c04d12}\n.contact{background:#fff;color:#3a2418;border:3px dashed #ffd0ad;border-radius:24px}\n.contact h2{color:#c04d12}\n.contact input,.contact textarea{background:#fff8f2;border:2px solid #ffd9bd}\n.bar{background:#fff;border-top:3px dotted #ffd0ad;box-shadow:0 -4px 14px #f2762e1f}\n.bar .c{background:#ffe9d6;color:#c04d12}\n.bar .a{background:#f2762e;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:2}main>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:8}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر التميز التعليمي ولا معتمد منه.\";font-size:.82rem}\n"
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
