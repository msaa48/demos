// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أبسطهالك في الأحياء - د/ محمد شحاته",
  "kind": "مدرس",
  "about": "أبسطهالك في الأحياء - د/ محمد شحاته — مدرس في سوهاج (مدينة). الكورسات والمواد: أحياء — ثانوي.",
  "phone": "01099600574",
  "whatsapp": "201099600574",
  "address": "سوهاج (مدينة)",
  "facebook": "facebook.com/109464808081738",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01099600574",
    "آخر بوست على الصفحة: 1 يونيو 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مدرس"
    },
    {
      "name": "العنوان",
      "note": "سوهاج (مدينة)"
    },
    {
      "name": "التليفون",
      "note": "01099600574"
    },
    {
      "name": "آخر بوست",
      "note": "1 يونيو 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/109464808081738"
    }
  ],
  "courses": [
    {
      "name": "أحياء",
      "facts": [
        "المادة: أحياء",
        "المكان: سوهاج (مدينة)",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01099600574"
      ]
    },
    {
      "name": "ثانوي",
      "facts": [
        "المادة: ثانوي",
        "المكان: سوهاج (مدينة)",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01099600574"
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
  "slug": "edu-144",
  "short": "أبسطهالك في الأحياء",
  "sub": "مدرس — سوهاج (مدينة)",
  "of": "أبسطهالك في الأحياء",
  "chips": [
    "أحياء",
    "ثانوي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;600;700&display=swap');\nbody{font-family:'Reem Kufi',Cairo,sans-serif;background:#fdf6f3;color:#33211f}\n.nav{background:#d6342c;box-shadow:none}\n.logo{color:#fff;font-size:1.1rem}\n.logo small{color:#ffe0dc}\n.nav a{color:#ffe0dc;font-size:.85rem}\n.hero{background:#fff;padding:22px 18px 26px;text-align:start;border-bottom:6px solid #d6342c}\n.hero .lg{width:96px;border-radius:20px;background:#fff;padding:6px;border:2px solid #ffd9d5;float:inline-start;margin:0 0 8px 12px}\n.hero p{color:#5b403d;font-size:.93rem;overflow:hidden}\n.hero .btn{background:#d6342c;color:#fff;border-radius:10px}\n.hero .btn.o{border:2px solid #2f9e5f;color:#2f9e5f;background:#fff;border-radius:10px}\n.chips{justify-content:flex-start}\n.chips span{border:2px solid #ffd9d5;color:#d6342c;background:#fff;border-radius:8px;font-size:.78rem}\nh2.s{border:0;padding:0;color:#d6342c;font-size:1.1rem;display:flex;align-items:center;gap:8px}\nh2.s:after{content:\"\";flex:1;height:2px;background:#ffd9d5}\n.pc{background:#fff;color:#33211f;border-radius:14px;box-shadow:0 6px 18px #d6342c10;padding:0 0 16px;overflow:hidden}\n.pc:before{content:\"\";display:block;height:6px;background:#2f9e5f;margin-bottom:14px}\n.pc h3{color:#d6342c;font-size:1.15rem;padding:0 16px}\n.pc .tg{color:#2f9e5f;font-weight:700;padding:0 16px}\n.pc summary{background:#fdeeea;color:#d6342c;margin:0 16px}\n.pc ul{padding-inline:32px 16px}\n.pc img{display:none}\n.pt{background:#fff;border-radius:12px;box-shadow:0 4px 12px #d6342c0d}\n.pt b{color:#d6342c}\n.contact{background:#d6342c;border-radius:14px}\n.bar{background:#fff;box-shadow:0 -4px 16px #d6342c1a}\n.bar .c{background:#d6342c;color:#fff}\n.bar .a{background:#2f9e5f;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#ct{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأبسطهالك في الأحياء - د/ محمد شحاته ولا معتمد منه.\";font-size:.82rem}\n"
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
