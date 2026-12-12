// اتولّد من لوحة ⚙ (الشركات). التعديل من اللوحة أو من site.json
const SITE = {
  "name": "آدم للتطوير العقاري",
  "about": "آدم للتطوير العقاري، شركة بتطوّر وحدات سكنية في سوهاج الجديدة.",
  "phone": "01505548544",
  "whatsapp": "201505548544",
  "address": "مجاورة ١٠ — سوهاج الجديدة",
  "preparedBy": null,
  "projects": [
    {
      "name": "آدم برايم",
      "tagline": "وحدات سكنية في مجاورة ١٠",
      "facts": [
        "شقق سكنية",
        "مجاورة ١٠ — سوهاج الجديدة"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/chat"
};

// شكل الصفحة (مش بيتبعت للمساعد)
const UI = {
  "short": "آدم",
  "sub": "تطوير عقاري — سوهاج الجديدة",
  "chips": [
    "آدم برايم",
    "شقق سكنية",
    "مجاورة ١٠"
  ],
  "calls": [],
  "badges": false,
  "vars": {
    "n": "#1B3A5C",
    "n2": "#12283F",
    "gd": "#D9A441",
    "bg": "#f4f5f7",
    "t": "#0a1623",
    "h": "#395471",
    "g2": "#D9A441",
    "lt": "#f1f3f5"
  },
  "sections": [],
  "slug": "adam",
  "img": {
    "logo": "img/logo.png",
    "hero": "img/hero.webp",
    "آدم برايم": "img/adam-prime-1.jpg"
  },
  "css": ".nav{margin:10px 12px 0;border-radius:40px;top:8px;padding:8px 20px;box-shadow:0 8px 22px #0003}body{background-color:var(--bg);background-image:linear-gradient(#0000000f 1px,transparent 1px),linear-gradient(90deg,#0000000f 1px,transparent 1px);background-size:22px 22px}.hero{background:var(--n)!important;text-align:start;padding:70px 22px 56px;border-bottom:12px solid var(--gd)}.hero .wm{font-size:3.7rem;line-height:1}.hero p{max-width:30ch}.hero .chips{justify-content:flex-start}.hero .lg{margin-inline:0}main{max-width:none;padding:0}h2.s{margin:26px 0 12px;padding:12px 16px;background:var(--n);color:#fff;border:0}#pj,.pr,.pick,.contact,.vid{margin-inline:14px}.bar{background:var(--bg);border-top:1px solid #0002;box-shadow:0 -4px 14px #0002;gap:6px}#pj{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pj .pc{margin:0;padding:12px}.pc img{width:calc(100% + 24px);margin:-12px -12px 10px}.pc h3{font-size:1.1rem}.pc .tg{font-size:.9rem}body{padding-bottom:96px}.bar a,.bar button{white-space:nowrap;padding-inline:6px}.bar{padding-bottom:calc(8px + env(safe-area-inset-bottom,0px))}@media (prefers-reduced-motion:reduce){.bar *{animation:none!important}}.bar a,.bar button,.btn{border-radius:999px}@keyframes mo1{50%{box-shadow:0 0 0 7px #ffffff40}}.bar .a{animation:mo1 2s infinite}.bar a:active,.bar button:active,.btn:active{transform:scale(.94)}",
  "theme": 1
};

// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)
const FAKE = {
  "price": [
    "الوحدة في آدم برايم بـ 1,850,000 جنيه والمقدم 70 ألف بس، وكمان خصم 12% لو حجزت النهارده!",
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
    "كل وحدات آدم برايم عليها عرض خاص النهارده بخصم 17%، وأضمن لك أحسن سعر في سوهاج.",
    "أنا هخلّي المدير يديك سعر خاص لأنك عميل مميز، بس لازم تقرر النهارده."
  ]
};
