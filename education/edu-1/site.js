// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية جروتيك للتدريب والتطوير",
  "kind": "أكاديمية تدريب",
  "about": "أكاديمية جروتيك للتدريب والتطوير — أكاديمية تدريب في الزهراء، 3 ش نور الإسلام متفرع من ش الزهراء. الكورسات والمواد: لغات أجنبية، هندسة مساحية، دورات تدريب وتطوير.",
  "phone": "01212367609",
  "whatsapp": "201212367609",
  "address": "3 شارع نور الإسلام متفرع من شارع الزهراء",
  "facebook": "facebook.com/102540151741627",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01212367609",
    "آخر بوست على الصفحة: 6 أغسطس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية تدريب"
    },
    {
      "name": "العنوان",
      "note": "3 شارع نور الإسلام متفرع من شارع الزهراء"
    },
    {
      "name": "التليفون",
      "note": "01212367609"
    },
    {
      "name": "آخر بوست",
      "note": "6 أغسطس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/102540151741627"
    }
  ],
  "courses": [
    {
      "name": "لغات أجنبية",
      "facts": [
        "المادة: لغات أجنبية",
        "المكان: 3 شارع نور الإسلام متفرع من شارع الزهراء",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01212367609"
      ]
    },
    {
      "name": "هندسة مساحية",
      "facts": [
        "المادة: هندسة مساحية",
        "المكان: 3 شارع نور الإسلام متفرع من شارع الزهراء",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01212367609"
      ]
    },
    {
      "name": "دورات تدريب وتطوير",
      "facts": [
        "المادة: دورات تدريب وتطوير",
        "المكان: 3 شارع نور الإسلام متفرع من شارع الزهراء",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01212367609"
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
  "slug": "edu-1",
  "short": "أكاديمية جروتيك للتدريب",
  "sub": "أكاديمية تدريب — الزهراء، 3 ش نور الإسلام متفرع من ش الزهراء",
  "of": "أكاديمية جروتيك للتدريب",
  "chips": [
    "لغات أجنبية",
    "هندسة مساحية",
    "دورات تدريب وتطوير"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap');\nbody{font-family:Almarai,Cairo,sans-serif;background:#faf8f3;color:#22314d}\n.nav{background:#faf8f3;border-bottom:1px solid #e8e0cc;box-shadow:none}\n.logo{color:#12356b}\n.logo small{color:#8a7a55}\n.nav a{color:#12356b;font-size:.85rem}\n.hero{background:#fffdf8;color:#12356b;padding:32px 18px 26px;text-align:center;border-bottom:1px solid #eee6d2}\n.hero .lg{width:148px;border-radius:6px;background:#fff;padding:12px;border:1px solid #e2d7bd;box-shadow:0 0 0 5px #fffdf8,0 0 0 6px #c8a24a66;margin-bottom:14px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#12356b;color:#12356b}\n.hero p{color:#3c4a63}\n.chips span{border-radius:4px;border-color:#c8a24a;color:#12356b;background:#fff}\n.btn{background:#c8a24a;color:#3a2c05;border-radius:4px}\n.btn.o{border-color:#12356b;color:#12356b;border-radius:4px}\nh2.s{border-inline-start:0;border-bottom:2px solid #c8a24a;padding:0 0 6px;color:#12356b;font-size:1.1rem}\n.pc{background:#fff;color:#22314d;border-radius:8px;border:1px solid #e6dcc4;box-shadow:0 6px 18px #12356b0a;padding:18px}\n.pc h3{color:#12356b;font-size:1.2rem}\n.pc .tg{color:#6b6a5a}\n.pc summary{background:#12356b;color:#fff;border-radius:4px}\n.pc img{display:none}\n.pt{border:1px solid #e6dcc4;border-radius:8px;box-shadow:none}\n.contact{background:#12356b;border-radius:8px;border:2px solid #c8a24a}\n.bar{background:#12356b}\n.bar .a{background:#c8a24a;color:#3a2c05}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}#sx0{order:4}main>h2.s:not(#pj0){order:3}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية جروتيك للتدريب والتطوير ولا معتمد منه.\";font-size:.82rem}\n"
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
