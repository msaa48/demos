// تصميمات المكتبة ٢١–٣٠ للسناتر. الحقل الفاضي مايظهرش، والحجز محاكاة.
(()=>{
const n=+SITE.design,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;if(t==="button")e.type="button";return e};
const add=(p,...k)=>(p.append(...k.filter(Boolean)),p),btn=(x,f,c)=>{const b=el("button",c,x);b.onclick=f;return b};
const G=SITE.groups?.length?SITE.groups:(SITE.courses||[]).map(c=>({subject:c.name,note:(c.facts||[]).join("، ")}));
const V=UI.vars||{},css=el("style");css.textContent=`body>*:not(#lib):not(#media):not(script):not(style){display:none!important}body{margin:0;display:flex;flex-direction:column;background:#f6f7fb;color:#17203a;font-family:Cairo,system-ui,sans-serif}#lib{order:1;max-width:620px;width:100%;margin:auto;padding:12px;box-sizing:border-box;--p:${/^#[0-9a-f]{6}$/i.test(V.n)?V.n:"#1d3a6e"}}#media{order:2;width:100%}#lib button,#lib input,#lib select{font:inherit;min-height:44px}#lib button,#lib a.b{border:0;border-radius:12px;background:var(--p);color:#fff;padding:8px 14px;text-decoration:none}#lib input,#lib select{width:100%;box-sizing:border-box;padding:8px;margin:4px 0}.cd{background:#fff;border-radius:14px;padding:12px;margin:8px 0;border:1px solid #dde}.gr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.gr button{min-height:76px}.tb{display:flex;flex-wrap:wrap;gap:6px}.on{outline:3px solid #f2a93b}.hid{display:none}.ov{position:fixed;inset:0;background:#e5ddd5;overflow:auto;padding:14px;z-index:9}.bb{background:#dcf8c6;border-radius:12px;padding:12px;white-space:pre-wrap;margin:8px 0}`;
document.head.append(css);if(n===30){const s=el("style");s.textContent="#media{order:0!important}";document.head.append(s)}
const R=el("div");R.id="lib";document.body.append(R);
add(R,el("p","cd",n>30?"ده نموذج تجريبي، مش الموقع الرسمي للمدرس":"ده نموذج تجريبي، مش الموقع الرسمي للسنتر"),el("h1",null,SITE.name),SITE.about&&el("p",null,SITE.about));
const view=el("div");R.append(view);
const uniq=(k,a=G)=>[...new Set(a.map(g=>g[k]).filter(Boolean))];
const line=g=>[g.subject,g.grade,g.teacher&&"أ/ "+g.teacher,g.days,g.time,g.price&&g.price+" ج",g.note].filter(Boolean).join(" • ");
function sim(text){const o=el("div","ov");add(o,el("p","cd","دي تجربة. مفيش رسالة حقيقية بتتبعت."),el("b",null,SITE.name),el("div","bb",text),btn("رجوع",()=>o.remove()));R.append(o)}
function book(g,label="احجز"){return btn(label,()=>{const o=el("div","ov"),name=el("input"),c=el("div","cd");name.placeholder="اسم الطالب";add(c,el("b",null,"ملخص الحجز"),el("p",null,line(g)),name,btn("ابعت الحجز",()=>{if(!name.value.trim())return name.focus();o.remove();sim("طلب حجز:\n"+line(g)+"\nالطالب: "+name.value.trim())})," ",btn("رجوع",()=>o.remove()));add(o,c);R.append(o)})}
const card=(g,label)=>add(el("div","cd"),el("p",null,line(g)),book(g,label));
const cards=(a,label)=>{const d=el("div");a.forEach(g=>d.append(card(g,label)));if(!a.length)d.append(el("p",null,"مفيش مجموعة مطابقة، اسأل المساعد"));return d};
const teachers=a=>uniq("teacher",a);
function chat(open){const box=el("div","cd"),log=el("div"),inp=el("input"),hist=[];inp.placeholder="اسأل عن صف أو مادة أو ميعاد";
 const ask=async t=>{t=(t??inp.value).trim();if(!t)return;inp.value="";hist.push({role:"user",text:t});log.append(el("div","bb",t));const w=el("div","cd","...");log.append(w);let reply="";
  try{const r=await fetch(SITE.workerUrl.replace(/\/edu-chat$/,"/sales-chat"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:hist.slice(-10),type:"education",site:SITE})});reply=(await r.json()).reply}catch{}
  w.textContent=reply||(n>30?"مش قادر أرد دلوقتي، استفسر من المدرس":"مش قادر أرد دلوقتي، استفسر من السنتر");if(reply)hist.push({role:"model",text:reply});
  if(n===27){const m=G.filter(g=>[g.subject,g.grade,g.teacher].some(v=>v&&t.includes(v)));if(m.length)log.append(cards(m))}w.scrollIntoView({block:"nearest"})};
 add(box,log,inp,btn("اسأل",()=>ask()));inp.onkeydown=e=>{if(e.key==="Enter")ask()};
 const wrap=el("div");const t=btn("💬 اسأل المساعد",()=>box.classList.toggle("hid"));if(!open)box.classList.add("hid");return{node:add(wrap,!open&&t,box),ask}}
function steps(keys,labels,numbered){const box=el("div");let f={},at=0;
 const go=()=>{box.textContent="";const pool=G.filter(g=>Object.entries(f).every(([k,v])=>g[k]===v));
  while(at<keys.length&&!uniq(keys[at],pool).length)at++;
  if(numbered)box.append(el("p",null,at<keys.length?`خطوة ${at+1} من ${keys.length+1}`:`خطوة ${keys.length+1}: راجع واحجز`));
  if(at<keys.length){const gr=el("div","gr");box.append(el("h2",null,labels[at]));uniq(keys[at],pool).forEach(v=>gr.append(btn(v,()=>{f[keys[at]]=v;at++;go()})));box.append(gr)}else box.append(cards(pool,"احجز المجموعة"));
  if(Object.keys(f).length)box.append(btn("من الأول",()=>{f={};at=0;go()}))};go();return box}
const tcard=t=>{const mine=G.filter(g=>g.teacher===t);return add(el("div","cd"),el("h3",null,"👤 أ/ "+t),el("p",null,uniq("subject",mine).join("، ")))};
function teacherList(){const box=el("div"),list=()=>{box.textContent="";const T=teachers(G);if(!T.length)return box.append(cards(G));T.forEach(t=>{const c=tcard(t);c.append(btn("صفحته",()=>{const mine=G.filter(g=>g.teacher===t);box.textContent="";add(box,btn("رجوع",list),tcard(t),el("p",null,uniq("grade",mine).join("، ")),cards(mine,"احجز مع الأستاذ"));scrollTo(0,0)}));box.append(c)})};list();return box}
function schedule(){const box=el("div"),out=el("div"),tabs=el("div","tb"),sel={};let day="الكل";
 const days=["السبت","الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"],norm=s=>(s||"").replace(/[أإآ]/g,"ا");
 const draw=()=>out.replaceChildren(cards(G.filter(g=>(day==="الكل"||norm(g.days).includes(norm(day).replace(/^ال/,"")))&&Object.entries(sel).every(([k,v])=>!v||g[k]===v)),"احجز الميعاد"));
 const used=days.filter(d=>G.some(g=>norm(g.days).includes(norm(d).replace(/^ال/,""))));if(used.length)["الكل",...used].forEach(d=>{const b=btn(d,()=>{day=d;[...tabs.children].forEach(c=>c.classList.toggle("on",c===b));draw()});tabs.append(b)});
 box.append(tabs);[["grade","كل الصفوف"],["subject","كل المواد"]].forEach(([k,l])=>{if(!uniq(k).length)return;const s=el("select");[["",l],...uniq(k).map(v=>[v,v])].forEach(([v,t])=>s.add(new Option(t,v)));s.onchange=()=>{sel[k]=s.value;draw()};box.append(s)});box.append(out);draw();return box}
const C=chat(n===27||n===37),T=teachers(G);
if(n===21)add(view,steps(["grade","subject","teacher"],["ابنك في صف إيه؟","المادة","المدرس"]),C.node);
if(n===22)add(view,el("h2",null,"مدرسينا"),teacherList(),C.node);
if(n===23)add(view,C.node,el("h2",null,"جدول المجموعات"),schedule());
if(n===24){const picked=new Set(),tb=el("div","tb"),per=el("select"),out=el("div");["أي وقت","الصبح","بعد الظهر","بالليل"].forEach(x=>per.add(new Option(x,x)));
 ["سبت","أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة"].forEach(d=>{const b=btn(d,()=>{picked.has(d)?picked.delete(d):picked.add(d);b.classList.toggle("on");find()});tb.append(b)});
 const find=()=>{const p=per.value,m=G.filter(g=>{const days=(g.days||"").replace(/[إآ]/g,"أ"),t=g.time||"";return(!picked.size||[...picked].some(d=>days.includes(d)))&&(p==="أي وقت"||(p==="الصبح"?/ص/.test(t):/م|مساء|ظهر/.test(t)&&(p!=="بالليل"||/(^|\D)([7-9]|1[01]|[٧-٩])(\D|$)/.test(t))))});out.replaceChildren(cards(m))};per.onchange=find;add(view,el("h2",null,"فاضي أيام إيه؟"),tb,per,out,C.node);find()}
if(n===25){const gr=el("div","gr"),out=el("div");uniq("subject").forEach(s=>gr.append(btn(s,()=>{const a=G.filter(g=>g.subject===s),cols=el("div","gr");(teachers(a).length?teachers(a):[""]).forEach(t=>{const mine=a.filter(g=>!t||g.teacher===t),c=add(el("div","cd"),el("b",null,t?"أ/ "+t:s));mine.forEach(g=>add(c,el("p",null,line(g)),book(g)));add(c," ",btn("استفسر",()=>sim("استفسار عن "+s+(t?" مع أ/ "+t:""))));cols.append(c)});out.replaceChildren(el("h2",null,s),cols);out.scrollIntoView()})));add(view,el("h2",null,"اختار المادة"),gr,out,C.node)}
if(n===26)add(view,el("h2",null,"هنوصلك لمجموعة في ٤ خطوات"),steps(["grade","subject","teacher"],["الصف إيه؟","أنهي مادة؟","مع مين؟"],true),C.node);
if(n===27){const tb=el("div","tb"),full=el("div","hid",null);full.append(cards(G));uniq("subject").concat("المواعيد").forEach(s=>tb.append(btn(s,()=>C.ask(s))));add(view,btn("الدليل الكامل",()=>full.classList.toggle("hid")),full,tb,C.node)}
if(n===28){(SITE.ads||[]).forEach(a=>view.append(el("div","cd","📢 "+a)));add(view,el("h2",null,"الجدول"),schedule(),T.length&&el("h2",null,"المدرسين"),...T.map(tcard),btn("استفسر",()=>{C.node.querySelector("button").click();C.node.scrollIntoView()}),C.node)}
if(n===29){const sel=[],out=el("div");const draw=()=>{out.textContent="";if(sel.length<2)return;const gr=el("div","gr");sel.forEach(g=>{const c=el("div","cd");[["المادة",g.subject],["المدرس",g.teacher],["الأيام",g.days],["الميعاد",g.time],["السعر",g.price&&g.price+" ج"],["تفاصيل",g.note]].forEach(([k,v])=>v&&c.append(el("p",null,k+": "+v)));c.append(book(g,"احجز دي"));gr.append(c)});out.append(el("h2",null,"المقارنة"),gr)};
 add(view,el("h2",null,"علّم على مجموعتين"));G.forEach(g=>{const l=el("label","cd"),c=el("input");c.type="checkbox";c.style.cssText="width:24px;min-height:24px;margin-inline-end:8px";c.onchange=()=>{if(c.checked){sel.push(g);if(sel.length>2)view.querySelectorAll("input[type=checkbox]")[G.indexOf(sel.shift())].checked=false}else sel.splice(sel.indexOf(g),1);draw()};l.style.display="block";add(l,c,el("span",null,line(g)));view.append(l)});add(view,out,C.node)}
if(n===30)add(view,SITE.address&&el("p","cd","📍 "+SITE.address),T.length&&el("h2",null,"المدرسين"),...T.map(tcard),el("h2",null,"المجموعات"),cards(G),el("div","cd","طريقة الحجز: اختار المجموعة، دوس احجز، واكتب اسم الطالب."),C.node,SITE.address&&Object.assign(el("a","b","📍 الاتجاهات"),{href:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(SITE.name+" "+SITE.address),target:"_blank"}),book({subject:"استفسار عن الحجز"},"احجز"));
// المدرسين ٣١–٤٠: صفحة لمدرس واحد (اسمه = SITE.name)
const h2=x=>el("h2",null,x),ads=()=>(SITE.ads||[]).map(a=>el("div","cd","📢 "+a));
const pick=(key,title,label)=>{const box=el("div"),tb=el("div","tb"),out=el("div"),V=uniq(key);if(!V.length)return add(box,h2(title),cards(G,label));
 V.forEach(v=>{const b=btn(v,()=>{[...tb.children].forEach(c=>c.classList.toggle("on",c===b));out.replaceChildren(cards(G.filter(g=>g[key]===v),label))});tb.append(b)});add(box,h2(title),tb,out);tb.firstChild.click();return box};
const info=()=>SITE.address&&el("p","cd","📍 "+SITE.address);
if(n===31)add(view,pick("grade","إنت في صف إيه؟"),C.node);
if(n===32)add(view,h2("مواعيد الأسبوع"),schedule(),C.node);
if(n===33)add(view,uniq("subject").length&&el("div","cd","📘 "+uniq("subject").join("، ")),uniq("grade").length&&el("div","cd","🎓 "+uniq("grade").join("، ")),h2("المجموعات"),cards(G),info(),C.node);
if(n===34){const out=el("div"),tb=el("div","tb");["سبت","أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة"].filter(d=>G.some(g=>(g.days||"").replace(/[إآ]/g,"أ").includes(d))).forEach(d=>{const b=btn(d,()=>{b.classList.toggle("on");const on=[...tb.querySelectorAll(".on")].map(x=>x.textContent);out.replaceChildren(cards(G.filter(g=>!on.length||on.some(y=>(g.days||"").replace(/[إآ]/g,"أ").includes(y)))))});tb.append(b)});out.append(cards(G));add(view,h2("فاضي أيام إيه؟"),tb,out,C.node)}
if(n===35)add(view,pick("subject","اختار المادة"),C.node);
if(n===36)add(view,h2("احجز مكانك في خطوات"),steps(["grade","subject"],["الصف إيه؟","أنهي مادة؟"],true),C.node);
if(n===37)add(view,C.node,h2("المجموعات"),cards(G));
if(n===38)add(view,...ads(),h2("المجموعات"),cards(G),info(),C.node);
if(n===39){const gr=el("div","gr");G.forEach(g=>{const c=el("div","cd");[g.subject,g.grade,g.days,g.time,g.price&&g.price+" ج",g.note].forEach((v,i)=>v&&c.append(el(i?"p":"b",null,v)));c.append(book(g));gr.append(c)});add(view,h2("قارن المجموعات"),gr,C.node)}
if(n===40)add(view,el("div","cd","طريقة الحجز: اختار المجموعة، دوس احجز، واكتب اسم الطالب."),h2("المجموعات"),cards(G),book({subject:"استفسار عن الحجز"},"ابعت استفسار"),info(),C.node);
})();
