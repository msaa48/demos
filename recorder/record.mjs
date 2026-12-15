// بيفتح الموقع بحجم موبايل، بيسجّل فيديو وهو بينزل بالراحة، ويطلّع ٤ لقطات.
// لو الموقع حاجبنا أو محتاج تسجيل دخول بيبلّغ بالسبب بدل ما يطلّع فيديو فاضي.
import { chromium } from "playwright";
import { readFile, stat, mkdir, copyFile, writeFile } from "node:fs/promises";

const { JOB_ID, JOB_TOKEN, SITE_URL, API } = process.env;
const DIR = "out", W = 390, H = 844;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const post = async body => { const r = await fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: JOB_ID, token: JOB_TOKEN, ...body }) }); return r.json().catch(() => ({})); };

// أسباب الفشل: السبب بيتحوّل لرسالة عربي في الترس
const RE = {
  captcha: /captcha|recaptcha|hcaptcha|verify you are human|are you a robot|i'm not a robot|أثبت أنك/i,
  bot: /just a moment|checking your browser|attention required|access denied|unusual traffic|request blocked|cf-chl|ddos protection|pardon our interruption/i,
  geo: /not available in your (country|region)|unavailable in your (country|region)|غير متاح في (بلدك|منطقتك)/i,
};

async function upload(urls, name, mime) {
  const body = await readFile(`${DIR}/${name}`);
  const r = await fetch(urls[name], { method: "PUT", headers: { "Content-Type": mime, "x-upsert": "true" }, body });
  if (!r.ok) throw Error(`upload ${name} ${r.status}`);
}

async function finish(res, files = []) {
  let shots = [], video = null;
  if (files.length) {
    const j = await post({ action: "sign", files: files.map(f => f.name) });
    if (!j.ok) throw Error("sign failed");
    for (const f of files) { try { await upload(j.urls, f.name, f.mime); f.mime === "video/webm" ? (video = f.name) : shots.push(f.name); } catch (e) { console.log("skip", f.name, e.message); } }
  }
  console.log("result", res.status, res.reason || "");
  for (let i = 0; i < 3; i++) { const j = await post({ action: "finish", ...res, shots, video }); if (j.ok) return; await sleep(1500); }
}

function classify(err) {
  const m = String(err?.message || err);
  if (/ERR_NAME_NOT_RESOLVED/.test(m)) return "dns";
  if (/ERR_CERT|SSL/.test(m)) return "ssl";
  if (/Timeout|timeout/.test(m)) return "timeout";
  if (/ERR_CONNECTION|ERR_EMPTY|ERR_ABORTED|ERR_TOO_MANY/.test(m)) return "refused";
  return "error";
}

async function main() {
  await mkdir(DIR, { recursive: true });
  const browser = await chromium.launch({ args: ["--disable-blink-features=AutomationControlled", "--no-sandbox"] });
  const ctx = await browser.newContext({
    viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: "ar-EG", timezoneId: "Africa/Cairo",
    userAgent: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
    recordVideo: { dir: DIR, size: { width: W, height: H } },
  });
  await ctx.addInitScript(() => { Object.defineProperty(navigator, "webdriver", { get: () => undefined }); });
  const page = await ctx.newPage();
  const shotNames = [];
  const snap = async n => { await page.screenshot({ path: `${DIR}/s${n}.jpg`, type: "jpeg", quality: 80 }); shotNames.push({ name: `s${n}.jpg`, mime: "image/jpeg" }); };
  let blocked = null;
  try {
    const resp = await page.goto(SITE_URL, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
    await sleep(1500);
    // إغلاق نوافذ الموافقة الشائعة (من غير ما نكسر الصفحة لو مفيش)
    await page.evaluate(() => { for (const b of document.querySelectorAll("button,a,[role=button]")) { if (/^(accept( all)?|i agree|agree|ok|got it|موافق|قبول|حسنا|تمام)$/i.test((b.textContent || "").trim())) { b.click(); break; } } }).catch(() => {});

    const status = resp?.status() ?? 0;
    const info = await page.evaluate(() => ({
      title: document.title || "", text: (document.body?.innerText || "").slice(0, 4000), len: (document.body?.innerText || "").trim().length,
      pass: !!document.querySelector("input[type=password]"), imgs: document.images.length, url: location.href,
      frames: [...document.querySelectorAll("iframe")].map(f => f.src || "").join(" "),
    }));
    const hay = info.title + " " + info.text + " " + info.frames;
    if (RE.captcha.test(hay)) blocked = ["captcha", "الموقع طالب تحقق CAPTCHA"];
    else if (RE.bot.test(hay) || [401, 403, 429].includes(status) || (status === 503 && /cloudflare/i.test(hay))) blocked = ["bot", `الموقع حاجب السيرفرات (HTTP ${status})`];
    else if (RE.geo.test(hay)) blocked = ["geo", "الموقع مش متاح خارج بلد معينة"];
    else if (info.pass && info.len < 1500 || /\/(login|signin|sign-in|accounts)\b/i.test(new URL(info.url).pathname)) blocked = ["login", "الصفحة محتاجة تسجيل دخول"];
    else if (status >= 400) blocked = ["error", `الموقع رجّع خطأ HTTP ${status}`];
    else if (info.len < 120 && info.imgs < 2) blocked = ["empty", "الصفحة طلعت فاضية (غالبًا الموقع بيمنع الأدوات الآلية)"];

    if (blocked) { await snap(1); await ctx.close(); await browser.close(); return finish({ status: "blocked", reason: blocked[0], detail: blocked[1] }, shotNames); }

    // نزول بالراحة: ٤ نقاط، وقفة ثانية ونص عند كل نقطة ولقطة
    const max = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - innerHeight));
    const stops = (max < 120 ? [0] : [0, .36, .64, .92]).map(r => Math.round(max * r)), t0 = Date.now(); // صفحة من شاشة واحدة: لقطة واحدة بس
    for (let i = 0; i < stops.length; i++) {
      while (Date.now() - t0 < 40000) {
        const y = await page.evaluate(() => scrollY);
        if (Math.abs(y - stops[i]) < 12) break;
        await page.mouse.wheel(0, Math.sign(stops[i] - y) * Math.min(Math.abs(stops[i] - y), 45));
        await sleep(55);
      }
      await sleep(1500);
      await snap(i + 1);
    }
    await sleep(800);
    // نسخة الصفحة الحقيقية (HTML + CSS من غير سكربتات) عشان النسخ طبق الأصل
    try {
      const html = await page.evaluate(() => {
        const css = [...document.styleSheets].map(s => { try { return [...s.cssRules].map(r => r.cssText).join("\n"); } catch { return ""; } }).join("\n");
        const d = document.documentElement.cloneNode(true);
        d.querySelectorAll("script,noscript,meta[http-equiv],base,link[rel=preload],link[rel=modulepreload]").forEach(e => e.remove());
        d.querySelectorAll("[onclick],[onload]").forEach(e => { e.removeAttribute("onclick"); e.removeAttribute("onload"); });
        const h = d.querySelector("head") || d.insertBefore(document.createElement("head"), d.firstChild);
        h.insertAdjacentHTML("afterbegin", `<base href="${location.href}"><style>${css.replace(/<\/style/gi, "")}</style>`);
        return "<!doctype html>" + d.outerHTML;
      });
      if (html.length < 4e6) { await writeFile(`${DIR}/page.html`, html); shotNames.push({ name: "page.html", mime: "text/html" }); }
    } catch (e) { console.log("no snapshot", e.message); }
    const vpath = await page.video().path();
    await ctx.close(); await browser.close();
    const files = [...shotNames];
    const size = (await stat(vpath)).size;
    if (size < 14 * 1024 * 1024) { await copyFile(vpath, `${DIR}/video.webm`); files.push({ name: "video.webm", mime: "video/webm" }); }
    return finish({ status: "done" }, files);
  } catch (e) {
    const reason = classify(e);
    try { await snap(1); } catch {}
    await ctx.close().catch(() => {}); await browser.close().catch(() => {});
    return finish({ status: reason === "error" ? "failed" : "blocked", reason, detail: String(e.message || e).split("\n")[0].slice(0, 200) }, shotNames);
  }
}
main().catch(async e => { console.error(e); await finish({ status: "failed", reason: "error", detail: String(e.message || e).slice(0, 200) }).catch(() => {}); process.exit(0); });
