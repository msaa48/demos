// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Avatar Center",
  "kind": "سنتر دروس",
  "about": "Avatar Center — سنتر دروس في سيتي. الكورسات والمواد: إنجليزي، أحياء وعلوم متكاملة، فيزياء.",
  "phone": "01080768544",
  "whatsapp": "201080768544",
  "address": "سيتي، شارع برج الحمام، أول شارع بعد سوبر ماركت مكة",
  "facebook": "facebook.com/978039288732063",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01080768544",
    "آخر بوست على الصفحة: 2 نوفمبر 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر دروس"
    },
    {
      "name": "العنوان",
      "note": "سيتي، شارع برج الحمام، أول شارع بعد سوبر ماركت مكة"
    },
    {
      "name": "التليفون",
      "note": "01080768544"
    },
    {
      "name": "الصفوف",
      "note": "تانية وتالتة ثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "2 نوفمبر 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/978039288732063"
    }
  ],
  "courses": [
    {
      "name": "إنجليزي",
      "facts": [
        "المادة: إنجليزي",
        "المكان: سيتي، شارع برج الحمام، أول شارع بعد سوبر ماركت مكة",
        "الصفوف: تانية وتالتة ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080768544"
      ]
    },
    {
      "name": "أحياء وعلوم متكاملة",
      "facts": [
        "المادة: أحياء وعلوم متكاملة",
        "المكان: سيتي، شارع برج الحمام، أول شارع بعد سوبر ماركت مكة",
        "الصفوف: تانية وتالتة ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080768544"
      ]
    },
    {
      "name": "فيزياء",
      "facts": [
        "المادة: فيزياء",
        "المكان: سيتي، شارع برج الحمام، أول شارع بعد سوبر ماركت مكة",
        "الصفوف: تانية وتالتة ثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01080768544"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01080768544",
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
  "slug": "avatar-center-94",
  "short": "Avatar Center",
  "sub": "سنتر دروس — سيتي",
  "of": "Avatar Center",
  "chips": [
    "إنجليزي",
    "أحياء وعلوم متكاملة",
    "فيزياء"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap');\nbody{font-family:Rubik,Cairo,sans-serif;background:#f4f4f5;color:#1a1a1a}\n.nav{background:#111;border-bottom:3px solid #dd0000;box-shadow:none}\n.logo{color:#fff;font-size:1rem}\n.logo small{color:#ffce00}\n.nav a{color:#fff;border:1px solid #ffffff44;border-radius:6px;padding:2px 10px;font-size:.78rem}\n.hero{background:#0d0d0d;text-align:center;padding:28px 18px 30px}\n.hero .lg{width:106px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 3px #dd0000,0 0 0 7px #ffce00;margin-bottom:10px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#d8d8d8;font-size:.92rem}\n.hero .btn{background:#dd0000;color:#fff;border-radius:4px}\n.hero .btn.o{background:none;border-color:#ffce00;color:#ffce00;border-radius:4px}\n.chips span{border-radius:4px;border-color:#ffce0066;color:#ffce00;background:#ffce0011}\nh2.s{border:0;padding:0 0 6px;font-size:1rem;color:#111;border-bottom:3px solid #dd0000}\n.pc{background:#fff;color:#1a1a1a;border-radius:6px;border-inline-start:5px solid #111;box-shadow:0 1px 0 #ddd,0 6px 18px #00000010;padding:16px}\n.pc h3{color:#111;font-size:1.1rem}\n.pc .tg{color:#555;font-weight:600}\n.pc summary{background:#111;color:#ffce00;border-radius:4px}\n.pc img{display:none}\n.pick{border-radius:6px}\n.contact{background:#111;border-radius:6px;border-top:4px solid #dd0000}\n.bar{background:#111}\n.bar .a{background:#dd0000;color:#fff}\n.bar .c{background:#fff;color:#111}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2#pj0{order:4}#pj{order:5}#pk{order:2}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Avatar Center ولا معتمد منه.\";font-size:.82rem}\n"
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
