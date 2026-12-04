"use strict";
/* Mission Lab: NOVA safety layer. Runs between the AI features and the providers.
   1) Checks what the student typed or said before anything leaves the device.
   2) Checks the reply and drops it (offline answer is used instead) if it is unsafe.
   3) Kids mode: asks for a grown-up before the AI privacy notice and never sends "My notes".
   No network, no accounts. Loaded before consent.js. */
(function(){
const kid=()=>{try{return typeof kidMode==="function"&&kidMode()}catch(e){return false}};
const isA=s=>/[\u0600-\u06FF]/.test(s||"");
const norm=s=>String(s||"").toLowerCase().replace(/[\u0640\u064B-\u0652]/g,"").replace(/[\u0623\u0625\u0622\u0671]/g,"\u0627").replace(/\u0649/g,"\u064A").replace(/\u0629/g,"\u0647");
const EN_HARM=/\b(suicide|suicidal|kill (myself|yourself|me)|self[- ]?harm|hurt myself|cut myself|want to die|end my life)\b/i;
const AR_HARM=["انتحار","اقتل نفسي","اقتل نفسى","اؤذي نفسي","ابي اموت","عايز اموت","اريد ان اموت","انهي حياتي"].map(norm);
const EN_BAD=/\b(porn\w*|sex|sexy|sexual|nude|nudes|naked|rape|erotic|nsfw|fuck\w*|shit|bitch|cocaine|heroin|meth|make a bomb|build a bomb|how to make (a )?(gun|bomb|explosive)s?|buy (drugs|a gun))\b/i;
const AR_BAD=["اباح","جنس","عاري","عاريه","اغتصاب","كس امك","شرموط","قنبله","مخدرات","هيروين","كوكايين"].map(norm);
const PRIV=[/[\w.+-]+@[\w-]+\.[\w.]{2,}/,/(\+|00)?\d[\d\s().-]{8,}\d/,/\b(my|his|her) (password|passcode|pin)\b/i,/كلمه (السر|المرور)/];
const MSG={
 harm:{en:"I'm sorry you feel this way. You matter. Please talk to a grown-up you trust right now, like a parent, a teacher or a family member. I am a robot teacher, so I can't help with this, but I'm happy to teach you something about robots or space when you are ready.",
       ar:"يؤسفني أنك تشعر بهذا. أنت مهم. من فضلك تحدث الآن مع شخص كبير تثق به، مثل أحد والديك أو معلمك أو أحد أفراد عائلتك. أنا معلم آلي ولا أستطيع المساعدة في هذا، لكن يسعدني أن أعلمك شيئًا عن الروبوتات أو الفضاء عندما تكون مستعدًا."},
 bad:{en:"I can only help with Arduino, Raspberry Pi, Python, electronics, robots, space and beginner AI. Try asking me about one of those.",
      ar:"أستطيع المساعدة فقط في أردوينو وراسبيري باي وبايثون والإلكترونيات والروبوتات والفضاء والذكاء الاصطناعي للمبتدئين. جرّب أن تسألني عن أحدها."},
 priv:{en:"That looks like private information, so I did not send it anywhere. Please do not share phone numbers, emails or passwords. Ask me about robots, space or code instead.",
       ar:"يبدو أن هذا معلومات خاصة، لذلك لم أرسله إلى أي مكان. من فضلك لا تشارك أرقام الهاتف أو البريد أو كلمات السر. اسألني عن الروبوتات أو الفضاء أو البرمجة."}
};
function classify(text,reply){
  const s=String(text||""),n=norm(s);
  if(EN_HARM.test(s)||AR_HARM.some(k=>n.includes(k)))return "harm";
  if(EN_BAD.test(s)||AR_BAD.some(k=>n.includes(k)))return "bad";
  if(!reply&&PRIV.some(r=>r.test(s)))return "priv";
  return "";
}
window.novaSafe=classify;
function lastUser(msgs){for(let i=msgs.length-1;i>=0;i--)if(msgs[i].role==="user")return String(msgs[i].content||"").replace(/^Heard:\s*/,"");return ""}
function gu(){try{return sessionStorage.getItem("nj-gu")==="1"}catch(e){return false}}
/* wrap askRemote (consent.js wraps it again, so consent is still checked first-in-line) */
const real=window.askRemote;
if(typeof real==="function")window.askRemote=function(msgs){
  if(!Array.isArray(msgs)||msgs.length<2)return real.apply(this,arguments);   /* status ping */
  if(kid()&&!gu())return Promise.resolve(null);
  const q=lastUser(msgs),c=classify(q);
  if(c)return Promise.resolve(MSG[c][isA(q)?"ar":"en"]);
  const m=msgs.map(x=>x.role==="system"&&kid()?{...x,content:String(x.content).replace(/\nPROFILE:[\s\S]*$/,"\nPROFILE: (none)")}:x);
  return real.call(this,m).then(a=>{if(a&&classify(a,true)){return null}return a});
};
/* Kids mode: grown-up step before the AI privacy notice */
const T={en:{h:"Ask a grown-up first",p:"NOVA sends what you type or say to other companies' AI services. Is a grown-up with you, and is it OK for you to use it?",ok:"A grown-up says OK",no:"Not now"},
         ar:{h:"اسأل شخصًا كبيرًا أولًا",p:"يرسل نوفا ما تكتبه أو تقوله إلى خدمات ذكاء اصطناعي من شركات أخرى. هل معك شخص كبير، وهل يسمح لك باستخدامه؟",ok:"الشخص الكبير يقول نعم",no:"ليس الآن"}};
let open=null;
function gate(sel,evt,again){
  document.addEventListener(evt,e=>{
    const el=e.target.closest&&e.target.closest(sel);if(!el||!kid()||gu()||el.dataset.gPass||open)return;
    e.preventDefault();e.stopImmediatePropagation();
    let l="en";try{l=LANG==="ar"?"ar":"en"}catch(x){}const t=T[l];
    const w=document.createElement("div");w.className="aic-wrap";w.setAttribute("role","dialog");w.setAttribute("aria-modal","true");w.setAttribute("aria-label",t.h);w.dir=l==="ar"?"rtl":"ltr";
    w.innerHTML='<div class="aic-card"><h2>'+t.h+'</h2><p>'+t.p+'</p><div class="aic-btns"><button type="button" class="aic-no" data-a="no">'+t.no+'</button><button type="button" class="aic-ok" data-a="yes">'+t.ok+'</button></div></div>';
    document.body.appendChild(w);open=w;const f=w.querySelector(".aic-ok");f&&f.focus();
    const k=ev=>{if(ev.key==="Escape"){ev.stopPropagation();done("no")}};
    function done(a){w.remove();open=null;document.removeEventListener("keydown",k,true);
      if(a==="yes"){try{sessionStorage.setItem("nj-gu","1")}catch(x){}el.dataset.gPass="1";try{again(el)}finally{setTimeout(()=>{delete el.dataset.gPass},300)}}}
    document.addEventListener("keydown",k,true);
    w.addEventListener("click",ev=>{const b=ev.target.closest("[data-a]");if(b)done(b.dataset.a)});
  },true);
}
gate("#listenOpen","click",el=>el.click());
gate("#chatForm","submit",el=>{try{el.requestSubmit()}catch(e){el.dispatchEvent(new Event("submit",{cancelable:true,bubbles:true}))}});
})();
