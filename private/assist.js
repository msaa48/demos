// زرار المساعد العايم للنسخة طبق الأصل: جوه Shadow DOM فمبيلمسش تصميم الصفحة.
(() => {
  const me = document.currentScript, pos = me.dataset.pos || "br", name = document.title || "الموقع";
  const host = document.createElement("div"), root = host.attachShadow({ mode: "closed" });
  const P = { br: "bottom:16px;right:16px", bl: "bottom:16px;left:16px", bc: "bottom:16px;left:50%;transform:translateX(-50%)", mr: "top:50%;right:0", ml: "top:50%;left:0" }[pos] || "bottom:16px;right:16px";
  root.innerHTML = `<style>*{box-sizing:border-box;font:15px system-ui}.b{position:fixed;${P};z-index:2147483647;border:0;border-radius:999px;background:#1f8f4e;color:#fff;padding:12px 18px;box-shadow:0 4px 16px #0005}
.p{position:fixed;inset:auto 8px 8px 8px;max-width:420px;margin-inline:auto;height:60vh;z-index:2147483647;background:#fff;color:#222;border-radius:16px;box-shadow:0 8px 32px #0006;display:none;flex-direction:column;direction:rtl}.p.on{display:flex}
.l{flex:1;overflow:auto;padding:12px}.l p{margin:6px 0;padding:8px 12px;border-radius:12px;background:#eee}.l p.me{background:#d9f2e3}.f{display:flex;gap:6px;padding:8px}.f input{flex:1;padding:10px;border:1px solid #ccc;border-radius:999px}.f button,.x{border:0;border-radius:999px;background:#1f8f4e;color:#fff;padding:10px 16px}.x{background:#999;margin:8px 8px 0;align-self:flex-start}</style>
<button class="b">اسأل المساعد</button><div class="p"><button class="x">إغلاق</button><div class="l"><p>اسألني عن أي حاجة في الموقع</p></div><div class="f"><input placeholder="اكتب سؤالك"><button>ابعت</button></div></div>`;
  document.body.append(host);
  const q = s => root.querySelector(s), panel = q(".p"), log = q(".l"), inp = q("input"), msgs = [];
  q(".b").onclick = () => panel.classList.add("on"); q(".x").onclick = () => panel.classList.remove("on");
  const add = (t, c) => { const p = document.createElement("p"); p.textContent = t; if (c) p.className = c; log.append(p); log.scrollTop = 1e6; };
  q(".f button").onclick = async () => {
    const t = inp.value.trim(); if (!t) return; inp.value = ""; add(t, "me"); msgs.push({ role: "user", text: t });
    const text = (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 14000);
    const j = await fetch("https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/sales-chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "restaurants", site: { name, content: text }, messages: msgs }) }).then(r => r.json()).catch(() => ({ reply: "مفيش اتصال، جرّب تاني" }));
    add(j.reply); msgs.push({ role: "assistant", text: j.reply });
  };
})();
