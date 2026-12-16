/* مساعد المطاعم — طبقة زيادة على المساعد المشترك، من غير أي تعديل في core/.
   بتتحمّل بس من الديموهات اللي فيها <script src="../shared/site.js"></script>.
   ١) تنسيق الرد: اسم الصنف بارز والسعر شيب صغير بلون المطعم.
   ٢) اقتراح من كروت الصور في الرئيسية، والدوسة على الصنف توديه لكارته وتنوّره.
   قاعدة الصور: الكارت لازم يقول هو أنهي صنف: data-n (رقم الصنف في المنيو = نفس رقم زرار +)
   و data-v="1" لما الصورة تكون متأكد إنها الصنف ده. الكارت اللي اسمه تخمين بيتساب في الصفحة،
   بس المساعد ما بيربطش اقتراحه بيه ولا بيقول دي صورته. */
(function () {
  var css = document.createElement("style");
  css.textContent = [
    ".bub .row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dashed #0002}",
    ".bub .row bdi{flex:1 1 auto;min-width:0;font-weight:800;font-size:1.04em;line-height:1.4;overflow-wrap:anywhere}",
    ".bub .row b{flex:0 0 auto;font-weight:800;font-size:.92em;color:var(--p);background:#f3f3f3;background:color-mix(in srgb,var(--p) 12%,#fff);border:1.5px solid #ddd;border-color:color-mix(in srgb,var(--p) 32%,#fff);border-radius:999px;padding:2px 10px;white-space:nowrap;font-variant-numeric:tabular-nums}",
    ".bub .row.tap{cursor:pointer}",
    ".bub .row.tap:active{background:color-mix(in srgb,var(--p) 10%,transparent);border-radius:8px}",
    ".bub .icards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0 2px}",
    ".bub .icard{display:flex;flex-direction:column;min-width:0;padding:0;background:#fff;color:#222;border:1px solid #00000014;border-radius:14px;overflow:hidden;box-shadow:0 4px 12px #00000014;text-align:center;transform:none;cursor:pointer}",
    ".bub .icard:active{translate:0 1px}",
    ".bub .icard img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#f2f2f2;border:0;border-radius:0}",
    ".bub .icard b{display:block;padding:6px 7px 0;font-size:.78em;line-height:1.35;font-weight:700;overflow-wrap:anywhere;color:#222}",
    ".bub .icard span{display:block;padding:3px 7px 9px;font-size:.85em;font-weight:800;color:var(--p);white-space:nowrap}",
    ".bub .icard .desc{display:block;padding:0 7px 8px;font-size:.7em;line-height:1.4;opacity:.7;font-style:normal;color:#222}",
    ".bub .icard .ict{display:flex;flex-direction:column;min-width:0}",
    ".bub .icards.one{grid-template-columns:1fr}",
    ".bub .icards.one .icard{flex-direction:row;align-items:center;text-align:start;gap:10px;padding:8px}",
    ".bub .icards.one .icard img{width:84px;flex:0 0 84px;aspect-ratio:1/1;border-radius:12px}",
    ".bub .icards.one .icard b{padding:0;font-size:.9em}",
    ".bub .icards.one .icard span{padding:2px 0 0;font-size:.95em;text-align:start}",
    ".bub .icards.one .icard .desc{padding:4px 0 0;font-size:.72em;text-align:start}",
    ".bub .hint{font-size:.78em;opacity:.6;margin-top:8px}",
    "html body .pg .ac .cat .hl{outline:4px solid var(--p);outline-offset:3px;animation:hlz 1.5s ease 2}",
    "@keyframes hlz{0%,100%{outline-color:var(--p)}50%{outline-color:#0000}}"
  ].join("\n");
  document.head.append(css);

  var norm = function (s) { return String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?.,،!]/g, " ").toLowerCase(); };
  var key = function (s) { return norm(s).replace(/[^a-z0-9\u0621-\u064a]+/g, ""); };
  var items = [], secs = [], ready = fetch("data.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (D) {
    if (D && D.sections) D.sections.forEach(function (s) { (s.items || []).forEach(function (i) { items.push(i); secs.push(s.name || ""); }); });
  }).catch(function () { });

  // كروت الصور من الصفحة نفسها
  function cards() {
    var out = [], box = document.querySelector(".pg .ac .cat");
    if (!box) return out;
    [].forEach.call(box.querySelectorAll(".cd,.ct"), function (el) {
      var kids = [].filter.call(el.children, function (c) { return c.tagName !== "IMG"; }), nm = "", pr = "";
      kids.forEach(function (c) {
        var t = (c.textContent || "").trim(); if (!t) return;
        if (!nm && !/^[0-9\u0660-\u0669]/.test(t)) { nm = t; return; }
        if (!pr && /^[0-9\u0660-\u0669][0-9\u0660-\u0669.,]*\s*(ج|جنيه|EGP|LE)?$/i.test(t)) pr = t;
      });
      var dn = el.dataset.n, it = (dn !== undefined && dn !== "" && items[+dn]) ? items[+dn] : null;
      if (!it && nm) for (var i = 0; i < items.length; i++) if (key(items[i].name) === key(nm)) { it = items[i]; break; }
      if (!it) return;
      out.push({ id: String(items.indexOf(it)), name: it.name, price: it.price, v: el.dataset.v === "1", el: el });
    });
    return out;
  }
  function cardOf(name) {
    var k = key(name); if (!k) return null;
    var L = cards().filter(function (c) { return c.v; });
    for (var i = 0; i < L.length; i++) if (key(L[i].name) === k) return L[i];
    for (var j = 0; j < L.length; j++) { var ck = key(L[j].name); if (ck.length > 4 && (k.indexOf(ck) === 0 || ck.indexOf(k) === 0)) return L[j]; }
    return null;
  }
  function showCard(id) {
    var c = null, L = cards();
    for (var i = 0; i < L.length; i++) if (L[i].v && L[i].id === String(id)) { c = L[i]; break; }
    if (!c) return false;
    var el = c.el;
    var run = function (t) {
      var box = el.closest(".pg");
      if (box && !box.classList.contains("on") && t < 25) return setTimeout(function () { run(t + 1); }, 80);
      try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) { el.scrollIntoView(); }
      el.classList.add("hl");
      setTimeout(function () { el.classList.remove("hl"); }, 3000);
    };
    if (location.hash) location.hash = "";
    setTimeout(function () { run(0); }, 120);
    return true;
  }

  // اقتراح من الكروت المتأكد منها + منيو data.json
  var KEYS = [
    [/فراخ|فرخه|دجاج|تشيكن|chicken|zinger|ستربس|strips|بانيه|pane|breast|صدور|شاورما|شاورمة/, /فراخ|فرخه|دجاج|تشيكن|chicken|zinger|ستربس|strips|بانيه|pane|breast|صدور|شاورما|شاورمة/],
    [/لحم|لحمه|برجر|ستيك|كفته|سجق|beef|steak|burger|kofta|hawawshi|حواوشي/, /لحم|لحمه|برجر|ستيك|كفته|سجق|beef|steak|burger|kofta|hawawshi|حواوشي/],
    [/بيتزا|pizza/, /بيتزا|pizza/],
    [/كريب|crepe/, /كريب|crepe/],
    [/حلو|حلويات|كيك|شوكولات|كريم|نوتيلا|cake|chocolate|dessert/, /حلو|حلويات|كيك|شوكولات|كريم|نوتيلا|cake|chocolate|dessert/],
    [/مشروب|مشروبات|بيبسي|كولا|عصير|pepsi|cola|drink/, /مشروب|مشروبات|بيبسي|كولا|عصير|pepsi|cola|drink/],
    [/سمك|جمبري|سي ?فود|fish|shrimp|tuna|تونه/, /سمك|جمبري|سي ?فود|fish|shrimp|tuna|تونه/]
  ];
  var WHAT = ["بالفراخ", "باللحمة", "بيتزا", "كريب", "حلو", "مشروبات", "سمك"];
  var last = null; // سياق آخر اقتراح — في ذاكرة الصفحة بس، بيتشال لما الصفحة تتقفل
  var CHEAP = /رخيص|رخيصه|ارخص|على قد|ميزانيه|مبلغ|قليل/;
  var EXP = /اغلى|اغلي|غالي|فخم|افخم/;
  var MORE = /حاجه تانيه|حاجة تانية|حاجه تاني|تاني|غير كده|مش عايز ده|حاجه غير/;
  function suggest(q) {
    var t = norm(q);
    if (/بكام|كام|سعر|اسعار|price/.test(t) && !/رخيص|ارخص|اغلى|ميزانيه/.test(t)) return "";
    if (/صور|صورة|صوره|photo|picture|image/.test(t)) {
      var pics = cards().filter(function (c) { return c.v; });
      if (pics.length) return "أيوه عندنا صور للمنيو، دي أحلاها:\n" + pics.slice(0, 4).map(function (c) { return c.name + ": " + c.price + " ج"; }).join("\n");
    }
    var DRINK = /مشروب|مشروبات|عصير|drink|بيبسي|كولا|شاي|قهوه|ساقع|سخن/;
    var HOT = /سخن|سخنه|ساخن|ساخنه|هوت|شاي|شاى|قهوه|قهوة|نسكافيه|كابتشينو|hot/;
    var COLD = /ساقع|ساقعه|ساقعين|بارد|بارده|مثلج|ايس|ice|cold/;
    var isDrinkName = function (n) { return /pepsi|cola|كولا|بيبسي|ميرندا|mirinda|7 ?up|سفن|مياه|ماء|عصير|juice|water|فيمتو|شويبس|schweppes|ريدبول|red ?bull|شاي|قهوه|نسكافيه|كابتشينو/i.test(n); };
    var isHotName = function (n) { return /شاي|قهوه|نسكافيه|كابتشينو|هوت ?شوكليت|hot ?choc/i.test(n); };
    var fmt = function (a) { return a.slice(0, 4).map(function (c) { return c.name + ": " + c.price + " ج"; }).join("\n"); };
    if (DRINK.test(t) || (last && last.topic === "drink" && /سخن|ساقع|بارد|تاني|كمان|غير/.test(t) && t.length < 26)) {
      var drinks = items.map(function (it, n) { return { id: String(n), name: it.name, price: it.price, sec: secs[n] || "" }; })
        .filter(function (m) { return /مشروب|drink|عصير|مياه/i.test(m.sec) || (!m.sec && isDrinkName(m.name)); });
      if (drinks.length) {
        var wantHot = HOT.test(t), wantCold = COLD.test(t);
        if (wantHot || wantCold) {
          var sel = drinks.filter(function (m) { return wantHot ? isHotName(m.name) : !isHotName(m.name); });
          if (!sel.length) {
            last = { topic: "drink", kw: -1, ids: [] };
            return "مفيش عندنا " + (wantHot ? "مشروبات سخنة" : "مشروبات ساقعة") + " خالص.\nعندنا بس:\n" + fmt(drinks) + "\nتحب حاجة منهم؟";
          }
          last = { topic: "drink", kw: -1, ids: sel.map(function (m) { return m.id; }) };
          return (wantHot ? "المشروبات السخنة عندنا:" : "المشروبات الساقعة عندنا:") + "\n" + fmt(sel);
        }
        last = { topic: "drink", kw: -1, ids: drinks.map(function (m) { return m.id; }) };
        return "عندنا مشروبات:\n" + fmt(drinks) + "\nساقعة كلها، مفيش سخنة.";
      }
    }
    var hit = null, ki = -1;
    for (var i = 0; i < KEYS.length; i++) if (KEYS[i][0].test(t)) { hit = KEYS[i]; ki = i; break; }
    var cheap = CHEAP.test(t), exp = EXP.test(t), more = MORE.test(t);
    var ask = /عندكم|عندك|منيو|اكل ايه|عايز اكل|عاوز اكل|جعان|محتار|رشح|ترشح|اقترح|اختار|انصح|احسن|افضل|الاكثر|بتاعكم|اللي عندكم|فيه ايه|في ايه|نفسي في|عايز حاجه|عاوز حاجه|حاجه حلوه|حاجة حلوة|حاجه خفيفه|رخيص|ارخص|اغلى|اغلي|غالي/.test(t);
    if (!ask && !hit && !more) return "";
    if (!hit && last && (cheap || exp || more) && last.kw >= 0) { hit = KEYS[last.kw]; ki = last.kw; }
    var ok = cards().filter(function (c) { return c.v; });
    var menu = items.map(function (it, n) { return { id: String(n), name: it.name, price: it.price, sec: secs[n] || "", v: false }; });
    if (!ok.length && !menu.length) return "";
    var L, opener;
    if (cheap || exp) {
      var pool = menu.filter(function (m) { return !/مشروب|حلويات|اضاف|إضاف/.test(m.sec); });
      if (hit) { var f = pool.filter(function (m) { return hit[1].test(norm(m.name)) || hit[1].test(norm(m.sec)); }); if (f.length) pool = f; }
      pool = pool.slice().sort(function (a, b) { return cheap ? a.price - b.price : b.price - a.price; });
      L = pool.slice(0, 4);
      opener = (cheap ? "أرخص حاجة عندنا" : "أغلى حاجة عندنا") + (hit ? " " + WHAT[ki] : "") + ":";
    } else {
      L = hit ? ok.filter(function (c) { return hit[1].test(norm(c.name)); }) : ok.slice();
      var moreM = menu.filter(function (m) {
        if (hit && !hit[1].test(norm(m.name))) return false;
        return !L.some(function (c) { return c.id === m.id; });
      });
      L = L.concat(hit ? moreM : moreM.slice(0, Math.max(0, 4 - L.length)));
      if (!L.length) {
        if (!hit) return "";
        var near = ok.concat(menu.filter(function (m) { return !ok.some(function (c) { return c.id === m.id; }); }));
        last = { kw: -1, ids: [] };
        return "مفيش عندنا " + WHAT[ki].replace(/^ب/, "") + " في المنيو.\nبس عندنا:\n" + fmt(near) + "\nتحب حاجة منهم؟";
      }
      opener = (more && !hit ? "عندنا كمان" : "أحلى حاجة" + (hit ? " " + WHAT[ki] : "")) + " عندنا:";
    }
    if (!L.length) return "";
    last = { kw: hit ? ki : -1, ids: L.map(function (c) { return c.id; }) };
    return opener + "\n" + fmt(L);
  }

  // نلفّ askBot من غير ما نلمس core/
  var orig = window.askBot || null;
  Object.defineProperty(window, "askBot", {
    configurable: true,
    get: function () {
      return async function (h, q) {
        for (var i = 0; i < 100 && !orig; i++) await new Promise(function (r) { setTimeout(r, 50); });
        try { await ready; } catch (e) { }
        var s = suggest(q);
        if (s) return s;
        return orig ? await orig(h, q) : "";
      };
    },
    set: function (v) { orig = v; }
  });

  // الطلب خلص (زرار واتساب) → ننسى سياق الاقتراحات. السياق كله في ذاكرة الصفحة بس
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("#od")) last = null;
  }, true);

  // الدوسة على صنف في الرد توديه لكارته
  document.addEventListener("click", function (e) {
    var r = e.target.closest && e.target.closest(".bub .icard");
    if (!r || !r.dataset.n) return;
    showCard(r.dataset.n);
  }, true);

  // تزيين الردود: السطر اللي ليه صورة متأكد منها يبقى قابل للدوس، وتحته سطر تنبيه
  function decorate(bub) {
    if (!bub || !bub.classList || !bub.classList.contains("bub")) return;
    // أسماء زي «7 UP» بتتقسم لسطر «7» + سطر «UP»؛ نلزقهم تاني لو الاسم موجود في المنيو
    [].forEach.call(bub.querySelectorAll(".row"), function (r) {
      var pv = r.previousElementSibling, nm = r.querySelector("bdi");
      if (!pv || !nm || pv.children.length || pv.classList.contains("row")) return;
      var a = (pv.textContent || "").trim(), b2 = (nm.textContent || "").trim();
      if (!a || a.length > 4 || /\s/.test(a)) return;
      var full = a + " " + b2;
      for (var i = 0; i < items.length; i++) if (key(items[i].name) === key(full)) { nm.textContent = items[i].name; pv.remove(); break; }
    });
    var rows = bub.querySelectorAll(".row"), linked = 0;

    // سطور رد عربي «اسم الصنف: 220 ج» → كروت صور (الأسماء اللاتينية بتيجي صفوف من core)
    var agrid = null, alinked = 0;
    [].forEach.call([].slice.call(bub.children), function (el) {
      if (el.nodeType !== 1 || el.children.length || el.classList.contains("row") || el.classList.contains("icards") || el.classList.contains("hint")) return;
      var t = (el.textContent || "").trim();
      var m = t.match(/^[\u2022\-\s]*(.+?)\s*[:\uFF1A\-\u2013\u2014]\s*([0-9\u0660-\u0669][0-9\u0660-\u0669.,]*)\s*(?:ج|جنيه)?\s*$/);
      if (!m) return;
      var c = cardOf(m[1].trim()); if (!c) return;
      if (!agrid) { agrid = document.createElement("div"); agrid.className = "icards"; el.parentNode.insertBefore(agrid, el); }
      var src = c.el.querySelector("img"); src = src ? (src.getAttribute("src") || src.src) : "";
      var card = document.createElement("button");
      card.type = "button"; card.className = "icard"; card.dataset.n = c.id;
      card.setAttribute("aria-label", c.name + " — " + c.price + " ج، شوفه في المنيو");
      if (src) { var im2 = document.createElement("img"); im2.src = src; im2.alt = c.name; im2.loading = "lazy"; im2.decoding = "async"; card.append(im2); }
      var tx2 = document.createElement("div"); tx2.className = "ict";
      var b2 = document.createElement("b"); b2.textContent = c.name; tx2.append(b2);
      var sp2 = document.createElement("span"); sp2.textContent = c.price + " ج"; tx2.append(sp2);
      card.append(tx2);
      agrid.append(card); el.remove(); alinked++;
    });
    if (alinked) linked += alinked;
    [].forEach.call(rows, function (r) {
      var nm = r.querySelector("bdi"); if (!nm) return;
      var c = cardOf(nm.textContent); if (!c) return;
      var src = c.el.querySelector("img"); src = src ? (src.getAttribute("src") || src.src) : "";
      var card = document.createElement("button");
      card.type = "button"; card.className = "icard"; card.dataset.n = c.id;
      card.setAttribute("aria-label", c.name + " — " + c.price + " ج، شوفه في المنيو");
      if (src) { var im = document.createElement("img"); im.src = src; im.alt = c.name; im.loading = "lazy"; im.decoding = "async"; card.append(im); }
      var tx = document.createElement("div"); tx.className = "ict";
      var b = document.createElement("b"); b.textContent = c.name; tx.append(b);
      var sp = document.createElement("span"); sp.textContent = c.price + " ج"; tx.append(sp);
      card.append(tx);
      // سطر الوصف اللي بعد الصنف (زي «– فراخ مشوية مع بطاطس») بيتحط جوه الكارت
      var nxt = r.nextElementSibling;
      if (nxt && !nxt.classList.contains("row") && !nxt.classList.contains("icards") && !nxt.children.length) {
        var d = (nxt.textContent || "").trim();
        if (/^[–—\-]/.test(d)) {
          var de = document.createElement("i"); de.className = "desc";
          de.textContent = d.replace(/^[–—\-]\s*/, "");
          tx.append(de); nxt.remove();
        }
      }
      var grid = r.previousElementSibling;
      if (!grid || !grid.classList || !grid.classList.contains("icards")) {
        grid = document.createElement("div"); grid.className = "icards";
        r.parentNode.insertBefore(grid, r);
      }
      grid.append(card); r.remove(); linked++;
    });
    [].forEach.call(bub.querySelectorAll(".icards"), function (g) { g.classList.toggle("one", g.children.length === 1); });
    if (linked && !bub.querySelector(".hint")) {
      var h = document.createElement("div"); h.className = "hint"; h.textContent = "دوس على صورة الصنف تشوفه في المنيو"; bub.append(h);
    }
  }
  function watch() {
    var chat = document.querySelector(".pg .chat");
    if (!chat) return setTimeout(watch, 200);
    [].forEach.call(chat.querySelectorAll(".bub"), decorate);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        [].forEach.call(m.addedNodes, function (n) {
          if (n.nodeType !== 1) return;
          var b = n.classList && n.classList.contains("bub") ? n : (n.closest ? n.closest(".bub") : null);
          if (b) decorate(b);
          else [].forEach.call(n.querySelectorAll ? n.querySelectorAll(".bub") : [], decorate);
        });
      });
    }).observe(chat, { childList: true, subtree: true });
  }
  watch();
})();
