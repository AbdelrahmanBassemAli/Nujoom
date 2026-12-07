"use strict";
/* Class mode (local-only, variant a): no accounts, no server.
   Teacher builds a class code (NJC1.) that names a set of lessons; students
   join with it and can copy back a progress code (NJP1.) carrying only the
   done-flags for those lessons. Codes are the only transport; nothing leaves
   the device unless the user shares a code themselves. */
(function(){
if(typeof document==="undefined")return;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const t=k=>(typeof STR!=="undefined"&&STR[LANG]&&STR[LANG][k])||k;

if(typeof STR!=="undefined"){
  Object.assign(STR.en,{
    clTitle:"Class mode",clSub:"Join with a code from your teacher, or make a code for your students.",
    clPrivacy:"No accounts and no server: the code carries everything, and nothing leaves this device unless you share it.",
    clTabS:"Student",clTabT:"Teacher",
    clJoinPh:"Paste the class code (NJC1…)",clJoin:"Join class",clBad:"That code does not look right. Check it and try again.",
    clMyClass:"My class",clLeave:"Leave class",clProg:"Copy progress code",clCopied:"Copied!",
    clDoneOf:"{d} of {n} lessons done",clProgHint:"Send this code to your teacher. It only says which class lessons you finished.",
    clNamePh:"Class name (e.g. Grade 9 – Robotics)",clPick:"Pick the lessons:",
    clGen:"Generate class code",clNeedOne:"Add a class name and pick at least one lesson.",
    clReady:"Share this code with your students:",clCopy:"Copy",
    clCheckPh:"Paste a student's progress code (NJP1…)",clCheck:"Check progress",clChecked:"{d} of {n} lessons done",
    clFrom:"Progress code",clOpen:"Open"});
  Object.assign(STR.ar,{
    clTitle:"وضع الفصل",clSub:"ادخل برمز من المعلم، أو أنشئ رمزًا لطلابك.",
    clPrivacy:"دون حسابات ولا خادم: الرمز يحمل كل شيء، ولا يخرج شيء من الجهاز إلا إذا شاركتَ الرمز بنفسك.",
    clTabS:"طالب",clTabT:"معلم",
    clJoinPh:"الصق رمز الفصل (NJC1…)",clJoin:"ادخل الفصل",clBad:"هذا الرمز غير صحيح. تأكد منه وجرّب مرة أخرى.",
    clMyClass:"فصلي",clLeave:"اخرج من الفصل",clProg:"انسخ رمز التقدم",clCopied:"تم النسخ!",
    clDoneOf:"أنجزتَ {d} من {n} درس",clProgHint:"أرسل هذا الرمز إلى معلمك. يوضّح فقط أي الدروس أُنجزت من الفصل.",
    clNamePh:"اسم الفصل (مثال: تالتة إعدادي – روبوتات)",clPick:"اختر الدروس:",
    clGen:"أنشئ رمز الفصل",clNeedOne:"اكتب اسم الفصل واختر درسًا واحدًا على الأقل.",
    clReady:"أرسل هذا الرمز إلى طلابك:",clCopy:"انسخ",
    clCheckPh:"الصق رمز تقدم الطالب (NJP1…)",clCheck:"تحقق من التقدم",clChecked:"أنهيت {d} من {n} درس",
    clFrom:"رمز التقدم",clOpen:"افتح"});
}

const AREA_SHORT={robotics:"r",space:"s",ai:"a",cubesat:"c",rover:"v",rsense:"e",astro:"t",speng:"g",uae:"u",mphys:"m",kphys:"k",wx:"w",sdata:"d",gnav:"n",satml:"y",ctrlest:"x",orbmech:"o"},SHORT_AREA={r:"robotics",s:"space",a:"ai",c:"cubesat",v:"rover",e:"rsense",t:"astro",g:"speng",u:"uae",m:"mphys",k:"kphys",w:"wx",d:"sdata",n:"gnav",y:"satml",x:"ctrlest",o:"orbmech"};
const AREA_ICON={robotics:"🤖",space:"🛰",ai:"🧠",cubesat:"📡",rover:"🚙",rsense:"🌍",astro:"🔭",speng:"🚀",uae:"🌙",mphys:"∑",kphys:"✚",wx:"☀",sdata:"🐍",gnav:"🧭",satml:"🧩",ctrlest:"🎛️",orbmech:"🪐"};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return JSON.parse(decodeURIComponent(escape(atob(s))))};

function lessonsOf(a){return $$(".lesson",$("#area-"+a)).map((el,i)=>({ref:AREA_SHORT[a]+":"+i,id:el.id,area:a,el}))}
function resolveRef(ref){
  const m=/^([rsacvetgu]):(\d+)$/.exec(ref);if(!m)return null;
  const a=SHORT_AREA[m[1]],ls=$$(".lesson",$("#area-"+a))[+m[2]];
  return ls?{ref,area:a,id:ls.id,el:ls}:null;
}
const lessonTitle=r=>{const x=resolveRef(r);if(!x)return r;const ti=$(".l-title",x.el);return ti?ti.textContent:r};
const lessonDone=r=>{const x=resolveRef(r);if(!x)return false;const b=$(".l-done",x.el);return b&&doneSet().has(b.dataset.k)};

function parseClass(code){
  code=(code||"").trim();
  if(!code.startsWith("NJC1."))return null;
  try{const o=b64d(code.slice(5));if(o&&o.v===1&&typeof o.n==="string"&&Array.isArray(o.ls)&&o.ls.length&&o.ls.every(r=>resolveRef(r)))return{n:o.n.slice(0,80),ls:o.ls.slice(0,60)}}catch(e){}
  return null;
}
function parseProg(code){
  code=(code||"").trim();
  if(!code.startsWith("NJP1."))return null;
  try{const o=b64d(code.slice(5));if(o&&o.v===1&&typeof o.n==="string"&&Array.isArray(o.ls)&&typeof o.d==="string"&&o.d.length===o.ls.length&&o.ls.every(r=>resolveRef(r)))return{n:o.n.slice(0,80),ls:o.ls.slice(0,60),d:o.d}}catch(e){}
  return null;
}
const getClass=()=>{try{return JSON.parse(localStorage.getItem("lab-class"))}catch(e){return null}};

let tab=getClass()?"s":"s",picked=new Set(),lastOut="";

function copyTxt(txt,btn){
  const ok=()=>{if(btn){const o=btn.textContent;btn.textContent=t("clCopied");setTimeout(()=>btn.textContent=o,1400)}};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(ok).catch(()=>{})}
  else{const ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok()}catch(e){}ta.remove()}
}

function studentHTML(){
  const cl=getClass();
  if(!cl)return `
    <p class="hint">${t("clSub")}</p>
    <div class="cert-row"><input id="clJoinIn" type="text" placeholder="${t("clJoinPh")}" autocomplete="off">
    <button type="button" class="primary" id="clJoinBtn">${t("clJoin")}</button></div>
    <p class="hint cl-err" id="clErr" hidden>${t("clBad")}</p>
    <p class="hint cl-priv">🔒 ${t("clPrivacy")}</p>`;
  const d=cl.ls.filter(lessonDone).length;
  const rows=cl.ls.map(r=>{const x=resolveRef(r),dn=lessonDone(r);
    return `<li class="cl-l ${dn?"on":""}"><button type="button" data-ref="${r}" class="cl-go">
      <i>${AREA_ICON[x.area]}</i><span>${esc(lessonTitle(r))}</span><b>${dn?"✓":t("clOpen")+" →"}</b></button></li>`}).join("");
  return `
    <div class="cl-head"><h3>🎓 ${esc(cl.n)}</h3><button type="button" class="linkish" id="clLeave">${t("clLeave")}</button></div>
    <div class="prog"><div class="bar"><b style="width:${cl.ls.length?Math.round(d/cl.ls.length*100):0}%"></b></div>
    <small>${t("clDoneOf").replace("{d}",d).replace("{n}",cl.ls.length)}</small></div>
    <ul class="cl-list">${rows}</ul>
    <div class="cert-row"><button type="button" class="primary" id="clProgBtn">📋 ${t("clProg")}</button></div>
    <p class="hint cl-priv">🔒 ${t("clProgHint")}</p>`;
}

function teacherHTML(){
  const groups=["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech","kphys"].map(a=>{

    const items=lessonsOf(a).map(l=>`<label class="cl-pick"><input type="checkbox" data-ref="${l.ref}" ${picked.has(l.ref)?"checked":""}><span>${esc($(".l-title",l.el)?$(".l-title",l.el).textContent:l.ref)}</span></label>`).join("");
    return `<details class="cl-area" ${picked.size&&[...picked].some(r=>r.startsWith(AREA_SHORT[a]+":"))?"open":""}><summary>${AREA_ICON[a]} ${t("area"+a[0].toUpperCase()+a.slice(1))}</summary>${items}</details>`}).join("");
  return `
    <p class="hint">${t("clSub")}</p>
    <div class="cert-row"><input id="clName" type="text" maxlength="60" placeholder="${t("clNamePh")}" autocomplete="off"></div>
    <p class="hint">${t("clPick")}</p>
    ${groups}
    <p class="hint cl-err" id="clErrT" hidden>${t("clNeedOne")}</p>
    <div class="cert-row"><button type="button" class="primary" id="clGenBtn">${t("clGen")}</button></div>
    <div id="clOut" ${lastOut?"":"hidden"}><p class="hint">${t("clReady")}</p>
      <div class="cl-code"><code id="clCodeTxt">${esc(lastOut)}</code><button type="button" class="primary" id="clCopyBtn">${t("clCopy")}</button></div></div>
    <hr class="cl-hr">
    <div class="cert-row"><input id="clChkIn" type="text" placeholder="${t("clCheckPh")}" autocomplete="off">
    <button type="button" class="primary" id="clChkBtn">${t("clCheck")}</button></div>
    <p class="hint cl-err" id="clErrC" hidden>${t("clBad")}</p>
    <div id="clChkOut"></div>`;
}

function render(){
  const p=$("#classPanel");if(!p)return;
  if(!$("#area-robotics")||!$$(".lesson",$("#area-robotics")).length)return;
  p.innerHTML=`<h2>🎓 ${t("clTitle")}</h2>
    <div class="cl-tabs"><button type="button" class="${tab==="s"?"on":""}" data-tab="s">${t("clTabS")}</button><button type="button" class="${tab==="t"?"on":""}" data-tab="t">${t("clTabT")}</button></div>
    <div id="clBody">${tab==="s"?studentHTML():teacherHTML()}</div>`;
  $$(".cl-tabs button",p).forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;render()}));

  if(tab==="s"){
    const jb=$("#clJoinBtn",p);
    if(jb)jb.addEventListener("click",()=>{
      const cl=parseClass($("#clJoinIn",p).value);
      if(!cl){$("#clErr",p).hidden=false;return}
      localStorage.setItem("lab-class",JSON.stringify(cl));render();
    });
    const lv=$("#clLeave",p);
    if(lv)lv.addEventListener("click",()=>{localStorage.removeItem("lab-class");render()});
    const pb=$("#clProgBtn",p);
    if(pb)pb.addEventListener("click",()=>{
      const cl=getClass();if(!cl)return;
      const code="NJP1."+b64e({v:1,n:cl.n,ls:cl.ls,d:cl.ls.map(r=>lessonDone(r)?"1":"0").join("")});
      copyTxt(code,pb);
    });
    $$(".cl-go",p).forEach(b=>b.addEventListener("click",()=>{
      const x=resolveRef(b.dataset.ref);if(!x)return;
      setArea(x.area);setTimeout(()=>openLesson(x.id),80);
    }));
  }else{
    $$(".cl-pick input",p).forEach(c=>c.addEventListener("change",()=>{c.checked?picked.add(c.dataset.ref):picked.delete(c.dataset.ref)}));
    $("#clGenBtn",p).addEventListener("click",()=>{
      const name=$("#clName",p).value.trim();
      if(!name||!picked.size){$("#clErrT",p).hidden=false;return}
      $("#clErrT",p).hidden=true;
      lastOut="NJC1."+b64e({v:1,n:name,ls:[...picked]});
      $("#clOut",p).hidden=false;$("#clCodeTxt",p).textContent=lastOut;
    });
    $("#clCopyBtn",p).addEventListener("click",e=>copyTxt(lastOut,e.currentTarget));
    $("#clChkBtn",p).addEventListener("click",()=>{
      const pr=parseProg($("#clChkIn",p).value),out=$("#clChkOut",p),err=$("#clErrC",p);
      if(!pr){err.hidden=true===false;err.hidden=false;out.innerHTML="";return}
      err.hidden=true;
      const d=pr.d.split("").filter(x=>x==="1").length;
      out.innerHTML=`<div class="cl-result"><h3>🎓 ${esc(pr.n)}</h3>
        <p class="hint">${t("clChecked").replace("{d}",d).replace("{n}",pr.ls.length)}</p>
        <ul class="cl-list">${pr.ls.map((r,i)=>{const x=resolveRef(r);return `<li class="cl-l ${pr.d[i]==="1"?"on":""}"><div class="cl-go as-row"><i>${AREA_ICON[x.area]}</i><span>${esc(lessonTitle(r))}</span><b>${pr.d[i]==="1"?"✓":"✗"}</b></div></li>`}).join("")}</ul></div>`;
    });
  }
}

/* hub.js re-renders #homeRoot on progress changes; re-fill our panel when it comes back empty */
new MutationObserver(()=>{const p=$("#classPanel");if(p&&!p.dataset.busy){if(!p.innerHTML.trim())render()}})
  .observe(document.documentElement,{subtree:true,childList:true,attributes:false});
new MutationObserver(()=>{render()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
document.addEventListener("click",e=>{if(e.target.closest(".l-done"))setTimeout(render,50)});
window.addEventListener("areachange",()=>{if($("#classPanel"))render()});
document.addEventListener("DOMContentLoaded",()=>{const tick=()=>{if($$(".lesson").length){render();return}setTimeout(tick,300)};tick()});
})();
