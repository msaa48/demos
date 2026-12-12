// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "مركز وحضانة We Can",
  "kind": "حضانة ومركز تعليمي",
  "about": "مركز وحضانة We Can في طما، تأسيس عربي وإنجليزي وماث، وأنشطة أطفال، لمرحلة KG والابتدائي.",
  "phone": "01064343730",
  "whatsapp": "201064343730",
  "address": "طما، ساحل طما، عمارة الحاج حمام إسماعيل",
  "facebook": "facebook.com/791060867703389",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز",
    "آخر بوست على الصفحة: 9 أكتوبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "حضانة ومركز تعليمي"
    },
    {
      "name": "المرحلة",
      "note": "KG وابتدائي"
    },
    {
      "name": "العنوان",
      "note": "طما، ساحل طما، عمارة الحاج حمام إسماعيل"
    },
    {
      "name": "التليفون",
      "note": "01064343730"
    }
  ],
  "courses": [
    {
      "name": "تأسيس عربي",
      "tagline": "KG وابتدائي",
      "facts": [
        "المادة: تأسيس عربي",
        "المرحلة: KG وابتدائي",
        "المكان: طما، ساحل طما، عمارة الحاج حمام إسماعيل",
        "الأسعار والمواعيد: مش منشورة — اسأل المركز على 01064343730"
      ]
    },
    {
      "name": "تأسيس إنجليزي",
      "tagline": "KG وابتدائي",
      "facts": [
        "المادة: تأسيس إنجليزي",
        "المرحلة: KG وابتدائي",
        "المكان: طما، ساحل طما، عمارة الحاج حمام إسماعيل",
        "الأسعار والمواعيد: مش منشورة — اسأل المركز على 01064343730"
      ]
    },
    {
      "name": "ماث",
      "tagline": "KG وابتدائي",
      "facts": [
        "المادة: ماث",
        "المرحلة: KG وابتدائي",
        "المكان: طما، ساحل طما، عمارة الحاج حمام إسماعيل",
        "الأسعار والمواعيد: مش منشورة — اسأل المركز على 01064343730"
      ]
    },
    {
      "name": "أنشطة أطفال",
      "facts": [
        "المحتوى: أنشطة أطفال",
        "المرحلة: KG وابتدائي",
        "المكان: طما، ساحل طما، عمارة الحاج حمام إسماعيل",
        "الأسعار والمواعيد: مش منشورة — اسأل المركز على 01064343730"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "slug": "wecan",
  "short": "We Can",
  "sub": "حضانة ومركز تعليمي — طما",
  "chips": [
    "KG",
    "ابتدائي",
    "عربي",
    "إنجليزي",
    "ماث"
  ],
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
  "of": "المركز",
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
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "keepWm": false,
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@400;600;700&display=swap');\nbody{font-family:'Reem Kufi',Cairo,sans-serif;background:#fdf6f3;color:#33211f}\n.nav{background:#d6342c;box-shadow:none}\n.logo{color:#fff;font-size:1.1rem}\n.logo small{color:#ffe0dc}\n.nav a{color:#ffe0dc;font-size:.85rem}\n.hero{background:#fff;padding:22px 18px 26px;text-align:start;border-bottom:6px solid #d6342c}\n.hero .lg{width:96px;border-radius:20px;background:#fff;padding:6px;border:2px solid #ffd9d5;float:inline-start;margin:0 0 8px 12px}\n.hero p{color:#5b403d;font-size:.93rem;overflow:hidden}\n.hero .btn{background:#d6342c;color:#fff;border-radius:10px}\n.hero .btn.o{border:2px solid #2f9e5f;color:#2f9e5f;background:#fff;border-radius:10px}\n.chips{justify-content:flex-start}\n.chips span{border:2px solid #ffd9d5;color:#d6342c;background:#fff;border-radius:8px;font-size:.78rem}\nh2.s{border:0;padding:0;color:#d6342c;font-size:1.1rem;display:flex;align-items:center;gap:8px}\nh2.s:after{content:\"\";flex:1;height:2px;background:#ffd9d5}\n.pc{background:#fff;color:#33211f;border-radius:14px;box-shadow:0 6px 18px #d6342c10;padding:0 0 16px;overflow:hidden}\n.pc:before{content:\"\";display:block;height:6px;background:#2f9e5f;margin-bottom:14px}\n.pc h3{color:#d6342c;font-size:1.15rem;padding:0 16px}\n.pc .tg{color:#2f9e5f;font-weight:700;padding:0 16px}\n.pc summary{background:#fdeeea;color:#d6342c;margin:0 16px}\n.pc ul{padding-inline:32px 16px}\n.pc img{display:none}\n.pt{background:#fff;border-radius:12px;box-shadow:0 4px 12px #d6342c0d}\n.pt b{color:#d6342c}\n.contact{background:#d6342c;border-radius:14px}\n.bar{background:#fff;box-shadow:0 -4px 16px #d6342c1a}\n.bar .c{background:#d6342c;color:#fff}\n.bar .a{background:#2f9e5f;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#ct{order:5}main>h2.s:not(#pj0){order:6}#sx0{order:7}#pk{order:9}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لمركز وحضانة We Can ولا معتمد منه.\";font-size:.82rem}\n"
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
