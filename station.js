/* Station header: logo + settings + profile; the old tool row lives in a settings sheet. */
(function(){
"use strict";
var D=document,top=D.querySelector("header.top .top-row"),tools=D.querySelector(".top-tools");
if(!top||!tools)return;
var ar=function(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}};
var G='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
var U='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>';
function mk(cls,svg,label){var b=D.createElement("button");b.type="button";b.className="st-hbtn "+cls;b.innerHTML=svg;b.setAttribute("aria-label",label);return b}
var sheet=D.createElement("div");sheet.id="stSheet";sheet.setAttribute("role","dialog");sheet.setAttribute("aria-label","Settings");
var inner=D.createElement("div");inner.className="st-sheet-in";sheet.appendChild(inner);
var h=D.createElement("div");h.className="st-sheet-h";var hb=D.createElement("b");h.appendChild(hb);
var x=D.createElement("button");x.type="button";x.className="st-x";x.textContent="\u00d7";x.setAttribute("aria-label","Close");h.appendChild(x);
inner.appendChild(h);
var row=D.createElement("div");row.className="st-sheet-row";inner.appendChild(row);
row.appendChild(tools);
["listenOpen","reelsOpen"].forEach(function(id){var b=D.getElementById(id);if(b)row.appendChild(b)});
/* Theme choice: Space (default), Emerald or Mars */
var trow=D.createElement("div");trow.className="st-theme";
var tl=D.createElement("span");tl.className="st-theme-l";
var TH=["space","light","emerald","mars","nebula","ocean","desert"];var tbs={};TH.forEach(function(k){var b=D.createElement("button");b.type="button";b.className="st-tb";b.dataset.t=k;b.addEventListener("click",function(){setT(k)});tbs[k]=b});
trow.appendChild(tl);TH.forEach(function(k){trow.appendChild(tbs[k])});inner.appendChild(trow);
/* Calm mode: stops the animated backgrounds (saves battery on phones, easier on the eyes) */
var crow=D.createElement("div");crow.className="st-theme st-calm-row";var cb=D.createElement("button");cb.type="button";cb.className="st-tb st-calm";
function calmOn(){return D.documentElement.classList.contains("calm")}
function clab(){var a=ar();cb.textContent=(a?"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0647\u0627\u062f\u0626 (\u0628\u062f\u0648\u0646 \u062d\u0631\u0643\u0629)":"Calm mode (no animation)");cb.setAttribute("aria-pressed",calmOn()?"true":"false")}
cb.addEventListener("click",function(){var on=!calmOn();D.documentElement.classList.toggle("calm",on);try{localStorage.setItem("nj-calm",on?"1":"0")}catch(e){}clab();try{window.dispatchEvent(new Event("nj-calm"))}catch(e){}});
crow.appendChild(cb);inner.appendChild(crow);clab();
var NM={space:["Space","\u0641\u0636\u0627\u0626\u064a"],light:["Light","\u0641\u0627\u062a\u062d"],emerald:["Emerald","\u0632\u0645\u0631\u062f\u064a"],mars:["Mars","\u0627\u0644\u0645\u0631\u064a\u062e"],nebula:["Nebula","\u0633\u062f\u064a\u0645\u064a"],ocean:["Ocean","\u0645\u062d\u064a\u0637\u064a"],desert:["Desert","\u0635\u062d\u0631\u0627\u0648\u064a"]};
function cur(){return window.NJTHEME&&NJTHEME.name?NJTHEME.name():"space"}
function tlab(){var a=ar();tl.textContent=a?"\u0627\u0644\u062b\u064a\u0645":"Theme";var c=cur();
 TH.forEach(function(k){tbs[k].textContent=NM[k][a?1:0];tbs[k].setAttribute("aria-pressed",k===c?"true":"false")});
 if(typeof qb!=="undefined"){qb.classList.toggle("on",c!=="space");qb.dataset.t=c;
  var nx=TH[(TH.indexOf(c)+1)%TH.length];
  var lbl=(a?"\u0627\u0644\u062b\u064a\u0645: ":"Theme: ")+NM[c][a?1:0]+(a?" \u2190 ":" \u2192 ")+NM[nx][a?1:0];
  qb.setAttribute("aria-label",lbl);qb.title=lbl}}
function setT(k){if(window.NJTHEME&&NJTHEME.choose)NJTHEME.choose(k==="space"?"dark":k);tlab()}
D.body.appendChild(sheet);
var gear=mk("st-gear",G,"Settings"),prof=mk("st-prof",U,"Profile");
var Q='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c4.5 2.2 6.5 5.4 6.5 9a6.5 6.5 0 0 1-13 0c0-3.6 2-6.8 6.5-9z"/><path d="M12 8v13"/></svg>';
var qb=mk("st-emr",Q,"Theme");qb.addEventListener("click",function(){if(window.NJTHEME)NJTHEME.cycle();tlab()});
var wrap=D.createElement("div");wrap.className="st-hbtns";wrap.appendChild(qb);wrap.appendChild(gear);wrap.appendChild(prof);top.appendChild(wrap);
function lab(){hb.textContent=ar()?"\u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a":"Settings";gear.setAttribute("aria-label",hb.textContent);prof.setAttribute("aria-label",ar()?"\u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0634\u062e\u0635\u064a":"Profile")}
lab();tlab();
function open(){lab();tlab();clab();sheet.classList.add("on")}function close(){sheet.classList.remove("on")}
gear.addEventListener("click",open);x.addEventListener("click",close);
sheet.addEventListener("click",function(e){if(e.target===sheet)close()});
D.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
["listenOpen","reelsOpen"].forEach(function(id){var b=D.getElementById(id);if(b)b.addEventListener("click",close)});
D.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setTimeout(function(){lab();tlab()},80)})});
D.addEventListener("nj-themechange",tlab);
prof.addEventListener("click",function(){
 if(window.njProfileOpen){njProfileOpen();return}
 var home=D.querySelector('.areas [data-area="home"]');if(home)home.click();
 setTimeout(function(){var t=D.querySelector(".fh-top");if(t)t.scrollIntoView({behavior:"smooth",block:"center"});else window.scrollTo({top:D.body.scrollHeight,behavior:"smooth"})},120);
});
})();
/* 4-item bottom nav: Home / Labs / My Learning / Profile (all eight sections stay reachable via Labs and Home) */
(function(){
"use strict";
var D=document,nav=D.getElementById("bnav");if(!nav)return;
var S=function(p){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>'};
var IC={home:S('<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>'),labs:S('<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>'),learn:S('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>'),prof:S('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>')};
var L={en:{home:"Home",labs:"Labs",learn:"My Learning",prof:"Profile"},ar:{home:"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",labs:"\u0627\u0644\u0645\u0639\u0627\u0645\u0644",learn:"\u062a\u0642\u062f\u0645\u064a",prof:"\u062d\u0633\u0627\u0628\u064a"}};
function lang(){try{return localStorage.getItem("lab-lang")==="ar"?"ar":"en"}catch(e){return"en"}}
function onHome(){var t=D.querySelector('.areas [data-area="home"]');return t&&t.classList.contains("on")}
function goHome(then){var t=D.querySelector('.areas [data-area="home"]');if(t&&!onHome())t.click();setTimeout(then,onHome()?0:160)}
function scrollTo(sel,block){var e=D.querySelector(sel);if(e)e.scrollIntoView({behavior:"smooth",block:block||"start"});else window.scrollTo({top:0,behavior:"smooth"})}
var act={home:function(){goHome(function(){window.scrollTo({top:0,behavior:"smooth"})})},labs:function(){if(window.njLabsOpen)njLabsOpen();else goHome(function(){scrollTo(".st-head","start")})},learn:function(){if(window.njLearnOpen)njLearnOpen();else goHome(function(){scrollTo(".st-prog","center")})},prof:function(){var p=D.querySelector(".st-prof");if(p)p.click()}};
var mo;
function render(){
 var l=L[lang()],on=onHome()?"home":"labs";
 if(mo)mo.disconnect();
 nav.innerHTML=["home","labs","learn","prof"].map(function(k){return '<button type="button" class="st-n'+(k===on?" on":"")+'" data-n="'+k+'"><i>'+IC[k]+'</i><span>'+l[k]+'</span></button>'}).join("");
 nav.querySelectorAll("button").forEach(function(b){b.addEventListener("click",function(){act[b.dataset.n]()})});
 mo=new MutationObserver(function(){if(!nav.querySelector(".st-n"))render()});mo.observe(nav,{childList:true});
}
render();
D.querySelectorAll(".lang button").forEach(function(b){b.addEventListener("click",function(){setTimeout(render,100)})});
D.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".areas button, .st-lab, .st-cont, .map-stop"))setTimeout(render,250)});
})();
