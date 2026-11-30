"use strict";
/* Mission Lab: AI privacy notice. Asks once before Ask NOVA, Listen mode or Mock interview send anything to an AI provider. */
(function(){
const KEY="lab-ai-ok";
const T={
 en:{h:"Before you use the AI features",
  p1:"Ask NOVA, Listen mode and Mock interview send what you type or say to third-party AI services (ch.at, which runs GPT-4o, and Pollinations) to get an answer. If you saved \"My notes\", that text is sent too.",
  p2:"Voice is turned into text by your browser's speech service (Google in Chrome, Apple in Safari), which may process your audio.",
  p3:"Please do not type or say personal details: your name, contact details, ID numbers or passwords. Lessons, videos and quizzes never send anything.",
  ok:"Continue",no:"Not now",withdraw:"Stop using AI features",close:"Close",
  foot:"AI features send your typed or spoken text to third-party AI services, so please share no personal details. Progress and notes stay on this device.",link:"AI privacy",on:"You agreed on this device."},
 ar:{h:"قبل ما تستخدم مزايا الذكاء الاصطناعي",
  p1:"اسأل نوفا ووضع الاستماع والمقابلة التجريبية بيبعتوا اللي بتكتبه أو بتقوله لخدمات ذكاء اصطناعي تابعة لجهات تانية (ch.at اللي بتشغّل GPT-4o، وPollinations) عشان ييجي الرد. ولو حفظت \"ملاحظاتي\" النص ده بيتبعت كمان.",
  p2:"الصوت بيتحوّل لنص عن طريق خدمة الكلام في متصفحك (جوجل في كروم، وآبل في سفاري)، وممكن تعالج الصوت بتاعك.",
  p3:"من فضلك متكتبش ولا تقول بيانات شخصية: اسمك أو وسائل التواصل أو أرقام الهوية أو كلمات السر. الدروس والفيديوهات والاختبارات مبتبعتش حاجة خالص.",
  ok:"كمّل",no:"مش دلوقتي",withdraw:"أوقف مزايا الذكاء الاصطناعي",close:"إغلاق",
  foot:"مزايا الذكاء الاصطناعي بتبعت النص المكتوب أو المنطوق لخدمات ذكاء اصطناعي تابعة لجهات تانية، فمن فضلك متشاركش بيانات شخصية. التقدم والملاحظات بتفضل على جهازك.",link:"خصوصية الذكاء الاصطناعي",on:"وافقت على الجهاز ده."}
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
    if(a==="yes"){setOk(true);onYes&&setTimeout(onYes,0)}else if(a==="withdraw")setOk(false)}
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
gate("#mockOpen","click",el=>el.click());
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
