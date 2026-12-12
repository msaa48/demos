// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "اكاديمية حورس - Horus Academy",
  "kind": "أكاديمية",
  "about": "اكاديمية حورس - Horus Academy — أكاديمية في طهطا. الكورسات والمواد: علوم/Science، رياضيات، إنجليزي — ابتدائي/إعدادي/ثانوي.",
  "phone": "01019784625",
  "whatsapp": "201019784625",
  "address": "شارع محمد فريد/امام مدرسة الراهبات",
  "facebook": "facebook.com/101300279649609",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01019784625",
    "آخر بوست على الصفحة: 28/07/2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "شارع محمد فريد/امام مدرسة الراهبات"
    },
    {
      "name": "التليفون",
      "note": "01019784625"
    },
    {
      "name": "آخر بوست",
      "note": "28/07/2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/101300279649609"
    }
  ],
  "courses": [
    {
      "name": "علوم",
      "facts": [
        "المادة: علوم",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
      ]
    },
    {
      "name": "Science",
      "facts": [
        "المادة: Science",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
      ]
    },
    {
      "name": "رياضيات",
      "facts": [
        "المادة: رياضيات",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
      ]
    },
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
      ]
    },
    {
      "name": "ابتدائي",
      "facts": [
        "المادة: ابتدائي",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
      ]
    },
    {
      "name": "إعدادي",
      "facts": [
        "المادة: إعدادي",
        "المكان: شارع محمد فريد/امام مدرسة الراهبات",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01019784625"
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
  "slug": "horus-academy-46",
  "short": "اكاديمية حورس",
  "sub": "أكاديمية — طهطا",
  "of": "اكاديمية حورس",
  "chips": [
    "علوم",
    "Science",
    "رياضيات",
    "إنجليزي",
    "ابتدائي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;600;700&display=swap');\nbody{font-family:'Reem Kufi',Cairo,sans-serif;background:#fdf6f3;color:#33211f}\n.nav{background:#d6342c;box-shadow:none}\n.logo{color:#fff;font-size:1.1rem}\n.logo small{color:#ffe0dc}\n.nav a{color:#ffe0dc;font-size:.85rem}\n.hero{background:#fff;padding:22px 18px 26px;text-align:start;border-bottom:6px solid #d6342c}\n.hero .lg{width:96px;border-radius:20px;background:#fff;padding:6px;border:2px solid #ffd9d5;float:inline-start;margin:0 0 8px 12px}\n.hero p{color:#5b403d;font-size:.93rem;overflow:hidden}\n.hero .btn{background:#d6342c;color:#fff;border-radius:10px}\n.hero .btn.o{border:2px solid #2f9e5f;color:#2f9e5f;background:#fff;border-radius:10px}\n.chips{justify-content:flex-start}\n.chips span{border:2px solid #ffd9d5;color:#d6342c;background:#fff;border-radius:8px;font-size:.78rem}\nh2.s{border:0;padding:0;color:#d6342c;font-size:1.1rem;display:flex;align-items:center;gap:8px}\nh2.s:after{content:\"\";flex:1;height:2px;background:#ffd9d5}\n.pc{background:#fff;color:#33211f;border-radius:14px;box-shadow:0 6px 18px #d6342c10;padding:0 0 16px;overflow:hidden}\n.pc:before{content:\"\";display:block;height:6px;background:#2f9e5f;margin-bottom:14px}\n.pc h3{color:#d6342c;font-size:1.15rem;padding:0 16px}\n.pc .tg{color:#2f9e5f;font-weight:700;padding:0 16px}\n.pc summary{background:#fdeeea;color:#d6342c;margin:0 16px}\n.pc ul{padding-inline:32px 16px}\n.pc img{display:none}\n.pt{background:#fff;border-radius:12px;box-shadow:0 4px 12px #d6342c0d}\n.pt b{color:#d6342c}\n.contact{background:#d6342c;border-radius:14px}\n.bar{background:#fff;box-shadow:0 -4px 16px #d6342c1a}\n.bar .c{background:#d6342c;color:#fff}\n.bar .a{background:#2f9e5f;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#ct{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لاكاديمية حورس - Horus Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
