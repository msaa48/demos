// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "الأستاذ حليم في اللغة العربية",
  "kind": "مدرس",
  "about": "الأستاذ حليم في اللغة العربية — مدرس في سوهاج (مدينة). الكورسات والمواد: عربي — إعدادي وثانوي.",
  "phone": "01146991539",
  "whatsapp": "201146991539",
  "address": "سوهاج (مدينة)",
  "facebook": "facebook.com/108827554803602",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01146991539",
    "آخر بوست على الصفحة: 28 فبراير 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "مدرس"
    },
    {
      "name": "العنوان",
      "note": "سوهاج (مدينة)"
    },
    {
      "name": "التليفون",
      "note": "01146991539"
    },
    {
      "name": "آخر بوست",
      "note": "28 فبراير 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/108827554803602"
    }
  ],
  "courses": [
    {
      "name": "عربي",
      "facts": [
        "المادة: عربي",
        "المكان: سوهاج (مدينة)",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01146991539"
      ]
    },
    {
      "name": "إعدادي وثانوي",
      "facts": [
        "المادة: إعدادي وثانوي",
        "المكان: سوهاج (مدينة)",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01146991539"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01146991539",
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
  "slug": "edu-145",
  "short": "الأستاذ حليم في اللغة",
  "sub": "مدرس — سوهاج (مدينة)",
  "of": "الأستاذ حليم في اللغة",
  "chips": [
    "عربي",
    "إعدادي وثانوي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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hOdJtrSP2l5C+ZSiZvSCYMsWUQKvJDUxa30Kd0iu4JDK50YQUrQYwgsibTap/JsGQTnabM1uj4lqvtdqMA/AAlkLY0PNdd+hDlMU5ktANiMm8VjRsCeo+6ryrA2Mh1h61P8AJsTIPF2MVYxhhl3u760a24AGxK371F5NwhQIH/KBhQiXLYsWM0kElCEDGL2O9GxEFghEDRWw8U24sstHC2NtyxQ2GUhvnB19KpKERKG2fmtRMihQJmZzj0o53M1AiuaoJ4/1r//aAAwDAQECAQMBAAAQ8888888888888888880+0888888884O0uw68888888uWNLXkU8888861k+gTdi88888saWpqnZ8888888uauw8u88888888eK4P8888888888kK88+888888h7DxZNGU8888888442e88888888888888888wwwwwwwwwwwww//aAAgBAwEBPxD/ANe6HzSYUZZRx9N3VATQsOyZRqUJqhofKKPH8j8FNZHMZBrhpPsCWWiNJpgClQQiWRNzwfI990xg+Kt/rSTWXYYbAzmrjQvbN/hVsVhdpY6eXfF+8tyDZHUtS4crihKL0x0YPDPlz/7n/9oACAECAQE/EPRx5YBnSiPjxnO/DyMHOpEV1vbwRGhB/MHhg1BJrxh/vKvxxURZpjn5LbP1r7VINwr7Wf7q3BmJ4K0qBtwryBYwEetbQ7R99qEhqhzI8IAT5UnLNA7/AHeocWMDPwawqcNGe+XLv4hPkpocvAO54UZe1Q+Yn1//2gAIAQEBAT8Q/rDoAJVYANVbUKAsWycgBcrYL0acIcyVQ4xmuBQbZXRhi6DcmCYqWvApDGQYwmp6Sz41pjJYvUVfoVbCS8SSsCjcS6p8avpaaxSK3tVDpKCyb4UfUWF0qzPnSAxxefOn+kwGr6qVGOiSS0HtlLpdpWJs7eh1kxBrXRCGxdprgaF4PqgEUfNh8HqQOhFzQRbb+CHJMXqdEYXd0IuFkqDhw+4GGATkTWesuwGHebLLbz8dEJYMnAXVg406gzlLoOfldLD4/ZiTYkGJzHhfy/1n+CN2kezEXu1e5EEd5UYNwj2L8FM/6Qtl75w8LHKAIS2TawJNRJ/wC1iljSMbrUYFthHYPO9jNZC5FFX9l7yYHiEviMAoYS5YOK1AwkI2QS7f/IrIPbD9FaeNCQX9li718G2YwCcxkoTUkN/YnOat3RTOgNU5pRGbsJjhST8x5AByb1ZD37mStAGaMRUZMJcdzTzFNkpBbBJFzJRDm4GNwZfAX8MOt0RD6JurXFdw+0A75QEtgzwrGvtlPb6dqi5ISLqD62K24aJ9y5kHArHx9G6nxRG5z7Z+41CvzZki45ffdSRS61gYeJhNEpquGBHJ841UPbsYDcJsCeg8xE44oD6EXA1aT0ui+l+wp8+x9LlNEqsRwPeR6DIx3AelFpPB9pLs60vAwp3+IOd/CIO5gbvMcLam7huLYXuG1PtOWj+5dWGPVIoHypgjVIiz0FNSXITtcvRZQ9Ddo96/MHwDsL7Gr/CQmsMFr1zQ3Ksn/ZR+jwWnW+EfSFcwchvUsS3U1hK4CoaUER93c1yp4cK2nHr58985DsIbAIA5BXEgXRX5FDg3oEBbRY2qEvf6Va+CXcW4bJxG5xK4ATNfOHySUdG2Mk/MYbq39wwMDycUABH9aHhr3l4Na2wHifHPQOCk3McqC+mJ9G/j8B0lHzqLqFTIrmssciffxFEBpaw/XZo//I3oCARJEhN6PHYRxSdXdViHML879PDb06C5WHLZogfPQG3gFwoFHj12ugGU0Cjw7Ar4h7n4iopln/6cYcI9C2gm/L+wOuStAWgw8NQb4aKIRxDI/Fz7Kgn6jfOit3+FHtSISEkdkuPels2iaCNts0B5XNuab/G6oQi3DzTwXbbM+j6PYkd226kaf2HGw7lFl2KgucDypXMvdB4Iy/pPfupHExbR/b5+z0yhTSWUJzGRSjMOvRKt9Wo2SMA2cny9GtEat1Ifdf4AOYdgEq9KcmCVQrFgHUPBY/kM5IDqBVUACrPIXzWViik4g/oUGpFA1Bxua1MRY1DFWD6zSIkxw82J16Eb1oCUFzZLvUp1EpXzbo+EqNu9MAiwcKW+8FGUj/WTeZQ4w3pKjcccIi6rYDNED4EUoG5t9a6ejoAuJsK0f1wKRI0l7V0n0SxBOkoZPMhC2IhMRBONaB4i6E8+gysugdMlSawSOi2s562RIE8MmhYVHyKkz6C9FAo+NaHNIuZ54Bj7/CsbNTU9Le6iAf8A4G2E0yH04GyGysuTJW7lDQLA/FW+zhW0S/y+JPlQQR6TUiwmDZKNoDG96hQcJ0mGS4jZBqFShFTE1LFjHpCEPDHCgnM27/koUC3nN81CIlgNNI/XS8VqUynlaP61/9k="
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع للأستاذ حليم في اللغة العربية ولا معتمد منه.\";font-size:.82rem}\n"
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
