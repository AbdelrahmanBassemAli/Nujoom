/* Labs view: the six-lab grid on its own screen. Opens from the bottom Labs button; tapping a lab opens it through the hub card. */
(function(){
"use strict";
var D=document,LABS=["robotics","ai","space","cubesat","rover","books"],HC={robotics:"#56e4ff",ai:"#ffb23d",space:"#ac8bff",cubesat:"#5ef0b8",rover:"#ff7a5c",books:"#c28bff",rsense:"#3fd0c9",astro:"#ac8bff",speng:"#ff6e4a",uae:"#ff5a5f",mphys:"#56e4ff",kphys:"#ffd479",wx:"#ff9d5c",sdata:"#8bd450",gnav:"#8ad0ff",satml:"#7cf0ff",ctrlest:"#ff7ad9",orbmech:"#ffb347"};

var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9L6.6 19.6l1.1-6L3.2 9.4l6.1-.8z" fill="currentColor"/></svg>';
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function render(){
 var kid=localStorage.getItem("nj-aud")==="kid",o=D.getElementById("njLabs"),labs=kid?LABS.concat(["rsense","astro","speng","uae","kphys"]):LABS.concat(["rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech"]);

 if(!o){o=D.createElement("div");o.id="njLabs";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");D.body.appendChild(o)}
 o.dir=ar()?"rtl":"ltr";
 o.innerHTML='<div class="lb-in"><div class="pf-h"><b>'+T("Labs","المعامل")+'</b><button type="button" class="pf-x" aria-label="'+T("Close","إغلاق")+'">\u00d7</button></div><p class="fc-sub">'+T("Choose your mission","اختر مهمتك")+'</p><button type="button" class="lb-cap"><i aria-hidden="true">🚀</i><span><b>'+T("Mission Capstone","مشروع المهمة")+'</b><small>'+T("Design a CubeSat and launch it. Orbit, power, data.","صمّم قمراً صغيراً وأطلقه. مدار وطاقة وبيانات.")+'</small></span></button><button type="button" class="lb-code"><i aria-hidden="true">{ }</i><span><b>'+T("Code Lab","معمل الكود")+'</b><small>'+T("Run real Python. 12 space and robotics challenges.","شغّل بايثون حقيقية. 12 تحدياً في الفضاء والروبوتات.")+'</small></span></button><div class="lb-grid">'+
 labs.map(function(k){var p=0;try{p=window.njLabProg?njLabProg(k):0}catch(e){}var nm=window.njLabName?njLabName(k,kid):k;
  return '<button type="button" class="lb-card" style="--c:'+HC[k]+'" data-lab="'+k+'"><i>'+(window.njLabArt?njLabArt(k):"")+'</i><b>'+esc(nm)+'</b><span class="ln-st">'+[0,1,2,3,4].map(function(i){return '<span class="'+(i<p?'on':'')+'">'+STAR+'</span>'}).join("")+'</span></button>'}).join("")+'</div></div>';
 o.classList.add("on");
}
function close(){var o=D.getElementById("njLabs");if(o)o.classList.remove("on")}
D.addEventListener("click",function(e){var o=D.getElementById("njLabs");if(!o||!o.classList.contains("on"))return;var t=e.target;
 if(t===o||t.closest(".pf-x")){close();return}
 if(t.closest(".lb-cap")){close();if(window.njCapstone)njCapstone.open();return}
 if(t.closest(".lb-code")){close();if(window.njPyLab)njPyLab.open();return}
 var b=t.closest(".lb-card");if(!b)return;var k=b.dataset.lab;close();
 var h=D.querySelector('.st-lab[data-g="'+k+'"]');if(h)setTimeout(function(){h.click()},60)});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.njLabsOpen=render;
})();
