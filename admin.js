(async()=>{
const API="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/",$=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const text=u=>fetch(u,{cache:"no-store"}).then(r=>r.ok?r.text():null).catch(()=>null),json=async u=>JSON.parse(await text(u));
let T=await json("types.json"),pw="",P=$("#pn");
$("#L").innerHTML=T.map(t=>`<a href="${t.dir}/">${esc(t.name)}</a>`).join("");
const call=b=>fetch(API+"hub-admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...b})}).then(r=>r.json()).catch(()=>({error:"مفيش اتصال"}));
// شكل الترس (مش بيلمس الصفحة الرئيسية ولا الديموهات)
document.head.insertAdjacentHTML("beforeend",`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;800&display=swap"><style>
#pn{background:#f3f5f9;color:#12213a;font-family:Tajawal,system-ui,sans-serif;padding:0 14px 24px;max-width:560px;margin:auto}
#pn :is(input,select,textarea){background:#fff;border:1px solid #c9d1df;border-radius:10px;color:#12213a;min-height:46px}
#pn input[type=checkbox]{min-height:0;width:20px!important;height:20px}
#pn button{background:#fff;border:1px solid #c9d1df;border-radius:10px;color:#12213a;font-weight:500;min-height:46px;cursor:pointer}
#pn :is(button,input,select,textarea,summary):focus-visible{outline:3px solid #f2a93b;outline-offset:1px}
#pn label{display:block;margin:10px 0 0;font-weight:500}
#pn fieldset{background:#fff;border:1px solid #dde3ee;border-radius:12px;margin:10px 0;min-width:0}
#pn .top{position:sticky;top:0;z-index:3;display:flex;gap:8px;align-items:center;background:#12213a;color:#fff;margin:0 -14px 12px;padding:8px 12px}
#pn .top h3{flex:1;margin:0;font-size:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#pn .top button{width:auto;margin:0;background:transparent;border-color:#ffffff4d;color:#fff;min-height:40px;padding:6px 12px}
#pn h4{margin:18px 0 4px}
#pn .nav{display:flex;justify-content:space-between;align-items:center;text-align:start;min-height:56px;font-size:18px}
#pn .nav::after{content:"‹";font-size:24px;color:#8591a8}
#pn .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#pn .main,#pn #go,#pn #in,#pn #cp{background:#1d3a6e;border-color:#1d3a6e;color:#fff;font-weight:800}
#pn #go{position:sticky;bottom:8px;z-index:1;background:#f2a93b;border-color:#f2a93b;color:#12213a;min-height:54px;box-shadow:0 4px 14px #12213a40}
#pn summary{padding:12px 4px;cursor:pointer;font-weight:800}
#pn #m{position:sticky;bottom:70px;z-index:2;background:#fff;border-radius:10px;padding:10px;box-shadow:0 2px 12px #12213a33;overflow-wrap:anywhere}
#pn #m:empty{display:none}
#pn #bar :is(select,button){min-height:34px}
#pn [hidden]{display:none!important}
</style>`);
const view=h=>{P.oninput=P.onchange=P.onclick=null;P.style.bottom="0";P.scrollTop=0;
 P.innerHTML='<div class="top"><h3>الإدارة</h3>'+(pw||saved().length?'<button id="fg">خروج</button>':"")+'<button id="x">إغلاق</button></div>'+h+'<p id="m" role="status"></p>';
 const bar=P.querySelector(".top"),b=P.querySelector("#back");if(b){const t=P.querySelector(":scope>h3");if(t){bar.querySelector("h3").replaceWith(t)}b.textContent="→ رجوع";bar.prepend(b)}
 $("#x").onclick=()=>P.style.display="none";if($("#fg"))$("#fg").onclick=()=>{store([]);pw="";P.style.display="none"}};
const say=t=>$("#m").textContent=t,opt=a=>a.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join("");
const KEY="demos_pw_list",saved=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(a)?a.filter(x=>x&&typeof x==="string"):[]}catch{return[]}},store=a=>{try{a.length?localStorage.setItem(KEY,JSON.stringify(a.slice(0,5))):localStorage.removeItem(KEY)}catch{}};
const login=async p=>{pw=p;const j=await call({action:"check"});if(j.ok&&j.push){store([p,...saved().filter(x=>x!==p)]);return{ok:1}}pw="";if(j.error==="كلمة السر غلط")store(saved().filter(x=>x!==p));return j};
$("#g").onclick=async()=>{P.style.display="block";if(pw)return home();let note="";
 for(const p of saved()){view("<p>بدخّلك…</p>");const r=await login(p);if(r.ok)return home();if(r.error==="مفيش اتصال"){note=r.error;break}if(r.error&&r.error!=="كلمة السر غلط")note=r.error}
 view('<input id="pw" type="password" placeholder="كلمة السر" autocomplete="current-password"><button id="in">دخول</button>');if(note)say(note);
 $("#in").onclick=async()=>{const r=await login($("#pw").value);if(r.ok)return home();say(r.error||"مفتاح جيت هب مالوش صلاحية كتابة على demos")}};
const page=(title,body)=>`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head><body>${body}</body></html>\n`;
const openPrivate=()=>{const go=()=>window.privateUI({view,say,call,API,pw,json,esc,home});if(window.privateUI)return go();const e=document.createElement("script");e.src="private.js?v=6";e.onload=go;e.onerror=()=>say("التحميل فشل");document.head.append(e)};
function home(){
 view(`<h4>الديموهات</h4>${T.map((t,i)=>`<button class="nav" data-i="${i}">${esc(t.name)}</button>`).join("")}<h4>المتابعة</h4><button class="nav" id="ld">قاعدة الأنشطة${(()=>{try{const n=+localStorage.leadsDue;return n?" ("+n+" محتاجين تحرك)":""}catch{return""}})()}</button><h4>أدوات</h4><div class="two"><button id="keys">🔑 مفاتيح الذكاء</button><button id="ar">🗄 الأرشيف</button></div><details><summary>➕ إضافة نوع نشاط جديد</summary><input id="tn" placeholder="نوع نشاط جديد (مثلاً: عيادات)"><input id="td" placeholder="اسمه بالإنجليزي (clinics)"><textarea id="tr" rows="4" placeholder="قواعد المساعد: العميل ده مين؟ يسأله عن إيه؟ وممنوع يقول إيه؟"></textarea><button id="ta">ضيف النوع</button></details>`);
 $("#ar").onclick=()=>archive();
 P.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>type(T[b.dataset.i]));
 $("#keys").onclick=keys;
  $("#ld").onclick=()=>{try{sessionStorage.setItem("lp",pw)}catch{}location.href="leads/"};
 $("#ta").onclick=async()=>{const name=$("#tn").value.trim(),dir=$("#td").value.trim().toLowerCase();
  if(!name||!/^[a-z][a-z0-9-]{2,20}$/.test(dir)||T.some(t=>t.dir===dir))return say("اكتب اسم عربي واسم إنجليزي جديد");
  const next=[...T,{dir,name,kind:"menu",rules:$("#tr").value.trim()}];say("بنشر...");
  const j=await call({action:"publish",files:[{path:"types.json",content:JSON.stringify(next)},{path:dir+"/list.json",content:"[]"},{path:dir+"/index.html",content:page(name,'<script src="../restaurants/core/app.js" data-root="1"></scr'+'ipt>')}]});
  if(!j.ok)return say(j.error);T=next;home();say("اتضاف ✅ هيظهر في الرئيسية بعد دقيقتين")};
}
// مفاتيح الذكاء: دالة admin، مفتاح واحد لكل مزوّد، وبيخدم العقارات والتعليم
const PV=[["gemini","Google Gemini","https://aistudio.google.com/apikey"],["groq","Groq","https://console.groq.com/keys"],["openrouter","OpenRouter","https://openrouter.ai/keys"],["mistral","Mistral","https://console.mistral.ai/api-keys"],["cerebras","Cerebras","https://cloud.cerebras.ai"],["cohere","Cohere (للتجربة بس)","https://dashboard.cohere.com/api-keys"]];
const adm=b=>fetch(API+"admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...b})}).then(r=>r.json()).catch(()=>({error:"net"}));
async function keys(note){
 view('<button id="back">رجوع</button><h3>مفاتيح الذكاء الاصطناعي</h3><p>المطاعم مش محتاجة مفاتيح.</p><div id="ks">بحمّل...</div>');$("#back").onclick=home;
 const box=$("#ks"),j=await adm({action:"list"});if(!box.isConnected)return;
 if(!j.keys){box.textContent="";return say("المفاتيح ماتحمّلتش، جرّب تاني")}
 box.innerHTML=PV.map(([id,n,url])=>{const c=j.keys.find(k=>k.provider===id);return`<fieldset data-p="${id}"><legend>${n}</legend><p>${c?"✅ مضاف ••••"+esc(c.tail):"غير مضاف"}</p><input type="password" autocomplete="off" placeholder="الصق المفتاح هنا"><a href="${url}" target="_blank" rel="noopener" style="display:inline;padding:0;background:none;color:#1d3a6e">هات المفتاح من هنا</a><button class="sv">${c?"استبدال":"حفظ"}</button>${c?'<button class="ts">اختبار</button><button class="rm">حذف</button>':""}</fieldset>`}).join("");
 if(typeof note==="string")say(note);
 box.querySelectorAll("fieldset").forEach(f=>{const id=f.dataset.p,c=j.keys.find(k=>k.provider===id),q=s=>f.querySelector(s),name=PV.find(p=>p[0]===id)[1];
  q(".sv").onclick=async()=>{const key=q("input").value.trim();if(!key)return say("الصق المفتاح الأول");say("بحفظ...");const r=await adm({action:"add",provider:id,key});if(r.ok)return keys("اتحفظ مفتاح "+name+" ✅");say(r.error==="bad_key"?"المفتاح شكله غلط":"ماتحفظش، جرّب تاني")};
  if(!c)return;
  q(".ts").onclick=async()=>{say("بختبر...");const r=await adm({action:"test",id:c.id});say(r.ok?name+" شغال ✅":name+" فشل ❌ كود "+(r.status||"؟"))};
  q(".rm").onclick=async e=>{const b=e.target;if(!b.dataset.s){b.dataset.s=1;b.textContent="تأكيد الحذف؟";return}const r=await adm({action:"delete",id:c.id});if(r.ok)return keys("اتحذف مفتاح "+name);say("ماتحذفش، جرّب تاني")}});
}
async function archive(msg){
 view('<p>بحمّل...</p>');const j=await call({action:"archive_list"});if(!j.ok)return say(j.error);
 view(`<button id="back">رجوع</button><h3>الأرشيف</h3>${j.items.length?`<label><input type="checkbox" id="all" style="width:auto"> تحديد الكل</label>${j.items.map(a=>`<label style="display:block;padding:10px;border-bottom:1px solid #ccc"><input type="checkbox" class="s" value="${esc(a.id)}" style="width:auto"> ${esc(a.name)} — ${esc(T.find(t=>t.dir===a.dir)?.name||a.dir)} — فاضل ${a.days} يوم</label>`).join("")}<button id="rs">استرجاع المحدد</button><button id="pg" style="color:#b3261e">حذف نهائي للمحدد</button>`:"<p>الأرشيف فاضي</p>"}`);
 $("#back").onclick=home;if(msg)say(msg);if(!j.items.length)return;
 const boxes=[...P.querySelectorAll(".s")];$("#all").onchange=e=>boxes.forEach(b=>b.checked=e.target.checked);
 let sure="";
 const run=async(action,done)=>{const ids=boxes.filter(b=>b.checked).map(b=>b.value);if(!ids.length)return say("حدد ديمو الأول");
  if(action==="purge"&&sure!==ids.join()){sure=ids.join();return say(`هتحذف ${ids.length} نهائيًا. دوس الزرار تاني للتأكيد`)}
  say("لحظة...");const r=await call({action,ids});r.ok?archive(done):say(r.error)};
 $("#rs").onclick=()=>run("restore","رجع ✅ اللينك هيشتغل خلال دقيقتين");$("#pg").onclick=()=>run("purge","اتحذف نهائيًا ✅");
}
// أحدث نسخة من الريبو نفسه (الموقع المنشور بيتأخر دقيقتين فكان نشر بيمسح اللي قبله)
async function fresh(path){const r=await fetch("https://api.github.com/repos/msaa48/demos/contents/"+path+"?t="+Date.now(),{headers:{Accept:"application/vnd.github.raw+json"},cache:"no-store"});
 if(!r.ok)throw Error("مقدرتش أقرا أحدث قايمة، استنى شوية وجرّب تاني (مفيش حاجة اتنشرت)");return r.text()}
async function list(t){
 if(t.kind==="menu"||t.kind==="pharmacy")return(JSON.parse(await fresh(t.dir+"/list.json").catch(()=>"null"))||await json(t.dir+"/list.json")||[]).map(r=>[r.slug,r.name]);
 if(t.kind==="education"){const d=new DOMParser().parseFromString(await fresh("education/index.html").catch(()=>text("education/index.html")),"text/html");return[...d.querySelectorAll("a")].map(a=>[a.getAttribute("href").replace("/",""),a.textContent])}
 const d=await fetch("https://api.github.com/repos/msaa48/demos/contents/realestate").then(r=>r.json());
 return Promise.all(d.filter(x=>x.type==="dir"&&x.name!=="core").map(async x=>{try{return[x.name,parse(await text("realestate/"+x.name+"/site.js")).SITE.name]}catch{return[x.name,x.name]}}));
}
async function type(t){
 if(t.kind==="private")return openPrivate();
 view("<p>بحمّل...</p>");const L=await list(t).catch(()=>null);if(!L)return say("التحميل فشل، جرّب تاني");
 view(`<button id="back">رجوع</button><h3>${esc(t.name)}</h3><button class="main" id="nw">➕ ديمو جديد</button><input id="q" type="search" placeholder="دوّر باسم الديمو (${L.length})"><div id="dl"></div><select id="old" hidden>${opt([["","➕ ديمو جديد"],...L])}</select><button id="open" hidden>افتح</button><details><summary>قواعد المساعد</summary><label>قواعد المساعد (لكل ديموهات ${esc(t.name)})<textarea id="rules" rows="7">${esc(t.rules)}</textarea></label><button id="sr">احفظ القواعد</button></details>`);
 const go=v=>{$("#old").value=v;$("#open").click()},fill=()=>{const q=$("#q").value.trim().toLowerCase(),box=$("#dl");box.textContent="";
  L.filter(x=>(x[1]+" "+x[0]).toLowerCase().includes(q)).forEach(([v,n])=>{const b=document.createElement("button");b.className="nav";b.textContent=n;b.onclick=()=>go(v);box.append(b)});
  if(!box.children.length)box.textContent="مفيش ديمو بالاسم ده"};
 $("#q").oninput=fill;$("#nw").onclick=()=>go("");fill();
 $("#sr").onclick=async()=>{const rules=$("#rules").value.trim(),next=JSON.parse(await fresh("types.json").catch(()=>JSON.stringify(T))).map(x=>x.dir===t.dir?{...x,rules}:x);say("بحفظ...");const j=await call({action:"publish",files:[{path:"types.json",content:JSON.stringify(next,null,1)}]});if(!j.ok)return say(j.error);T=next;t.rules=rules;say("اتحفظت ✅ المساعد بياخدها في خلال 5 دقايق تقريبًا")};
 $("#back").onclick=home;$("#open").onclick=()=>edit(t,$("#old").value,L).catch(e=>say("مقدرتش أفتحه: "+e.message));
}
const pic=async(f,max)=>{const b=await createImageBitmap(f),k=Math.min(1,max/Math.max(b.width,b.height)),c=document.createElement("canvas");c.width=b.width*k;c.height=b.height*k;c.getContext("2d").drawImage(b,0,0,c.width,c.height);return c.toDataURL("image/webp",.8)};
const parse=js=>new Function(js+";return{SITE,UI,FAKE:typeof FAKE=='undefined'?{}:FAKE}")();
async function edit(t,slug,L){
 if(t.kind==="pharmacy"){if(!window.pharmUI)await new Promise((ok,no)=>{const e=document.createElement("script");e.src=new URL("pharm.js",location.href).href+"?v=1";e.onload=ok;e.onerror=no;document.head.append(e)});
  return window.pharmUI({t,slug,L,view,say,call,pic,esc,fresh,json,P,$,page,back:()=>type(t)})}
 const menu=t.kind==="menu",base=t.dir+"/";let S,UI={},FAKE={};
 if(menu)S=slug?await json(base+slug+"/data.json"):{theme:"كحلي",style:"list",sections:[]};
 else{const o=parse(await text(base+(slug||L[0][0])+"/site.js"));({UI,FAKE}=o);S=o.SITE;
  if(!slug){S={workerUrl:S.workerUrl,preparedBy:null};UI={sections:[],calls:[],chips:[],img:{}};}}
 const key=menu?"sections":S.courses||t.kind==="education"?"courses":"projects";
 const M=(slug&&await json(base+slug+"/media.json"))||{logo:S.logo,hero:S.hero};M.gallery=M.gallery||[];
 const fields=[["name","الاسم"],["about","نبذة"],["phone","التليفون"],["whatsapp","الواتساب"],["address","العنوان"],...(menu?[["hours","المواعيد"],["delivery","التوصيل"],["pickup","الاستلام من الفرع"],["areas","مناطق التوصيل"],["minOrder","أقل مبلغ للطلب"],["askLine","جملة المساعد"]]:[])];
 if(menu)S.askLine=S.askLine||"اسألني عن أي حاجة في المنيو";
 const re=t.kind==="realestate",mix=(a,b,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join("");
 if(!menu&&!window.THEMES)await new Promise((ok,no)=>{const e=document.createElement("script");e.src=base+"core/themes.js";e.onload=ok;e.onerror=no;document.head.append(e)});
 const V=UI.vars||{},C=[["n","اللون الأساسي","#1d3a6e"],["n2","اللون الأغمق","#12254a"],["gd","لون التمييز","#f2a93b"]].map(([k,n,d])=>[k,n,/^#[0-9a-f]{6}$/i.test(V[k])?V[k]:d]);
 const extra=menu?"":`${[["short","الاسم القصير (اللوجو)",UI.short],["sub","الوصف تحت الاسم",UI.sub],["chips","الشرائح (مفصولة بفاصلة)",(UI.chips||[]).join("، ")],...(re?[["phone2","تليفون تاني",S.phone2]]:[])].map(([k,n,v])=>`<label>${n}<input id="x_${k}" value="${esc(v)}"></label>`).join("")}
 ${C.map(([k,n,v])=>`<label>${n}<input type="color" id="c_${k}" value="${v}" style="height:44px"></label>`).join("")}${re?`<label>التصميم<select id="design">${opt([["","زي ما هو"],["0","العادي"],...Array.from({length:THEMES.count},(_,i)=>[i+1,"تصميم "+(i+1)])])}</select></label>`:""}`;
 view(`<button id="back">رجوع</button><h3>${esc(slug?S.name:"ديمو جديد")}</h3><label style="position:sticky;top:56px;display:block;background:#ffe9a8;padding:10px;z-index:1"><input type="checkbox" id="pv" style="width:auto"> معاينة حية وأنا بكتب</label>${slug?"":'<input id="slug" placeholder="اسم اللينك بالإنجليزي (اختياري)">'}${fields.map(([k,n])=>`<label>${n}${k==="pickup"?`<select id="f_${k}">${opt([["","مش محدد"],["متاح","متاح"],["غير متاح","غير متاح"]])}</select>`:`<input id="f_${k}" value="${esc(S[k])}">`}</label>`).join("")}
 ${menu?`<label>اللون الأساسي<span style="display:flex;gap:6px"><input type="color" class="mc" id="mc_p" style="height:44px;opacity:.35"><button type="button" class="mcx" data-k="p">مسح</button></span></label><label>لون الخلفية<span style="display:flex;gap:6px"><input type="color" class="mc" id="mc_bg" style="height:44px;opacity:.35"><button type="button" class="mcx" data-k="bg">مسح</button></span></label><label>لون أخضر (عناوين الأقسام)<span style="display:flex;gap:6px"><input type="color" class="mc" id="mc_g" style="height:44px;opacity:.35"><button type="button" class="mcx" data-k="g">مسح</button></span></label>${[["fg","لون الكتابة"],["bt","لون كتابة الأزرار"],["cb","خلفية الكروت والفقاعات"],["ct","كتابة الكروت والفقاعات"]].map(([k,n])=>`<label>${n}<span style="display:flex;gap:6px"><input type="color" class="mc" id="mc_${k}" style="height:44px;opacity:.35"><button type="button" class="mcx" data-k="${k}">مسح</button></span></label>`).join("")}<label>ثيم جاهز (يملا كل الألوان)<select id="preset">${opt([["","اختار ثيم"],...["ناري","ليلي ذهبي","طازة","بحري","وردي حلو"].map((x,i)=>[i,x])])}</select></label>${[["homeShape","شكل الرئيسية",[["","صورة كاملة"],["card","صورة في برواز"],["circle","صورة دايرة"],["glass","زراير شفافة على الصورة"]]],["askShape","شكل المساعد",[["","كلاسيك"],["center","لوجو في النص"],["simple","بسيط"]]],["btnShape","شكل الأزرار",[["","زي التصميم"],["round","مدوّر"],["soft","حواف ناعمة"],["square","مربع"]]]].map(([k,n,o])=>`<label>${n}<select id="s_${k}">${opt(o)}</select></label>`).join("")}<label>لون أصفر (أزرار + و−)<span style="display:flex;gap:6px"><input type="color" class="mc" id="mc_y" style="height:44px;opacity:.35"><button type="button" class="mcx" data-k="y">مسح</button></span></label><small>اللون الباهت معناه مش مفعّل: الصفحة بتفضل بألوان التصميم. دوس على اللون عشان تفعّله، و«مسح» عشان ترجّعه.</small><label>تصميم المكتبة<select id="lib">${opt([["","بدون (الشكل الحالي)"],["1","١. الطلب الخاطف"],["2","٢. الكاشير"],["3","٣. ٣ خطوات"],["4","٤. ابحث واطلب"],["5","٥. الوجبات الأول"],["6","٦. سفرة البيت"],["7","٧. المنيو المطبوع"],["8","٨. قارن واختار"],["9","٩. على قد ميزانيتك"],["10","١٠. عزومة"],["11","١١. الفاترينة"],["12","١٢. حكايات"],["13","١٣. ألبوم الصور"],["14","١٤. كوّن علبتك"],["15","١٥. تورتة المناسبة"],["16","١٦. طلبك المعتاد"],["17","١٧. سخن ولا ساقع"],["18","١٨. على الترابيزة"],["19","١٩. اسأل الأول"],["20","٢٠. تعالى اقعد"]])}</select></label><label>الستايل<select id="style">${opt([["list","قايمة"],["grid","كروت"],["classic","كلاسيك"]])}</select></label><label><input type="checkbox" id="live" style="width:auto" ${S.live?"checked":""}> تشغيل فعلي (الزر يفتح واتساب الحقيقي، والرقم مؤكد)</label><label><input type="checkbox" id="voice" style="width:auto" ${S.voice?"checked":""}> 🎙️ المساعد الصوتي</label>`:""}
 ${extra}${t.kind==="education"?`<label>تصميم المكتبة<select id="elib">${opt([["","بدون (الشكل الحالي)"],...["الصفوف أولًا","دليل المدرسين","جدول المجموعات","يناسب وقتي","المواد","رحلة الحجز","اسأل السنتر","لوحة الإعلانات","مقارنة المجموعات","زيارة السنتر",...["صفك إيه","مواعيد الأسبوع","عن المدرس","يناسب أيامك","المواد","خطوات الحجز","اسأل المدرس","إعلانات","قارن المجموعات","احجز واستفسر"].map(x=>"مدرس: "+x)].map((x,i)=>[i+21,i+21+". "+x])])}</select></label><label>المجموعات (سطر لكل مجموعة)<textarea id="grp" rows="6" placeholder="المادة | الصف | المدرس | الأيام | الميعاد | السعر"></textarea></label><label>الإعلانات (سطر لكل إعلان)<textarea id="ads" rows="3"></textarea></label>`:""}<div id="it"></div><button id="add">+ ${menu?"قسم":"عنصر"}</button>
 <label>اللوجو<input type="file" id="logo" accept="image/*"></label><label>الصورة الرئيسية<input type="file" id="hero" accept="image/*"></label><label>صورة تحت الهيدر<input type="file" id="top" accept="image/*"></label><label>بانر عريض بين الأقسام<input type="file" id="banner" accept="image/*"></label><label>صورة آخر الصفحة<input type="file" id="end" accept="image/*"></label><label>صور النشاط<input type="file" id="gal" accept="image/*" multiple></label><div id="imgs"></div>${menu?'<fieldset><b>صور الأصناف</b><select id="pn_i"></select><input type="file" id="pn_f" accept="image/*"><div id="pn_l"></div></fieldset>':""}
 <button id="go">احفظ وانشر</button>${slug?'<button id="del" style="color:#b3261e">🗑 احذف (ينقله للأرشيف ٣٠ يوم)</button>':""}<div id="pvb" style="display:none;position:fixed;bottom:0;left:0;right:0;height:45%;background:#fff;border-top:3px solid #0f1a2b"></div>`);
 let dirty=false;const mark=e=>{if(e.target.id!=="pv"&&!e.target.closest("#pvb"))dirty=true};P.addEventListener("input",mark);P.addEventListener("change",mark);
 const leave=()=>{P.removeEventListener("input",mark);P.removeEventListener("change",mark)};
 $("#back").onclick=()=>{if(dirty){dirty=false;return say("فيه تعديلات ماتنشرتش. دوس رجوع تاني للخروج من غير حفظ")}leave();type(t)};
 let sure=false;if(slug)$("#del").onclick=async()=>{const b=$("#del");if(!sure){sure=true;b.textContent="دوس تاني لتأكيد حذف "+S.name;return}
  b.disabled=true;say("بحذف...");const j=await call({action:"archive",dir:t.dir,slug,name:S.name});
  if(j.ok){b.remove();$("#go").remove();say("اتنقل للأرشيف ✅ اللينك هيقف خلال دقيقتين")}else{b.disabled=false;say(j.error)}};
 const mcSet=(e,on)=>{e.dataset.set=on?"1":"";e.style.opacity=on?1:.35};
 if(menu){const at=$("#lib").closest("label")||$("#lib"),sc=document.createElement("script");sc.src=new URL("clone.js",location.href).href+"?v=7";sc.onload=()=>window.cloneUI(S,at,API+"clone-look",pw,pvDoc);document.head.append(sc);
 for(const k of["homeShape","askShape","btnShape"])$("#s_"+k).value=S[k]||"";
  $("#preset").onchange=e=>{const v=[["#d62828","#fff4e6","#2a9d3f","#ffd60a","#2a0d0d","#ffffff","#ffffff","#2a0d0d"],["#c9a24b","#121212","#2a2418","#e8c877","#f4f1e8","#141414","#1f1f1f","#f4f1e8"],["#1f7a4d","#f4f9f1","#8ab933","#ffd23f","#14261b","#ffffff","#ffffff","#14261b"],["#0b6e99","#eef8fb","#13315c","#ffb703","#0b2233","#ffffff","#ffffff","#0b2233"],["#c2386b","#fff3f7","#7b2d55","#ffc2d4","#3a1022","#ffffff","#ffffff","#3a1022"]][e.target.value];if(!v)return;["p","bg","g","y","fg","bt","cb","ct"].forEach((k,i)=>{const c=$("#mc_"+k);c.value=v[i];mcSet(c,true)})};
  $("#f_pickup").value=S.pickup||"";$("#style").value=S.style;$("#lib").value=S.design||"";for(const k of["p","bg","g","y","fg","bt","cb","ct"]){const e=$("#mc_"+k),v=(S.colors||{})[k];if(/^#[0-9a-f]{6}$/i.test(v||"")){e.value=v;mcSet(e,true)}else mcSet(e,false);e.addEventListener("input",()=>mcSet(e,true));e.parentNode.querySelector(".mcx").onclick=()=>{mcSet(e,false);e.value="#cccccc"}}}
 const GK=["subject","grade","teacher","days","time","price"];
 if(t.kind==="education"){$("#elib").value=S.design||"";$("#grp").value=(S.groups||[]).map(g=>GK.map(k=>g[k]||"").join(" | ").replace(/( \| )+$/,"")).join("\n");$("#ads").value=(S.ads||[]).join("\n")}
 const items=[],add=(o={})=>{const f=document.createElement("fieldset");f.innerHTML=`<input placeholder="الاسم">${menu?"":'<input placeholder="جملة تعريفية">'}<textarea rows="5" placeholder="${menu?"الصنف - السعر | المكونات (اختياري) | تكفي كام (اختياري)":"كل معلومة في سطر"}"></textarea>${re?'<input placeholder="شروط الدفع (اختياري)"><input placeholder="التسليم (اختياري)">':""}${menu?"":'<label>صورة العنصر<input type="file" accept="image/*"></label><img style="height:60px" hidden><button class="ri" type="button">شيل صورة العنصر</button>'}<button class="del">حذف</button>`;
  const i=f.querySelectorAll("input"),a=f.querySelector("textarea"),r={o,i,a,img:(UI.img||{})[o.name]||""};i[0].value=o.name||"";if(!menu)i[1].value=o.tagline||"";
  a.value=menu?(o.items||[]).map(x=>[x.name+" - "+x.price,x.desc||"",x.serves||""].join(" | ").replace(/( \| )+$/,"")).join("\n"):(o.facts||[]).join("\n");
  if(re){i[2].value=o.payment||"";i[3].value=o.delivery||""}
  if(!menu){const im=f.querySelector("img"),show=()=>{im.hidden=!r.img;if(r.img)im.src=r.img.startsWith("data:")||/^https?:/.test(r.img)?r.img:base+slug+"/"+r.img};show();
   f.querySelector("[type=file]").onchange=async e=>{r.img=await pic(e.target.files[0],900);show()};f.querySelector(".ri").onclick=()=>{r.img="";show()}}
  f.querySelector(".del").onclick=()=>{f.remove();items.splice(items.indexOf(r),1)};items.push(r);$("#it").append(f)};
 (S[key]||[]).forEach(add);if(!slug)add();$("#add").onclick=()=>add();
 const thumbs=()=>{const box=$("#imgs");box.textContent="";[["logo",M.logo],["hero",M.hero],["top",M.top],["banner",M.banner],["end",M.end],...M.gallery.map((g,i)=>[i,g])].forEach(([k,v])=>{if(!v)return;const d=document.createElement("div");d.innerHTML=`<img style="height:60px" src="${v.startsWith("data:")?v:base+slug+"/"+esc(v)}"><button>شيل الصورة</button>`;d.querySelector("button").onclick=()=>{typeof k==="number"?M.gallery.splice(k,1):M[k]="";thumbs()};box.append(d)})};
 thumbs();
 const PH={...S.photos};
 if(menu){const names=()=>[...P.querySelectorAll("#it textarea")].flatMap(a=>a.value.split("\n").map(l=>l.split("|")[0].replace(/\s*[-–|:=]\s*[\d٠-٩.]+\s*(ج|جنيه)?\s*$/,"").trim())).filter(Boolean);
  const sel=$("#pn_i"),fill=()=>{const v=sel.value;sel.innerHTML=opt([["","اختار الصنف"],...names().map(x=>[x,x+(PH[x]?" ✓":"")])]);sel.value=v};
  const list=()=>{$("#pn_l").textContent="";for(const[k,v]of Object.entries(PH)){const d=document.createElement("div");d.innerHTML=`<img style="height:50px" src="${v.startsWith("data:")?v:base+slug+"/"+esc(v)}"> ${esc(k)}<button type="button">شيل</button>`;d.querySelector("button").onclick=()=>{delete PH[k];list();fill()};$("#pn_l").append(d)}};
  sel.onfocus=fill;fill();list();$("#pn_f").onchange=async e=>{if(!sel.value)return say("اختار الصنف الأول");PH[sel.value]=await pic(e.target.files[0],600);e.target.value="";list();fill()}}
 for(const k of["logo","hero","top","banner","end"])$("#"+k).onchange=async e=>{M[k]=await pic(e.target.files[0],k==="logo"?400:1600);thumbs()};
 $("#gal").onchange=async e=>{for(const f of e.target.files)M.gallery.push(await pic(f,900));e.target.value="";thumbs()};
 const num=s=>s.replace(/[٠-٩]/g,c=>"٠١٢٣٤٥٦٧٨٩".indexOf(c));
 let auto="";
 const U0=JSON.stringify(UI);
 function collect(draft){
  UI=JSON.parse(U0);
  const d={...S};fields.forEach(([k])=>d[k]=$("#f_"+k).value.trim());
  d.phone=num(d.phone).replace(/\D/g,"");d.whatsapp=num(d.whatsapp).replace(/\D/g,"");if(/^01\d{9}$/.test(d.whatsapp))d.whatsapp="2"+d.whatsapp;
  if(draft)d.name=d.name||"اسم النشاط";
  if(!d.name)throw Error("اكتب الاسم");
  d[key]=items.filter(r=>r.i[0].value.trim()).map(r=>{const o={...r.o,name:r.i[0].value.trim()},lines=r.a.value.split("\n").map(x=>x.trim()).filter(Boolean);
   if(menu)o.items=lines.map(l=>{const[main,desc,serves]=l.split("|").map(x=>x.trim()),m=num(main).match(/^(.+?)\s*[-–|:=]\s*(\d+(\.\d+)?)\s*(ج|جنيه)?$/);if(!m){if(draft)return null;throw Error("السطر ده محتاج سعر: "+l)}return{name:m[1].trim(),price:+m[2],desc:desc||undefined,serves:parseInt(num(serves||""))||undefined}}).filter(Boolean);
   else{o.facts=lines;const g=r.i[1].value.trim();if(g)o.tagline=g;else delete o.tagline;if(re)[["payment",2],["delivery",3]].forEach(([k,n])=>{const v=r.i[n].value.trim();if(v)o[k]=v;else delete o[k]})}return o});
  if(!d[key].length&&!draft)throw Error("ضيف عنصر واحد على الأقل");
  const s=slug||$("#slug").value.trim().toLowerCase()||auto||(auto="d-"+Date.now().toString(36));
  if(!draft&&(!/^[a-z0-9][a-z0-9-]{1,29}$/.test(s)||s==="core"||!slug&&L.some(x=>x[0]===s)))throw Error("اسم اللينك غلط أو مستخدم");
  delete d.logo;delete d.hero;
  if(menu){d.slug=s;d.theme=S.theme;d.style=$("#style").value;d.design=+$("#lib").value||undefined;{const cc={...(S.colors||{})};for(const k of["p","bg","g","y","fg","bt","cb","ct"]){const e=$("#mc_"+k);if(e.dataset.set==="1")cc[k]=e.value;else delete cc[k]}d.colors=Object.keys(cc).length?cc:undefined}d.photos={...PH};d.clone=S.clone;for(const k of["homeShape","askShape","btnShape"])d[k]=$("#s_"+k).value||undefined;d.live=$("#live").checked;d.voice=$("#voice").checked;if(!draft&&d.live&&(d.whatsapp.length<11||d.whatsapp.startsWith("201000000")))throw Error("حط رقم واتساب المطعم المؤكد")}
  else{const x=k=>$("#x_"+k).value.trim();UI={...UI,slug:s,short:x("short")||d.name,sub:x("sub")};
   UI.chips=x("chips")?x("chips").split(/[,،]/).map(v=>v.trim()).filter(Boolean):d[key].slice(0,4).map(v=>v.name);
   if(re){const p=num(x("phone2")).replace(/\D/g,"");if(p){d.phone2=p;if(!(UI.calls||[]).some(c=>c.phone==="phone2"))UI.calls=[...(UI.calls||[]),{label:"اتصل بالخط التاني",phone:"phone2"}]}else{delete d.phone2;UI.calls=(UI.calls||[]).filter(c=>c.phone!=="phone2")}if(!slug)UI.badges=d[key].some(v=>v.payment||v.delivery)}
   if(!slug||C.some(([k,,v])=>$("#c_"+k).value!==v)){const[n,n2,gd]=C.map(([k])=>$("#c_"+k).value);UI.vars={...UI.vars,n,n2,gd,g2:gd,bg:mix(n,"#ffffff",.95),t:mix(n,"#000000",.62),h:mix(n,"#ffffff",.13),lt:mix(n,"#ffffff",.94)}}
   const z=$("#design")?.value;if(z==="0"){UI.css="";delete UI.theme}else if(z){UI.css=THEMES.css(z-1);UI.theme=+z}
   UI.img={...UI.img};(S[key]||[]).forEach(o=>delete UI.img[o.name]);items.forEach(r=>{const n=r.i[0].value.trim();if(n&&r.img)UI.img[n]=r.img})}
  if(t.kind==="education"){const lines=x=>$(x).value.split("\n").map(v=>v.trim()).filter(Boolean);d.design=+$("#elib").value||undefined;
   d.groups=lines("#grp").map(l=>Object.fromEntries(l.split("|").map((v,i)=>[GK[i],v.trim()]).filter(([k,v])=>k&&v)));d.ads=lines("#ads")}
  return{d,s};
 }
 const siteJs=d=>`const SITE = ${JSON.stringify(d,null,2)};\n\nconst UI = ${JSON.stringify(UI,null,2)};\n\nconst FAKE = ${JSON.stringify(FAKE,null,2)};\n`;
 const pvDoc=(over,hash)=>{const{d,s}=collect(true);Object.assign(d,over);return mkDoc(d,s,hash)};
 const mkDoc=(d,s,hash)=>{const j=o=>JSON.stringify(o).replace(/</g,"\\u003c"),root=new URL(".",location.href).href,end="</scr"+"ipt>";
  const data=menu?`<script>window.PREVIEW=${j(d)};${hash?`location.hash="${hash}";`:""}${end}`:`<script>${siteJs(d).replace(/</g,"\\u003c")}${end}`;
  return `<!doctype html><html lang="ar" dir="rtl"><head><base href="${root+base+s}/"><meta name="viewport" content="width=device-width">${menu?"":'<link rel="stylesheet" href="../core/app.css">'}</head><body>${data}<script>window.MEDIA=${j(M)};${end}<script src="${root}${menu?"restaurants":t.dir}/core/app.js">${end}<script src="${root}shared.js">${end}</body></html>`};
 const render=()=>{try{const{d,s}=collect(true);
  const f=document.createElement("iframe");f.srcdoc=mkDoc(d,s);
  const box=$("#stage"),o=box.querySelector("iframe");let y=0;try{y=o.contentWindow.scrollY}catch{}
  f.onload=()=>f.contentWindow.scrollTo(0,y);f.style.cssText="border:0;background:#fff;display:block;max-width:none;transform-origin:0 0";const c=document.createElement("div");c.style.cssText="position:relative;overflow:hidden;margin:auto;width:100%;height:100%";c.append(f);box.replaceChildren(c);fit()}catch(e){say(e.message)}};
 let timer;const later=()=>{if($("#pv").checked){clearTimeout(timer);timer=setTimeout(()=>$("#pvb")&&render(),800)}};
 const inPv=e=>e.target.closest("#pvb");P.oninput=P.onchange=e=>{if(!inPv(e))later()};P.onclick=e=>{if(e.target.tagName==="BUTTON"&&!inPv(e))later()};
 $("#pv").onchange=()=>{const on=$("#pv").checked;$("#pvb").style.display=on?"flex":"none";if(on){fit();render()}else{P.style.bottom="0";$("#stage").textContent=""}};
 const DEV={phone:[390,844],pc:[1280,800]};let zoom=1,pos=null,mode="split";try{mode=localStorage.pvMode||mode}catch{}
 const box=$("#pvb");box.innerHTML='<div id="bar" style="display:flex;gap:4px;padding:4px;background:#0f1a2b;color:#fff;touch-action:none;cursor:move;align-items:center"><span style="padding:0 6px">✥</span><select id="mode" style="flex:1;min-width:0;margin:0;padding:4px"><option value="split">مقسومة</option><option value="phone">موبايل عائم</option><option value="pc">كمبيوتر عائم</option></select><button type="button" id="zo" style="width:38px;margin:0;padding:4px">−</button><button type="button" id="zi" style="width:38px;margin:0;padding:4px">+</button></div><div id="stage" style="flex:1;overflow:auto;direction:ltr"></div>';
 $("#mode").value=mode;
 function fit(){box.style.flexDirection="column";const f=$("#stage iframe"),dev=DEV[mode];P.style.bottom=dev?"0":"45%";
  $("#zo").hidden=$("#zi").hidden=!dev;
  if(!dev){Object.assign(box.style,{left:"0",right:"0",bottom:"0",top:"auto",width:"auto",height:"45%",boxShadow:"none",zIndex:2});if(f)Object.assign(f.style,{width:"100%",height:"100%",transform:"none",position:"static"}),f&&Object.assign(f.parentNode.style,{width:"100%",height:"100%"});return}
  const[W,H]=dev,k=Math.min((innerWidth-24)/W,innerHeight*.55/H)*zoom,w=Math.min(Math.max(W*k,240),innerWidth-8),h=Math.min(H*k+44,innerHeight-8);
  pos=pos||[8,innerHeight-h-8];const x=Math.max(0,Math.min(pos[0],innerWidth-w)),y=Math.max(0,Math.min(pos[1],innerHeight-h));
  Object.assign(box.style,{left:x+"px",top:y+"px",right:"auto",bottom:"auto",width:w+"px",height:h+"px",boxShadow:"0 6px 24px #0008",zIndex:2});
  if(f){Object.assign(f.style,{width:W+"px",height:H+"px",transform:`scale(${k})`,position:"absolute",left:"0",top:"0"});Object.assign(f.parentNode.style,{width:W*k+"px",height:H*k+"px"})}}
 $("#mode").onchange=()=>{mode=$("#mode").value;zoom=1;pos=null;try{localStorage.pvMode=mode}catch{}$("#stage").textContent="";fit();render()};
 $("#zi").onclick=()=>{zoom=Math.min(4,zoom*1.25);fit()};$("#zo").onclick=()=>{zoom=Math.max(.5,zoom/1.25);fit()};
 $("#bar").onpointerdown=e=>{if(!DEV[mode]||e.target.closest("select,button"))return;const r=box.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top,b=$("#bar");b.setPointerCapture(e.pointerId);
  b.onpointermove=m=>{pos=[m.clientX-dx,m.clientY-dy];fit()};b.onpointerup=b.onpointercancel=()=>b.onpointermove=null};
 // الفورم ٤ أجزاء بتتفتح وتتقفل
 {const go=$("#go"),G=["📝 البيانات","🎨 الشكل","📋 المحتوى","🖼 الصور"].map((n,i)=>{const d=document.createElement("details");d.open=!i;d.innerHTML=`<summary style="padding:12px;margin:6px 0;background:#eef1f7;border-radius:8px;font-weight:700;cursor:pointer">${n}</summary>`;return d});
  let k=0;const kids=[...go.parentNode.children];
  for(const e of kids.slice(kids.indexOf($("#pv").closest("label"))+1,kids.indexOf(go))){
   const has=q=>e.matches(q)||e.querySelector(q);
   if(has("#slug,[id^=f_],#live,#voice,#grp,#ads,#x_short,#x_sub,#x_chips,#x_phone2"))k=0;
   else if(has("#it,#add"))k=2;else if(has("#logo,#hero,#top,#banner,#end,#gal,#imgs,#pn_i"))k=3;else k=1;
   G[k].append(e)}
  G.forEach(d=>go.before(d))}
 if(menu){const st=()=>$("#style").closest("label").hidden=!!$("#lib").value;$("#lib").addEventListener("change",st);st()}
 $("#go").onclick=async()=>{try{
  const{d,s}=collect(),dir=base+s+"/",files=[],media=JSON.parse(JSON.stringify(M));
  const up=(v,n)=>{if(!v||!v.startsWith("data:"))return v;const name=`img-${n}-${Date.now().toString(36)}.webp`;files.push({path:dir+name,content:v.split(",")[1],encoding:"base64"});return name};
  media.logo=up(media.logo,"logo");media.hero=up(media.hero,"hero");for(const k of["top","banner","end"])media[k]=up(media[k],k);media.gallery=media.gallery.map((g,i)=>up(g,"g"+i));
  if(menu)Object.keys(d.photos).forEach((k,n)=>d.photos[k]=up(d.photos[k],"d"+n));
  files.push({path:dir+"media.json",content:JSON.stringify(media)});
  if(menu){files.push({path:dir+"data.json",content:JSON.stringify(d)});
   const l=JSON.parse(await fresh(base+"list.json")),it={slug:s,name:d.name},i=l.findIndex(x=>x.slug===s);i<0?l.push(it):l[i]=it;files.push({path:base+"list.json",content:JSON.stringify(l)});
   if(!slug)files.push({path:dir+"index.html",content:page(d.name,`<script src="${t.dir==="restaurants"?"..":"../../restaurants"}/core/app.js"></scr`+"ipt>")})}
  else{Object.keys(UI.img).forEach((k,n)=>UI.img[k]=up(UI.img[k],"p"+n));files.push({path:dir+"site.js",content:siteJs(d)});
   if(t.kind==="realestate")files.push({path:dir+"site.json",content:JSON.stringify({SITE:d,UI,FAKE},null,2)});
   if(!slug)files.push({path:dir+"index.html",content:page("نموذج تجريبي - "+d.name,'<link rel="stylesheet" href="../core/app.css"><script src="site.js"></scr'+'ipt><script src="../core/app.js"></scr'+'ipt>')});
   if(t.kind==="education"){let h=await fresh("education/index.html");const a=`<a href="${s}/">${esc(d.name)}</a>`,re=new RegExp(`<a href="${s}/">[^<]*</a>`);h=re.test(h)?h.replace(re,()=>a):h.replace("</body>",()=>a+"\n</body>");files.push({path:"education/index.html",content:h})}}
  $("#go").disabled=true;say("بنشر...");const j=await call({action:"publish",files});$("#go").disabled=false;
  if(!j.ok)return say(j.error);dirty=false;say("اتنشر ✅ استنى دقيقتين وافتح:");const l=document.createElement("a");l.href=location.href.split(/[?#]/)[0].replace(/index\.html$/,"")+dir;l.target="_blank";l.textContent=l.href;l.style.cssText="padding:0;background:none;color:#1d3a6e;direction:ltr;word-break:break-all;text-decoration:underline";$("#m").append(l)}catch(e){say(e.message)}};
}
})();
