// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "Simba Academy",
  "kind": "أكاديمية",
  "about": "Simba Academy أكاديمية في طهطا، بتدرّس إنجليزي وتأسيس أطفال وأنشطة، لمرحلة KG والابتدائي.",
  "phone": "01125053130",
  "whatsapp": "201125053130",
  "address": "طهطا، شارع 27 تقاطع شارع جامع عمر بن الخطاب",
  "facebook": "facebook.com/103727335613303",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة الأكاديمية",
    "آخر بوست على الصفحة: 21 أكتوبر 2026"
  ],
  "courses": [
    {
      "name": "إنجليزي",
      "tagline": "KG وابتدائي",
      "facts": [
        "المادة: إنجليزي",
        "المرحلة: KG وابتدائي",
        "المكان: طهطا، شارع 27 تقاطع شارع جامع عمر بن الخطاب",
        "الأسعار والمواعيد: مش منشورة — اسأل الأكاديمية على 01125053130"
      ]
    },
    {
      "name": "تأسيس أطفال",
      "tagline": "KG وابتدائي",
      "facts": [
        "المحتوى: تأسيس أطفال",
        "المرحلة: KG وابتدائي",
        "المكان: طهطا، شارع 27 تقاطع شارع جامع عمر بن الخطاب",
        "الأسعار والمواعيد: مش منشورة — اسأل الأكاديمية على 01125053130"
      ]
    },
    {
      "name": "أنشطة",
      "tagline": "أنشطة أطفال",
      "facts": [
        "المحتوى: أنشطة",
        "المرحلة: KG وابتدائي",
        "المكان: طهطا، شارع 27 تقاطع شارع جامع عمر بن الخطاب",
        "الأسعار والمواعيد: مش منشورة — اسأل الأكاديمية على 01125053130"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "slug": "simba",
  "short": "Simba",
  "sub": "أكاديمية أطفال — طهطا، سوهاج",
  "chips": [
    "KG",
    "ابتدائي",
    "إنجليزي",
    "تأسيس",
    "أنشطة"
  ],
  "sections": [],
  "calls": [],
  "projectsTitle": "البرامج",
  "of": "الأكاديمية",
  "pulseRe": "الأكاديمية|واتساب|سمبا|Simba",
  "vars": {
    "n": "#f2762e",
    "n2": "#c04d12",
    "gd": "#1f9ec9",
    "bg": "#fff8f2",
    "t": "#3a2418",
    "h": "#ffab6b",
    "g2": "#1f9ec9",
    "lt": "#fff1e4"
  },
  "img": {
    "logo": "data:image/jpeg;base64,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bNZNRCWABY0XWm9CPoY04WGQjZIAXxq0UdcbyOTnciH8UYxO12FA8Ip65kxVgm5MykwFSHQe4/0PqFYth6xo1EjosN/J71OCbMtEzmBIKalGhWLbc5jqgpASDFCTLuHF81NBzw6ud/StOaigzgssTUutB8EFZWYDMIWrZASCcLhPXRp0TmYQ7gkdjAZhrSSSRIF7wyrKtS3CNzEAgWIxmnLggjZsttOlPGCzcZjhvt/AigkDqarhC7KUKupBnLgGjmpGWaJIwx9FERDEhDtIfak4pAljlPveyvbXsnfahnJ91E/e29adon9hyrMjufw1An1cQjpQpgZMsG1MTO6M8lxs7VAY6KQJJSOtTEmWtj2pTKbjae6pejZLBBn9vhQNhRXNrnXtNXcUgs31R5jtVqqbhUS44Y1vV4GkgLrzjE225qHxOIXDLp8lo6SeAO9ItcxLO62PHqzggRJk+NGcArAO8P202N6Ihz7lgm0wtsRrVhjMqV93jtb+PM/DDKXZoBgTt1vcHbtVwK385Mkt4n/xP//aAAwDAQICAgMCAAAQ888888248888o8887vmVg4888o888zyJaq1w88o884LwCDq9E88o88vydSl2Jmc8o88/ML6xPEy88o889KpwZsPf88o888/Pw7C+kW8o8845sz+7lvV8o888/svV9U688o888888fzTP5Xo88888tBd8888owwwwwwwwwwwwg//aAAgBAwIBPxD7r6IEmqwnD6UpNElgsG9tKFAOhhd0a2hi8mxKnZe5jske9X9IIUK4vUHjZS5iF/BDGrQtjRmAoMypay84j0FAIgqLXZOmJi9zrTcDQrBMAxym/wCK5QIGpe86DUuSblT2rCsC6D4/dBSI2FQKc40fusAmlCeBK0gTKsHwW4ou5XMxanrTS4EDzBENWamuPn5qQtTBwvYJ0zQqb06bc1dDxGR+vL7r+B4L1Ltr1+jzSCRYHLv060Mm60GE/mpCSFWNQ/bTuQvM5h5koVJuN61efL8+j7gVAJWwbrUZasnl1eulFDQZGK36M5ipethrS5ob2tFRGpcVqqcl1v8AInH3DFy0VFGVLUGTvERi+LOKtheOjI/Ds1OU5/NHOhNipqeGXQ/VXHKZXQWl+S3IzSzduuX75mSRDCkmzGlGwwL7nI6RM67xQAHUdg8jVmsEbhqb6KgymaHnsRZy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"
  },
  "keepWm": true,
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=Baloo+Bhaijaan+2:wght@500;700;800&display=swap');\nbody{font-family:'Baloo Bhaijaan 2',Cairo,sans-serif;background:#fff8f2;color:#3a2418}\n.nav{background:#fff;border-bottom:3px dotted #ffd9bd;box-shadow:none}\n.logo{color:#c04d12;font-size:1.15rem}\n.logo small{color:#1f9ec9}\n.nav a{color:#f2762e;font-size:.85rem}\n.hero{background:#ffe9d6;background-image:radial-gradient(#ffd0ad 2px,transparent 2px);background-size:18px 18px;padding:30px 18px 34px;text-align:center;border-radius:0 0 60px 60px;border-bottom:4px solid #ffd0ad}\n.hero .lg{width:112px;border-radius:50%;background:#fff;padding:8px;box-shadow:0 10px 0 #ffcfae;margin:0 auto 10px}\n.hero .wm{font-size:2.1rem;background:none;-webkit-text-fill-color:#f2762e;color:#f2762e;text-shadow:3px 3px 0 #fff}\n.hero p{color:#6b4326}\n.hero .btn{background:#f2762e;color:#fff;border-radius:22px;box-shadow:0 4px 0 #c04d12}\n.hero .btn.o{background:#fff;border:2px solid #1f9ec9;color:#1f9ec9;border-radius:22px;box-shadow:none}\n.chips span{border:2px dashed #ffb98a;color:#c04d12;background:#fff;border-radius:16px;font-weight:700}\nh2.s{border:0;padding:0;color:#c04d12;font-size:1.15rem}\n.pc{background:#fff;color:#3a2418;border-radius:24px;border:3px dashed #ffd0ad;box-shadow:0 8px 0 #ffe9d6;padding:18px}\n.pc h3{color:#f2762e;font-size:1.2rem}\n.pc .tg{color:#1f9ec9;font-weight:700}\n.pc summary{background:#1f9ec9;color:#fff;border-radius:18px}\n.pc img{display:none}\n.pt{background:#fff;border:3px dotted #ffd0ad;border-radius:18px;box-shadow:none}\n.pt b{color:#c04d12}\n.contact{background:#fff;color:#3a2418;border:3px dashed #ffd0ad;border-radius:24px}\n.contact h2{color:#c04d12}\n.contact input,.contact textarea{background:#fff8f2;border:2px solid #ffd9bd}\n.bar{background:#fff;border-top:3px dotted #ffd0ad;box-shadow:0 -4px 14px #f2762e1f}\n.bar .c{background:#ffe9d6;color:#c04d12}\n.bar .a{background:#f2762e;color:#fff}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:2}main>h2.s:not(#pj0){order:3}#sx0{order:4}main>h2#pj0{order:5}#pj{order:6}#ct{order:8}\n.hero .lg{filter:none!important}\n.hero p,.hero .chips span{text-shadow:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لـ Simba Academy ولا معتمد منه.\";font-size:.82rem}\n"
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
