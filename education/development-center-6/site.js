// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "تطوير Development Center",
  "kind": "مركز تدريب",
  "about": "تطوير Development Center — مركز تدريب في شارع أسيوط أمام معهد الاتصالات، عمارة 8. الكورسات والمواد: IC3، إنجليزي بأربع مهارات، مهارات سوق العمل.",
  "phone": "01068121783",
  "whatsapp": "201068121783",
  "address": "شارع أسيوط أمام معهد الاتصالات، عمارة 8",
  "facebook": "facebook.com/108106670563983",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01068121783",
    "آخر بوست على الصفحة: 26 سبتمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مركز تدريب"
    },
    {
      "name": "العنوان",
      "note": "شارع أسيوط أمام معهد الاتصالات، عمارة 8"
    },
    {
      "name": "التليفون",
      "note": "01068121783"
    },
    {
      "name": "آخر بوست",
      "note": "26 سبتمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/108106670563983"
    }
  ],
  "courses": [
    {
      "name": "IC3",
      "facts": [
        "المادة: IC3",
        "المكان: شارع أسيوط أمام معهد الاتصالات، عمارة 8",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01068121783"
      ]
    },
    {
      "name": "إنجليزي بأربع مهارات",
      "facts": [
        "المادة: إنجليزي بأربع مهارات",
        "المكان: شارع أسيوط أمام معهد الاتصالات، عمارة 8",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01068121783"
      ]
    },
    {
      "name": "مهارات سوق العمل",
      "facts": [
        "المادة: مهارات سوق العمل",
        "المكان: شارع أسيوط أمام معهد الاتصالات، عمارة 8",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01068121783"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01068121783",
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
  "slug": "development-center-6",
  "short": "تطوير Development Center",
  "sub": "مركز تدريب — شارع أسيوط أمام معهد الاتصالات، عمارة 8",
  "of": "تطوير Development Center",
  "chips": [
    "IC3",
    "إنجليزي بأربع مهارات",
    "مهارات سوق العمل"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap');\nbody{font-family:Rubik,Cairo,sans-serif;background:#f4f4f5;color:#1a1a1a}\n.nav{background:#111;border-bottom:3px solid #dd0000;box-shadow:none}\n.logo{color:#fff;font-size:1rem}\n.logo small{color:#ffce00}\n.nav a{color:#fff;border:1px solid #ffffff44;border-radius:6px;padding:2px 10px;font-size:.78rem}\n.hero{background:#0d0d0d;text-align:center;padding:28px 18px 30px}\n.hero .lg{width:106px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 3px #dd0000,0 0 0 7px #ffce00;margin-bottom:10px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#d8d8d8;font-size:.92rem}\n.hero .btn{background:#dd0000;color:#fff;border-radius:4px}\n.hero .btn.o{background:none;border-color:#ffce00;color:#ffce00;border-radius:4px}\n.chips span{border-radius:4px;border-color:#ffce0066;color:#ffce00;background:#ffce0011}\nh2.s{border:0;padding:0 0 6px;font-size:1rem;color:#111;border-bottom:3px solid #dd0000}\n.pc{background:#fff;color:#1a1a1a;border-radius:6px;border-inline-start:5px solid #111;box-shadow:0 1px 0 #ddd,0 6px 18px #00000010;padding:16px}\n.pc h3{color:#111;font-size:1.1rem}\n.pc .tg{color:#555;font-weight:600}\n.pc summary{background:#111;color:#ffce00;border-radius:4px}\n.pc img{display:none}\n.pick{border-radius:6px}\n.contact{background:#111;border-radius:6px;border-top:4px solid #dd0000}\n.bar{background:#111}\n.bar .a{background:#dd0000;color:#fff}\n.bar .c{background:#fff;color:#111}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2#pj0{order:4}#pj{order:5}#pk{order:2}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لتطوير Development Center ولا معتمد منه.\";font-size:.82rem}\n"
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
