// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Plus One Academy",
  "kind": "أكاديمية",
  "about": "Plus One Academy — أكاديمية في سيتي. الكورسات والمواد: كل المواد.",
  "phone": "01094234609",
  "whatsapp": "201094234609",
  "address": "مدارس سيتي",
  "facebook": "facebook.com/118005967981887",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01094234609",
    "آخر بوست على الصفحة: 24 أغسطس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "مدارس سيتي"
    },
    {
      "name": "التليفون",
      "note": "01094234609"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي وإعدادي وثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "24 أغسطس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/118005967981887"
    }
  ],
  "courses": [
    {
      "name": "كل المواد",
      "facts": [
        "المادة: كل المواد",
        "المكان: مدارس سيتي",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01094234609"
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
  "pulseRe": "المركز|واتساب|We Can",
  "vars": {
    "n": "#d6342c",
    "n2": "#9d221c",
    "gd": "#2f9e5f",
    "bg": "#fdf6f3",
    "t": "#33211f",
    "h": "#e2635c",
    "g2": "#2f9e5f",
    "lt": "#fdeeea"
  },
  "keepWm": false,
  "slug": "plus-one-academy-103",
  "short": "Plus One Academy",
  "sub": "أكاديمية — سيتي",
  "of": "Plus One Academy",
  "chips": [
    "كل المواد"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;600;700&display=swap');\nbody{font-family:'Reem Kufi',Cairo,sans-serif;background:#fdf6f3;color:#33211f}\n.nav{background:#d6342c;box-shadow:none}\n.logo{color:#fff;font-size:1.1rem}\n.logo small{color:#ffe0dc}\n.nav a{color:#ffe0dc;font-size:.85rem}\n.hero{background:#fff;padding:22px 18px 26px;text-align:start;border-bottom:6px solid #d6342c}\n.hero .lg{width:96px;border-radius:20px;background:#fff;padding:6px;border:2px solid #ffd9d5;float:inline-start;margin:0 0 8px 12px}\n.hero p{color:#5b403d;font-size:.93rem;overflow:hidden}\n.hero .btn{background:#d6342c;color:#fff;border-radius:10px}\n.hero .btn.o{border:2px solid #2f9e5f;color:#2f9e5f;background:#fff;border-radius:10px}\n.chips{justify-content:flex-start}\n.chips span{border:2px solid #ffd9d5;color:#d6342c;background:#fff;border-radius:8px;font-size:.78rem}\nh2.s{border:0;padding:0;color:#d6342c;font-size:1.1rem;display:flex;align-items:center;gap:8px}\nh2.s:after{content:\"\";flex:1;height:2px;background:#ffd9d5}\n.pc{background:#fff;color:#33211f;border-radius:14px;box-shadow:0 6px 18px #d6342c10;padding:0 0 16px;overflow:hidden}\n.pc:before{content:\"\";display:block;height:6px;background:#2f9e5f;margin-bottom:14px}\n.pc h3{color:#d6342c;font-size:1.15rem;padding:0 16px}\n.pc .tg{color:#2f9e5f;font-weight:700;padding:0 16px}\n.pc summary{background:#fdeeea;color:#d6342c;margin:0 16px}\n.pc ul{padding-inline:32px 16px}\n.pc img{display:none}\n.pt{background:#fff;border-radius:12px;box-shadow:0 4px 12px #d6342c0d}\n.pt b{color:#d6342c}\n.contact{background:#d6342c;border-radius:14px}\n.bar{background:#fff;box-shadow:0 -4px 16px #d6342c1a}\n.bar .c{background:#d6342c;color:#fff}\n.bar .a{background:#2f9e5f;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#ct{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Plus One Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
