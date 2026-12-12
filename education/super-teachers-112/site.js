// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Super Teachers",
  "kind": "سنتر دروس",
  "about": "Super Teachers — سنتر دروس في سوهاج. الكورسات والمواد: فيزياء وكل المواد.",
  "phone": "01029229271",
  "whatsapp": "201029229271",
  "address": "سوهاج",
  "facebook": "facebook.com/372501733307344",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01029229271",
    "آخر بوست على الصفحة: 19 يونيو 2023"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "سنتر دروس"
    },
    {
      "name": "العنوان",
      "note": "سوهاج"
    },
    {
      "name": "التليفون",
      "note": "01029229271"
    },
    {
      "name": "الصفوف",
      "note": "كل المراحل"
    },
    {
      "name": "آخر بوست",
      "note": "19 يونيو 2023"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/372501733307344"
    }
  ],
  "courses": [
    {
      "name": "فيزياء وكل المواد",
      "facts": [
        "المادة: فيزياء وكل المواد",
        "المكان: سوهاج",
        "الصفوف: كل المراحل",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01029229271"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01029229271",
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
  "slug": "super-teachers-112",
  "short": "Super Teachers",
  "sub": "سنتر دروس — سوهاج",
  "of": "Super Teachers",
  "chips": [
    "فيزياء وكل المواد"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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"
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Rubik:wght@400;600;800&display=swap');\nbody{font-family:Rubik,Cairo,sans-serif;background:#f4f4f5;color:#1a1a1a}\n.nav{background:#111;border-bottom:3px solid #dd0000;box-shadow:none}\n.logo{color:#fff;font-size:1rem}\n.logo small{color:#ffce00}\n.nav a{color:#fff;border:1px solid #ffffff44;border-radius:6px;padding:2px 10px;font-size:.78rem}\n.hero{background:#0d0d0d;text-align:center;padding:28px 18px 30px}\n.hero .lg{width:106px;border-radius:50%;background:#fff;padding:6px;box-shadow:0 0 0 3px #dd0000,0 0 0 7px #ffce00;margin-bottom:10px}\n.hero .wm{font-size:1.9rem;background:none;-webkit-text-fill-color:#fff;color:#fff}\n.hero p{color:#d8d8d8;font-size:.92rem}\n.hero .btn{background:#dd0000;color:#fff;border-radius:4px}\n.hero .btn.o{background:none;border-color:#ffce00;color:#ffce00;border-radius:4px}\n.chips span{border-radius:4px;border-color:#ffce0066;color:#ffce00;background:#ffce0011}\nh2.s{border:0;padding:0 0 6px;font-size:1rem;color:#111;border-bottom:3px solid #dd0000}\n.pc{background:#fff;color:#1a1a1a;border-radius:6px;border-inline-start:5px solid #111;box-shadow:0 1px 0 #ddd,0 6px 18px #00000010;padding:16px}\n.pc h3{color:#111;font-size:1.1rem}\n.pc .tg{color:#555;font-weight:600}\n.pc summary{background:#111;color:#ffce00;border-radius:4px}\n.pc img{display:none}\n.pick{border-radius:6px}\n.contact{background:#111;border-radius:6px;border-top:4px solid #dd0000}\n.bar{background:#111}\n.bar .a{background:#dd0000;color:#fff}\n.bar .c{background:#fff;color:#111}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\nmain>h2#pj0{order:4}#pj{order:5}#pk{order:2}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Super Teachers ولا معتمد منه.\";font-size:.82rem}\n"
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
