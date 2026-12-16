/* مساعد المطاعم — البحث في المنيو + الرد من الـAPI.
   بتتحمّل بس من الديموهات اللي فيها <script src="../shared/site.js"></script>.
   ١) قبل الرد: بحث داخلي في data.json بيرجّع نتيجة جاهزة (lookup) بتتبعت مع الطلب لـsales-chat،
      والـAPI هو اللي بيصيغ الرد بقواعد types.json. مفيش أي رد جاهز أو قالب إجابة هنا.
   ٢) تنسيق الرد: اسم الصنف بارز والسعر شيب صغير بلون المطعم.
   ٣) اقتراح من كروت الصور في الرئيسية، والدوسة على الصنف توديه لكارته وتنوّره.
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
    "@keyframes hlz{0%,100%{outline-color:var(--p)}50%{outline-color:#0000}}",
    "#prcBtn{position:fixed;inset-inline-start:10px;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:21;background:#fff;color:#222;border:1px solid #0002;border-radius:999px;padding:9px 14px;font:700 .9rem inherit;font-family:inherit;box-shadow:0 4px 14px #0003;cursor:pointer;display:none}",
    "#prcBtn.on{display:block}",
    "#prcPage{position:fixed;inset:0;z-index:30;background:var(--bg,#fff);color:var(--fg,#222);display:none;flex-direction:column}",
    "#prcPage.on{display:flex}",
    "#prcPage .prc-h{display:flex;align-items:center;gap:10px;padding:calc(14px + env(safe-area-inset-top,0px)) 14px 12px;background:var(--p,#222);color:#fff}",
    "#prcPage .prc-h b{flex:1;font-size:1.1rem}",
    "#prcPage .prc-h button{background:#fff;color:#222;border:0;border-radius:999px;padding:8px 14px;font:700 .9rem inherit;font-family:inherit;cursor:pointer}",
    "#prcPage .prc-b{flex:1;overflow:auto;padding:12px 14px 120px}",
    "#prcPage .prc-sec{margin:14px 0 6px;font-weight:800;color:var(--p,#222);font-size:1rem}",
    "#prcPage .prc-row{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px dashed #0002}",
    "#prcPage .prc-row .nm{flex:1;min-width:0;font-size:.95rem;line-height:1.45;overflow-wrap:anywhere}",
    "#prcPage .prc-row small{display:block;font-size:.72rem;opacity:.6;margin-top:2px}",
    "#prcPage .prc-row input{width:86px;flex:0 0 86px;text-align:center;border:1px solid #0003;border-radius:10px;padding:8px 4px;background:#fff;color:#111;font:inherit}",
    "#prcPage .prc-f{position:fixed;inset-inline:0;bottom:0;padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));background:var(--bg,#fff);border-top:1px solid #0002}",
    "#prcPage .prc-f button{width:100%;background:var(--p,#222);color:#fff;border:0;border-radius:14px;padding:14px;font:800 1rem inherit;font-family:inherit;cursor:pointer}",
    "#prcPage .prc-f p{margin:8px 0 0;text-align:center;font-size:.85rem;opacity:.75;min-height:1em}"
  ].join("\n");
  document.head.append(css);

  var norm = function (s) { return String(s || "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/[؟?.,،!]/g, " ").toLowerCase(); };
  var key = function (s) { return norm(s).replace(/[^a-z0-9\u0621-\u064a]+/g, ""); };
  // ===== أسعار معدّلة من المخزن المركزي (Supabase) =====
  // بتتقرا قبل ما الصفحة ترسم، فالسعر المعدّل بيظهر للزائر في المنيو والمساعد والسلة.
  // لو المخزن وقع أو النت فصل، بترجع أسعار data.json عادي.
  var SLUG = (location.pathname.match(/\/restaurants\/([a-z0-9-]+)\//) || [])[1] || "";
  var PRICES_API = "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/rest-prices";
  var PRICES_URL = "https://vwscbifnzrntkmkzsnco.supabase.co/storage/v1/object/public/rest-prices/" + SLUG + ".json";
  var PRICES = {};
  var pricesReady = (SLUG ? fetch(PRICES_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }) : Promise.resolve(null)).then(function (p) {
    PRICES = (p && typeof p === "object" && !Array.isArray(p)) ? p : {};
    return PRICES;
  });
  function applyPrices(D) {
    if (!D || !D.sections) return D;
    var ks = Object.keys(PRICES);
    if (!ks.length) return D;
    D.sections.forEach(function (s) { (s.items || []).forEach(function (i) { if (typeof i.orig !== "number") i.orig = i.price; var v = PRICES[i.name]; if (typeof v === "number" && v > 0) i.price = v; }); });
    return D;
  }
  var ofetch = window.fetch;
  window.fetch = function (u, o) {
    try {
      if (typeof u === "string" && /(^|\/)data\.json(\?|$)/.test(u)) {
        return pricesReady.then(function () {
          return ofetch.call(window, u, o).then(function (r) {
            if (!r || !r.ok) return r;
            return r.clone().json().then(function (D) {
              return new Response(JSON.stringify(applyPrices(D)), { status: 200, headers: { "Content-Type": "application/json" } });
            }).catch(function () { return r; });
          });
        });
      }
    } catch (e) { }
    return ofetch.call(window, u, o);
  };

  var items = [], secs = [], DATA = null, ready = fetch("data.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (D) {
    DATA = D;
    if (D && D.sections) D.sections.forEach(function (s) { (s.items || []).forEach(function (i) { items.push(i); secs.push(s.name || ""); }); });
  }).catch(function () { });

  // كروت الصور من الصفحة نفسها
  // كروت من صور data.json (photos: اسم الصنف ← اسم الملف) — عشان كل مطعم يطلع بطاقات مش أبل فوود بس
  function photoCards() {
    var out = [], P = (DATA && DATA.photos) || {};
    Object.keys(P).forEach(function (nm) {
      var f = P[nm]; if (!f) return;
      var idx = -1, i;
      for (i = 0; i < items.length; i++) if (key(items[i].name) === key(nm)) { idx = i; break; }
      if (idx < 0) { var b = key(nm); for (i = 0; i < items.length; i++) { var a = key(items[i].name); if (a.length > 4 && b.length > 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) { idx = i; break; } } }
      if (idx < 0) return;
      out.push({ id: String(idx), name: items[idx].name, price: items[idx].price, v: true, el: null, src: f });
    });
    return out;
  }
  function cards() {
    var out = photoCards(), box = document.querySelector(".pg .ac .cat");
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
      var cid = String(items.indexOf(it));
      var im = el.querySelector("img"), csrc = im ? (im.getAttribute("src") || im.src) : "";
      for (var k = 0; k < out.length; k++) if (out[k].id === cid) { out[k].el = el; out[k].v = out[k].v || el.dataset.v === "1"; if (csrc) out[k].src = csrc; return; }
      out.push({ id: cid, name: it.name, price: it.price, v: el.dataset.v === "1", el: el, src: csrc });
    });
    return out;
  }
  function cardOf(name) {
    var k = key(name); if (!k) return null;
    var L = cards().filter(function (c) { return c.v; });
    for (var i = 0; i < L.length; i++) if (key(L[i].name) === k) return L[i];
    for (var j = 0; j < L.length; j++) { var ck = key(L[j].name); if (ck.length > 4 && (k.indexOf(ck) === 0 || ck.indexOf(k) === 0)) return L[j]; }
    // مفيش صورة؟ نعمل الكارت من المنيو نفسه (اسم + سعر) عشان كل المطاعم تطلع بنفس الشكل
    for (var n = 0; n < items.length; n++) if (key(items[n].name) === k) return { id: String(n), name: items[n].name, price: items[n].price, v: false, el: null, src: "" };
    for (var m = 0; m < items.length; m++) { var ik = key(items[m].name); if (ik.length > 4 && (ik.indexOf(k) === 0 || k.indexOf(ik) === 0)) return { id: String(m), name: items[m].name, price: items[m].price, v: false, el: null, src: "" }; }
    return null;
  }
  function showCard(id) {
    var c = null, L = cards();
    for (var i = 0; i < L.length; i++) if (L[i].v && L[i].id === String(id)) { c = L[i]; break; }
    if (!c || !c.el) return false;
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

  // ===== ١) بحث داخلي في المنيو =====
  const STOP=new Set("فيه في عندكم عندك عندكو معاكم موجود موجوده بتعملوا بتعملو بتقدموا بتقدمو بتقدمو عايز عاوز عايزه عاوزة حاجه حاجة حاجا لو سمحت من على علي بكام كام سعر اسعار تحب ممكن ايه ولا و انا نفسي بحب بتاع بتاعكم لسه لسا حضرتك ياباشا باشا يا اكل اكله طيب طب هل دلوقتي بس هو هي ده دي دا كده اللي عند بتعمل بتقدم عن اكتر اكثر اوي قول قولي ممكن مرحبا مرحبتين اهلا أهلا السلام عليكم صباح مساء الخير ازيك إزيك اخبارك شكرا تسلم تمام".split(/\s+/));
  const LEX=[
   [/كريبات|كريبه|كريب|كريبس/,/crepe/i],
   [/كفته|كفتة/,/kofta/i],
   [/فراخ|فرخه|دجاج|تشيكن|تشكن|بانيه|صدور|شيش|طاووق|تاووك|زنجر/,/chicken|tawook|tawouk|pane|breast|zinger|strips|shawerma|shish/i],
   [/لحمه|لحم|برجر|ستيك|بيف/,/beef|steak|burger|kofta|meat/i],
   [/هواوشي|حواوشي/,/hawawshi/i],
   [/سجق|سوسيس/,/sausage|sogo|sogok/i],
   [/بيتزا|بيزا/,/pizza/i],
   [/ساندوتش|سندوتش|ساندوتشات|توست/,/sandwich|toast|burger/i],
   [/مشويات|مشوي|جريل|شوي/,/grill|bbq|barbecue/i],
   [/شاورما|شاورمه/,/shawerma|shawarma/i],
   [/سمك|اسماك/,/fish/i],
   [/جمبري|روبيان|شريمب/,/shrimp|prawn/i],
   [/تونه|تونة/,/tuna/i],
   [/سلطه|سلطات/,/salad/i],
   [/شوربه|شوربة|سوب/,/soup/i],
   [/بطاطس|بطاطا|فرايز/,/potato|fries/i],
   [/جبنه|جبن|تشيز/,/cheese/i],
   [/بيض/,/egg/i],
   [/رز|ارز/,/rice/i],
   [/مكرونه|باستا|نودلز/,/pasta|noodle|macaroni/i],
   [/بيبسي/,/pepsi/i],
   [/كولا|كوكاكولا/,/cola/i],
   [/مياه|ميه|ماء/,/water/i],
   [/شاي|شاى/,/tea/i],
   [/قهوه|قهوة|نسكافيه|كابتشينو|لاتيه/,/coffee|nescafe|cappuccino|latte|tea/i],
   [/حلو|حلويات|ديسرت|كيك|شوكولاته|شوكولاتة|نوتيلا|تشوكليت/,/chocolate|cake|dessert|nutella|sweet|plain/i],
   [/ايس ?كريم|بوظه|جيلاتي/,/ice ?cream|gelato/i],
   [/فطير|فطائر/,/feteer|pie/i],
   [/كشري/,/koshary|koshari/i],
   [/فول|طعميه|فلافل/,/foul|falafel|taamia/i],
   [/شكشوكه/,/shakshuka/i],
   [/ناجتس/,/nugget/i],
   [/ميكس|مشكل/,/mix/i],
   [/وجبه|وجبات|ميل|كومبو/,/meal|box|combo/i],
   [/اطفال|كيدز/,/kids|child/i],
   [/ستربس/,/strips/i],
   [/كرانشي|مقرمش/,/crunchy/i],
   [/فاهيتا/,/fajita/i],
   [/كوردون/,/cordon/i],
   [/رانش/,/ranch/i],
   [/باربكيو|باربيكيو/,/bbq|barbecue/i],
   [/مارجريتا/,/margherita/i],
   [/سوبريم/,/supreme/i],
   [/مكسيكانو|مكسيكي/,/mexicano|mexican/i],
   [/خضار|نباتي|فيجي/,/vegetable|veggie|veg/i]
  ];
  const TAG=[[/رخيص|رخيصه|ارخص|على ?قد|ميزانيه|مبلغ|قليل/,"cheap"],[/اغلى|اغلي|غالي|فخم|افخم/,"expensive"],[/مشروب|مشروبات|عصير|drink|بيبسي|كولا|شاي|شاى|قهوه|قهوة|ساقع|سخن|مياه/,"drink"],[/صور|صوره|صورة|photo|picture|image/,"photos"]];
  const SVC=/استلام|استلم|تيك ?اواي|من الفرع|تحضير|تجهيز|يجهز|جاهز|وقت قد|مواعيد|ميعاد|فاتح|بتقفل|بتفتح|شغالين|توصيل|دليفري|بتوصل|توصلوا|مناطق|اقل (مبلغ|طلب|اوردر)|حد ادني|مينيمم|تليفون|رقمكم|رقم المطعم|الرقم|موبايل|صاله|ترابيزه|اقعد|حجز|احجز|سفري|شحن|فيزا|الدفع/;
  var MENU=[], MS=[];
  function buildMenu(){ MENU=[]; MS=[]; if(!DATA||!DATA.sections)return; DATA.sections.forEach(function(s){(s.items||[]).forEach(function(i){MENU.push({n:i.name,p:i.price,s:s.name||""})})}); MS=MENU.map(function(m){return norm(m.n+" "+m.s)}); }
  const isHot=n=>/شاي|شاى|قهوه|قهوة|نسكافيه|كابتشينو|لاتيه|هوت ?شوكولات/i.test(MENU[n].n)||/\b(tea|coffee|cappuccino|latte|nescafe|espresso|americano)\b/i.test(MENU[n].n);
  const isDrink=n=>/مشروب|drink|عصير|مياه|juice/i.test(MENU[n].s)||/كولا|بيبسي|ميرندا|سفن|مياه|ماء|عصير|فيمتو|شويبس|ريدبول|شاي|قهوه|نسكافيه|كابتشينو|فانتا/i.test(MENU[n].n)||/\b(pepsi|cola|mirinda|7 ?up|juice|water|schweppes|red ?bull|fanta|sprite)\b/i.test(MENU[n].n);
  function menuLookup(q){
    const raw=String(q||"").slice(0,140); if(!raw.trim())return null;
    if(!MENU.length)buildMenu(); if(!MENU.length)return null;
    const t=norm(raw), out={q:raw,tags:[]};
    if(SVC.test(t)){const f={};["hours","delivery","areas","minOrder","pickup","phone","address"].forEach(function(k){if(DATA[k])f[k]=String(DATA[k]).slice(0,160)});out.service=true;out.facts=f}
    const words=[],raws=[];
    raw.replace(/[^A-Za-z0-9\u0621-\u064a\s]/g," ").split(/\s+/).forEach(function(w0){
      const w=norm(w0); if(!w||w.length<2||STOP.has(w))return; const st=w.replace(/^ال/,""); if(!st||st.length<2||STOP.has(st))return;
      for(let i=0;i<TAG.length;i++)if(TAG[i][0].test(st)){if(out.tags.indexOf(TAG[i][1])<0)out.tags.push(TAG[i][1]);return}
      if(words.indexOf(st)<0){words.push(st);raws.push(w0)}});
    if(raws.length)out.asked=raws.join(" ");
    const rx=w=>{const r=[];for(let i=0;i<LEX.length;i++)if(LEX[i][0].test(w))r.push(LEX[i][1]);if(!r.length)r.push(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")));return r};
    const hits=w=>{const rs=rx(w),vs=[w],ha=w.replace(/ه$/,"");if(ha!==w&&ha.length>2){vs.push(ha);vs.push(ha+"ه")}const o=[];
      for(let n=0;n<MENU.length;n++){let ok=false;
        for(let v=0;v<vs.length&&!ok;v++)if(MS[n].indexOf(vs[v])>=0)ok=true;
        for(let j=0;j<rs.length&&!ok;j++)if(rs[j].test(MS[n]))ok=true;
        if(ok)o.push(n)}
      return o};
    const mk=n=>({name:MENU[n].n,price:MENU[n].p,sec:MENU[n].s});
    let match=[],close=[];
    if(out.tags.indexOf("drink")>=0){
      const all=[];for(let n=0;n<MENU.length;n++)if(isDrink(n))all.push(n);
      const wantHot=/سخن|سخنه|ساخن|ساخنه|هوت|شاي|شاى|قهوه|قهوة|نسكافيه|كابتشينو|hot|tea|coffee/.test(t);
      const h=all.filter(isHot);
      if(wantHot){match=h;close=all.filter(function(n){return !isHot(n)})}else{match=all.filter(function(n){return !isHot(n)}).concat(h)}
      if(!match.length&&!close.length)match=all;
    }else if(out.tags.indexOf("cheap")>=0||out.tags.indexOf("expensive")>=0){
      const pool=[];for(let n=0;n<MENU.length;n++)if(!isDrink(n)&&!/حلويات|dessert|سلط|صوص|اضاف|إضاف|sauce|salad|extra|side/i.test(MENU[n].s))pool.push(n);
      const hs=words.map(hits).filter(function(a){return a.length}),src=hs.length?pool.filter(function(n){return hs.every(function(a){return a.indexOf(n)>=0})}):[];
      const base=(src.length?src:pool).slice().sort(function(a,b){return out.tags.indexOf("cheap")>=0?MENU[a].p-MENU[b].p:MENU[b].p-MENU[a].p});
      match=base.slice(0,4);
    }else if(words.length){
      const hs=words.map(hits),miss=[];
      words.forEach(function(w,i){if(!hs[i].length)miss.push(w)});
      if(miss.length)out.missing=miss;
      else{const inter=[];for(let n=0;n<MENU.length;n++)if(hs.every(function(a){return a.indexOf(n)>=0}))inter.push(n);match=inter}
      if(!match.length){const seen={},add=function(a,c){a.slice(0,c||2).forEach(function(n){if(close.length<4&&!seen[n]){seen[n]=1;close.push(n)}})};
        add(hs[0]||[],2);add(hs[hs.length-1]||[],2);hs.forEach(function(a){add(a,1)})}
    }
    out.matches=match.slice(0,4).map(mk);out.close=close.slice(0,4).map(mk);out.found=out.matches.length>0;
    const exists=/فيه|عندكم|عندك|عندكو|موجود|بتعملوا|بتعملو|بتقدموا|بتقدمو|معاكم|لسه|لسا/.test(t);
    if(out.missing&&out.missing.length===words.length&&!exists&&!out.tags.length&&!out.service)return null;
    if(!out.matches.length&&!out.close.length&&!out.missing&&!out.tags.length&&!out.service)return null;
    out.sections=DATA.sections.map(function(s){return s.name}).slice(0,14);
    return out;
  }

  // ===== ٢) الرد من الـAPI (الصياغة للذكاء، مفيش رد جاهز هنا) =====
  const API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/sales-chat";
  const kind=function(){const m=location.href.match(/\/demos\/([a-z0-9-]+)\//);return m?m[1]:"restaurants"};
  const ask=async function(h,q,lk){
    const site=DATA?Object.assign({},DATA):{};
    if(lk)site.lookup=lk;
    try{
      const r=await fetch(API,{method:"POST",signal:AbortSignal.timeout(20000),headers:{"Content-Type":"application/json"},body:JSON.stringify({type:kind(),site:site,messages:(h||[]).slice(-10)})});
      const j=await r.json();
      if(j&&j.ok!==false&&j.reply)return j.reply;
    }catch(e){}
    return "";
  };
  const contact=function(){const w=((DATA&&DATA.whatsapp)||"").replace(/^20/,"0"),p=(DATA&&DATA.phone)||"";return p||w?"كلّم المطعم على "+(p||w):"كلّم المطعم مباشرة"};
  var orig=null;
  Object.defineProperty(window,"askBot",{
    configurable:true,
    get:function(){return async function(h,q){
      try{await ready}catch(e){}
      const lk=menuLookup(q);
      const r=await ask(h,q,lk);
      if(r)return r;
      return "معلش، مش قادر أرد دلوقتي. جرّب تاني بعد شوية أو "+contact()+".";
    };},
    set:function(v){orig=v;}
  });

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
    // لو الذكاء كتب الأصناف والأسعار جوه جملة، نفصلهم سطور لوحدهم — نفس كلامه بالحرف، مفيش زيادة
    var ITEMS = items.map(function (it, i) { return { i: i, n: norm(it.name), p: String(it.price) }; })
      .filter(function (x) { return x.n.length >= 3; })
      .sort(function (a, b) { return b.n.length - a.n.length; });
    function pairsOf(text) {
      var t = norm(text), used = [], out = [];
      ITEMS.forEach(function (x) {
        var from = 0, at;
        while ((at = t.indexOf(x.n, from)) >= 0) {
          from = at + 1;
          var end = at + x.n.length, clash = false;
          for (var u = 0; u < used.length; u++) if (at < used[u][1] && end > used[u][0]) { clash = true; break; }
          if (clash) continue;
          var m = t.slice(end, end + 16).match(/^[^0-9]{0,6}?([0-9][0-9.,]*)/);
          if (!m || m[1].replace(/[.,]/g, "") !== x.p.replace(/[.,]/g, "")) continue;
          used.push([at, end + m[0].length]);
          out.push({ at: at, end: end + m[0].length, name: items[x.i].name, price: items[x.i].price });
          from = end + m[0].length;
        }
      });
      return out.sort(function (a, b) { return a.at - b.at; });
    }
    [].forEach.call([].slice.call(bub.children), function (el) {
      if (el.nodeType !== 1 || el.children.length || el.classList.contains("row") || el.classList.contains("icards") || el.classList.contains("hint")) return;
      var t = (el.textContent || "").trim();
      if (!t) return;
      var hits = pairsOf(t);
      if (!hits.length) return;
      if (hits[0].at === 0 && /^[\s:،.\-–ج]*$/.test(t.slice(hits[hits.length - 1].end))) return;
      var nodes = [];
      var lead = t.slice(0, hits[0].at).replace(/[\s:،.\-–]+$/, "").trim();
      var tail = t.slice(hits[hits.length - 1].end).replace(/^\s*(?:ج\.?\s*م?|جنيه|EGP)(?![\u0621-\u064A])\s*/i, "").replace(/^[\s:،.\-–]+/, "").trim();
      if (lead) { var dl = document.createElement("div"); dl.textContent = /[.!؟?:]$/.test(lead) ? lead : lead + ":"; nodes.push(dl); }
      hits.forEach(function (h) { var di = document.createElement("div"); di.textContent = h.name + ": " + h.price + " ج"; nodes.push(di); });
      if (tail) { var dt = document.createElement("div"); dt.textContent = tail; nodes.push(dt); }
      nodes.forEach(function (n) { el.parentNode.insertBefore(n, el); });
      el.remove();
    });
    var rows = bub.querySelectorAll(".row"), linked = 0, imgLinked = 0;

    // سطور رد عربي «اسم الصنف: 220 ج» → كروت صور (الأسماء اللاتينية بتيجي صفوف من core)
    var agrid = null, alinked = 0;
    [].forEach.call([].slice.call(bub.children), function (el) {
      if (el.nodeType !== 1 || el.children.length || el.classList.contains("row") || el.classList.contains("icards") || el.classList.contains("hint")) return;
      var t = (el.textContent || "").trim();
      var m = t.match(/^[\u2022\-\s]*(.+?)\s*[:\uFF1A\-\u2013\u2014]\s*([0-9\u0660-\u0669][0-9\u0660-\u0669.,]*)\s*(?:ج|جنيه)?\s*[.،,]*\s*$/);
      if (!m) return;
      var c = cardOf(m[1].trim()); if (!c) return;
      if (!agrid) { agrid = document.createElement("div"); agrid.className = "icards"; el.parentNode.insertBefore(agrid, el); }
      var src = c.src || "";
      var card = document.createElement("button");
      card.type = "button"; card.className = "icard"; card.dataset.n = c.id;
      card.setAttribute("aria-label", c.name + " — " + c.price + " ج، شوفه في المنيو");
      if (src) { imgLinked++; var im2 = document.createElement("img"); im2.src = src; im2.alt = c.name; im2.loading = "lazy"; im2.decoding = "async"; card.append(im2); }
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
      var src = c.src || "";
      var card = document.createElement("button");
      card.type = "button"; card.className = "icard"; card.dataset.n = c.id;
      card.setAttribute("aria-label", c.name + " — " + c.price + " ج، شوفه في المنيو");
      if (src) { imgLinked++; var im = document.createElement("img"); im.src = src; im.alt = c.name; im.loading = "lazy"; im.decoding = "async"; card.append(im); }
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
    if (imgLinked && !bub.querySelector(".hint")) {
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
  // ===== صفحة تعديل الأسعار (من غير باسورد) =====
  function prcMoney(v) { var n = Number(v); return isFinite(n) ? String(Math.round(n * 100) / 100) : ""; }
  var prcBtn = null, prcPage = null;
  function prcToggle() {
    if (!prcBtn) return;
    prcBtn.classList.toggle("on", SLUG && !location.hash);
  }
  function prcOpen() {
    if (!prcPage) return;
    var box = prcPage.querySelector(".prc-b");
    box.textContent = "";
    var msg = prcPage.querySelector(".prc-m");
    msg.textContent = "";
    if (!DATA || !DATA.sections) { box.textContent = "استنى الصفحة تحمّل الأول."; prcPage.classList.add("on"); return; }
    DATA.sections.forEach(function (sec) {
      var h = document.createElement("div"); h.className = "prc-sec"; h.textContent = sec.name || "";
      box.append(h);
      (sec.items || []).forEach(function (it) {
        var row = document.createElement("div"); row.className = "prc-row";
        var nm = document.createElement("div"); nm.className = "nm"; nm.textContent = it.name;
        var orig = (typeof it.orig === "number") ? it.orig : it.price;
        var cur = (typeof PRICES[it.name] === "number") ? PRICES[it.name] : it.price;
        var small = document.createElement("small"); small.textContent = "الأصلي: " + prcMoney(orig) + " ج"; nm.append(small);
        var inp = document.createElement("input");
        inp.type = "number"; inp.inputMode = "decimal"; inp.min = "0"; inp.step = "any"; inp.value = prcMoney(cur);
        inp.setAttribute("data-name", it.name); inp.setAttribute("data-orig", String(orig));
        row.append(nm, inp); box.append(row);
      });
    });
    prcPage.classList.add("on");
  }
  function prcClose() { if (prcPage) prcPage.classList.remove("on"); }
  async function prcSave() {
    if (!prcPage) return;
    var msg = prcPage.querySelector(".prc-m"), btn = prcPage.querySelector(".prc-s");
    var map = {};
    [].forEach.call(prcPage.querySelectorAll(".prc-b input"), function (inp) {
      var name = inp.getAttribute("data-name"), orig = Number(inp.getAttribute("data-orig")), v = Number(inp.value);
      if (!isFinite(v) || v <= 0) return;
      if (Math.abs(v - orig) > 0.001) map[name] = Math.round(v * 100) / 100;
    });
    btn.disabled = true; msg.textContent = "بنحفظ…";
    try {
      var r = await fetch(PRICES_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "set", slug: SLUG, prices: map }) });
      var j = await r.json().catch(function () { return null; });
      if (j && j.ok) { msg.textContent = "اتحفظ. بنحدّث الصفحة…"; location.reload(); return; }
      msg.textContent = (r && !r.ok) ? "خدمة الحفظ مش متاحة دلوقتي. جرّب تاني بعد شوية." : "مش قادر أحفظ دلوقتي. جرّب تاني.";
    } catch (e) {
      msg.textContent = "مفيش اتصال. جرّب تاني.";
    }
    btn.disabled = false;
  }
  function prcInit() {
    if (!SLUG) return;
    prcBtn = document.createElement("button");
    prcBtn.id = "prcBtn"; prcBtn.type = "button"; prcBtn.textContent = "⚙ الأسعار";
    prcBtn.onclick = prcOpen;
    prcPage = document.createElement("div"); prcPage.id = "prcPage";
    var h = document.createElement("div"); h.className = "prc-h";
    var t = document.createElement("b"); t.textContent = "أسعار الأصناف";
    var x = document.createElement("button"); x.type = "button"; x.textContent = "إغلاق"; x.onclick = prcClose;
    h.append(t, x);
    var b = document.createElement("div"); b.className = "prc-b";
    var f = document.createElement("div"); f.className = "prc-f";
    var sv = document.createElement("button"); sv.type = "button"; sv.className = "prc-s"; sv.textContent = "حفظ الأسعار"; sv.onclick = prcSave;
    var m = document.createElement("p"); m.className = "prc-m";
    f.append(sv, m);
    prcPage.append(h, b, f);
    document.body.append(prcBtn, prcPage);
    addEventListener("hashchange", prcToggle);
    prcToggle();
  }
  ready.then(prcInit).catch(function () { });

  watch();
})();
