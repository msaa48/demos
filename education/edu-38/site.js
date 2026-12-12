// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "ستارت للتدريب المهني والتكنولوجي",
  "kind": "أكاديمية تدريب",
  "about": "ستارت للتدريب المهني والتكنولوجي — أكاديمية تدريب في شارع سيتي أمام مسجد ضيف الله بجوار تاي هاوس. الكورسات والمواد: تمريض وأقسام مهنية بشهادات معتمدة من جامعات حكومية.",
  "phone": "01117118416",
  "whatsapp": "201117118416",
  "address": "شارع سيتي أمام مسجد ضيف الله بجوار تاي هاوس",
  "facebook": "facebook.com/113589668486554",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01117118416",
    "آخر بوست على الصفحة: 29 أكتوبر 2023"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية تدريب"
    },
    {
      "name": "العنوان",
      "note": "شارع سيتي أمام مسجد ضيف الله بجوار تاي هاوس"
    },
    {
      "name": "التليفون",
      "note": "01117118416"
    },
    {
      "name": "آخر بوست",
      "note": "29 أكتوبر 2023"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/113589668486554"
    }
  ],
  "courses": [
    {
      "name": "تمريض وأقسام مهنية بشهادات معتمدة من جامعات حكومية",
      "facts": [
        "المادة: تمريض وأقسام مهنية بشهادات معتمدة من جامعات حكومية",
        "المكان: شارع سيتي أمام مسجد ضيف الله بجوار تاي هاوس",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01117118416"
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
  "slug": "edu-38",
  "short": "ستارت للتدريب المهني",
  "sub": "أكاديمية تدريب — شارع سيتي أمام مسجد ضيف الله بجوار تاي هاوس",
  "of": "ستارت للتدريب المهني",
  "chips": [
    "تمريض وأقسام مهنية ب"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Almarai:wght@400;700;800&display=swap');\nbody{font-family:Almarai,Cairo,sans-serif;background:#faf8f3;color:#22314d}\n.nav{background:#faf8f3;border-bottom:1px solid #e8e0cc;box-shadow:none}\n.logo{color:#12356b}\n.logo small{color:#8a7a55}\n.nav a{color:#12356b;font-size:.85rem}\n.hero{background:#fffdf8;color:#12356b;padding:32px 18px 26px;text-align:center;border-bottom:1px solid #eee6d2}\n.hero .lg{width:148px;border-radius:6px;background:#fff;padding:12px;border:1px solid #e2d7bd;box-shadow:0 0 0 5px #fffdf8,0 0 0 6px #c8a24a66;margin-bottom:14px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#12356b;color:#12356b}\n.hero p{color:#3c4a63}\n.chips span{border-radius:4px;border-color:#c8a24a;color:#12356b;background:#fff}\n.btn{background:#c8a24a;color:#3a2c05;border-radius:4px}\n.btn.o{border-color:#12356b;color:#12356b;border-radius:4px}\nh2.s{border-inline-start:0;border-bottom:2px solid #c8a24a;padding:0 0 6px;color:#12356b;font-size:1.1rem}\n.pc{background:#fff;color:#22314d;border-radius:8px;border:1px solid #e6dcc4;box-shadow:0 6px 18px #12356b0a;padding:18px}\n.pc h3{color:#12356b;font-size:1.2rem}\n.pc .tg{color:#6b6a5a}\n.pc summary{background:#12356b;color:#fff;border-radius:4px}\n.pc img{display:none}\n.pt{border:1px solid #e6dcc4;border-radius:8px;box-shadow:none}\n.contact{background:#12356b;border-radius:8px;border:2px solid #c8a24a}\n.bar{background:#12356b}\n.bar .a{background:#c8a24a;color:#3a2c05}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}#sx0{order:4}main>h2.s:not(#pj0){order:3}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لستارت للتدريب المهني والتكنولوجي ولا معتمد منه.\";font-size:.82rem}\n"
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
