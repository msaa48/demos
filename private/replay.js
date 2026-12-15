// بيعيد تفاعلات الموقع الأصلي في النسخة: كل زرار اتسجّل تغيّره (attributes/عناصر) وقت التسجيل.
(() => {
  const el = document.getElementById("__rec"); if (!el) return;
  let R; try { R = JSON.parse(el.textContent); } catch { return; }
  const q = id => document.querySelector('[data-mid="' + id + '"]');
  const ins = (p, h, b) => { const P = q(p); if (!P) return; const t = document.createElement("template"); t.innerHTML = h; const n = t.content.firstElementChild; if (n) P.insertBefore(n, b && q(b) || null); };
  const del = id => { const e = q(id); if (e) e.remove(); };
  const apply = (muts, fwd) => { for (const m of fwd ? muts : [...muts].reverse()) {
    if (m.t === "a") { const e = q(m.id); if (!e) continue; const v = fwd ? m.v : m.o; v === null ? e.removeAttribute(m.n) : e.setAttribute(m.n, v); }
    else if (m.t === "add") fwd ? ins(m.p, m.h, m.b) : del(m.i);
    else if (m.t === "rm") fwd ? del(m.id) : ins(m.p, m.h, m.b);
  } };
  const on = {};
  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-cid]"); if (!t) return;
    const c = t.dataset.cid, r = R[c]; if (!r) return;
    e.preventDefault(); e.stopPropagation();
    on[c] = !on[c]; apply(r, on[c]);
  }, true);
})();
