// تصميمات المكتبة ١–٥: بتعيد ترتيب نفس الصفحة، والسلة والمساعد زي ما هم
window.applyDesign=(n,M)=>{
 const $=s=>M.querySelector(s),all=s=>[...M.querySelectorAll(s)],bar=document.querySelector(".bar"),od=bar.querySelector("#od");
 const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(tag==="button")e.type="button";return e};
 const secs=all(".sec"),items=all(".it"),ask=$("#ask").closest(".box"),info=ask.previousElementSibling,head=$("h1").parentNode,title=s=>s.querySelector("h2").textContent;
 const qty=i=>+i.querySelector('[id^="q"]').textContent,price=i=>parseFloat(i.querySelector(":scope>span").textContent),name=i=>i.querySelector("b").textContent,step=(i,d)=>i.querySelector(`[data-d="${d}"]`).click();
 const start=head;M.className="d d"+n;
 document.head.insertAdjacentHTML("beforeend",`<style>body{display:flex;flex-direction:column}main{order:1;width:100%}#media{order:2;width:100%}.d button{min-height:44px;min-width:44px}.d .it,.d b{overflow-wrap:anywhere}.d .it>span:last-child{white-space:nowrap;flex:none}.hide{display:none!important}.tabs{position:sticky;top:0;z-index:2;background:var(--bg);display:flex;gap:6px;overflow-x:auto;padding:8px 0}.tabs button{white-space:nowrap;flex:none}.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed #8886}.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.tiles button{aspect-ratio:1;border-radius:14px;padding:4px;font-size:.85rem;overflow:hidden}.big{display:block;width:100%;font-size:1.3rem;padding:20px;margin:8px 0}.d1 .hero,.d1 .logo,.d4 .hero,.d2 .hero,.d3 .hero,.d1 h1+p{display:none}.d1 h1,.d2 h1{font-size:1.2rem}.d5 .meal .it{flex-direction:column;align-items:stretch;text-align:center;border:2px solid var(--p);padding:16px}.d5 .meal .it>span:nth-of-type(1){font-size:2rem;font-weight:800;color:var(--p)}</style>`);
 const askBtn=text=>{const b=el("button","",text);b.onclick=()=>{ask.classList.toggle("hide");if(!ask.classList.contains("hide"))ask.scrollIntoView({behavior:"smooth",block:"center"})};ask.classList.add("hide");return b};
 const receipt=box=>{box.textContent="";const c=items.filter(qty);if(!c.length)box.append(el("p","","لسه مفيش أصناف"));
  c.forEach(i=>{const r=el("div","row"),m=el("button","","−");m.onclick=()=>{step(i,-1);M.dispatchEvent(new Event("cart"))};r.append(el("span","",`${qty(i)} × ${name(i)} = ${qty(i)*price(i)} ج`),m);box.append(r)})};
 const changed=f=>{M.addEventListener("click",f);M.addEventListener("cart",f);f()};
 if(n===1){const t=el("div","tabs");secs.forEach(s=>{const b=el("button","",title(s));b.onclick=()=>s.scrollIntoView({behavior:"smooth"});s.style.scrollMarginTop="64px";t.append(b)});t.prepend(askBtn("💬 اسأل"));head.after(t);t.after(...secs)}
 if(n===2){const g=el("div","tiles"),r=el("div","box"),list=el("div");items.forEach(i=>{const b=el("button");b.onclick=()=>step(i,1);b._i=i;g.append(b)});
  r.append(el("b","","الفاتورة"),list,od);bar.classList.add("hide");secs.forEach(s=>s.classList.add("hide"));head.after(askBtn("💬 المساعد"),ask,g,r);
  changed(()=>{[...g.children].forEach(b=>b.textContent=`${name(b._i)}\n${price(b._i)} ج${qty(b._i)?" ×"+qty(b._i):""}`);g.style.whiteSpace="pre-line";receipt(list)})}
 if(n===3){const ind=el("p","c"),pick=el("div"),rev=el("div","box"),list=el("div"),back=el("button","","رجوع"),next=el("button","","التالي: المراجعة");let at=1,cur;
  secs.forEach(s=>{const b=el("button","big",title(s));b.onclick=()=>{cur=s;go(2)};pick.append(b)});rev.append(el("b","","راجع طلبك"),list);
  const go=k=>{at=k;ind.textContent=["١ اختار القسم","٢ اختار الأصناف","٣ راجع واطلب"][k-1];pick.classList.toggle("hide",k!==1);secs.forEach(s=>s.classList.toggle("hide",k!==2||s!==cur));rev.classList.toggle("hide",k!==3);if(k===3)receipt(list);bar.textContent="";if(k>1)bar.append(back);if(k===2)bar.append(next);if(k===3)bar.append(od);if(k===1){const x=el("button","","عندي طلب: راجعه");x.onclick=()=>go(3);bar.append(x)}scrollTo(0,0)};
  back.onclick=()=>go(at===3&&cur?2:1);next.onclick=()=>go(3);M.addEventListener("cart",()=>receipt(list));head.after(ind,askBtn("💬 ساعدني أختار"),ask,pick,...secs,rev);go(1)}
 if(n===4){const s=el("input","big"),chips=el("div","tabs"),none=el("p","c hide","مش لاقي الصنف ده في المنيو"),top=el("p","c");s.placeholder="🔍 نفسك في إيه؟";
  const nm=t=>t.replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").toLowerCase().trim();
  const f=()=>{const q=nm(s.value);let any=false;secs.forEach(c=>{let hit=false;c.querySelectorAll(".it").forEach(i=>{const ok=!q||nm(name(i)).includes(q)||nm(title(c)).includes(q);i.classList.toggle("hide",!ok);hit=hit||ok});c.classList.toggle("hide",!hit);any=any||hit});none.classList.toggle("hide",any)};
  s.oninput=f;secs.forEach(c=>{const b=el("button","",title(c));b.onclick=()=>{s.value=title(c);f()};chips.append(b)});const clr=el("button","","الكل");clr.onclick=()=>{s.value="";f()};chips.prepend(clr);
  const a=el("button","","اسأل المساعد عن اللي كتبته");a.onclick=()=>{ask.classList.remove("hide");$("#ask").value=s.value;$("#as").click()};ask.classList.add("hide");
  head.after(top,s,chips,a,ask,none,...secs);changed(()=>top.textContent=`🛒 في السلة: ${items.reduce((t,i)=>t+qty(i),0)}`)}
 if(n===5){const rank=s=>/وجب|meal|كومبو/i.test(title(s))?0:/ساندو|سندو|sandwich|برجر|burger/i.test(title(s))?1:2,o=[...secs].sort((a,b)=>rank(a)-rank(b));
  o.forEach(s=>{if(rank(s)===0)s.classList.add("meal");s.querySelectorAll('[data-d="1"]').forEach(b=>b.textContent="أضف +")});head.after(...o);o[0].after(ask)}
 info.parentNode.append(info);const g=$("#g")?.parentNode;if(g)M.append(g);
};
