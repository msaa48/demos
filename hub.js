// صفحات الأقسام: زرار رجوع للرئيسية، وبحث لو القايمة طويلة
(()=>{
 const h=document.querySelector("body>h1"),L=document.querySelector("#L,#l");
 // الترس بيضيف رابط السنتر الجديد آخر الصفحة، فبنرجّعه جوه القايمة
 if(L)L.append(...document.querySelectorAll("body>a"));
 if(h)h.insertAdjacentHTML("afterbegin",'<a class="up" href="../">→ الرئيسية</a>');
 if(!L||L.querySelectorAll("a").length<=8)return;
 const q=document.createElement("input");q.id="q";q.type="search";q.placeholder="دوّر بالاسم";L.before(q);
 q.oninput=()=>L.querySelectorAll("a").forEach(a=>a.hidden=!a.textContent.toLowerCase().includes(q.value.trim().toLowerCase()));
})();
