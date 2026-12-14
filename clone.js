// «اقتبس من موقع»: الذكاء (بمفاتيح الإعدادات) بيقرا ترتيب السكرين شوت ويرجّع اختيارات شكل بس (مفيش نص ولا صور بتتنقل).
// المفاتيح على السيرفر (دالة clone-look).
window.cloneUI = (S, anchor, url, password) => {
  const O = { homeShape: ["full", "card", "circle", "glass"], askShape: ["classic", "center", "simple"], btnShape: ["round", "soft", "square"],
    cols: [1, 2], card: ["flat", "shadow", "outline", "line"], head: ["band", "center", "underline", "side"], space: ["tight", "wide"], align: ["start", "center"] };
  const box = document.createElement("fieldset");
  box.innerHTML = `<b>اقتبس من موقع</b>
<label>سكرين شوت (لحد ٤ صور)<input type="file" id="gs" accept="image/*" multiple></label>
<button type="button" id="gx">إلغاء الاقتباس</button><p id="gm"></p>`;
  anchor.before(box);
  const q = s => box.querySelector(s), say = t => { q("#gm").textContent = t; };
  const b64 = async f => { const b = await createImageBitmap(f), k = Math.min(1, 1400 / Math.max(b.width, b.height)), c = document.createElement("canvas"); c.width = b.width * k; c.height = b.height * k; c.getContext("2d").drawImage(b, 0, 0, c.width, c.height); return c.toDataURL("image/jpeg", .8).split(",")[1]; };
  const set = (id, v) => { const e = document.querySelector("#" + id); if (e) e.value = v; };
  q("#gx").onclick = () => { delete S.clone; say("اتلغى الاقتباس"); };
  q("#gs").onchange = async e => {
    const files = [...e.target.files].slice(0, 4);
    if (!files.length) return;
    try {
      say("بقرا الشكل… ممكن ياخد دقيقة");
      const j = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password, images: await Promise.all(files.map(b64)) }) }).then(r => r.json());
      if (!j.ok) throw Error(j.tried ? "ولا مفتاح نفع: " + (j.tried.join("، ") || "مفيش مفاتيح شغالة") : "الخدمة رفضت الطلب: " + (j.error || ""));
      const a = j.look;
      // بنقبل القيم المعروفة بس
      const v = k => O[k].includes(a[k]) ? a[k] : O[k][0];
      set("s_homeShape", v("homeShape") === "full" ? "" : v("homeShape"));
      set("s_askShape", v("askShape") === "classic" ? "" : v("askShape"));
      set("s_btnShape", v("btnShape"));
      set("lib", "");
      S.clone = { cols: v("cols"), card: v("card"), head: v("head"), space: v("space"), align: v("align") };
      say("التصميم جاهز (بمفتاح " + j.via + "). شوفه في المعاينة، ولو عجبك احفظ وانشر.");
      box.dispatchEvent(new Event("input", { bubbles: true }));
    } catch (err) { say(err.message || "حصل خطأ، جرّب تاني"); }
    e.target.value = "";
  };
};
