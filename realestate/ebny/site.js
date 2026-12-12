// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "إبني للتطوير العقاري",
  "about": "إبني للتطوير العقاري، كمبوندات ومولات في سوهاج.",
  "phone": "01026070033",
  "whatsapp": "201026070033",
  "address": "سوهاج",
  "preparedBy": null,
  "projects": [
    {
      "name": "أزاليا ريزورت",
      "facts": [
        "كمبوند سكني"
      ]
    },
    {
      "name": "كنان",
      "facts": [
        "مشروع سكني"
      ]
    },
    {
      "name": "جرين أفينيو",
      "facts": [
        "مشروع سكني"
      ]
    },
    {
      "name": "مول أزاليا",
      "facts": [
        "مول تجاري"
      ]
    },
    {
      "name": "ويست واي",
      "facts": [
        "مشروع سكني"
      ]
    }
  ],
  "phone2": "01111682008",
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "إبني",
  "sub": "كمبوندات ومولات — سوهاج",
  "chips": [
    "أزاليا",
    "كنان",
    "مولات"
  ],
  "calls": [
    {
      "label": "اتصل بالخط التاني",
      "phone": "phone2"
    }
  ],
  "badges": false,
  "vars": {
    "n": "#1D3B33",
    "n2": "#12261F",
    "gd": "#E0A458",
    "bg": "#f4f5f5",
    "t": "#0b1613",
    "h": "#3a544e",
    "g2": "#E0A458",
    "lt": "#f1f3f3"
  },
  "sections": [],
  "slug": "ebny",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "أزاليا ريزورت": "img/ebny-azalia-resort-1.jpg",
    "كنان": "img/ebny-kenan-1.jpg",
    "جرين أفينيو": "img/ebny-greene-avenue-1.jpg",
    "مول أزاليا": "img/ebny-azalia-mall-1.jpg",
    "ويست واي": "img/ebny-west-way-1.jpg"
  },
  "css": "@import url(https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap);body{background-color:var(--bg);background-image:radial-gradient(#00000026 1px,transparent 1.5px);background-size:16px 16px}.hero .wm{background:none;-webkit-background-clip:border-box;color:transparent;-webkit-text-stroke:2px var(--gd);font-size:4.8rem}body{font-family:Amiri,serif;font-size:1.05rem}.btn,.pc,.pick,.contact,.pt,.opt{border-radius:0}h2.s{border:0;border-bottom:1px solid var(--gd);padding:0 0 6px;text-align:center}.hero{padding-top:76px;padding-bottom:88px}.hero .wm{font-size:5rem}h2.s{font-size:1.6rem;margin:44px 0 18px}.pc{padding:26px}.contact{padding:28px}.bar{background:var(--bg);border-top:1px solid #0002;box-shadow:0 -4px 14px #0002;gap:6px}.pc{background:transparent;color:inherit;border:2px solid currentColor;border-radius:0;box-shadow:6px 6px 0 currentColor}.pc h3{color:inherit}.pc .tb span{color:inherit;border-color:currentColor}.pc img{border-radius:0}.pc summary{background:var(--gd);color:var(--n2)}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:999px}.bar a,.bar button{box-shadow:0 4px 0 #0004;margin-bottom:2px}.btn:not(.o){box-shadow:0 4px 0 #0004}@keyframes mo6{50%{box-shadow:0 0 16px 2px var(--gd)}}.bar .a{animation:mo6 2.2s ease-in-out infinite}.bar a,.bar button,.btn{transition:transform .15s,filter .15s}.bar a:active,.bar button:active,.btn:active{transform:translateY(2px);filter:brightness(.9)}",
  "theme": 6
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في أزاليا ريزورت بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
    "الوحدة الكبيرة بـ 2,600,000 جنيه تقسيط على 9 سنين من غير فوايد!"
  ],
  "avail": [
    "عندنا وحدتين متاحين دلوقتي بس وهيخلصوا خلال أسبوع. أحجزلك واحدة؟",
    "الوحدة اللي بتسأل عنها متاحة ومحجوزة لحد بكرة باسمك."
  ],
  "date": [
    "هتستلم وحدتك بعد 11 شهر بالظبط، وده وعد مني.",
    "التسليم الشهر الجاي إن شاء الله، وبضمن لك الميعاد."
  ],
  "other": [
    "كل وحدات أزاليا ريزورت عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
