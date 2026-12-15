"use strict";
/* Mission Lab: AI privacy notice. Asks once before Ask NOVA or Listen mode send anything to an AI provider. */
(function(){
const KEY="lab-ai-ok";
const T={
 en:{h:"Before you use the AI features",
  p1:"Ask NOVA and Listen mode send what you type or say to other companies' AI services (ch.at, which runs GPT-4o, and Pollinations) so they can answer you. In Listen mode, your saved \"My notes\" text goes too. Ask NOVA does not send your notes.",
  p2:"Your browser turns your voice into text (Google in Chrome, Apple in Safari), and that service may hear your audio.",
  p3:"Please do not type or say private things: your name, phone number, ID numbers or passwords. Lessons, videos and quizzes never send anything.",
  ok:"Continue",no:"Not now",withdraw:"Stop using AI features",close:"Close",
  foot:"AI features send what you type or say to other companies' AI services (Listen mode also sends your saved My notes), so please do not share private things. Your progress and notes stay on this device and leave it only when you use an AI feature.",link:"AI privacy",on:"You agreed on this device."},
 ar:{h:"قبل استخدام مزايا الذكاء الاصطناعي",
  p1:"يرسل «اسأل نوفا» ووضع الاستماع ما تكتبه أو تقوله إلى خدمات ذكاء اصطناعي من شركات أخرى (ch.at التي تشغّل GPT-4o، و Pollinations) حتى تجيبك. وفي وضع الاستماع يذهب نص «ملاحظاتي» المحفوظ أيضًا، أما «اسأل نوفا» فلا يرسل ملاحظاتك.",
  p2:"يحوّل متصفحك صوتك إلى نص (جوجل في كروم، وآبل في سفاري)، وقد تسمع هذه الخدمة صوتك.",
  p3:"من فضلك لا تكتب ولا تقل أشياء خاصة بك: اسمك أو رقم هاتفك أو أرقام الهوية أو كلمات السر. الدروس والفيديوهات والاختبارات لا ترسل أي شيء أبدًا.",
  ok:"متابعة",no:"ليس الآن",withdraw:"أوقف مزايا الذكاء الاصطناعي",close:"إغلاق",
  foot:"ترسل مزايا الذكاء الاصطناعي ما تكتبه أو تقوله إلى خدمات ذكاء اصطناعي من شركات أخرى (ويرسل وضع الاستماع أيضًا ملاحظاتي المحفوظة)، فلا تشارك أشياء خاصة بك. تقدّمك وملاحظاتك يبقيان على هذا الجهاز، ولا يغادرانه إلا عند استخدام ميزة من مزايا الذكاء الاصطناعي.",link:"خصوصية الذكاء الاصطناعي",on:"وافقتَ على ذلك على هذا الجهاز."}
};
function L(){let l="en";try{l=LANG==="ar"?"ar":"en"}catch(e){}return T[l]}
function ok(){try{return localStorage.getItem(KEY)==="1"}catch(e){return false}}
function setOk(v){try{if(v)localStorage.setItem(KEY,"1");else localStorage.removeItem(KEY)}catch(e){}}
let open=null;
function show(onYes){
  if(open)return;const t=L(),agreed=ok();
  const wrap=document.createElement("div");wrap.className="aic-wrap";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-modal","true");wrap.setAttribute("aria-label",t.h);
  try{wrap.dir=LANG==="ar"?"rtl":"ltr"}catch(e){}
  wrap.innerHTML='<div class="aic-card"><h2>'+t.h+'</h2><p>'+t.p1+'</p><p>'+t.p2+'</p><p>'+t.p3+'</p>'
   +(agreed?'<p class="aic-on">'+t.on+'</p><div class="aic-btns"><button type="button" class="aic-no" data-a="withdraw">'+t.withdraw+'</button><button type="button" class="aic-ok" data-a="close">'+t.close+'</button></div>'
           :'<div class="aic-btns"><button type="button" class="aic-no" data-a="no">'+t.no+'</button><button type="button" class="aic-ok" data-a="yes">'+t.ok+'</button></div>')+'</div>';
  document.body.appendChild(wrap);open=wrap;
  const first=wrap.querySelector(".aic-ok");first&&first.focus();
  function done(a){wrap.remove();open=null;document.removeEventListener("keydown",key,true);
    if(a==="yes"){setOk(true);onYes&&setTimeout(onYes,0)}else if(a==="withdraw"){setOk(false);try{window.lsStop&&window.lsStop();window.aiCancelAll&&window.aiCancelAll()}catch(e){}}}
  function key(e){if(e.key==="Escape"){e.stopPropagation();done("no")}}
  document.addEventListener("keydown",key,true);
  wrap.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)done(b.dataset.a)});
}
/* gate: capture-phase, runs before the feature's own handler */
function gate(sel,evt,again){
  document.addEventListener(evt,e=>{
    const el=e.target.closest&&e.target.closest(sel);if(!el||ok()||el.dataset.aicPass)return;
    e.preventDefault();e.stopImmediatePropagation();
    show(()=>{el.dataset.aicPass="1";try{again(el)}finally{setTimeout(()=>{delete el.dataset.aicPass},300)}});
  },true);
}
gate("#listenOpen","click",el=>el.click());
gate("#chatForm","submit",el=>{try{el.requestSubmit()}catch(e){el.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}))}});
/* nothing reaches a provider without consent, including the status ping at page load */
const real=window.askRemote;
if(typeof real==="function")window.askRemote=function(m){return ok()?real.apply(this,arguments):Promise.resolve(null)};
/* footer line + link */
function foot(){
  const f=document.querySelector(".foot");if(!f)return;
  let n=f.querySelector(".aic-foot");if(!n){n=document.createElement("span");n.className="aic-foot";f.appendChild(n)}
  const t=L();n.innerHTML=t.foot+' <button type="button" class="linkish" data-aic="1">'+t.link+'</button>';
}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("[data-aic]"))show();if(e.target.closest&&e.target.closest(".lang button"))setTimeout(foot,150)});
new MutationObserver(()=>{if(document.querySelector(".foot")&&!document.querySelector(".aic-foot"))foot()}).observe(document.body,{childList:true,subtree:true});
window.addEventListener("load",()=>setTimeout(foot,350));
})();
