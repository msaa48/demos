// مشترك بين شاشة جمع المعلومات وشاشة الإعدادات
const BASE="https://vwscbifnzrntkmkzsnco.supabase.co/functions/v1/",$=i=>document.getElementById(i);
const E=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
let pw="";try{pw=sessionStorage.getItem("lp")||""}catch{}
async function api(fn,body){let r,j={};
 try{r=await fetch(BASE+fn,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw,...body}),signal:AbortSignal.timeout(25000)})}
 catch{throw Error("مقدرتش أوصل للسيرفر. اتأكد من النت وجرّب تاني.")}
 try{j=await r.json()}catch{}
 if(r.status===401){pw="";try{sessionStorage.removeItem("lp")}catch{};login("كلمة السر غلط.");throw Error("AUTH")}
 if(!r.ok||!j.ok)throw Error(j.error||"حصلت مشكلة في السيرفر.");return j}
function msg(t){$("msg").textContent=t;$("msg").hidden=!t}
function login(err){if($("lg"))$("lg").remove();
 const i=E("input",{type:"password",placeholder:"كلمة السر"}),f=E("form",{id:"lg"},E("div",{className:"card"},E("b",{},"كلمة سر الترس"),E("p",{className:"warn"},err||""),i,E("button",{className:"main"},"دخول")));
 f.onsubmit=e=>{e.preventDefault();pw=i.value.trim();if(!pw)return;try{sessionStorage.setItem("lp",pw)}catch{};f.remove();load()};document.body.append(f)}
// الخانات الافتراضية. اللي مفتاحه أول x_ بيتحفظ في جدول shg_extra
const DEF={freeItems:"3",price:"",fields:[["name","اسم النشاط",1,0],["category","فئة النشاط",1,0],["area","المنطقة",1,0],["phone","رقم تواصل",1,0],["x_address","العنوان",0,0],["x_hours","المواعيد",0,0],["x_menu","المنيو أو الخدمات بالأسعار",0,0],["whatsapp_num","رقم واتساب",0,0],["maps_link","لينك خرائط جوجل",0,0],["facebook","صفحة فيسبوك",0,0],["instagram","صفحة انستجرام",0,0],["website","موقع إلكتروني",0,0],["owner_phone","رقم صاحب النشاط",0,0],["x_photos","لينكات الصور",0,1],["x_offers","العروض",0,1],["notes","ملاحظات",0,0]].map(([k,n,r,p])=>({k,n,r,p,s:1}))};
