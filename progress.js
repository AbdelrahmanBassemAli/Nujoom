/* My Progress: one screen that turns the learner's own data (lessons done, quiz scores, review queue, Capstone) into "what should I do next".
   Reads only localStorage + the DOM. Opens from the Hub quick button or #progress. Nothing is sent anywhere. */
(function(){
"use strict";
if(typeof document==="undefined")return;
function isAr(){try{return LANG==="ar"}catch(e){return false}}
function T(en,ar){return isAr()?ar:en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function J(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
var SKIP={home:1,books:1};
function areas(){var a=[];try{a=AREAS.filter(function(x){return !SKIP[x]})}catch(e){}return a}
function nameOf(a){var b=document.querySelector('.areas button[data-area="'+a+'"]');var s=b&&b.textContent.replace(/\s+/g," ").trim();return s||a}
function rows(){
 var done=J("lab-done",[]),qb=J("lab-quiz",{}),qn=J("lab-quiz-n",{});
 var ds={};done.forEach(function(k){ds[k]=1});
 return areas().map(function(a){
  var root=document.getElementById("area-"+a),ls=root?[].slice.call(root.querySelectorAll(".lesson")):[];
  var d=ls.filter(function(l){var k=l.querySelector(".l-done");return k&&ds[k.dataset.k]}).length,tot=ls.length;
  var qa=qn[a]!=null&&qn[a]>0,qp=qa?Math.round((qb[a]||0)/qn[a]*100):null;
  var lp=tot?Math.round(d/tot*100):0;
  var m=qa?Math.round(lp*.5+qp*.5):lp;
  return{a:a,name:nameOf(a),d:d,tot:tot,lp:lp,qa:qa,qp:qp,m:m};
 }).filter(function(r){return r.tot>0});
}
function advice(R){
 var weak=R.filter(function(r){return r.qa&&r.qp<70}).sort(function(x,y){return x.qp-y.qp})[0];
 if(weak)return{k:"weak",r:weak,t:T("Your weakest area is "+weak.name+" ("+weak.qp+"% on the quiz). Redo its lessons, then retake the quiz.","أضعف مجال عندك هو "+weak.name+" ("+weak.qp+"% في الاختبار). أعد دروسه ثم أعد الاختبار.")};
 var cont=R.filter(function(r){return r.d>0&&r.d<r.tot}).sort(function(x,y){return y.lp-x.lp})[0];
 if(cont)return{k:"cont",r:cont,t:T("Finish what you started: "+cont.name+" is "+cont.lp+"% done.","أكمل ما بدأته: "+cont.name+" أنجزت منه "+cont.lp+"%.")};
 var fresh=R.filter(function(r){return r.d===0})[0];
 if(fresh)return{k:"new",r:fresh,t:T("Start a new area: "+fresh.name+".","ابدأ مجالاً جديداً: "+fresh.name+".")};
 return{k:"all",r:null,t:T("You finished every lesson. Keep the knowledge fresh with reviews and the Capstone missions.","أنهيت كل الدروس. حافظ على معلوماتك بالمراجعة ومهمات Capstone.")};
}
var root=null,opener=null,prev="#home";
function build(){
 var R=rows(),ad=advice(R),due=0,mk=0,cap=0,capN=4;
 try{due=window.njFlashDue?njFlashDue():0}catch(e){}
 try{mk=J("nj-mistakes",[]).length}catch(e){}
 try{cap=Object.keys(J("nj-capstone",{}).done||{}).length;capN=window.njCapstone?Object.keys(njCapstone.MISSIONS).length:4}catch(e){}
 var tot=R.reduce(function(s,r){return s+r.tot},0),dn=R.reduce(function(s,r){return s+r.d},0);
 var sorted=R.slice().sort(function(x,y){return y.m-x.m});
 root.dir=isAr()?"rtl":"ltr";
 root.innerHTML='<div class="pg-in"><div class="pg-top"><b>'+T("My Progress","تقدمي")+'</b><button type="button" class="pg-x" aria-label="'+T("Close","إغلاق")+'">×</button></div><div class="pg-body">'+
 '<section class="pg-card pg-next"><small>'+T("Do this next","افعل هذا الآن")+'</small><p>'+esc(ad.t)+'</p>'+(ad.r?'<button type="button" class="pg-go" data-a="'+ad.r.a+'">'+T("Go to ","اذهب إلى ")+esc(ad.r.name)+'</button>':"")+'</section>'+
 '<div class="pg-stats"><div><b>'+dn+'/'+tot+'</b><span>'+T("lessons done","دروس منجزة")+'</span></div><div><b>'+due+'</b><span>'+T("cards to review","بطاقات للمراجعة")+'</span></div><div><b>'+mk+'</b><span>'+T("mistakes saved","أخطاء محفوظة")+'</span></div><div><b>'+cap+'/'+capN+'</b><span>'+T("Capstone missions","مهمات Capstone")+'</span></div></div>'+
 '<div class="pg-row">'+(due?'<button type="button" class="pg-act" data-act="review">🧠 '+T("Review now","راجع الآن")+' ('+due+')</button>':'')+'<button type="button" class="pg-act" data-act="cap">🚀 '+T("Mission Capstone","مشروع المهمة")+'</button>'+(window.njNotes&&njNotes.count()?'<button type="button" class="pg-act" data-act="notes">📝 '+T("Download my notes","نزّل ملاحظاتي")+' ('+njNotes.count()+')</button>':'')+'</div>'+
 (function(){var w=[];try{w=window.njCheck?njCheck.weak():[]}catch(e){}if(!w.length)return '';return '<section class="pg-card"><h3>'+T("Lessons to review","دروس تحتاج مراجعة")+'</h3><p class="pg-note">'+T("You marked these \"not yet\" in a Course check.","علّمتها \"ليس بعد\" في فحص الكورس.")+'</p>'+w.slice(0,6).map(function(x){return '<button type="button" class="pg-r pg-go" data-a="'+x.area+'" data-l="'+x.id+'"><span class="pg-n">'+esc(x.title)+'</span><small>'+esc(nameOf(x.area))+'</small></button>'}).join("")+'</section>'})()+'<section class="pg-card"><h3>'+T("Mastery by area","الإتقان لكل مجال")+'</h3><p class="pg-note">'+T("Mastery = half lessons done + half best quiz score. No quiz yet means lessons only.","الإتقان = نصف الدروس المنجزة + نصف أفضل نتيجة اختبار. دون اختبار يُحسب من الدروس فقط.")+'</p>'+
 sorted.map(function(r){var c=r.m>=80?"hi":r.m>=40?"mid":"lo";return '<button type="button" class="pg-r pg-go" data-a="'+r.a+'"><span class="pg-n">'+esc(r.name)+'</span><span class="pg-b '+c+'" role="img" aria-label="'+r.m+'%"><i style="width:'+r.m+'%"></i></span><span class="pg-v" dir="ltr">'+r.m+'%</span><small>'+r.d+'/'+r.tot+' '+T("lessons","دروس")+(r.qa?' · '+T("quiz","اختبار")+' '+r.qp+'%':' · '+T("no quiz yet","لا اختبار بعد"))+'</small></button>'}).join("")+'</section></div></div>';
}
function open(){
 opener=document.activeElement;if(!root){root=document.createElement("div");root.id="pgLab";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label",T("My Progress","تقدمي"));document.body.appendChild(root)}
 prev=location.hash&&location.hash!=="#progress"?location.hash:"#home";
 build();root.classList.add("on");document.documentElement.classList.add("pg-open");
 try{window.history.replaceState(null,"","#progress")}catch(e){}
 var f=root.querySelector(".pg-x");if(f)try{f.focus({preventScroll:true})}catch(e){}
}
function close(go){
 if(!root)return;root.classList.remove("on");document.documentElement.classList.remove("pg-open");
 try{if(location.hash==="#progress")window.history.replaceState(null,"",prev)}catch(e){}
 if(go){try{location.hash="#"+go}catch(e){}}else try{opener&&opener.focus&&opener.focus()}catch(e){}
}
document.addEventListener("click",function(e){
 if(!root||!root.classList.contains("on"))return;var t=e.target;if(!t.closest||!root.contains(t)&&!t.closest(".pg-x"))return;
 if(t.closest(".pg-x")){close();return}
 var g=t.closest(".pg-go");if(g){var lid=g.dataset.l;close(g.dataset.a);if(lid)setTimeout(function(){var el=document.getElementById(lid);if(el&&el.scrollIntoView)el.scrollIntoView({behavior:"smooth",block:"start"})},450);return}
 var a=t.closest(".pg-act");if(a&&a.dataset.act==="notes"){window.njNotes&&njNotes.download();return}
 if(a){close();if(a.dataset.act==="review"&&window.njFlashOpen)njFlashOpen();else if(a.dataset.act==="cap"&&window.njCapstone)njCapstone.open()}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&root&&root.classList.contains("on"))close()});
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(function(){if(root&&root.classList.contains("on"))build()})}catch(e){}
window.addEventListener("hashchange",function(){if(location.hash==="#progress"&&!(root&&root.classList.contains("on")))open()});
window.njProgress={open:open,close:close,rows:rows,advice:function(){return advice(rows())}};
if(location.hash==="#progress")setTimeout(open,500);
})();
