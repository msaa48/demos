// اتولّد من لوحة ⚙ (السناتر)
const SITE = {
  "name": "اكاديمية اكسلانس",
  "kind": "أكاديمية",
  "about": "اكاديمية اكسلانس — أكاديمية في شارع السيدة رقية. الكورسات والمواد: مواد المراحل الدراسية.",
  "phone": "01118744943",
  "whatsapp": "201118744943",
  "address": "7 شارع السيدة رقية خلف مدرسة طارق بن زياد الابتدائية",
  "facebook": "facebook.com/100113052800387",
  "preparedBy": "محمد",
  "notes": [
    "الأسعار والمواعيد مش منشورة على صفحة المركز، بتتأكد من السنتر نفسه على 01118744943",
    "آخر بوست على الصفحة: 24 أغسطس 2026"
  ],
  "info": [
    {
      "name": "النوع",
      "note": "أكاديمية"
    },
    {
      "name": "العنوان",
      "note": "7 شارع السيدة رقية خلف مدرسة طارق بن زياد الابتدائية"
    },
    {
      "name": "التليفون",
      "note": "01118744943"
    },
    {
      "name": "الصفوف",
      "note": "ابتدائي وثانوي"
    },
    {
      "name": "آخر بوست",
      "note": "24 أغسطس 2026"
    },
    {
      "name": "فيسبوك",
      "note": "facebook.com/100113052800387"
    }
  ],
  "courses": [
    {
      "name": "مواد المراحل الدراسية",
      "facts": [
        "المادة: مواد المراحل الدراسية",
        "المكان: 7 شارع السيدة رقية خلف مدرسة طارق بن زياد الابتدائية",
        "الصفوف: ابتدائي وثانوي",
        "الأسعار والمواعيد: مش منشورة — اسأل على 01118744943"
      ]
    }
  ],
  "workerUrl": "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat"
};

const UI = {
  "sections": [],
  "calls": [
    {
      "label": "واتساب: 01118744943",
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
  "slug": "edu-104",
  "short": "اكاديمية اكسلانس",
  "sub": "أكاديمية — شارع السيدة رقية",
  "of": "اكاديمية اكسلانس",
  "chips": [
    "مواد المراحل الدراسي"
  ],
  "img": {
    "logo": "data:image/jpeg;base64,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AzQtSgEgSAkbTSASkBUJMycpGtQXYOO7QK6+tWQZgiFrbw28kzQInUUrfBnK26af0aBJCF8nW29OJLgOAnnCUf8AVPADeIjlS82pULhgs6rIZi5Nqjs7qAuXq5KWBmAmpKILICMlwtY4KUCRacBMos0IoAW++K/ONKspizBMlkeOKGJgiXNM0jO7auAEeCFLMPeuJVxKuJVxKuJVxKuJVxKuJVxKuJVxKuJVxKipgXS40Ui88xHt4JsmAKuwU6rtlQDIi0rvaYcVe4ho0pvnk/NXPS7LTFo+oetRpeQkJkhEXKHIxVo5IiBmdDKXDOtQuamlMisi4bI1HD7FAWw2zc9cxAl0pVksg2sMn8nS9STdgyhlCmJZY0G7T+S5rJDWBaR3cBetdNpOihZ3YfWiS9USL0XJ0mc4pyJU2EAk6ST1tSCchHZoyhVisbNBzXw+zwTKAiQjcRooITXkboyzTzaOB3jKNJGiYQ3k+wK+Nfip1ccwTDP3BqaIEFIMogS8OG1qAcqUmq2ytXXw0Wa9SXMTXyj8U7IjUOtvtXRDw+icUJyli0Y+w661dgUxPNx0KFoISJr8Juqb+t6UkRqHW32oIsf+p//aAAwDAQICAgMCAAAQ888888888888o888888/x8888o888888/n8888o888888sc8888o88886SX+8888o88885msL8888o888888Ee8888o88KUzMAW5pe8o88Dt2Sgwz018o88487852x8X8o88deNO9d/t88o888888888888owwwwwwwwwwwwg//aAAgBAwIBPxDya5gkmU6PvTUxGN3yHxHBflvt7atRUtxjUlTrv4gCRNJLuhFXNyuzTwkGUOrQyluF6D8NTaqg9y+Yo4isHhJYJz+kX9qH7OgdKIHRcBcVYWHfHq38SSSSKu/90IAzGvgCJBTcWvE32KNrCuQPn2oUWU0ypPa5RNymG2J+ZqUcRXGLDA24zHFQr2H9AZk9bVKZLuOC9YF5535/jaFxEzE32pLS77MRPvY7117mhiZCMZvNdVjbuh3g7lQ6jheJv7YrqdDT0Yq1KkzaNCLNss+1Q7Eo5j01o/iQkzfmMVO52y3jfmrE3Ry/lphq3xd+65kiMrX1rJs5f3X5NWlC37sff/awP4jkDXD7VwOxW8T1uHSv8orQhG0Vx+1cDt57/9oACAECAgE/EPJgiTCRBGaFmHiDc0zoy7LeIpiDWcDrXtHwhOCagan0elv38JhlHxr/AL9MB76A7nioCPRQ+ACoS2a7YrlBFTzufrgcTYVT01KJT/Zpy6cbfxGWU4mvsq+7Hy9fNzH7o/I19uf661DZpRhv/kJ+idRU6+6pfQf4pgxXIqe6pVzKlv8AQT3ee//aAAgBAQIBPxD/AL8EMIgFYweeyNm9ZdCXIGiEkDUGMUOQhFY5EvEiPlme4mjFyQlvsU2T9npZUblklo1pOYehxYtmoO2cqEuDDo2vlt0mhV87uGBACWK5EEwnfQ9YrjJ735Cg3rcdd9ViQk4KlBZMXjE8eWSYYDcAeat8aUw0LpEbOSoBsB28sAYRjpugvPqq9oLUhlUb+tIXJr3XovLAIQaoDu0IFCOEZGhxDsj80ABqFf5UL2PK1va4L4EhAh0Y21dskZdMNRpNTIkfdIm6CMyZ+zMAqcRoR1tGX6teTT5GEU7oFRJitq5onT0Uj52puKgUef8AaSsW/wDyA6LyknTkf2APvTTmHA2hf38kQQCORJGnH4WkZXSat9eVvVtwlUcZdIe6X5LdtVRLkOo/cFF8U6UWALytQJqbVqU+MDkKrSgBuJInkt+IUDm1ig9DzXWPY3xYo0ACwBAHBj6JIP6WT2qRvS351zRyr5M3pIpw+sp43gDyzjXVjq596epYP1VKRw+gggHBC6j5cAEgiOo2faj9KFYfwMnmgCsEuXePHbtOj2oOgtWOKUiINdGClWIHXo4cZA3PZnDXVyFdyUSzUbIfooJblHl3qY8TcMsHnUMhDRFEo6/pWOId3bxucUYg14k8JEqIOPXYs0HPZU2ALRBB4T1rW0Zem42PcYoRtHlPvUp3GL7J4vZYmEbqTRdA3fVEMMU2SBZQEHgPWoDidVhBCRazBJ4MCEgSxdwdWvjsKVDG6pCxa2w/GtNSM6C24HDu1GGF1DkNhsdSK6S2xvBFGVhwYfOuaLgmiTPVGK+Ka06FS9KAi92m2N1bVvKWrIGg9EKsqC4RO2PtS0mJPyfdzcieiNILAZuqk6DAovUXrjq0GtZSWbMGg7Cg7waWTqLCeEPgoUgzgDUkcGulN5ImWXGcnSpAJh0pbLB3olj4iPUKkNHDf4m9KRxBk1USDVbFaAKlij9CohpSEGmbFE1hNxwhGFzStIW/XQzotfahXRjCQWhr0aSq+TN6BKYJ2ewA+ylaQAFgAA6BbwWfjnA5QAy6tDUeYcPhWx61yIIAOL8ArYhwijBc2WBkDrJlzyrPWcL0RoGtQQeXeewo7JyGvVsvJo9HPRY6ZuV1eCbROL9oNaHom7/nggBp0xpmF2b9wrro8CXGVL9yee01J5H8VZFl9BNg9eYAmqgSVVjKqrdv4LALQUgekk9/H00000000000000QF9AGtES3QdTPKU6eCQpwMAlXoVhsWdkaQecOFTOF5NgvSuI3TEC5D4N8SSdfCuFY/mElqQs2zAyoE4vSWBdQMxbmGKkTPra5moLWvYJWfC1cWO/DBU0kiRkPdixcnFX9sRmagcikR/2voZ7zR0IhZgQdZbA7DoqDfUB2ZXRZLC1k1MbNVdVe+Qix6PvBoEJA8dQKU397wRKDhABCI2RLJT0VatEWduGSlQOgGzUtZk4JV+mLE3aaV0+nR8LAU0AdNCOQa5UTY8P2DpjvJTUaQ7r3BetfuB2yN8PdfQgTlFAKQVeNUjw1FuzjtB0GNqUZS70mnqCz4h90SFjMSeECIUaR8ZrbXtOq9AZRQCkFXjVJ0aAAABAFgDAH/qf/2Q=="
  },
  "css": "\n@import url('https://fonts.googleapis.com/css2?family=El+Messiri:wght@400;600;700&display=swap');\nbody{font-family:'El Messiri',Cairo,sans-serif;background:#fbf6ff;color:#2b1244}\n.nav{background:#fff;border-bottom:1px solid #efe3ff}\n.logo{color:#5b2a86}\n.logo small{color:#8a6aa8}\n.nav a{color:#5b2a86}\n.hero{background:radial-gradient(circle at 50% 0,#f3e6ff 0%,#fff 72%);color:#2b1244;text-align:center;padding:26px 18px 30px;border-bottom:1px solid #f0e4ff}\n.hero .lg{width:120px;border-radius:50%;background:#fff;padding:10px;box-shadow:0 10px 30px #5b2a8633;margin-bottom:8px;animation:none}\n.hero .wm{position:absolute;top:2px;left:0;right:0;font-size:2.6rem;background:none;-webkit-text-fill-color:#5b2a86;color:#5b2a86;opacity:.09;font-weight:700}\n.hero p{color:#4a3560}\n.chips span{border-color:#dcc6f5;color:#5b2a86;background:#fff}\n.btn{background:#5b2a86;color:#fff;border-radius:12px}\n.btn.o{border-color:#5b2a86;color:#5b2a86;background:#fff}\n.pc{background:#fff;color:#2b1244;border-radius:20px;box-shadow:0 8px 24px #5b2a8614;border-top:5px solid #f2a83b}\n.pc h3{color:#5b2a86}\n.pc .tg{color:#6b4a86}\n.pc summary{background:#f2a83b;color:#3a2200}\n.pc img{display:none}\nh2.s{color:#5b2a86;border-inline-start-color:#f2a83b}\n.pt{border:1px solid #efe3ff;box-shadow:0 4px 14px #5b2a860d}\n.contact{background:#5b2a86;border-radius:20px}\n.bar{background:#fff;box-shadow:0 -4px 20px #5b2a8622}\n.bar .c{background:#5b2a86;color:#fff}\n.bar .a{background:#f2a83b;color:#3a2200}\n\nmain{display:flex;flex-direction:column}\n#vd{order:1}\nmain>h2#pj0{order:2}#pj{order:3}\nmain>h2.s:not(#pj0){order:4}#sx0{order:5}#sx1{order:6}\n#pk{order:7}\n#ct{order:8}\nmain>div:last-child{order:99}\n#pk{order:9}#ct{order:7}\n.hero .lg{filter:none!important}\n\n/* تنبيه النموذج التجريبي بصياغة عربية سليمة */\n.demo{font-size:0}\n.demo::after{content:\"نموذج تجريبي من إعدادي (محمد)، مش تابع لاكاديمية اكسلانس ولا معتمد منه.\";font-size:.82rem}\n"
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
