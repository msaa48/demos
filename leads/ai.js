// مساعد القاعدة: بيقترح، ومفيش حاجة بتتغير غير بعد «تأكيد»
(()=>{
const AI=API.replace("leads-admin","leads-ai"),label=k=>k in K?COLS[K[k]][1]:k;
document.head.insertAdjacentHTML("beforeend",`<style>
#ab{position:fixed;bottom:14px;left:14px;z-index:8;background:#f2a93b;color:#12213a;border:0;border-radius:28px;min-height:52px;padding:0 20px;font-weight:800;box-shadow:0 4px 14px #12213a55}
#ai{position:fixed;inset:0;z-index:12;background:var(--bg);display:none;flex-direction:column}#ai.on{display:flex}
#ai header{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#12213a;color:#fff}#ai h2{flex:1;margin:0;font-size:19px}#ai header .btn{background:transparent;color:#fff}
#al{flex:1;overflow:auto;padding:12px}.bb{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0}.bb.me{background:#1d3a6e;color:#fff;margin-inline-start:40px}
.bb .btn{margin:8px 0 0 8px}#ai form{display:flex;gap:8px;padding:10px 12px;border-top:1px solid var(--line)}#ai input{flex:1;min-width:0;min-height:48px;border:1px solid var(--line);border-radius:12px;padding:6px 12px}
#wrap{padding-bottom:84px!important}</style>`);
document.body.insertAdjacentHTML("beforeend",`<button id="ab">💬 المساعد</button><div id="ai"><header><h2>مساعد القاعدة</h2><button class="btn" id="an">محادثة جديدة</button><button class="btn" id="ax">إغلاق</button></header><div id="al"></div><form id="af"><input id="aq" placeholder="مين أكلم النهاردة؟" autocomplete="off"><button class="btn p">ابعت</button></form></div>`);
const add=(t,me)=>{const d=document.createElement("div");d.className="bb"+(me?" me":"");d.textContent=t;$("#al").append(d);d.scrollIntoView({block:"end"});return d};
const post=async body=>{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),60000);
  try{const r=await fetch(AI,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...body}),signal:ac.signal}),j=await r.json();if(!j.ok)throw Error(j.error==="unauthorized"?"ادخل بكلمة السر الأول":j.error);return j}
  catch(e){throw Error(e.name==="AbortError"||e.name==="TypeError"?"مقدرتش أوصل للمساعد. اتأكد من النت وجرّب تاني.":e.message)}finally{clearTimeout(tm)}};
const line=p=>p.type==="add"?"➕ إضافة: "+Object.entries(p.row).map(([k,v])=>label(k)+": "+v).join("، "):p.type==="archive"?"🗄 شيل: "+p.name:p.type==="restore"?"↩ استرجاع: "+p.name:"✏️ "+p.name+"\n"+Object.entries(p.row).map(([k,v])=>label(k)+": "+(p.old[k]||"فاضي")+" ← "+(v||"فاضي")).join("\n");
function confirmBox(ops){
  const d=add(ops.map(line).join("\n\n")),ok=document.createElement("button"),no=document.createElement("button");
  ok.className="btn p";ok.textContent="تأكيد";no.className="btn";no.textContent="إلغاء";d.append(document.createElement("br"),ok,no);d.scrollIntoView({block:"end"});
  const close=t=>{ok.remove();no.remove();add(t)};
  no.onclick=()=>close("اتلغى، مفيش حاجة اتغيرت.");
  ok.onclick=async()=>{ok.disabled=no.disabled=true;try{const j=await post({action:"apply",ops});close("اتنفذ ✅ ("+j.done+")");await load()}catch(e){ok.disabled=no.disabled=false;add(e.message)}};
}
let busy=false;
$("#af").onsubmit=async e=>{e.preventDefault();const t=$("#aq").value.trim();if(!t||busy)return;busy=true;$("#aq").value="";add(t,1);const w=add("بفكر…");
  try{const j=await post({action:"chat",text:t});w.textContent=j.reply;if(j.ops.length)confirmBox(j.ops)}
  catch(err){w.textContent=err.message}finally{busy=false}};
let loaded=false,sure=false;
$("#ab").onclick=async()=>{$("#ai").classList.add("on");$("#aq").focus();if(loaded)return;loaded=true;
  try{const j=await post({action:"history"}),first=$("#al").firstChild;
    for(const m of j.msgs){const d=document.createElement("div");d.className="bb"+(m.role==="user"?" me":"");d.textContent=m.body.split("\n[اقترحت")[0];$("#al").insertBefore(d,first)}
    $("#al").scrollTop=1e9}catch(e){loaded=false;add(e.message)}};
$("#an").onclick=async()=>{const b=$("#an");if(!sure){sure=true;b.textContent="تأكيد المسح؟";setTimeout(()=>{sure=false;b.textContent="محادثة جديدة"},4000);return}
  try{await post({action:"clear"});$("#al").textContent="";sure=false;b.textContent="محادثة جديدة"}catch(e){add(e.message)}};
$("#ax").onclick=()=>$("#ai").classList.remove("on");
})();
