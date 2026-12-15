/* Find my path: 2-3 questions (kid or adult, what excites you, how much you already know) -> one learning path from paths.js.
   Sets the Kids/Adults mode, saves the chosen path (nj-path) and opens its first course. Nothing leaves the device. */
(function(){
"use strict";
if(typeof document==="undefined")return;
var D=document,ov=null,st={};
function isAr(){try{return LANG==="ar"}catch(e){return false}}
function T(en,ar){return isAr()?ar:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* pure: answers -> path id (exposed for tests) */
function recommend(a){
 if(a.who==="kid")return {planets:"kexp",build:"kbuild",detect:"kdata"}[a.like]||"kexp";
 if(a.know==="math")return "physics";
 var strong=a.know==="strong";
 if(a.like==="sat")return strong?"advanced":"engineer";
 /* interest wins over strength: a strong AI learner gets the AI/data path
    (then Deep Learning for Satellites), not orbits + control. */
 if(a.like==="ai")return "ai";
 return {robot:"maker",earth:"observer",uae:"uae"}[a.like]||"engineer";
}
function reason(a,id){
 if(a.who==="kid")return T("Short steps, kid versions of the lessons, and things you can try.","خطوات قصيرة، ونسخ للأطفال من الدروس، وأشياء تجرّبها بنفسك.");
 if(id==="physics")return T("You asked for the maths and physics first, so this path builds that base before the space courses.","طلبت أساس الرياضيات والفيزياء أولاً، فهذا المسار يبني الأساس قبل دورات الفضاء.");
 if(id==="advanced")return T("You are comfortable with the basics, so this goes straight to university-level orbits, control and machine learning.","أنت مرتاح مع الأساسيات، فهذا المسار ينتقل مباشرة إلى المدارات والتحكم وتعلّم الآلة بمستوى جامعي.");
 if(id==="ai"&&a.know==="strong")return T("AI is what excites you, so this stays on the AI and data path. With your maths, move fast through it, then take Deep Learning for Satellites, the advanced AI lab (its prerequisites are declared there).","الذكاء الاصطناعي هو ما يحمّسك، فهذا المسار يبقى على طريق الذكاء الاصطناعي والبيانات. برياضياتك تقدّم فيه بسرعة، ثم خذ التعلم العميق للأقمار، معمل الذكاء الاصطناعي المتقدم (متطلباته معلنة هناك).");
 return T("It matches what excites you, and the courses come in the order that makes each one easier.","يناسب ما يحمّسك، والدورات مرتبة بحيث تسهّل كل واحدة التي بعدها.");
}
var Q={
 who:{t:["Who is learning?","من سيتعلّم؟"],o:[["kid","🧒","A kid (about 6 to 12)","طفل (نحو ٦ إلى ١٢ سنة)"],["adult","🧑‍🎓","A teen or adult","مراهق أو بالغ"]]},
 likeA:{t:["What excites you most?","ما الذي يحمّسك أكثر؟"],o:[["robot","🤖","Building and programming robots","بناء الروبوتات وبرمجتها"],["sat","🛰️","Satellites and orbits","الأقمار الصناعية والمدارات"],["earth","🌍","Reading Earth from space","قراءة الأرض من الفضاء"],["ai","🧠","AI and data","الذكاء الاصطناعي والبيانات"],["uae","🇦🇪","The UAE space story","قصة الفضاء الإماراتية"]]},
 likeK:{t:["What sounds most fun?","ما الأكثر متعة لك؟"],o:[["planets","🪐","Planets, stars and rockets","الكواكب والنجوم والصواريخ"],["build","🛠️","Building robots and rovers","بناء الروبوتات والمركبات"],["detect","🔭","Finding clues, like a space detective","البحث عن الأدلة كمحقق فضاء"]]},
 know:{t:["How much do you already know?","كم تعرف حالياً؟"],o:[["new","🌱","Starting from zero","أبدأ من الصفر"],["some","🌿","Some Python or physics","أعرف قليلاً من بايثون أو الفيزياء"],["strong","🌳","University level maths and code","رياضيات وبرمجة بمستوى جامعي"],["math","📐","I want the maths and physics base first","أريد أساس الرياضيات والفيزياء أولاً"]]}
};
function stepKey(){if(!st.who)return "who";if(!st.like)return st.who==="kid"?"likeK":"likeA";if(st.who==="adult"&&!st.know)return "know";return "res"}
function qHtml(k){
 var q=Q[k],i=isAr()?1:0,off=isAr()?3:2;
 return '<h3>'+esc(q.t[i])+'</h3><div class="pl2-opts">'+q.o.map(function(o){return '<button type="button" class="pl2-opt" data-k="'+k+'" data-v="'+o[0]+'"><i aria-hidden="true">'+o[1]+'</i><span>'+esc(o[off])+'</span></button>'}).join("")+'</div>';
}
function resHtml(){
 var id=recommend(st),I=window.njPaths&&njPaths.info(id);
 if(!I)return '<h3>'+esc(T("Please try again","حاول مرة أخرى"))+'</h3>';
 return '<div class="pl2-res"><div class="pl2-ic" aria-hidden="true">'+I.ic+'</div><small>'+esc(T("Your path","مسارك"))+'</small><h3>'+esc(I.name)+'</h3><p>'+esc(I.desc)+'</p><p class="pl2-why">'+esc(reason(st,id))+'</p>'+
  '<ol class="pl2-steps">'+I.steps.map(function(s){return '<li>'+esc(s.name)+'</li>'}).join("")+'</ol>'+
  '<button type="button" class="pl2-go" data-go="'+id+'" data-first="'+I.steps[0].a+'">'+esc(T("Start: ","ابدأ: ")+I.steps[0].name)+'</button><button type="button" class="pl2-again">'+esc(T("Answer again","أعد الإجابة"))+'</button></div>';
}
function paint(){
 if(!ov)return;var k=stepKey(),b=ov.querySelector(".pl2-body"),n=st.who==="adult"?3:2,done={who:1,likeA:2,likeK:2,know:3,res:n}[k];
 ov.dir=isAr()?"rtl":"ltr";
 ov.querySelector(".pl2-title").textContent=T("Find my path","اعثر على مساري");
 ov.querySelector(".pl2-prog").textContent=k==="res"?"✓":done+" / "+n;
 b.innerHTML=k==="res"?resHtml():qHtml(k);
 var f=b.querySelector("button");if(f)f.focus();
}
function build(){
 ov=D.createElement("div");ov.id="pl2Lab";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 ov.innerHTML='<div class="pl2-in"><header class="pl2-top"><b class="pl2-title"></b><span class="pl2-prog"></span><button type="button" class="pl2-x" aria-label="Close">×</button></header><div class="pl2-body"></div></div>';
 D.body.appendChild(ov);
 ov.addEventListener("click",function(e){
  var t=e.target;if(t.closest(".pl2-x")||t===ov){close();return}
  var o=t.closest(".pl2-opt");
  if(o){var k=o.dataset.k;st[k==="likeA"||k==="likeK"?"like":k]=o.dataset.v;
   if(k==="who"){if(o.dataset.v==="kid"&&window.setAudience&&audMode()!=="kid")window.setAudience("kid");if(o.dataset.v==="adult"&&window.setAudience&&audMode()!=="adult")window.setAudience("adult")}
   paint();return}
  if(t.closest(".pl2-again")){st={};paint();return}
  var g=t.closest(".pl2-go");
  if(g){try{njPaths.pick(g.dataset.go)}catch(x){}
   try{window.dispatchEvent(new CustomEvent("nj-placed",{detail:{path:g.dataset.go,answers:st}}))}catch(x){}
   close();location.hash="#"+g.dataset.first;setTimeout(function(){window.scrollTo({top:0,behavior:"smooth"})},60)}
 });
 D.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov&&ov.classList.contains("on"))close()});
}
function open(){if(!ov)build();st={};ov.classList.add("on");D.documentElement.classList.add("pl2-open");paint()}
function close(){if(ov)ov.classList.remove("on");D.documentElement.classList.remove("pl2-open")}
window.njPlace={open:open,close:close,recommend:recommend};
})();
