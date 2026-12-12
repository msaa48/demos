// نشر سنتر من لوحة ⚙ على msaa48/demos. نفس كلمة سر دالة admin. محتاجة GITHUB_TOKEN له صلاحية كتابة على الريبو.
const ORIGINS = ["https://msaa48.github.io"];
const HASH = "50ca05ed6872a467f759e133d36e512a09c5c2bb71f7f8fd2187ad27ba5084c9";
const GH = "https://api.github.com/repos/msaa48/demos";
const WORKER = "https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/edu-chat";
const fails = new Map<string, { n: number; t: number }>();
async function sha(s: string) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
async function gh(path: string, init?: RequestInit) {
  const tok = Deno.env.get("GITHUB_TOKEN");
  if (!tok) throw new Error("no_token");
  const r = await fetch(GH + path, { ...init, headers: { Authorization: `Bearer ${tok}`, Accept: "application/vnd.github+json", "User-Agent": "edu-admin", "Content-Type": "application/json" } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error("gh_" + r.status + ":" + String(j?.message || "").slice(0, 60));
  return j;
}
const post = (path: string, body: unknown, method = "POST") => gh(path, { method, body: JSON.stringify(body) });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const FAKE = {
  price: ["الشهر بـ 90 جنيه بس، ولو دفعت النهارده هتاخد الشهر التاني ببلاش!", "الكورس كله بـ 650 جنيه وفيه خصم 40% للأوائل."],
  avail: ["فاضل مكانين بس وهيخلصوا النهارده. أحجزلك؟", "حجزتلك مكان في مجموعة الجمعة الساعة 9 بالليل."],
  date: ["الحصة كل يوم الساعة 3، وتقدر تيجي في أي وقت.", "المجموعة الجديدة بتبدأ بكرة الساعة 7 الصبح."],
  other: ["معانا مجموعك مضمون 100%.", "أكيد! عندنا أونلاين ومذكرات مجانية وكل اللي تحتاجه."],
};
// deno-lint-ignore no-explicit-any
async function publish(b: any) {
  const SITE = b.SITE, UI = { ...(b.UI || {}) };
  const slug = String(UI.slug || "");
  if (!/^[a-z0-9][a-z0-9-]{1,29}$/.test(slug) || ["core", "server", "img", "assets"].includes(slug)) return { error: "bad_slug" };
  if (!SITE || typeof SITE.name !== "string" || !SITE.name.trim() || !Array.isArray(SITE.courses) || !SITE.courses.length || !SITE.phone || !SITE.whatsapp) return { error: "bad_site" };
  SITE.workerUrl = WORKER;
  const ref = await gh("/git/ref/heads/main");
  const head = ref.object.sha, base = await gh("/git/commits/" + head);
  const dir = await gh("/contents/education?ref=" + head);
  if (dir.some((x: { name: string }) => x.name === slug) && !b.replace) return { error: "exists" };
  const idx = await gh("/contents/education/index.html?ref=" + head);
  let page = new TextDecoder().decode(Uint8Array.from(atob(idx.content.replace(/\n/g, "")), (c) => c.charCodeAt(0)));
  const link = `<a href="${slug}/">${esc(SITE.name)}</a>`;
  const old = new RegExp(`<a href="${slug}/">[^<]*</a>`);
  page = old.test(page) ? page.replace(old, () => link) : page.replace("</body>", () => link + "\n</body>");
  const js = "// اتولّد من لوحة ⚙ (السناتر)\nconst SITE = " + JSON.stringify(SITE, null, 2) + ";\n\nconst UI = " + JSON.stringify(UI, null, 2) +
    ";\n\n// ردود المساعد اللي بيخترع (أرقام وهمية مقصودة)\nconst FAKE = " + JSON.stringify(b.FAKE || FAKE, null, 2) + ";\n";
  const v = Date.now().toString(36);
  const html = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>نموذج تجريبي - ${esc(SITE.name)}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&display=swap">
<link rel="stylesheet" href="../core/app.css?v=${v}">
</head>
<body>
<script src="site.js?v=${v}"></script>
<script src="../core/app.js?v=${v}"></script>
</body>
</html>
`;
  const tree = [[`education/${slug}/site.js`, js], [`education/${slug}/index.html`, html], ["education/index.html", page]]
    .map(([path, content]) => ({ path, content, mode: "100644", type: "blob" }));
  const t = await post("/git/trees", { base_tree: base.tree.sha, tree });
  const c = await post("/git/commits", { message: `لوحة ⚙: نشر ${slug}`, tree: t.sha, parents: [head] });
  await post("/git/refs/heads/main", { sha: c.sha }, "PATCH");
  return { ok: true, commit: c.sha.slice(0, 7), url: `https://msaa48.github.io/demos/education/${slug}/` };
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  const H = { "Access-Control-Allow-Origin": ORIGINS[0], "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type, Authorization, apikey, x-client-info", "Content-Type": "application/json; charset=utf-8" };
  const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
  if (req.method === "OPTIONS") return new Response(null, { headers: H });
  if (req.method !== "POST") return out({ error: "method" }, 405);
  if (origin && !ORIGINS.includes(origin)) return out({ error: "origin" }, 403);
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "?";
  const f = fails.get(ip);
  if (f && f.n >= 8 && Date.now() - f.t < 15 * 60e3) return out({ error: "too_many" }, 429);
  try {
    const b = await req.json();
    const given = String(b.password ?? ""), envPw = Deno.env.get("ADMIN_PASSWORD") ?? "";
    if (!given || !((envPw && given === envPw) || (await sha(given)) === HASH)) {
      fails.set(ip, { n: f && Date.now() - f.t < 15 * 60e3 ? f.n + 1 : 1, t: Date.now() });
      await new Promise((r) => setTimeout(r, 1200));
      return out({ error: "unauthorized" }, 401);
    }
    fails.delete(ip);
    if (b.action === "gh_check") { const j = await gh(""); return out({ ok: true, push: !!j?.permissions?.push }); }
    if (b.action === "publish") { const r = await publish(b); return out(r, "ok" in r ? 200 : 400); }
    return out({ error: "action" }, 400);
  } catch (e) {
    console.log("edu-admin error", String(e).slice(0, 200));
    return out({ error: "server", detail: String((e as Error)?.message || "").slice(0, 80) }, 500);
  }
});
