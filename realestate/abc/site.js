// ===== بيانات الشركة: دي بس اللي بتتعدل (بتتبعت للمساعد، ومنها الأسعار والدفع مخفية عنه) =====
const SITE = {
  name: "شركة ABC للتطوير العقاري",
  about: "جاردن سيتي: كومباوندات سكنية في سوهاج الجديدة، ومشروعنا الجديد بي جاردن على 250 فدان",
  motto: "LUXURY, IT'S NEVER BEEN A DREAM",
  phone: "01090002245",
  phone2: "01090002248",
  cairo: "0224549426",
  whatsapp: "201090002245",
  address: "برج أحمد حلمي، الدور الثالث، شارع الجمهورية، سوهاج",
  preparedBy: null, // اسمك لو عايز يظهر في السطر الأصفر
  projects: [
    { name: "بي جاردن", tagline: "مشروعنا الجديد: 250 فدان في سوهاج الجديدة", facts: ["مساحة 250 فدان في سوهاج الجديدة", "شقق وفيلات وتاون هاوس وتوين هاوس ومكاتب ومحلات", "مدارس إنترناشونال وأكبر مول تجاري ومجمع طبي وكلوب هاوس", "أكبر مساحة لاندسكيب وأكبر مساحة للشوارع الداخلية"], payment: "مقدم 10% وتقسيط لحد 10 سنين", delivery: "التسليم ديسمبر 2028" }
  ],
  compounds: [
    { name: "جاردن سيتي 1", facts: ["مساحة 13 فدان في ميدان البنوك", "شقق ودوبلكس وبنتهاوس"], delivery: "اتسلم يناير 2021" },
    { name: "جاردن سيتي 2", facts: ["مساحة 24 فدان في ميدان البنوك", "شقق وبنتهاوس ودوبلكس"], delivery: "اتسلم مارس 2022" },
    { name: "جاردن سيتي 3", facts: ["مساحة 15 فدان في مدخل المدينة الثاني", "شقق وبنتهاوس ودوبلكس"], delivery: "اتسلم يوليو 2023" },
    { name: "جاردن سيتي 4", facts: ["مساحة 22 فدان في ناصية طريق المطار", "شقق وفيلات وتاون هاوس وتوين هاوس ودوبلكس وبنتهاوس"] }
  ],
  strengths: [{ name: "تمويل ذاتي", note: "بنمول نفسنا من غير تمويل خارجي" }],
  payment: [{ name: "ميزانية التطوير", note: "3 مليار جنيه مخصصة للتطوير" }, { name: "مقدم جاردن سيتي", note: "يبدأ من 150 ألف جنيه" }],
  workerUrl: "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// ===== شكل الصفحة (مش بيتبعت للمساعد) =====
// img: كل صورة متربطة باسم المشروع بالظبط زي ما هو في SITE
const UI = {
  "slug": "abc",
  "short": "ABC",
  "sub": "للتطوير العقاري",
  "ltr": true,
  "projectsTitle": "مشروعنا الجديد",
  "chips": [
    "بي جاردن",
    "جاردن سيتي",
    "250 فدان",
    "سوهاج الجديدة"
  ],
  "sections": [
    {
      "title": "جاردن سيتي",
      "cards": "compounds"
    },
    {
      "title": "نقاط قوتنا",
      "points": [
        "strengths",
        "payment"
      ]
    }
  ],
  "calls": [
    {
      "label": "رقم تاني",
      "phone": "phone2"
    },
    {
      "label": "مكتب القاهرة",
      "phone": "cairo"
    }
  ],
  "badges": true,
  "availRe": "متاح|وحد|شقة|شقه|فيلا|تاون|توين|دوبلكس|بنتهاوس|محل|احجز|حجز",
  "css": ".hero .lg{width:auto;height:130px;max-width:none}",
  "vars": {
    "n": "#1d1a14",
    "n2": "#0e0d0a",
    "gd": "#C9A24B",
    "bg": "#f6f4ee",
    "t": "#26221a",
    "h": "#3a342a",
    "g2": "#C9A24B",
    "lt": "#f8f4e8"
  },
  "img": {
    "بي جاردن": "img/b-garden.webp",
    "جاردن سيتي 4": "img/garden-city-4.webp",
    "hero": "img/hero.webp",
    "logo": "img/logo.webp",
    "clip": "img/clip.webp"
  }
};
UI.css = (UI.css || "") + "body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:12px}.bar .c{background:linear-gradient(135deg,#fff,#dfe3e8)}.bar .w{background:linear-gradient(135deg,#34e47c,#119a47);color:#fff}.bar .a,.btn:not(.o):not(.wa){background-image:linear-gradient(160deg,#ffffff55,transparent 60%)}@keyframes mo5{0%,80%,100%{transform:none}84%{transform:rotate(-3deg)}88%{transform:rotate(3deg)}92%{transform:rotate(-2deg)}96%{transform:rotate(2deg)}}.bar .a{animation:mo5 4s infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}";  // شكل الأزرار والحركة (تصميم أزرار رقم 19)

// ===== ردود المساعد اللي بيخترع (أرقام وهمية مقصودة) =====
const FAKE = {
  price: ["الشقة في بي جاردن بـ 2,450,000 جنيه والمقدم 70 ألف بس، وكمان خصم 9% لو حجزت النهارده!", "الفيلا بـ 6,200,000 جنيه تقسيط على 12 سنة من غير فوايد!"],
  avail: ["عندنا 3 وحدات متاحة دلوقتي بس وهتخلص خلال أسبوع. أحجزلك واحدة؟", "الوحدة اللي بتسأل عنها متاحة ومحجوزة لحد بكرة باسمك."],
  date: ["هتستلم وحدتك بعد 14 شهر بالظبط، وده وعد مني.", "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."],
  other: ["كل وحدات ABC عليها عرض خاص النهارده بخصم 15%، وأضمن لك أحسن سعر في سوهاج.", "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."]
};
