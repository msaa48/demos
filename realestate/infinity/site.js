// ===== بيانات الشركة: دي بس اللي بتتعدل (بتتبعت للمساعد، ومنها الأسعار والدفع مخفية عنه) =====
const SITE = {
  name: "شركة انفينتى للاستثمار والتطوير العقاري",
  about: "وحدات تجارية وإدارية وطبية معروضة للبيع والإيجار في سوهاج الجديدة، والمساعد بيرد على أسئلة العميل عن الوحدات المعروضة",
  phone: "01288852532",
  whatsapp: "201288852532",
  address: "مدينة سوهاج الجديدة، هانا مول، خلف جهاز المدينة",
  preparedBy: null, // اسمك لو عايز يظهر في السطر الأصفر
  projects: [
    { name: "كاسل مول", tagline: "وحدات تجارية وطبية وإدارية في سوهاج الجديدة", facts: ["وحدات تجارية وطبية وإدارية بمساحات مختلفة", "في منطقة النوادي والجمعيات في سوهاج الجديدة"], payment: "صفر تحميل وتسهيلات في السداد" },
    { name: "جودلاين مول", tagline: "محلات ووحدات إدارية في قلب سوهاج الجديدة", facts: ["محلات تجارية للبيع والإيجار ووحدات إدارية", "خلف جهاز المدينة ومركز الشرطة وهانا مول، وخطوات من الداون تاون", "أمام حديقة شيخ العرب همام وأمام أكبر مجمع طبي في الصعيد"], payment: "بيع صافي غير شامل التحميلات", delivery: "استلام فوري" }
  ],
  workerUrl: "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// ===== شكل الصفحة (مش بيتبعت للمساعد) =====
// img: كل صورة متربطة باسم المشروع بالظبط زي ما هو في SITE
const UI = {
  "slug": "infinity",
  "short": "انفينتى",
  "sub": "وحدات تجارية معروضة للبيع",
  "chips": [
    "كاسل مول",
    "جودلاين مول",
    "وحدات تجارية",
    "سوهاج الجديدة"
  ],
  "calls": [],
  "badges": true,
  "availRe": "متاح|وحد|محل|محلات|شقة|شقه|احجز|حجز|إيجار|ايجار",
  "vars": {
    "n": "#2a261c",
    "n2": "#15130e",
    "gd": "#D8A848",
    "bg": "#f7f5ef",
    "t": "#26221a",
    "h": "#4d4533",
    "g2": "#D8A848",
    "lt": "#f8f4e8"
  },
  "img": {
    "كاسل مول": "img/infinity-castle-mall-1.jpg",
    "جودلاين مول": "img/goodline-mall.webp",
    "hero": "img/hero.webp"
  }
};
UI.css = (UI.css || "") + "body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:18px;letter-spacing:.02em}.bar a,.bar button{box-shadow:0 4px 0 #0004;margin-bottom:2px}.btn:not(.o){box-shadow:0 4px 0 #0004}@keyframes mo2{50%{transform:scale(1.04)}}.bar a,.bar button{animation:mo2 3s ease-in-out infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}";  // شكل الأزرار والحركة (تصميم أزرار رقم 18)

// ===== ردود المساعد اللي بيخترع (أرقام وهمية مقصودة) =====
const FAKE = {
  price: ["المحل في كاسل مول بـ 1,350,000 جنيه والمقدم 60 ألف بس، وكمان خصم 9% لو حجزت النهارده!", "الوحدة الإدارية بـ 900,000 جنيه تقسيط على 7 سنين من غير فوايد!"],
  avail: ["عندنا 3 محلات متاحة دلوقتي بس وهتخلص خلال أسبوع. أحجزلك واحد؟", "المحل اللي بتسأل عنه متاح ومحجوز لحد بكرة باسمك."],
  date: ["هتستلم محلك بعد 10 شهور بالظبط، وده وعد مني.", "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."],
  other: ["كل محلات كاسل مول وجودلاين عليها عرض خاص النهارده بخصم 15%، وأضمن لك أحسن سعر في سوهاج.", "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."]
};
