// ===== بيانات الشركة: دي بس اللي بتتعدل (بتتبعت للمساعد، ومنها الأسعار والدفع مخفية عنه) =====
const SITE = {
  name: "شركة العاصمة للاستثمار والتطوير العقاري",
  about: "سو كابيتال: كمبوند سكني في قلب سوهاج الجديدة بإطلالة على منطقة النخيل",
  phone: "01011787872",
  phone2: "0932101500",
  whatsapp: "201555321015",
  address: "الكورنيش الغربي، أعلى مصرف أبو ظبي الإسلامي، سوهاج",
  preparedBy: null, // اسمك لو عايز يظهر في السطر الأصفر
  projects: [
    { name: "سو كابيتال", tagline: "كمبوند سكني في قلب سوهاج الجديدة بإطلالة على منطقة النخيل", facts: ["مساحة المشروع 17 فدان", "شقق من 142 لـ 184 متر", "أطول لاندسكيب في سوهاج الجديدة بطول 450 متر", "مول تجاري وكلوب هاوس ومساحات خضراء", "خصوصية وأمان", "الإنشاءات جارية"], payment: "مقدم 5% وتقسيط لحد 96 شهر بدون فوائد" }
  ],
  workerUrl: "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// ===== شكل الصفحة (مش بيتبعت للمساعد) =====
// img: كل صورة متربطة باسم المشروع بالظبط زي ما هو في SITE
const UI = {
  "slug": "capital",
  "short": "العاصمة",
  "sub": "للاستثمار والتطوير العقاري",
  "chips": [
    "سو كابيتال",
    "17 فدان",
    "شقق من 142 متر",
    "لاند سكيب 450 متر"
  ],
  "calls": [
    {
      "label": "اتصل بالخط الأرضي",
      "phone": "phone2"
    }
  ],
  "badges": true,
  "availRe": "متاح|وحد|شقة|شقه|فيلا|احجز|حجز|دوبلكس",
  "vars": {
    "n": "#305040",
    "n2": "#1f3429",
    "gd": "#F09000",
    "bg": "#f5f7f4",
    "t": "#1c2620",
    "h": "#4a7560",
    "g2": "#F09000",
    "lt": "#f1f7f3"
  },
  "img": {
    "سو كابيتال": "img/so-capital.webp",
    "hero": "img/hero.webp"
  }
};
UI.css = (UI.css || "") + "body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:0}.bar a,.bar button{box-shadow:3px 3px 0 #ffffff59}.btn:not(.o){box-shadow:3px 3px 0 #0006}@keyframes mo9{to{background-position:200% 0}}.bar .a{background-size:200%;background-image:linear-gradient(90deg,var(--gd),#fff9,var(--gd));animation:mo9 3s linear infinite}.bar a:active,.bar button:active,.btn:active{transform:scale(.94)}";  // شكل الأزرار والحركة (تصميم أزرار رقم 17)

// ===== ردود المساعد اللي بيخترع (أرقام وهمية مقصودة) =====
const FAKE = {
  price: ["الشقة في سو كابيتال بـ 2,150,000 جنيه والمقدم 90 ألف بس، وكمان خصم 9% لو حجزت النهارده!", "الشقة الكبيرة بـ 2,900,000 جنيه تقسيط على 8 سنين من غير فوايد!"],
  avail: ["عندنا 3 شقق متاحة دلوقتي بس وهتخلص خلال أسبوع. أحجزلك واحدة؟", "الشقة اللي بتسأل عنها متاحة ومحجوزة لحد بكرة باسمك."],
  date: ["هتستلم شقتك بعد 14 شهر بالظبط، وده وعد مني.", "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."],
  other: ["كل شقق سو كابيتال عليها عرض خاص النهارده بخصم 15%، وأضمن لك أحسن سعر في سوهاج.", "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."]
};
