// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "أكاديمية الغد للغات",
  "kind": "أكاديمية لغات",
  "about": "أكاديمية الغد للغات — أكاديمية لغات في المنشاة، شارع دودو خلف الري. الكورسات والمواد: إنجليزي للأطفال وامتحانات مستوى.",
  "phone": "01024172571",
  "whatsapp": "201024172571",
  "address": "المنشاة، شارع دودو خلف الري",
  "facebook": "facebook.com/109501747637822",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01024172571",
    "آخر بوست على الصفحة: 16 أكتوبر 2025"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية لغات"
    },
    {
      "name": "العنوان",
      "note": "المنشاة، شارع دودو خلف الري"
    },
    {
      "name": "التليفون",
      "note": "01024172571"
    },
    {
      "name": "آخر بوست",
      "note": "16 أكتوبر 2025"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/109501747637822"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي للأطفال وامتحانات مستوى",
      "facts": [
        "المادة: إنجليزي للأطفال وامتحانات مستوى",
        "المكان: المنشاة، شارع دودو خلف الري",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01024172571"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01024172571",
      "phone": "whatsapp"
    }
  ],
  "projectsTitle": "المواد",
  "pulseRe": "السنتر|واتساب|الريحان",
  "vars": {
    "n": "#5b2a86",
    "n2": "#35134f",
    "gd": "#f2a83b",
    "bg": "#fbf6ff",
    "t": "#2b1244",
    "h": "#8b5fbf",
    "g2": "#f2a83b",
    "lt": "#f6ecff"
  },
  "keepWm": true,
  "slug": "edu-32",
  "short": "أكاديمية الغد للغات",
  "sub": "أكاديمية لغات — المنشاة، شارع دودو خلف الري",
  "of": "أكاديمية الغد للغات",
  "chips": [
    "إنجليزي للأطفال وامت"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لأكاديمية الغد للغات ولا معتمد منه.\";font-size:.82rem}\n"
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
