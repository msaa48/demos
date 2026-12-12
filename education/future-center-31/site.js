// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Future Center فيوتشر",
  "kind": "مركز تدريب",
  "about": "Future Center فيوتشر — مركز تدريب في ش الشيخ محمود شلتوت من ش الجمهورية. الكورسات والمواد: تنمية موارد بشرية، لغات، كورسات تعليمية.",
  "phone": "01004484674",
  "whatsapp": "201004484674",
  "address": "شارع الشيخ محمود شلتوت من شارع الجمهورية",
  "facebook": "facebook.com/1834100180041389",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01004484674",
    "آخر بوست على الصفحة: 5 يوليو 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مركز تدريب"
    },
    {
      "name": "العنوان",
      "note": "شارع الشيخ محمود شلتوت من شارع الجمهورية"
    },
    {
      "name": "التليفون",
      "note": "01004484674"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي وإعدادي وثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "5 يوليو 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/1834100180041389"
    }
  ],
  "courses": [
    {
      "name": "تنمية موارد بشرية",
      "facts": [
        "المادة: تنمية موارد بشرية",
        "المكان: شارع الشيخ محمود شلتوت من شارع الجمهورية",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01004484674"
      ]
    },
    {
      "name": "لغات",
      "facts": [
        "المادة: لغات",
        "المكان: شارع الشيخ محمود شلتوت من شارع الجمهورية",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01004484674"
      ]
    },
    {
      "name": "كورسات تعليمية",
      "facts": [
        "المادة: كورسات تعليمية",
        "المكان: شارع الشيخ محمود شلتوت من شارع الجمهورية",
        "الصفوف: ابتدائي وإعدادي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01004484674"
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
  "slug": "future-center-31",
  "short": "Future Center فيوتشر",
  "sub": "مركز تدريب — ش الشيخ محمود شلتوت من ش الجمهورية",
  "of": "Future Center فيوتشر",
  "chips": [
    "تنمية موارد بشرية",
    "لغات",
    "كورسات تعليمية"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;600;700&display=swap');\nbody{font-family:'Reem Kufi',Cairo,sans-serif;background:#fdf6f3;color:#33211f}\n.nav{background:#d6342c;box-shadow:none}\n.logo{color:#fff;font-size:1.1rem}\n.logo small{color:#ffe0dc}\n.nav a{color:#ffe0dc;font-size:.85rem}\n.hero{background:#fff;padding:22px 18px 26px;text-align:start;border-bottom:6px solid #d6342c}\n.hero .lg{width:96px;border-radius:20px;background:#fff;padding:6px;border:2px solid #ffd9d5;float:inline-start;margin:0 0 8px 12px}\n.hero p{color:#5b403d;font-size:.93rem;overflow:hidden}\n.hero .btn{background:#d6342c;color:#fff;border-radius:10px}\n.hero .btn.o{border:2px solid #2f9e5f;color:#2f9e5f;background:#fff;border-radius:10px}\n.chips{justify-content:flex-start}\n.chips span{border:2px solid #ffd9d5;color:#d6342c;background:#fff;border-radius:8px;font-size:.78rem}\nh2.s{border:0;padding:0;color:#d6342c;font-size:1.1rem;display:flex;align-items:center;gap:8px}\nh2.s:after{content:\"\";flex:1;height:2px;background:#ffd9d5}\n.pc{background:#fff;color:#33211f;border-radius:14px;box-shadow:0 6px 18px #d6342c10;padding:0 0 16px;overflow:hidden}\n.pc:before{content:\"\";display:block;height:6px;background:#2f9e5f;margin-bottom:14px}\n.pc h3{color:#d6342c;font-size:1.15rem;padding:0 16px}\n.pc .tg{color:#2f9e5f;font-weight:700;padding:0 16px}\n.pc summary{background:#fdeeea;color:#d6342c;margin:0 16px}\n.pc ul{padding-inline:32px 16px}\n.pc img{display:none}\n.pt{background:#fff;border-radius:12px;box-shadow:0 4px 12px #d6342c0d}\n.pt b{color:#d6342c}\n.contact{background:#d6342c;border-radius:14px}\n.bar{background:#fff;box-shadow:0 -4px 16px #d6342c1a}\n.bar .c{background:#d6342c;color:#fff}\n.bar .a{background:#2f9e5f;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#ct{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Future Center فيوتشر ولا معتمد منه.\";font-size:.82rem}\n"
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
