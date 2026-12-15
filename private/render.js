// بيرسم الديمو الخاص من data.json (أو window.PREVIEW) ويركّب المساعد والطلب.
(async () => {
  const D = window.PREVIEW || await fetch("data.json", { cache: "no-store" }).then(r => r.json());
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fill = (h, m) => h.replace(/\{\{(\w+)\}\}/g, (_, k) => esc(m[k]));
  const doc = new DOMParser().parseFromString(D.look.html, "text/html");
  doc.querySelectorAll("script,iframe,object,embed,link,meta,base,form").forEach(e => e.remove());
  doc.querySelectorAll("*").forEach(e => [...e.attributes].forEach(a => { if (/^on/i.test(a.name) || /javascript:/i.test(a.value) || (/^(src|href)$/i.test(a.name) && /^(https?:)?\/\//i.test(a.value))) e.removeAttribute(a.name); }));
  const cart = new Map();
  const sec = doc.querySelector("[data-section]"), item = doc.querySelector("[data-item]");
  if (item) {
    const itemT = item.outerHTML, mark = doc.createComment("i");
    item.replaceWith(mark);
    const items = s => s.items.map(i => fill(itemT, { item: i.name, desc: i.desc, price: i.price }).replace(/data-add(=""|='')?/, `data-add="${esc(i.name)}"`)).join("");
    if (sec && !itemT.includes("data-section")) {
      const t = sec.outerHTML;
      sec.outerHTML = D.sections.map(s => fill(t.replace("<!--i-->", () => items(s)), { section: s.name })).join("");
    } else mark.parentNode.innerHTML = D.sections.map(items).join("");
  }
  const vars = Object.entries(D.values || {}).filter(([, v]) => /^#[0-9a-f]{6}$/i.test(v)).map(([k, v]) => `--${k}:${v}`).join(";");
  const st = document.createElement("style");
  st.textContent = D.look.css.replace(/<\/style|@import[^;]*;/gi, "") + `:root{${vars}}img:not([src]){display:none}
.ai{font:16px system-ui;background:#fff;color:#222;border:1px solid #0002;border-radius:16px;padding:12px;margin:12px}.ai div{max-height:220px;overflow:auto}.ai input{width:65%;padding:10px}.ai button,.wa{padding:10px 16px;border:0;border-radius:999px;background:#1f8f4e;color:#fff}.wa{position:fixed;bottom:12px;left:12px;z-index:50}`;
  document.head.append(st);
  document.title = D.name;
  document.body.innerHTML = fill(doc.body.innerHTML, { ...D.values, ...D });
  document.querySelectorAll("img[data-img]").forEach(i => { const v = D.images?.[i.dataset.img]; if (v) i.src = v; else i.removeAttribute("src"); });

  const wa = document.createElement("button"); wa.className = "wa"; wa.textContent = "اطلب واتساب";
  wa.onclick = () => window.open(`https://wa.me/${D.whatsapp}?text=` + encodeURIComponent([...cart].map(([n, q]) => `${n} × ${q}`).join("\n")), "_blank");
  document.body.append(wa);
  document.addEventListener("click", e => { const b = e.target.closest("[data-add]"); if (!b) return; const n = b.dataset.add; cart.set(n, (cart.get(n) || 0) + 1); wa.textContent = `اطلب (${[...cart.values()].reduce((a, b) => a + b)})`; });

  const box = document.createElement("div"); box.className = "ai";
  box.innerHTML = `<div><p>اسألني عن أي حاجة في المنيو</p></div><input placeholder="اكتب سؤالك"> <button type="button">ابعت</button>`;
  (document.querySelector("[data-ask]") || document.body).append(box);
  const msgs = [], log = box.querySelector("div"), inp = box.querySelector("input");
  const add = t => { const p = document.createElement("p"); p.textContent = t; log.append(p); log.scrollTop = 1e6; };
  box.querySelector("button").onclick = async () => {
    const t = inp.value.trim(); if (!t) return; inp.value = ""; add("أنت: " + t); msgs.push({ role: "user", text: t });
    const { look, images, values, ...site } = D;
    const j = await fetch("https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/sales-chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "restaurants", site: { ...site, ...values }, messages: msgs }) }).then(r => r.json()).catch(() => ({ reply: "مفيش اتصال، جرّب تاني" }));
    add(j.reply); msgs.push({ role: "assistant", text: j.reply });
  };
})();
