/* Profile: name, avatar, level, language, stats, badges, reset. Everything stays in localStorage on this device. */
(function(){
"use strict";
var D=document,KEY="nj-profile",KEEP=["lab-lang","nj-aud","nj-theme","nj-open","nj-motion",KEY];
var AV=["najm","robotics","space","ai","cubesat","rover"];
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function get(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function put(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function avHTML(k){return k==="najm"||!k?'<img src="assets/najm-mascot.svg" alt="" width="56" height="56">':(window.njLabArt?njLabArt(k==="space"?"space":k):"")}
function stats(){var f=window.__fun,s=f?f.state():{},i=f?f.info():{l:1,p:0,name:"",xp:0};
 var done=[];try{done=JSON.parse(localStorage.getItem("lab-done")||"[]")}catch(e){}
 return{xp:s.xp||0,lv:i.l||1,rank:i.name||"",p:i.p||0,streak:i.streakNow||0,best:s.best||0,badges:Object.keys(s.badges||{}).length,lessons:Array.isArray(done)?done.length:0}}
function render(){
 var p=get(),st=stats(),kid=localStorage.getItem("nj-aud")==="kid",a=ar();
 var o=D.getElementById("njProfile");if(!o){o=D.createElement("div");o.id="njProfile";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");D.body.appendChild(o)}
 o.dir=a?"rtl":"ltr";
 o.innerHTML='<div class="pf-in"><div class="pf-h"><b>'+T("Profile","حسابي")+'</b><button type="button" class="pf-x" aria-label="'+T("Close","إغلاق")+'">\u00d7</button></div>'+
 '<div class="pf-me"><div class="pf-av">'+avHTML(p.av||"najm")+'</div><div class="pf-name"><label for="pfName">'+T("Your name","اسمك")+'</label><input id="pfName" maxlength="20" autocomplete="off" value="'+esc(p.name||"")+'" placeholder="'+T("Explorer","مستكشف")+'"></div></div>'+
 '<p class="pf-k">'+T("Pick your avatar","اختر صورتك")+'</p><div class="pf-avs">'+AV.map(function(k){return '<button type="button" data-av="'+k+'" class="'+((p.av||"najm")===k?"on":"")+'" aria-label="'+k+'">'+avHTML(k)+'</button>'}).join("")+'</div>'+
 '<p class="pf-k">'+T("Level","المستوى")+'</p><div class="pf-seg" data-seg="aud"><button type="button" data-aud="kid" class="'+(kid?"on":"")+'">'+T("Kids","أطفال")+'</button><button type="button" data-aud="adult" class="'+(kid?"":"on")+'">'+T("Adults","كبار")+'</button></div>'+
 '<p class="pf-k">'+T("Language","اللغة")+'</p><div class="pf-seg"><button type="button" data-lang="en" class="'+(a?"":"on")+'">English</button><button type="button" data-lang="ar" class="'+(a?"on":"")+'">\u0627\u0644\u0639\u0631\u0628\u064a\u0629</button></div>'+
 '<p class="pf-k">'+T("Your progress","تقدمك")+'</p><div class="pf-stats"><div><b>'+st.lv+'</b><small>'+esc(st.rank||T("Rank","الرتبة"))+'</small></div><div><b>'+st.xp+'</b><small>XP</small></div><div><b>'+st.streak+'</b><small>'+T("Day streak","أيام متتالية")+'</small></div><div><b>'+st.badges+'</b><small>'+T("Badges","الشارات")+'</small></div><div><b>'+st.lessons+'</b><small>'+T("Lessons done","دروس مكتملة")+'</small></div><div><b>'+st.best+'</b><small>'+T("Best streak","أفضل سلسلة")+'</small></div></div>'+
 '<button type="button" class="pf-btn" data-act="badges">'+T("See badges and rank","شاهد الشارات والرتبة")+'</button>'+
 '<p class="pf-note">'+T("Saved only on this device. No account, nothing is sent anywhere.","محفوظ على هذا الجهاز فقط. لا حساب ولا إرسال لأي جهة.")+'</p>'+
 '<button type="button" class="pf-btn pf-danger" data-act="reset">'+T("Reset progress","إعادة ضبط التقدم")+'</button><div class="pf-conf" hidden><p>'+T("This clears your stars, XP, streak, badges and lesson ticks on this device. Your name and avatar stay. This cannot be undone.","سيمسح هذا نجومك ونقاطك وسلسلتك وشاراتك وعلامات الدروس على هذا الجهاز. يبقى اسمك وصورتك. لا يمكن التراجع.")+'</p><button type="button" class="pf-btn pf-danger" data-act="yes">'+T("Yes, reset","نعم، أعد الضبط")+'</button><button type="button" class="pf-btn" data-act="no">'+T("Cancel","إلغاء")+'</button></div></div>';
 o.classList.add("on");
}
function close(){var o=D.getElementById("njProfile");if(o)o.classList.remove("on")}
function reset(){
 var del=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&(k.indexOf("lab-")===0||k.indexOf("nj-")===0)&&KEEP.indexOf(k)<0)del.push(k)}
 del.forEach(function(k){try{localStorage.removeItem(k)}catch(e){}});
 location.reload();
}
D.addEventListener("click",function(e){
 var o=D.getElementById("njProfile");if(!o||!o.classList.contains("on"))return;var t=e.target;
 if(t===o||t.closest(".pf-x")){close();return}
 var b=t.closest("button");if(!b||!o.contains(b))return;
 if(b.dataset.av){var p=get();p.av=b.dataset.av;put(p);render();return}
 if(b.dataset.aud){try{window.setAudience&&setAudience(b.dataset.aud)}catch(x){}setTimeout(render,120);return}
 if(b.dataset.lang){var r=D.getElementById(b.dataset.lang==="ar"?"langAr":"langEn");if(r)r.click();setTimeout(render,150);return}
 var a=b.dataset.act;
 if(a==="badges"){close();if(window.__fun&&__fun.panel)__fun.panel()}
 if(a==="reset"){o.querySelector(".pf-conf").hidden=false;b.hidden=true}
 if(a==="no"){o.querySelector(".pf-conf").hidden=true;o.querySelector('[data-act="reset"]').hidden=false}
 if(a==="yes")reset();
});
D.addEventListener("input",function(e){if(e.target&&e.target.id==="pfName"){var p=get();p.name=e.target.value.slice(0,20);put(p)}});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
window.njProfileOpen=render;
})();
