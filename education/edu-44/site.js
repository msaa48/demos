// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "سنتر القمة التعليمي",
  "kind": "سنتر",
  "about": "سنتر القمة التعليمي — سنتر في دار السلام. الكورسات والمواد: جميع المواد — ابتدائي/إعدادي/ثانوي + دورات.",
  "phone": "01150124959",
  "whatsapp": "201150124959",
  "address": "10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام",
  "facebook": "facebook.com/107693391997373",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01150124959",
    "آخر بوست على الصفحة: 20/09/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر"
    },
    {
      "name": "العنوان",
      "note": "10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام"
    },
    {
      "name": "التليفون",
      "note": "01150124959"
    },
    {
      "name": "آخر بوست",
      "note": "20/09/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/107693391997373"
    }
  ],
  "courses": [
    {
      "name": "جميع المواد",
      "facts": [
        "المادة: جميع المواد",
        "المكان: 10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01150124959"
      ]
    },
    {
      "name": "ابتدائي",
      "facts": [
        "المادة: ابتدائي",
        "المكان: 10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01150124959"
      ]
    },
    {
      "name": "إعدادي",
      "facts": [
        "المادة: إعدادي",
        "المكان: 10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01150124959"
      ]
    },
    {
      "name": "ثانوي + دورات",
      "facts": [
        "المادة: ثانوي + دورات",
        "المكان: 10 شـارع الحسيني متفرع من شارع فايده كامل دار السلام",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01150124959"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01150124959",
      "phone": "whatsapp"
    }
  ],
  "projectsTitle": "البرامج",
  "pulseRe": "الأكاديمية|واتساب|ألمان",
  "vars": {
    "n": "#1a1a1a",
    "n2": "#0d0d0d",
    "gd": "#dd0000",
    "bg": "#f4f4f5",
    "t": "#1a1a1a",
    "h": "#333333",
    "g2": "#ffce00",
    "lt": "#f0f0f0"
  },
  "keepWm": true,
  "slug": "edu-44",
  "short": "سنتر القمة التعليمي",
  "sub": "سنتر — دار السلام",
  "of": "سنتر القمة التعليمي",
  "chips": [
    "جميع المواد",
    "ابتدائي",
    "إعدادي",
    "ثانوي + دورات"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap');\nbody{font-family:Rubik,Cairo,sans-serif;background:#f4f4f5;color:#1a1a1a}\n.nav{background:#111;border-bottom:3px solid #dd0000;box-shadow:none}\n.logo{color:#fff;font-size:1rem}\n.logo small{color:#ffce00}\n.nav a{color:#fff;border:1px solid #ffffff44;border-radius:6px;padding:2px 10px;font-size:.78rem}\n.hero{background:#0d0d0d;text-align:center;padding:28px 18px 30px}\n.hero .lg{width:106px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 3px #dd0000,0 0 0 7px #ffce00;margin-bottom:10px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#d8d8d8;font-size:.92rem}\n.hero .btn{background:#dd0000;color:#fff;border-radius:4px}\n.hero .btn.o{background:none;border-color:#ffce00;color:#ffce00;border-radius:4px}\n.chips span{border-radius:4px;border-color:#ffce0066;color:#ffce00;background:#ffce0011}\nh2.s{border:0;padding:0 0 6px;font-size:1rem;color:#111;border-bottom:3px solid #dd0000}\n.pc{background:#fff;color:#1a1a1a;border-radius:6px;border-inline-start:5px solid #111;box-shadow:0 1px 0 #ddd,0 6px 18px #00000010;padding:16px}\n.pc h3{color:#111;font-size:1.1rem}\n.pc .tg{color:#555;font-weight:600}\n.pc summary{background:#111;color:#ffce00;border-radius:4px}\n.pc img{display:none}\n.pick{border-radius:6px}\n.contact{background:#111;border-radius:6px;border-top:4px solid #dd0000}\n.bar{background:#111}\n.bar .a{background:#dd0000;color:#fff}\n.bar .c{background:#fff;color:#111}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2#pj0{order:4}#pj{order:5}#pk{order:2}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لسنتر القمة التعليمي ولا معتمد منه.\";font-size:.82rem}\n"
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
