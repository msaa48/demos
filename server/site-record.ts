// site-record: بيشغّل تسجيل موقع على GitHub Actions (Playwright) ويرجّع النتيجة للترس.
// الترس بيكلمها بكلمة السر (start / status). المُسجّل (GitHub Actions) بيكلمها بتوكن المهمة (sign / finish).
import { createClient } from "npm:@supabase/supabase-js@2";
const HASH = "50ca05ed6872a467f759e133d36e512a09c5c2bb71f7f8fd2187ad27ba5084c9", ORIGIN = "https://msaa48.github.io";
const H = { "Access-Control-Allow-Origin": ORIGIN, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Content-Type": "application/json" };
const out = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: H });
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const FILES = /^(video\.webm|s[1-4]\.jpg)$/, MAX_RUN = 10 * 60e3, DAILY = 20;
const fails = new Map<string, number[]>();

function cleanUrl(u: unknown) {
  try {
    const x = new URL(String(u).trim());
    const h = x.hostname.toLowerCase();
    if (!["http:", "https:"].includes(x.protocol) || String(u).length > 500) return null;
    if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || !h.includes(".") ||
      /^(\d+\.){3}\d+$/.test(h) && /^(10\.|127\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h) || h.includes(":")) return null;
    return x.href;
  } catch { return null; }
}

const pub = (path: string) => db.storage.from("recordings").getPublicUrl(path).data.publicUrl;
const view = (j: any) => ({
  id: j.id, url: j.url, status: j.status, reason: j.reason, detail: j.detail,
  video: j.video_path ? pub(j.video_path) : null, shots: (j.shots || []).map(pub),
});

async function start(b: any) {
  const url = cleanUrl(b.url);
  if (!url) return out({ error: "اللينك مش صالح. لازم يبدأ بـ https:// وميكونش عنوان داخلي" }, 400);
  const since = new Date(Date.now() - 864e5).toISOString();
  const { count } = await db.from("rec_jobs").select("id", { count: "exact", head: true }).gte("created_at", since);
  if ((count || 0) >= DAILY) return out({ error: "وصلت الحد اليومي للتسجيل (" + DAILY + "). جرّب بكرة أو سجّل يدوي" }, 429);
  const busy = await db.from("rec_jobs").select("id").in("status", ["queued", "running"]).gte("created_at", new Date(Date.now() - MAX_RUN).toISOString()).limit(1);
  if (busy.data?.length) return out({ error: "فيه تسجيل شغال دلوقتي، استنى لحد ما يخلص" }, 409);
  const token = crypto.randomUUID().replaceAll("-", "");
  const { data: job, error } = await db.from("rec_jobs").insert({ url, token }).select().single();
  if (error) return out({ error: "تعذّر إنشاء المهمة" }, 500);
  const r = await fetch("https://api.github.com/repos/msaa48/demos/actions/workflows/record-site.yml/dispatches", {
    method: "POST",
    headers: { Authorization: `Bearer ${Deno.env.get("GITHUB_TOKEN")}`, Accept: "application/vnd.github+json", "User-Agent": "site-record", "Content-Type": "application/json" },
    body: JSON.stringify({ ref: "main", inputs: { job_id: job.id, token, url } }),
  });
  if (!r.ok) {
    const detail = `dispatch ${r.status}`;
    await db.from("rec_jobs").update({ status: "failed", reason: "dispatch", detail, finished_at: new Date().toISOString() }).eq("id", job.id);
    return out({ ok: true, job: view({ ...job, status: "failed", reason: "dispatch", detail }) });
  }
  return out({ ok: true, job: view(job) });
}

async function status(b: any) {
  const { data: j } = await db.from("rec_jobs").select("*").eq("id", String(b.id)).maybeSingle();
  if (!j) return out({ error: "المهمة مش موجودة" }, 404);
  if (["queued", "running"].includes(j.status) && Date.now() - Date.parse(j.created_at) > MAX_RUN) {
    j.status = "failed"; j.reason = "timeout";
    await db.from("rec_jobs").update({ status: "failed", reason: "timeout", finished_at: new Date().toISOString() }).eq("id", j.id);
  }
  return out({ ok: true, job: view(j) });
}

async function ownJob(b: any) {
  const { data: j } = await db.from("rec_jobs").select("*").eq("id", String(b.id)).maybeSingle();
  return j && j.token === String(b.token) ? j : null;
}

async function sign(b: any) {
  const j = await ownJob(b);
  if (!j || ["done", "blocked", "failed"].includes(j.status)) return out({ error: "مرفوض" }, 403);
  const names: string[] = (Array.isArray(b.files) ? b.files : []).filter((n: string) => FILES.test(n)).slice(0, 5);
  const urls: Record<string, string> = {};
  for (const n of names) {
    const { data, error } = await db.storage.from("recordings").createSignedUploadUrl(`${j.id}/${n}`, { upsert: true });
    if (error) return out({ error: "تعذّر تجهيز الرفع" }, 500);
    urls[n] = data.signedUrl;
  }
  await db.from("rec_jobs").update({ status: "running" }).eq("id", j.id);
  return out({ ok: true, urls });
}

async function finish(b: any) {
  const j = await ownJob(b);
  if (!j || ["done", "blocked", "failed"].includes(j.status)) return out({ error: "مرفوض" }, 403);
  const st = ["done", "blocked", "failed"].includes(b.status) ? b.status : "failed";
  const shots = (Array.isArray(b.shots) ? b.shots : []).filter((n: string) => FILES.test(n)).map((n: string) => `${j.id}/${n}`);
  const video = b.video && FILES.test(b.video) ? `${j.id}/${b.video}` : null;
  await db.from("rec_jobs").update({
    status: st, reason: b.reason ? String(b.reason).slice(0, 40) : null, detail: b.detail ? String(b.detail).slice(0, 300) : null,
    video_path: video, shots, finished_at: new Date().toISOString(),
  }).eq("id", j.id);
  return out({ ok: true });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: H });
  const origin = req.headers.get("origin");
  if (req.method !== "POST" || (origin && origin !== ORIGIN)) return out({ error: "مرفوض" }, 403);
  try {
    const b = await req.json();
    if (b.action === "sign") return await sign(b);
    if (b.action === "finish") return await finish(b);
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0];
    const recent = (fails.get(ip) || []).filter((t) => Date.now() - t < 9e5);
    if (recent.length >= 8) return out({ error: "محاولات كتيرة، استنى ربع ساعة" }, 429);
    const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(String(b.password || ""))))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const env = Deno.env.get("ADMIN_PASSWORD");
    if (hash !== HASH && !(env && b.password === env)) { fails.set(ip, [...recent, Date.now()]); await new Promise((r) => setTimeout(r, 1200)); return out({ error: "كلمة السر غلط" }, 401); }
    if (b.action === "start") return await start(b);
    if (b.action === "status") return await status(b);
    return out({ error: "أمر مش معروف" }, 400);
  } catch (e) { return out({ error: (e as Error).message }, 500); }
});
