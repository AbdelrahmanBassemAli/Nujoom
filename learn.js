/* My Learning: progress per lab, lesson history, certificates placeholder, achievements. localStorage only. */
(function(){
"use strict";
var D=document,LABS=["robotics","ai","space","cubesat","rover","books"],HC={robotics:"#56e4ff",ai:"#ffb23d",space:"#ac8bff",cubesat:"#5ef0b8",rover:"#ff7a5c",books:"#c28bff",kphys:"#ffd479",mphys:"#56e4ff",wx:"#ff9d5c",sdata:"#8bd450",gnav:"#8ad0ff"};

var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9L6.6 19.6l1.1-6L3.2 9.4l6.1-.8z" fill="currentColor"/></svg>';
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function done(){try{var d=JSON.parse(localStorage.getItem("lab-done")||"[]");return Array.isArray(d)?d:[]}catch(e){return[]}}
function title(k){var b=D.querySelector('.l-done[data-k="'+(window.CSS&&CSS.escape?CSS.escape(k):k)+'"]');if(!b)return k;var l=b.closest(".lesson");if(!l)return k;
 var h=l.querySelector("h3,h4,summary,.l-t,.l-title,b");var t=h?h.textContent.trim():"";return t&&t.length<90?t:k}
function render(){
 var kid=localStorage.getItem("nj-aud")==="kid",a=ar(),o=D.getElementById("njLearn");
 if(!o){o=D.createElement("div");o.id="njLearn";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");D.body.appendChild(o)}
 o.dir=a?"rtl":"ltr";
 var ds=done(),tot=0,labs=LABS.map(function(k){var p=0;try{p=window.njLabProg?njLabProg(k):0}catch(e){}tot+=p;var nm=window.njLabName?njLabName(k,kid):k;
  return '<div class="ln-lab" style="--c:'+HC[k]+'"><i>'+(window.njLabArt?njLabArt(k):"")+'</i><div><b>'+esc(nm)+'</b><span class="ln-st" aria-label="'+p+'/5">'+[0,1,2,3,4].map(function(i){return i<p?'<span class="on">'+STAR+'</span>':'<span>'+STAR+'</span>'}).join("")+'</span></div><span class="ln-cert'+(p>=5?' ok':'')+'">'+(p>=5?T("Certificate ready","الشهادة جاهزة"):T("Certificate: 5 stars","الشهادة: 5 نجوم"))+'</span></div>'}).join("");
 var f=window.__fun,fi=f&&f.info?f.info():{},fs=f&&f.state?f.state():{},nb=Object.keys(fs.badges||{}).length;
 var hist=ds.slice(-12).reverse().map(function(k){return '<li>'+esc(title(k))+'</li>'}).join("");
 o.innerHTML='<div class="pf-in"><div class="pf-h"><b>'+T("My Learning","تقدّمي")+'</b><button type="button" class="pf-x" aria-label="'+T("Close","إغلاق")+'">\u00d7</button></div>'+
 '<div class="pf-stats" style="margin-top:10px"><div><b>'+tot+'/30</b><small>'+T("Stars","النجوم")+'</small></div><div><b>'+ds.length+'</b><small>'+T("Lessons done","دروس مكتملة")+'</small></div><div><b>'+nb+'</b><small>'+T("Badges","الشارات")+'</small></div></div>'+
 '<p class="pf-k">'+T("Progress per lab","التقدم في كل معمل")+'</p>'+labs+
 '<p class="pf-k">'+T("Certificates","الشهادات")+'</p><p class="ln-empty">'+T("Earn 5 stars in a lab to unlock its certificate.","اجمع 5 نجوم في معمل لتفتح شهادته.")+'</p>'+
 '<p class="pf-k">'+T("History","السجل")+'</p>'+(hist?'<ul class="ln-hist">'+hist+'</ul>':'<p class="ln-empty">'+T("No lessons finished yet. Start a mission!","لم تُكمل أي درس بعد. ابدأ مهمتك!")+'</p>')+
 '<button type="button" class="pf-btn" data-act="flash">'+T("Flashcards","البطاقات")+'</button><button type="button" class="pf-btn" data-act="badges">'+T("See badges and rank","شاهد الشارات والرتبة")+'</button></div>';
 o.classList.add("on");
}
function close(){var o=D.getElementById("njLearn");if(o)o.classList.remove("on")}
D.addEventListener("click",function(e){var o=D.getElementById("njLearn");if(!o||!o.classList.contains("on"))return;var t=e.target;
 if(t===o||t.closest(".pf-x")){close();return}
 var b=t.closest("button");if(b&&o.contains(b)&&b.dataset.act==="flash"){close();if(window.njFlashOpen)njFlashOpen();return}
 if(b&&o.contains(b)&&b.dataset.act==="badges"){close();if(window.__fun&&__fun.panel)__fun.panel()}});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.njLearnOpen=render;
})();
