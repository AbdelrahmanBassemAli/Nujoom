/* Course check: one recall question per lesson (the lesson's own "Check yourself" question), in course order.
   The learner answers in their head, reveals the model answer, and marks "Got it" or "Not yet".
   The result lists the lessons to review, with a link to each; results are saved per area on this device. */
(function(){
"use strict";
if(typeof document==="undefined")return;
var D=document,ov=null,S=null;
function isAr(){try{return LANG==="ar"}catch(e){return false}}
function T(en,ar){return isAr()?ar:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function items(a){
 var L=window.LOBJ||{},l=isAr()?"ar":"en";
 return (window.NJVIDEOS||[]).filter(function(v){return v.area===a&&L[v.id]&&L[v.id][l]}).map(function(v){var o=L[v.id][l];return{id:v.id,title:(v.title[l]||"").replace(/^(Watch: |شاهد: )/,""),q:o.q,a:o.a,o:o.o}});
}
function count(a){return items(a).length}
function saved(a){return J("nj-ck-"+a,{})}
function areaName(a){var b=D.querySelector('.areas button[data-area="'+a+'"]');var s=b&&b.textContent.replace(/\s+/g," ").trim();return s||a}
function weak(){ /* [{area,id,title}] across all areas, lessons last marked "not yet" */
 var out=[];(typeof AREAS!=="undefined"?AREAS:[]).forEach(function(a){var s=saved(a);var it=items(a);it.forEach(function(x){if(s[x.id]&&s[x.id][0]===0)out.push({area:a,id:x.id,title:x.title})})});return out}
function view(){
 var b=ov.querySelector(".ck-body");ov.dir=isAr()?"rtl":"ltr";
 ov.querySelector(".ck-title").textContent=T("Course check","فحص الكورس")+" · "+areaName(S.a);
 if(S.i>=S.q.length){
  var got=S.q.filter(function(x){return S.r[x.id]===1}).length,miss=S.q.filter(function(x){return S.r[x.id]!==1});
  ov.querySelector(".ck-prog").textContent="✓";
  b.innerHTML='<div class="ck-res"><div class="ck-score">'+got+'<small>/'+S.q.length+'</small></div><p>'+esc(miss.length?T("Review these lessons, then check again:","راجع هذه الدروس ثم أعد الفحص:"):T("You marked every lesson as understood. Well done!","علّمت كل الدروس بأنك فهمتها. أحسنت!"))+'</p>'+
   (miss.length?'<ul class="ck-miss">'+miss.map(function(x){return '<li><button type="button" class="ck-go" data-id="'+x.id+'">'+esc(x.title)+'</button></li>'}).join("")+'</ul>':"")+
   '<div class="ck-btns"><button type="button" class="ck-again">'+esc(T("Check again","أعد الفحص"))+'</button><button type="button" class="ck-done">'+esc(T("Close","إغلاق"))+'</button></div></div>';
  return}
 var x=S.q[S.i];ov.querySelector(".ck-prog").textContent=(S.i+1)+" / "+S.q.length;
 b.innerHTML='<p class="ck-lesson">'+esc(x.title)+'</p><h3 dir="auto">'+esc(x.q)+'</h3>'+
  (S.show?'<div class="ck-ans"><b>'+esc(T("Model answer","الإجابة النموذجية"))+'</b><p dir="auto">'+esc(x.a)+'</p></div><p class="ck-ask">'+esc(T("Did you know it?","هل كنت تعرفها؟"))+'</p><div class="ck-btns"><button type="button" class="ck-yes" data-v="1">✓ '+esc(T("Got it","عرفتها"))+'</button><button type="button" class="ck-no" data-v="0">'+esc(T("Not yet","ليس بعد"))+'</button></div>':
  '<p class="ck-hint">'+esc(T("Answer in your head or on paper first. Then check.","أجب في ذهنك أو على ورقة أولًا، ثم تحقق."))+'</p><button type="button" class="ck-reveal">'+esc(T("Show the answer","أظهر الإجابة"))+'</button>');
 var f=b.querySelector("button");if(f)f.focus();
}
function build(){
 ov=D.createElement("div");ov.id="ckLab";ov.setAttribute("role","dialog");ov.setAttribute("aria-modal","true");
 ov.innerHTML='<div class="ck-in"><header class="ck-top"><b class="ck-title"></b><span class="ck-prog"></span><button type="button" class="ck-x" aria-label="Close">×</button></header><div class="ck-body"></div></div>';
 D.body.appendChild(ov);
 ov.addEventListener("click",function(e){var t=e.target;
  if(t.closest(".ck-x")||t.closest(".ck-done")||t===ov){close();return}
  if(t.closest(".ck-reveal")){S.show=true;view();return}
  var v=t.closest(".ck-yes,.ck-no");
  if(v){var x=S.q[S.i];S.r[x.id]=+v.dataset.v;var s=saved(S.a);s[x.id]=[+v.dataset.v,Date.now()];try{localStorage.setItem("nj-ck-"+S.a,JSON.stringify(s))}catch(z){}S.i++;S.show=false;view();
   try{window.dispatchEvent(new CustomEvent("nj-check",{detail:{area:S.a,id:x.id,ok:+v.dataset.v}}))}catch(z){}return}
  if(t.closest(".ck-again")){open(S.a);return}
  var g=t.closest(".ck-go");
  if(g){var id=g.dataset.id,a=S.a;close();location.hash="#"+a;setTimeout(function(){var el=D.getElementById(id);if(el&&el.scrollIntoView)el.scrollIntoView({behavior:"smooth",block:"start"})},350)}
 });
 D.addEventListener("keydown",function(e){if(e.key==="Escape"&&ov&&ov.classList.contains("on"))close()});
}
function open(a){var q=items(a);if(!q.length)return;if(!ov)build();S={a:a,q:q,i:0,r:{},show:false};ov.classList.add("on");D.documentElement.classList.add("ck-open-html");view()}
function close(){if(ov)ov.classList.remove("on");D.documentElement.classList.remove("ck-open-html")}
D.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ck-open");if(b)open(b.dataset.ck)});
function mount(){
 var AR=(typeof AREAS!=="undefined"?AREAS:[]);AR.forEach(function(a){var box=D.querySelector("#area-"+a+" .course-obj");if(!box)return;var old=box.querySelector(".ck-open");var n=count(a);
  if(!n){if(old)old.remove();return}
  var txt="\uD83C\uDFAF "+(isAr()?"فحص الكورس ("+n+" أسئلة)":"Course check ("+n+" questions)");
  if(old){old.textContent=txt;return}
  var b=D.createElement("button");b.type="button";b.className="ck-open";b.dataset.ck=a;b.textContent=txt;box.appendChild(b)})}
(window.EXT_RENDER=window.EXT_RENDER||[]).push(function(){setTimeout(mount,80)});
D.addEventListener("DOMContentLoaded",function(){setTimeout(mount,500);setTimeout(mount,1500)});
window.addEventListener("hashchange",function(){setTimeout(mount,200)});
window.njCheck={mount:mount,open:open,close:close,count:count,weak:weak,items:items};
})();
