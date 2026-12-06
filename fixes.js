"use strict";
/* Visitor-audit fixes: NOVA grounding + drawer, per-section chips, lesson button. Additive, fails soft. */
(function(){
const D=document,$=(s,r)=>(r||D).querySelector(s),$$=(s,r)=>[...(r||D).querySelectorAll(s)];
const AR=()=>D.documentElement.lang==="ar";
const area=()=>(typeof curArea!=="undefined"?curArea:"home");
const clip=(s,n)=>{s=String(s||"").replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n)+"...":s};

/* ---------- section names ---------- */
const SEC={home:"Home",robotics:"Robotics",space:"Orbits & Space",ai:"AI in Python",cubesat:"CubeSat",rover:"Rovers",rsense:"Remote sensing",astro:"Astronomy",speng:"Space engineering",uae:"UAE in space",mphys:"Math & physics for space",wx:"Space weather & radiation",sdata:"Space data with Python",gnav:"Navigation & GNSS",kphys:"Kids: number & force",books:"Library"};

/* ---------- current-lesson text for NOVA ---------- */
function lessonEl(){
  const a=$("#area-"+area());if(!a)return null;
  if(window.__novaLesson&&a.contains(window.__novaLesson))return window.__novaLesson;
  const ps=$$(".vid-panel",a);
  const mid=innerHeight*.4;
  let hit=ps.find(p=>{const r=p.getBoundingClientRect();return r.top<=mid&&r.bottom>=mid});
  if(!hit)hit=ps.find(p=>p.getBoundingClientRect().bottom>0);
  if(hit)return hit;
  return $(".lesson.open",a)||null;
}
function lessonText(el){
  if(!el)return"";
  const t=$("h2,.l-title",el);const title=t?t.textContent.trim():"";
  let body="";
  const vt=$(".vid-text",el);
  if(vt){const c=vt.cloneNode(true);$$(".vid-obj,.vid-chk,h3",c).forEach(x=>x.remove());body=c.textContent}
  else{const b=$(".l-body",el);body=b?b.textContent:el.textContent}
  return {title,body:clip(body,2400)};
}
window.novaCtx=function(){
  try{
    const a=area(),sec=SEC[a]||a,el=lessonEl(),L=lessonText(el);
    let s="\n\nCURRENT PAGE CONTEXT\nThe student is in the section: "+sec+".";
    if(L&&L.body)s+="\nThe lesson on screen is: "+L.title+".\nLESSON TEXT (ground your answer in this; if your memory disagrees with it, trust the lesson text and say what the lesson says):\n"+L.body;
    s+="\nFor numbers (distances, delays, speeds, times) compute from the formula and show the working in one short line; never guess a range. Reference values: light travels 299,792 km/s; a radio signal Earth to Mars takes about 3 minutes at closest approach (about 55 million km), about 11 minutes at 200 million km and about 22 minutes at the farthest (about 400 million km). If the question is not covered by the lesson text, answer from solid general knowledge and say plainly that it goes beyond this lesson.";
    return s;
  }catch(e){return""}
};

/* ---------- per-section suggestion chips ---------- */
const C=(en,ar)=>({en,ar});
const X=window.CHIPSX||(window.CHIPSX={});
const add=(k,en,ar)=>{if(!X[k]||!X[k].en||!X[k].en.length)X[k]=C(en,ar)};
add("cubesat",["What is a CubeSat?","How does a CubeSat get power?","Why 1U, 2U, 3U?","How does it talk to Earth?"],["ما هو الكيوبسات؟","كيف يحصل الكيوبسات على الطاقة؟","لماذا 1U و2U و3U؟","كيف يتواصل مع الأرض؟"]);
add("rover",["Why do rovers use six wheels?","What is rocker-bogie?","How does a rover know where it is?","Why is a Mars rover slow?"],["لماذا لدى العربات ست عجلات؟","ما هو نظام rocker-bogie؟","كيف تعرف المركبة الجوالة مكانها؟","لماذا تسير مركبة المريخ ببطء؟"]);
add("rsense",["What is remote sensing?","What is NDVI?","What are the four resolutions?","What is a false-colour image?"],["ما هو الاستشعار عن بعد؟","ما هو NDVI؟","ما هي الدقائق الأربع؟","ما هي الصورة بالألوان الزائفة؟"]);
add("astro",["Why do stars twinkle?","What causes an eclipse?","How are stars born?","Why is the universe expanding?"],["لماذا تتلألأ النجوم؟","ما سبب الكسوف؟","كيف تولد النجوم؟","لماذا يتمدد الكون؟"]);
add("speng",["How does a rocket work?","What is specific impulse?","Why do satellites need thermal control?","What is delta-v?"],["كيف يعمل الصاروخ؟","ما هو الدفع النوعي؟","لماذا تحتاج الأقمار إلى تحكم حراري؟","ما هو دلتا-في؟"]);
add("uae",["What is the Hope Probe?","What did Rashid 1 try to do?","What is KhalifaSat?","Why does the UAE invest in space?"],["ما هو مسبار الأمل؟","ماذا حاولت راشد 1 أن تفعل؟","ما هو خليفة سات؟","لماذا تستثمر الإمارات في الفضاء؟"]);
add("mphys",["What is a vector?","Explain Newton's second law","What is orbital speed?","What is Euler's method?"],["ما هو المتجه؟","اشرح قانون نيوتن الثاني","ما هي السرعة المدارية؟","ما هي طريقة أويلر؟"]);
add("wx",["What is a solar flare?","What is a geomagnetic storm?","Why is radiation dangerous in orbit?","What is the Kp index?"],["ما هو التوهج الشمسي؟","ما هي العاصفة المغناطيسية الأرضية؟","لماذا الإشعاع خطير في المدار؟","ما هو مؤشر Kp؟"]);
add("sdata",["How do I read a CSV with pandas?","What is a GeoTIFF?","What is a TLE?","How do I use the NASA API?"],["كيف أقرأ ملف CSV بـ pandas؟","ما هو GeoTIFF؟","ما هو TLE؟","كيف أستخدم واجهة NASA؟"]);
add("gnav",["How does GPS find my position?","What is pseudorange?","Why do GNSS clocks matter?","What is a Kalman filter?"],["كيف يحدد GPS موقعي؟","ما هو pseudorange؟","لماذا تهم ساعات GNSS؟","ما هو مرشح كالمان؟"]);
add("kphys",["What is a force?","Why do things fall?","What is weight?","What is a push and a pull?"],["ما هي القوة؟","لماذا تسقط الأشياء؟","ما هو الوزن؟","ما هو الدفع والسحب؟"]);
add("books",["Which book should I start with?","Where can I read about space for free?"],["بأي كتاب أبدأ؟","أين أقرأ عن الفضاء مجانًا؟"]);
window.addEventListener("areachange",()=>{window.__novaLesson=null;try{renderChips2()}catch(e){}});
try{renderChips2()}catch(e){}

/* ---------- NOVA drawer: opens in place, from any section ---------- */
let drawer=null,home=null,lastFocus=null;
function mk(){
  if(drawer)return drawer;
  drawer=D.createElement("div");drawer.id="novaDrawer";drawer.hidden=true;drawer.setAttribute("role","dialog");drawer.setAttribute("aria-modal","false");
  drawer.innerHTML='<button type="button" class="nd-x" aria-label="Close"></button><div class="nd-in"></div>';
  D.body.appendChild(drawer);
  $(".nd-x",drawer).addEventListener("click",closeNova);
  D.addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawer.hidden)closeNova()});
  return drawer;
}
function openNova(prefill){
  const t=$("#teacher");if(!t)return;const d=mk();
  lastFocus=D.activeElement;
  if(!d.contains(t)){home=D.createComment("nova-home");t.parentNode.insertBefore(home,t);$(".nd-in",d).appendChild(t)}
  t.hidden=false;d.hidden=false;D.body.classList.add("nova-open");
  $(".nd-x",d).setAttribute("aria-label",AR()?"إغلاق":"Close");
  try{renderChips2()}catch(e){}
  const inp=$("#chatInput");
  if(typeof prefill==="string"&&prefill){inp.value=prefill}
  setTimeout(()=>{try{inp.focus({preventScroll:true})}catch(e){}},80);
}
function closeNova(){
  if(!drawer||drawer.hidden)return;
  const t=$("#teacher");drawer.hidden=true;D.body.classList.remove("nova-open");
  if(t&&home&&home.parentNode){home.parentNode.insertBefore(t,home);home.remove();home=null}
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true})}catch(e){}
}
window.gotoNova=function(){openNova()};
window.openNova=openNova;window.closeNova=closeNova;
const nn=$("#navNova");if(nn)nn.addEventListener("click",e=>{e.stopImmediatePropagation();e.preventDefault();openNova()},true);
window.addEventListener("hashchange",()=>{if(location.hash==="#nova")openNova()});

/* ---------- "Ask NOVA about this lesson" button ---------- */
const BT={en:"Ask NOVA about this lesson",ar:"اسأل نوفا عن هذا الدرس"};
function inject(){
  $$(".vid-panel .vid-nav").forEach(nav=>{
    let b=$(".ask-nova",nav);
    if(!b){
      b=D.createElement("button");b.type="button";b.className="ask-nova";
      b.addEventListener("click",()=>{
        const p=b.closest(".vid-panel");window.__novaLesson=p;
        const h=$("h2",p);const title=h?h.textContent.replace(/^[^:：]*[:：]\s*/,"").trim():"";
        openNova(AR()?("اشرح لي هذا الدرس ببساطة: "+title):("Explain this lesson simply: "+title));
      });
      nav.appendChild(b);
    }
    b.textContent="✦ "+(AR()?BT.ar:BT.en);
  });
}
let tm=0;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(inject,250)}).observe(D.body,{childList:true,subtree:true});
(window.EXT_RENDER=window.EXT_RENDER||[]).push(()=>setTimeout(inject,50));
setTimeout(inject,800);
})();
