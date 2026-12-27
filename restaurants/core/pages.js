// صفحات المطعم: الرئيسية (أول ما يفتح) + المنيو (#menu، زي ما هي) + المساعد (#ask، شكل فقط).
// الرئيسية والمساعد طبقتين فوق المنيو، فالمنيو نفسه ما بيتلمسش. الألوان من متغيرات --p --bg --fg --g --y.
window.initPages = async (D, col) => {
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const dark = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114 < 140; };
  const css = el("style");
  css.textContent = `
.pg{position:fixed;inset:0;z-index:20;overflow:auto;background:var(--bg);color:var(--fg);display:none}.pg.on{display:flex;flex-direction:column}
.pg button{font:inherit;cursor:pointer;transform:none}.pg button:focus-visible,#bk:focus-visible{outline:3px solid var(--fg);outline-offset:3px}
.pin{width:100%;max-width:620px;margin:0 auto;flex:1 0 auto;display:flex;flex-direction:column}
.ph{position:relative;flex:1 0 auto;min-height:440px;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;padding:24px 20px 46px;color:#fff;overflow:hidden;background:radial-gradient(circle at 75% 18%,#ffffff38,transparent 45%),linear-gradient(160deg,var(--p),color-mix(in srgb,var(--p) 35%,#000))}
.ph>img.cv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:zm 9s ease-out both}
.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(#0000 35%,#000a 68%,#000e)}
.ph>*:not(.cv){position:relative;z-index:1}
.lg{width:112px;height:112px;border-radius:50%;object-fit:contain;background:#fff;padding:4px;border:4px solid var(--y,#fff);box-shadow:0 10px 30px #0008}
.ph h1{margin:12px 0 0;font-size:2.3rem;line-height:1.35;text-wrap:balance;text-shadow:0 3px 14px #000a;color:#fff}
.ph p{margin:4px 0 0;font-size:1.05rem;line-height:1.7;max-width:30ch;text-shadow:0 2px 8px #000c}
.ac{position:relative;z-index:2;margin-top:-26px;border-radius:28px 28px 0 0;background:var(--bg);padding:22px 20px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:14px}
.pg .go{min-height:66px;border-radius:20px;font-size:1.3rem;font-weight:800;border:0;box-shadow:none}
.pg .go.a{background:var(--p);color:#fff;box-shadow:0 10px 24px color-mix(in srgb,var(--p) 40%,transparent)}
.pg .go.b2{background:var(--y,transparent);color:var(--yt,var(--fg));border:3px solid var(--y,var(--p))}
.pg .go:active{translate:0 2px}
.dm{margin:0;text-align:center;font-size:.75rem;opacity:.65}
.pg .back,#bk{background:#fff!important;color:#1d1d1d!important;-webkit-text-fill-color:#1d1d1d;text-shadow:none!important;border:0;border-radius:999px;padding:8px 16px;min-height:40px;font-weight:700;box-shadow:0 3px 12px #0005}
.ph .back{position:absolute;z-index:3}
.hd{background:var(--g,var(--p));color:#fff;display:flex;align-items:center;gap:12px;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 14px;border-radius:0 0 26px 26px}
.hd .lg{width:58px;height:58px;border-width:3px;padding:2px;box-shadow:none}.hd b{flex:1;font-size:1.25rem;text-shadow:0 1px 4px #0006}
.chat{flex:1 1 0;min-height:0;overflow:auto;padding:24px 16px;display:flex;flex-direction:column;gap:10px}.bub{flex-shrink:0}.pg .order{margin:0 16px;min-height:46px;flex-shrink:0;border:0;border-radius:999px;background:var(--y,var(--p));color:var(--yt,#fff);font-weight:800}.row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:4px 0;border-bottom:1px dashed #0002}.row b{white-space:nowrap;color:var(--p)}
.bub{align-self:flex-start;max-width:85%;background:#fff;color:#222;border:2px solid var(--y,var(--p));border-radius:22px;border-start-start-radius:4px;padding:14px 18px;font-size:1.15rem;line-height:1.8;box-shadow:0 8px 22px #0001}
.inp{display:flex;gap:8px;padding:12px 16px calc(16px + env(safe-area-inset-bottom,0px))}
.inp input{flex:1;min-width:0;width:auto;margin:0;background:#fff;color:#222;border:1px solid #0002;border-radius:999px;padding:13px 18px;font:inherit}
.pg .inp button{background:var(--p);color:#fff;border:0;border-radius:999px;padding:13px 20px;font-weight:800}
.bub.me{align-self:flex-end;background:var(--p);color:#fff;border-color:var(--p);border-radius:22px;border-start-end-radius:4px}
#bk{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));inset-inline-start:10px;z-index:8;font:700 .95rem inherit;font-family:inherit;cursor:pointer;display:none}
@keyframes zm{from{transform:scale(1.12)}to{transform:none}}@media (prefers-reduced-motion:reduce){.ph>img.cv{animation:none}}`;
  // أشكال الصفحات وشكل الأزرار وألوان كل جزء (من الترس)
  css.textContent += `
.h-card .ph{margin:14px 14px 40px;border-radius:32px;box-shadow:0 14px 34px #0004}.h-card .ac{margin-top:-14px}
.h-circle .ph{background:var(--bg);color:var(--fg);justify-content:center;padding-bottom:24px}.h-circle .ph:after{display:none}.h-circle .ph>img.cv{position:static;width:min(78vw,340px);height:min(78vw,340px);border-radius:50%;border:8px solid var(--y,var(--p));box-shadow:0 18px 40px #0004;animation:none;margin-bottom:-50px}.h-circle .ph h1,.h-circle .ph p{color:var(--fg);text-shadow:none}
.h-glass .ph{min-height:100%;padding-bottom:230px}.h-glass .ac{margin:-216px 16px 16px;border-radius:28px;background:color-mix(in srgb,var(--bg) 78%,transparent);backdrop-filter:blur(14px)}
.a-center .hd{flex-direction:column;text-align:center;border-radius:0 0 50% 50%/0 0 34px 34px;padding-bottom:24px}.a-center .hd b{flex:none}.a-center .hd .lg{width:80px;height:80px}.a-center .hd .back{position:absolute;inset-inline-end:12px;top:12px}
.a-simple .hd{background:var(--bg);color:var(--fg);border-bottom:3px solid var(--p);border-radius:0}.a-simple .hd b{text-shadow:none}.a-simple .bub{border-width:0;border-radius:8px}`;
  const R = { round: "999px", soft: "14px", square: "3px" }[D.btnShape];
  if (R) css.textContent += `html body button,html body .inp input{border-radius:${R}!important}`;
  const K = D.clone;
  if (K) {
    const m = "html body main[class]";
    css.textContent += `${m} .sec{width:auto;min-width:0;display:grid;grid-template-columns:repeat(${K.cols === 2 ? 2 : 1},minmax(0,1fr));gap:${K.space === "wide" ? 18 : 8}px}${m} .sec h2{grid-column:1/-1}
${m} .it{display:flex;flex-direction:column;align-items:${K.align === "center" ? "center;text-align:center" : "flex-start;text-align:start"};justify-content:space-between;gap:8px;margin:0;width:auto;min-width:0;transform:none}${m} .it>*{max-width:100%;overflow-wrap:anywhere;margin:0}${m} .it button{min-width:38px;margin:0;padding:8px 10px}`;
    css.textContent += `${m} .it{${{ flat: "border:0;box-shadow:none;background:color-mix(in srgb,var(--p) 8%,var(--bg));border-radius:18px;padding:14px", shadow: "border:0;box-shadow:0 8px 22px #0002;background:#fff;color:#222;border-radius:20px;padding:14px", outline: "border:2px solid var(--p);box-shadow:none;background:transparent;border-radius:14px;padding:12px", line: "border:0;border-bottom:1px solid #8884;box-shadow:none;background:transparent;border-radius:0;padding:12px 2px" }[K.card] || ""}}`;
    css.textContent += `${m} .sec h2{${{ band: "background:var(--g,var(--p));color:#fff;border:0;border-radius:12px;padding:10px 16px", center: "background:none;color:var(--p);text-align:center;border:0", underline: "background:none;color:var(--fg);border:0;border-bottom:4px solid var(--p);border-radius:0;padding:4px 0", side: "background:none;color:var(--fg);border:0;border-inline-start:8px solid var(--p);border-radius:0;padding:2px 12px" }[K.head] || ""};text-shadow:none;transform:none}`;
  }
  const C = D.colors || {}, ok = v => /^#[0-9a-f]{6}$/i.test(v || "");
  [["bg", "html body,html body .pg,html body .bar{background:V!important}"], ["fg", "html body,html body .pg{color:V!important}"],
   ["p", "html body{--p:V!important}"], ["bt", "html body button,html body .pg .go{color:V!important}"],
   ["cb", "html body main .it,html body main .box,html body .bub:not(.me),html body .ac{background:V!important}"],
   ["ct", "html body main .it,html body main .it *:not(button),html body main .box,html body .bub:not(.me){color:V!important}"]
  ].forEach(([k, rule]) => { if (ok(C[k])) css.textContent += rule.replace(/V/g, C[k]); });
  document.head.append(css);
  const root = document.documentElement.style;
  if (col.g) root.setProperty("--g", col.g);
  if (col.y) { root.setProperty("--y", col.y); root.setProperty("--yt", dark(col.y) ? "#fff" : "#221a10"); }

  const home = el("section", "pg h-" + (D.homeShape || "full")), ask = el("section", "pg a-" + (D.askShape || "classic"));
  const btn = (cls, text, to) => { const b = el("button", cls, text); b.type = "button"; b.onclick = () => { location.hash = to; }; return b; };
  // تتحط فورًا عشان المنيو ما يبانش لحظة قبل الرئيسية
  document.body.append(home, ask);
  const bk = btn("", "رجوع", ""); bk.id = "bk"; document.body.append(bk);
  // المساعد مدموج جوه المنيو على حسب التصميم المقتبس
  const place = D.clone && D.clone.ask, main = document.querySelector("main");
  let helper;
  if (place === "float" || place === "banner") {
    helper = btn("helper " + place, "", "ask");
    helper.append(el("span", "", "💬"), el("b", "", place === "float" ? "اسأل المساعد" : "محتار تاكل إيه؟ اسأل المساعد"));
    const first = main && main.querySelector(".sec");
    if (place === "banner" && first && first.querySelector("h2")) first.querySelector("h2").after(helper); else { helper.className = "helper float"; document.body.append(helper); }
    css.textContent += `html body .helper{display:none;align-items:center;justify-content:center;gap:10px;font-family:inherit;border:0;cursor:pointer;background:var(--g,var(--p));color:#fff;box-shadow:0 8px 22px #0004}
html body .helper.banner{grid-column:1/-1;width:100%;margin:6px 0;padding:18px;border-radius:22px;font-size:1.1rem}.helper span{font-size:1.5rem}
html body .helper.float{position:fixed;inset-inline-end:12px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:8;border-radius:999px;padding:12px 18px}`;
  }
  const show = () => {
    const h = location.hash, menu = h === "#menu";
    home.classList.toggle("on", !menu && h !== "#ask");
    ask.classList.toggle("on", h === "#ask");
    bk.style.display = menu ? "block" : "none";
    if (helper) helper.style.setProperty("display", menu ? "flex" : "none", "important");
    document.body.style.overflow = menu ? "" : "hidden";
    document.body.style.paddingTop = menu ? "46px" : "";
    window.scrollTo(0, 0);
  };
  addEventListener("hashchange", show); show();

  const m = window.MEDIA || await fetch("media.json", { cache: "no-store" }).then(r => r.ok ? r.json() : null).catch(() => null) || {};
  const img = (src, cls) => { const i = el("img", cls); i.src = src; i.alt = ""; i.onerror = () => i.remove(); return i; };
  const logo = m.logo || D.logo, hero = m.hero || D.hero;

  const top = el("div", "ph"), acts = el("div", "ac"), in1 = el("div", "pin");
  if (hero) top.append(img(hero, "cv"));
  if (logo) top.append(img(logo, "lg"));
  top.append(el("h1", "", D.name));
  if (D.about) top.append(el("p", "", D.about));
  acts.append(btn("go a", "اطلب من المنيو", "menu"), btn("go b2", "اطلب من المساعد", "ask"));
  if (D.live !== true || !D.whatsapp) acts.append(el("p", "dm", "ده نموذج تجريبي، مش الموقع الرسمي للمطعم"));
  in1.append(top, acts); home.append(in1);

  const head = el("div", "hd"), chat = el("div", "chat"), inp = el("div", "inp"), in2 = el("div", "pin");
  in2.style.cssText = "flex:1 1 0;min-height:0";
  if (logo) head.append(img(logo, "lg"));
  head.append(el("b", "", D.name), btn("back", "رجوع", ""));
  chat.append(el("div", "bub", D.askLine || "اسألني عن أي حاجة في المنيو"));
  const box = el("input"), snd = el("button", "", "إرسال"), hist = [];
  box.placeholder = "اكتب سؤالك…"; box.enterKeyHint = "send"; box.setAttribute("aria-label", "سؤالك"); snd.type = "button";
  const say = (cls, text) => { const b = el("div", cls, text); chat.append(b); b.scrollIntoView({ block: "end" }); return b; };
  // كل سطر لوحده، والصنف الإنجليزي وسعره في سطر واحد (الاسم LTR والسعر جنبه)
  const fill = (bubble, text) => {
    bubble.textContent = "";
    const item = /([A-Za-z][A-Za-z0-9 '&+.\/-]*?)\s*[(:–-]?\s*(?<![A-Za-z0-9])(\d+(?:\.\d+)?)(?![A-Za-z0-9])\s*(?:جنيه|ج(?![\u0621-\u064A]))?\s*\)?/g;
    const line = t => { t = t.replace(/^[\s،,.؛:)(-]+|[\s،,(-]+$/g, "").replace(/^و$/, "").replace(/\s+و$/, ""); if (t) { const d = el("div", "", t); d.dir = "auto"; bubble.append(d); } };
    text.split("\n").forEach(l => {
      let at = 0;
      for (const x of l.matchAll(item)) {
        line(l.slice(at, x.index));
        const row = el("div", "row"), name = el("bdi", "", x[1]); name.dir = "ltr";
        row.append(name, el("b", "", x[2] + " ج")); bubble.append(row); at = x.index + x[0].length;
      }
      line(l.slice(at));
    });
  };
  const send = async () => {
    const q = box.value.trim();
    if (!q || snd.disabled || !window.askBot) return;
    snd.disabled = true; box.value = ""; say("bub me", q); hist.push({ role: "user", text: q });
    const wait = say("bub", "…"), reply = await window.askBot(hist, q);
    fill(wait, reply); order.style.display = "block"; hist.push({ role: "model", text: reply }); snd.disabled = false; wait.scrollIntoView({ block: "end" });
  };
  snd.onclick = send; box.onkeydown = e => { if (e.key === "Enter") send(); };
  inp.append(box, snd);
  const order = btn("order", "اطلب من المنيو", "menu"); order.style.display = "none";
  in2.append(head, chat, order, inp); ask.append(in2);
};
