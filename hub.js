"use strict";
/* Mission Lab hub: home, navigation, search, progress, photo gallery, quizzes, credits, install (PWA). */

Object.assign(STR.en,{
 tagline:"Robotics · Space · AI",navHome:"Home",navNova:"Ask NOVA",navBooks:"Library",install:"Install app",
 heroKicker:"Learn by building",hsVids:"narrated video lessons",hsReels:"short reels",hsTracks:"tracks",hsLessons:"written articles",hsLangs:"languages",
 homeTitle:"Your learning hub for robotics, space and AI",
 homeSub:"Real boards, live simulators, Python lessons and NOVA, an AI teacher that answers in English and Arabic.",
 searchPh:"Search lessons, parts and topics…",noRes:"Nothing found. Try another word, or ask NOVA.",
 startArea:"Open",learnedOf:"learned",bestQuiz:"Best quiz",
 areaDescRobotics:"Tap the real Arduino Uno and Raspberry Pi 4, learn electronics, build projects, and code in Python.",
 areaDescSpace:"Orbit and GNSS simulators, satellite photos, and the ideas behind navigation, launch and communication.",
 areaDescAi:"Machine learning from zero: live regression and k-NN demos, and Python lessons you can run.",
 qaNova:"Ask NOVA",qaListen:"Listen mode",qaQuiz:"Quick quiz",qaCode:"Code Lab",qaCap:"Mission Capstone",qaProg:"My progress",
 contTitle:"Continue where you stopped",contNone:"Open any lesson and it will appear here.",
 factTitle:"Did you know?",
 installTitle:"Use it like an app",installBody:"Install Mission Lab on your phone: it opens full screen from its own icon and the lessons and photos still work without internet. NOVA's live answers need internet.",
 installAndroid:"Android (Chrome): menu ⋮ → Install app (or Add to Home screen).",installIos:"iPhone (Safari): Share → Add to Home Screen.",
 installNow:"Install now",installedOk:"Installed. Open Mission Lab from your home screen.",
 markDone:"Mark as learned",isDone:"Learned ✓",
 subBoards:"Boards",subPython:"Python",subElec:"Electronics",subProjects:"Projects",subQuiz:"Quiz",
 subSim:"Orbit simulator",subTypes:"Orbit types",subGnss:"GNSS demo",subGallery:"Photos",subConcepts:"Concepts",
 subRegress:"Regression",subKnn:"k-NN",subLessons:"Lessons",subGame:"Game",
 elecTitle:"Electronics essentials",elecHint:"Start with the safety rules, then the short theory behind every circuit, from Ohm's law to buttons.",
 projTitle:"Build projects",projHint:"Six projects from a night light to a CanSat-style probe. Each lists parts, the idea, and starter code.",
 galTitle:"Real satellites and missions",galHint:"Photographs of real spacecraft and ground stations. Tap a photo to enlarge it.",
 quizTitle:"Check yourself",quizHint:"Quick questions at your level. Your best score is saved on this device.",
 quizCorrect:"Correct!",quizWrong:"Not quite. The right answer is highlighted.",quizNext:"Next",quizFinish:"See score",quizAgain:"Try again",quizScore:"Your score",shareScore:"Share my score",
 credTitle:"Photo credits and licences",credBody:"Photographs come from Wikimedia Commons and are shown under their original licences. Tap a photo name to open its source page. The NOVA icon and the diagrams are original to Mission Lab.",
 close:"Close",profileBtn:"My notes",profileTitle:"My notes for NOVA",profileHint:"Optional. Write a few facts about yourself (role, skills, projects). They are saved on this device. If you use Listen mode, they are sent with your request to a third-party AI service to personalise suggestions, so never include secrets or personal details.",profileSave:"Save",
 openSource:"Source page",resPart:"Board part",resLesson:"Lesson",resVideo:"Transcript"});
Object.assign(STR.ar,{
 tagline:"روبوتكس · فضاء · ذكاء اصطناعي",navHome:"الرئيسية",navNova:"اسأل نوفا",navBooks:"المكتبة",install:"ثبّت التطبيق",
 heroKicker:"تعلّم وأنت تبني",hsVids:"درس بالفيديو",hsReels:"ريل قصير",hsTracks:"مسارات",hsLessons:"مقال مكتوب",hsLangs:"لغتين",
 homeTitle:"مركز تعلّمك للروبوتكس والفضاء والذكاء الاصطناعي",
 homeSub:"لوحات حقيقية ومحاكيات حية ودروس بايثون ونوفا، معلّم ذكي يردّ بالعربية والإنجليزية.",
 searchPh:"ابحث في الدروس والأجزاء والمواضيع…",noRes:"لا توجد نتيجة. جرّب كلمة أخرى أو اسأل نوفا.",
 startArea:"افتح",learnedOf:"تم تعلّمه",bestQuiz:"أفضل اختبار",
 areaDescRobotics:"اضغط على صورة أردوينو أونو وراسبيري باي 4 الحقيقية، وتعلّم الإلكترونيات، وابنِ مشاريع، وبرمج ببايثون.",
 areaDescSpace:"محاكيات للمدارات والـ GNSS ، وصور أقمار حقيقية، وأفكار الملاحة والإطلاق والاتصالات.",
 areaDescAi:"تعلّم الآلة من الصفر: عروض حية للانحدار وk-NN ، ودروس بايثون يمكنك تشغيلها.",
 qaNova:"اسأل نوفا",qaListen:"وضع الاستماع",qaQuiz:"اختبار سريع",qaCode:"معمل الكود",qaCap:"مشروع المهمة",qaProg:"تقدمي",
 contTitle:"أكمل من حيث توقفت",contNone:"افتح أي درس وسيظهر هنا.",
 factTitle:"هل تعلم؟",
 installTitle:"استخدمه مثل أي تطبيق",installBody:"ثبّت معمل المهام على هاتفك: يفتح بملء الشاشة من أيقونته، وتعمل الدروس والصور دون إنترنت. أما إجابات نوفا الحية فتحتاج إلى إنترنت.",
 installAndroid:"أندرويد (كروم): القائمة ⋮ ← تثبيت التطبيق (أو إضافة إلى الشاشة الرئيسية).",installIos:"آيفون (سفاري): مشاركة ← إضافة إلى الشاشة الرئيسية.",
 installNow:"ثبّت الآن",installedOk:"تم التثبيت. افتح معمل المهام من الشاشة الرئيسية.",
 markDone:"علّمه كمكتمل",isDone:"تم تعلّمه ✓",
 subBoards:"اللوحات",subPython:"بايثون",subElec:"الإلكترونيات",subProjects:"المشاريع",subQuiz:"اختبار",
 subSim:"محاكي المدارات",subTypes:"أنواع المدارات",subGnss:"عرض GNSS",subGallery:"الصور",subConcepts:"المفاهيم",
 subRegress:"الانحدار",subKnn:"k-NN",subLessons:"الدروس",subGame:"اللعبة",
 elecTitle:"أساسيات الإلكترونيات",elecHint:"ابدأ بقواعد الأمان، ثم النظرية المختصرة خلف كل دائرة، من قانون أوم إلى الأزرار.",
 projTitle:"ابنِ مشاريع",projHint:"ستة مشاريع، من مصباح مكتبي إلى مجسّ على طريقة CanSat. في كل مشروع القطع والفكرة وشيفرة البداية.",
 galTitle:"أقمار ومهمات حقيقية",galHint:"صور حقيقية لمركبات فضائية ومحطات أرضية. اضغط على الصورة لتكبيرها.",
 quizTitle:"اختبر نفسك",quizHint:"أسئلة سريعة بحسب مستواك. تُحفظ أفضل نتيجة على جهازك.",
 quizCorrect:"صح!",quizWrong:"ليس بالضبط. الإجابة الصحيحة مظلّلة.",quizNext:"التالي",quizFinish:"شاهد النتيجة",quizAgain:"حاول مرة أخرى",quizScore:"نتيجتك",shareScore:"شارك نتيجتك",
 credTitle:"حقوق الصور والتراخيص",credBody:"الصور من ويكيميديا كومنز وتظهر بتراخيصها الأصلية. اضغط على اسم الصورة لفتح صفحة المصدر. أيقونة نوفا والرسوم التوضيحية أصلية لمعمل المهام.",
 close:"إغلاق",profileBtn:"ملاحظاتي",profileTitle:"ملاحظاتي لنوفا",profileHint:"اختياري. اكتب بعض المعلومات عنك (عملك ومهاراتك ومشاريعك). تُحفظ على جهازك. وإذا استخدمت وضع الاستماع فإنها تُرسل مع طلبك إلى خدمة ذكاء اصطناعي تابعة لجهة أخرى لتخصيص الاقتراحات، فلا تكتب أسرارًا ولا بيانات شخصية.",profileSave:"حفظ",
 openSource:"صفحة المصدر",resPart:"جزء من اللوحة",resLesson:"درس",resVideo:"النص المكتوب"});

/* ---------- extra content wired into the existing arrays ---------- */
(function wire(){
  const byEn=(arr,pre)=>arr.find(x=>x.en.title.startsWith(pre));
  const set=(arr,pre,img)=>{const x=byEn(arr,pre);if(x)x.img=img};
  set(ORBTYPES,"LEO","iss");set(ORBTYPES,"MEO","galileo");
  set(CONCEPTS,"The UAE","hope");set(CONCEPTS,"Space debris","cubesat");
  set(CONCEPTS,"Navigation for robots","hopemodel");
  if(typeof ORBTYPES!=="undefined")set(ORBTYPES,"GEO","ground");
  CONCEPTS.push(...SPACE_MORE);
  AILESS.push(...AI_MORE);
  const sub=byEn(CONCEPTS,"Anatomy");if(sub)sub.img="sputnik";
  const gnss=byEn(CONCEPTS,"GNSS constellations");if(gnss)gnss.img="gps";
})();
/* Anatomy/GNSS are in CONCEPTS or ORBTYPES depending on the build; also try the other arrays */
[ORBTYPES,CONCEPTS].forEach(arr=>arr.forEach(x=>{
  if(!x.img&&/^Anatomy/.test(x.en.title))x.img="sputnik";
  if(!x.img&&/^GNSS constellations/.test(x.en.title))x.img="gps";
  if(!x.img&&/^Ground stations/.test(x.en.title))x.img="ground";
}));

/* ---------- small helpers ---------- */
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const AREAS=["home","robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech","kphys","books"];

const IC={
 home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
 robotics:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
 space:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/>',
 rover:'<path d="M4 9h11l4 5v3h-3M4 9v8h3"/><circle cx="7" cy="17" r="2"/><circle cx="16" cy="17" r="2"/><path d="M12 9V5M12 5h4"/>',
 rsense:'<rect x="10" y="10" width="4" height="4" rx="1"/><path d="M2 8l8 2M22 16l-8-2"/><path d="M9 17a4 4 0 016 0M6.5 20a7.5 7.5 0 0111 0"/>',
 astro:'<path d="M4 16l8-6 4 4-8 6z"/><path d="M16 8l2-2 4 4-2 2z"/><path d="M12 20v2M12 20l-3 2M12 20l3 2"/>',
 speng:'<path d="M12 2c3 3 4 8 4 12l3 3-3 1H8l-3-1 3-3c0-4 1-9 4-12z"/><circle cx="12" cy="10" r="1.6"/><path d="M10 20c0 2-1 3-2 4M14 20c0 2 1 3 2 4M12 20v4"/>',
 uae:'<path d="M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z"/><path d="M17 3l.7 1.6L19.4 5l-1.7.7L17 7.4l-.7-1.7L14.6 5l1.7-.4z"/>',
 cubesat:'<rect x="8" y="8" width="8" height="8" rx="1"/><path d="M8 12H3M3 9v6M16 12h5M21 9v6M12 8V4M12 16v4"/>',
 mphys:'<path d="M17 4H7l6 8-6 8h10"/><path d="M3 21c3-7 7-11 18-13" stroke-dasharray="2 3"/>',
 orbmech:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
 ctrlest:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
 satml:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
 gnav:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
 sdata:'<path d="M4 20v-7M9 20V9M14 20v-10M19 20v-5"/><circle cx="19" cy="6" r="1.6"/><path d="M17.4 7.4L9 11" stroke-dasharray="1 2"/>',
 wx:'<circle cx="9" cy="10" r="4"/><path d="M9 2v2M9 16v2M1 10h2M15 10h2M3.3 4.3l1.4 1.4M13.3 13.3l1.4 1.4M14.7 4.3l-1.4 1.4M4.7 13.3l-1.4 1.4"/><circle cx="18" cy="18" r="2.4"/><path d="M14.5 17a5 5 0 0 1 7 1M15.5 20.5a3 3 0 0 1 5-1"/>',

 kphys:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
 ai:'<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6l3.5 5M7 18l3.5-5M14 12h3"/>',
 nova:'<path d="M12 2c.6 6 3.4 8.4 10 10-6.600 1.600-9.400 4-10 10-.6-6-3.400-8.400-10-10 6.600-1.600 9.400-4 10-10z"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
 quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 115 0c0 1.500-2.500 2-2.500 4M12 17v.5"/>',
 books:'<path d="M2 4h6a4 4 0 014 4v12a3 3 0 00-3-3H2zM22 4h-6a4 4 0 00-4 4v12a3 3 0 013-3h7z"/>'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||""}</svg>`;
const ICON=new Proxy({},{get:(_,k)=>ic(k)});
const nrm=s=>String(s||"").toLowerCase().replace(/[\u0640\u064B-\u0652]/g,"").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه");

/* modal */
function openModal(html,cls){
  const r=$("#modalRoot");
  r.innerHTML=`<div class="modal" role="dialog" aria-modal="true"><div class="modal-card ${cls||""}"><button type="button" class="modal-x" aria-label="${t("close")}">✕</button>${html}</div></div>`;
  const m=$(".modal",r);document.body.classList.add("noscroll");
  const close=()=>{r.innerHTML="";document.body.classList.remove("noscroll");document.removeEventListener("keydown",esc)};
  const esc=e=>{if(e.key==="Escape")close()};
  document.addEventListener("keydown",esc);
  m.addEventListener("click",e=>{if(e.target===m)close()});
  $(".modal-x",r).addEventListener("click",close);
  return close;
}

/* ---------- panels injected into the existing areas ---------- */
function injectPanels(){
  const rob=$("#area-robotics");
  const python=$("#python");
  /* Robotics order: boards, then electronics (safety first) before any wiring/code lesson, then Python/Arduino, then projects. */
  python.insertAdjacentHTML("beforebegin",`
   <section class="panel" id="elec"><h2 data-i18n="elecTitle"></h2><p class="hint" data-i18n="elecHint"></p><div class="lessons" id="elecList"></div></section>`);
  python.insertAdjacentHTML("afterend",`
   <section class="panel" id="projects"><h2 data-i18n="projTitle"></h2><p class="hint" data-i18n="projHint"></p><div class="lessons" id="projList"></div></section>
   <section class="panel quiz-panel" id="quiz-robotics"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="robotics"></div></section>`);
  const conc=$("#spConcepts").closest(".panel");
  conc.insertAdjacentHTML("beforebegin",`<section class="panel" id="gallery"><h2 data-i18n="galTitle"></h2><p class="hint" data-i18n="galHint"></p><div class="gallery" id="galGrid"></div></section>`);
  $("#spConcepts").closest(".panel").insertAdjacentHTML("afterend",`<section class="panel quiz-panel" id="quiz-space"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="space"></div></section>`);
  $("#aiLessons").closest(".panel").insertAdjacentHTML("afterend",`<section class="panel quiz-panel" id="quiz-ai"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="ai"></div></section>`);
}
injectPanels();

function renderGallery(){
  const keys=["iss","hubble","sputnik","galileo","gps","cubesat","starlink","hope","hopemodel","ground"];
  $("#galGrid").innerHTML=keys.map(k=>{const p=PHOTOS[k];return `<button type="button" class="g-item" data-k="${k}"><img loading="lazy" src="${p.src}" alt="${p.cap[LANG]}"><span>${p.cap[LANG]}</span></button>`}).join("");
  $$("#galGrid .g-item").forEach(b=>b.addEventListener("click",()=>{
    const p=PHOTOS[b.dataset.k];
    openModal(`<figure class="lightbox"><img src="${p.src}" alt="${p.cap[LANG]}"><figcaption><b>${p.cap[LANG]}</b><br><a href="${p.page}" target="_blank" rel="noopener">${p.by}</a> · ${p.lic} · ${t("openSource")}</figcaption></figure>`,"wide");
  }));
}
function renderExtraLists(){
  mountAcc($("#elecList"),ELEC,-1);
  mountAcc($("#projList"),PROJECTS,-1);
}

/* ---------- progress ("learned") ---------- */
const doneSet=()=>new Set(store.get("lab-done",[]));
function refreshDone(){
  const ds=doneSet();
  $$(".l-done").forEach(b=>{const on=ds.has(b.dataset.k);b.classList.toggle("on",on);b.textContent=on?t("isDone"):t("markDone");b.closest(".lesson").classList.toggle("is-done",on)});
}
document.addEventListener("click",e=>{
  const b=e.target.closest(".l-done");
  if(b){const ds=doneSet();ds.has(b.dataset.k)?ds.delete(b.dataset.k):ds.add(b.dataset.k);store.set("lab-done",[...ds]);refreshDone();renderHomeProgress();return}
  const lb=e.target.closest(".lesson>button");
  if(lb){const l=lb.parentElement,area=l.closest(".area");if(area&&l.id&&l.classList.contains("open"))store.set("lab-last",{id:l.id,area:area.id.replace("area-","")})}
});
function areaStats(a){
  const ds=doneSet(),ls=$$(".lesson",$("#area-"+a));
  const done=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return {done,total:ls.length};
}

/* ---------- home ---------- */
const AREA_PHOTO={robotics:"uno",space:"iss",cubesat:"cubesat"};
const SPENG_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="seg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#1a0e2a"/></linearGradient></defs><rect width="320" height="180" fill="url(#seg)"/><circle cx="40" cy="26" r="1.4" fill="#fff" opacity=".8"/><circle cx="100" cy="16" r="1" fill="#fff" opacity=".6"/><circle cx="250" cy="22" r="1.3" fill="#fff" opacity=".8"/><circle cx="290" cy="60" r="1" fill="#fff" opacity=".5"/><circle cx="60" cy="60" r="1" fill="#fff" opacity=".5"/><circle cx="230" cy="90" r="1.2" fill="#fff" opacity=".6"/><path d="M0 168h320" stroke="#2a3f6c" stroke-width="2"/><path d="M96 168 L160 30" stroke="#56e4ff" stroke-width="1" opacity=".3" stroke-dasharray="3 5"/><g transform="translate(160 96)"><path d="M0 -58 C 10 -34 10 8 7 34 L -7 34 C -10 8 -10 -34 0 -58 Z" fill="#e8edf5" stroke="#9db8d8" stroke-width="1.5"/><path d="M0 -58 C 5 -47 7 -38 7 -30 L -7 -30 C -7 -38 -5 -47 0 -58 Z" fill="#ff6e4a"/><circle cx="0" cy="-14" r="5" fill="#0b1530" stroke="#56e4ff" stroke-width="1.4"/><path d="M-7 34 L -16 52 L -7 47 Z" fill="#ff6e4a"/><path d="M7 34 L 16 52 L 7 47 Z" fill="#ff6e4a"/><path d="M0 40 C 5 50 5 60 0 70 C -5 60 -5 50 0 40 Z" fill="#ffd479" opacity=".9"/></g><circle cx="250" cy="140" r="16" fill="#a4552f"/><circle cx="245" cy="135" r="3.5" fill="#7c3f27"/></svg>`;
const UAE_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="uag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#2a0e1a"/></linearGradient></defs><rect width="320" height="180" fill="url(#uag)"/><circle cx="50" cy="28" r="1.4" fill="#fff" opacity=".8"/><circle cx="120" cy="18" r="1" fill="#fff" opacity=".6"/><circle cx="280" cy="30" r="1.3" fill="#fff" opacity=".8"/><circle cx="30" cy="80" r="1" fill="#fff" opacity=".5"/><circle cx="170" cy="40" r="1.2" fill="#fff" opacity=".6"/><path d="M0 150 Q 80 130 160 148 T 320 140 V180 H0Z" fill="#c9884a"/><path d="M0 162 Q 90 146 170 160 T 320 154 V180 H0Z" fill="#a8682f"/><circle cx="235" cy="70" r="30" fill="#c0522f"/><circle cx="224" cy="62" r="6" fill="#9a3f22"/><circle cx="246" cy="84" r="4" fill="#9a3f22"/><ellipse cx="235" cy="70" rx="58" ry="14" fill="none" stroke="#ffd479" stroke-width="1.4" stroke-dasharray="4 4" transform="rotate(-18 235 70)"/><g transform="translate(180 50) rotate(-18)"><rect x="-9" y="-5" width="18" height="10" rx="2" fill="#f0f4ff"/><rect x="-22" y="-3" width="11" height="6" fill="#56e4ff"/><rect x="11" y="-3" width="11" height="6" fill="#56e4ff"/><circle cx="0" cy="0" r="2.2" fill="#ff5a5f"/></g><g transform="translate(70 120)"><path d="M0 0 L8 -22 L16 0Z" fill="#ffd9d9"/><rect x="-2" y="0" width="20" height="26" fill="#fff" opacity=".9"/><rect x="-2" y="0" width="20" height="26" fill="none" stroke="#ff5a5f" stroke-width="1.5"/></g></svg>`;
const ASTRO_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><radialGradient id="asg" cx=".7" cy=".2" r="1"><stop offset="0" stop-color="#1a1440"/><stop offset="1" stop-color="#050818"/></radialGradient></defs><rect width="320" height="180" fill="url(#asg)"/><circle cx="40" cy="30" r="1.5" fill="#fff" opacity=".9"/><circle cx="90" cy="18" r="1" fill="#fff" opacity=".6"/><circle cx="160" cy="26" r="1.3" fill="#fff" opacity=".8"/><circle cx="230" cy="40" r="1" fill="#fff" opacity=".6"/><circle cx="290" cy="22" r="1.5" fill="#fff" opacity=".8"/><circle cx="60" cy="70" r="1" fill="#fff" opacity=".5"/><circle cx="200" cy="60" r="1.2" fill="#fff" opacity=".7"/><circle cx="268" cy="120" r="1" fill="#fff" opacity=".5"/><circle cx="262" cy="52" r="22" fill="#e8e4d8"/><circle cx="254" cy="46" r="5" fill="#c9c4b4"/><circle cx="270" cy="58" r="4" fill="#c9c4b4"/><circle cx="262" cy="52" r="22" fill="none" stroke="#fff4cf" stroke-width="1" opacity=".4"/><g stroke="#e8edf5" stroke-width="3" fill="none" stroke-linecap="round"><path d="M96 128l36-52"/><path d="M88 140l40-12"/><path d="M96 128l-8 32M96 128l20 32"/></g><rect x="122" y="60" width="18" height="34" rx="4" transform="rotate(35 131 77)" fill="#0b1530" stroke="#56e4ff" stroke-width="2"/><path d="M138 62l14 18" stroke="#56e4ff" stroke-width="2" opacity=".5"/></svg>`;
const RS_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="rsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a1e"/><stop offset="1" stop-color="#0e2a4a"/></linearGradient><radialGradient id="rse" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#2a7a4a"/><stop offset=".6" stop-color="#1a4a6a"/><stop offset="1" stop-color="#0a1e3a"/></radialGradient></defs><rect width="320" height="180" fill="url(#rsg)"/><circle cx="60" cy="30" r="1.4" fill="#fff" opacity=".8"/><circle cx="120" cy="18" r="1" fill="#fff" opacity=".6"/><circle cx="220" cy="26" r="1.2" fill="#fff" opacity=".7"/><circle cx="280" cy="44" r="1" fill="#fff" opacity=".5"/><circle cx="30" cy="70" r="1" fill="#fff" opacity=".5"/><circle cx="160" cy="215" r="95" fill="url(#rse)"/><path d="M80 150a95 95 0 0 1 160 0" fill="none" stroke="#56e4ff" stroke-width="1.5" opacity=".7"/><g stroke="#e8edf5" stroke-width="2.5" fill="none" stroke-linecap="round"><rect x="226" y="62" width="16" height="10" rx="2" fill="#e8edf5"/><path d="M226 67h-14m30 0h14M234 62V52m0 20v8"/><rect x="206" y="63" width="8" height="8" fill="#56b6ff" stroke="none"/><rect x="254" y="63" width="8" height="8" fill="#56b6ff" stroke="none"/></g><path d="M234 74L120 160M234 74l60 86" stroke="#56e4ff" stroke-width="1" opacity=".45" stroke-dasharray="4 4" fill="none"/></svg>`;
const NEURAL=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="nn" x1="0" x2="1"><stop offset="0" stop-color="#56e4ff"/><stop offset="1" stop-color="#ac8bff"/></linearGradient></defs><rect width="320" height="180" fill="#0a1230"/>
${[[50,40],[50,90],[50,140],[130,25],[130,70],[130,110],[130,155],[210,55],[210,105],[210,150],[285,90]].map(()=>"").join("")}
<g stroke="url(#nn)" stroke-width="1.2" opacity=".5">${(()=>{const L=[[[50,40],[50,90],[50,140]],[[130,25],[130,70],[130,110],[130,155]],[[210,55],[210,105],[210,150]],[[285,90]]];let s="";for(let i=0;i<3;i++)for(const a of L[i])for(const b of L[i+1])s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;return s})()}</g>
<g fill="#ffd479">${[[50,40],[50,90],[50,140],[130,25],[130,70],[130,110],[130,155],[210,55],[210,105],[210,150]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8"/>`).join("")}</g><circle cx="285" cy="90" r="11" fill="#5ef0b8"/></svg>`;

const ROVER_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="rvs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0e2e"/><stop offset=".55" stop-color="#5b2a1e"/><stop offset="1" stop-color="#a4552f"/></linearGradient></defs><rect width="320" height="180" fill="url(#rvs)"/><circle cx="262" cy="42" r="16" fill="#ffd479" opacity=".9"/><ellipse cx="80" cy="150" rx="120" ry="26" fill="#7c3f27"/><ellipse cx="250" cy="165" rx="140" ry="24" fill="#8f4a2c"/><g stroke="#e8edf5" stroke-width="4" fill="none" stroke-linecap="round"><path d="M120 128h52l14 12"/><path d="M126 128l-8 14M166 128l10 14"/><rect x="126" y="112" width="42" height="18" rx="3" fill="#e8edf5"/><path d="M162 112l8-14M170 98h12"/><circle cx="184" cy="98" r="4" fill="#56e4ff"/></g><circle cx="124" cy="148" r="9" fill="#22262e"/><circle cx="146" cy="152" r="9" fill="#22262e"/><circle cx="176" cy="148" r="9" fill="#22262e"/></svg>`;

const MPHYS_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="mpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#10264a"/></linearGradient></defs><rect width="320" height="180" fill="url(#mpg)"/><circle cx="250" cy="210" r="120" fill="#1c4d8f"/><path d="M30 150C90 20 190 10 280 96" fill="none" stroke="#5cf2a0" stroke-width="3" stroke-dasharray="3 8" stroke-linecap="round"/><circle cx="160" cy="40" r="6" fill="#ffd479"/><path d="M160 40l34 14" stroke="#ffd479" stroke-width="2.5"/><path d="M160 40l-8 26" stroke="#ff9d5c" stroke-width="2.5"/><text x="26" y="40" fill="#56e4ff" font-family="system-ui,sans-serif" font-size="22" font-weight="700">F = ma</text></svg>`;
const GNAV_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="gng" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#0a2a3a"/></linearGradient></defs><rect width="320" height="180" fill="url(#gng)"/><circle cx="260" cy="215" r="120" fill="#1c4d8f"/><circle cx="160" cy="90" r="52" fill="none" stroke="#56e4ff" stroke-width="2" stroke-dasharray="4 7"/><circle cx="160" cy="90" r="6" fill="#ffd479"/><path d="M160 90l38-30" stroke="#5cf2a0" stroke-width="2.5" stroke-linecap="round"/><circle cx="204" cy="55" r="4.5" fill="#5cf2a0"/><circle cx="41" cy="40" r="14" fill="none" stroke="#8ad0ff" stroke-width="2"/><path d="M30 40h22M41 29v22" stroke="#8ad0ff" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const WX_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="wxg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1608"/><stop offset="1" stop-color="#050818"/></linearGradient></defs><rect width="320" height="180" fill="url(#wxg)"/><circle cx="60" cy="90" r="34" fill="#ffd479"/><circle cx="60" cy="90" r="44" fill="none" stroke="#ff9d5c" stroke-width="3" opacity=".7" stroke-dasharray="10 7"/><path d="M104 90C150 60 200 70 236 88M104 96C150 130 205 120 238 96" fill="none" stroke="#ff9d5c" stroke-width="2" opacity=".55" stroke-dasharray="4 6"/><circle cx="262" cy="92" r="14" fill="#1c4d8f"/><ellipse cx="262" cy="92" rx="30" ry="18" fill="none" stroke="#56e4ff" stroke-width="1.6" opacity=".8" transform="rotate(-18 262 92)"/><ellipse cx="262" cy="92" rx="22" ry="12" fill="none" stroke="#56e4ff" stroke-width="1.2" opacity=".5" transform="rotate(-18 262 92)"/><circle cx="262" cy="79" r="2.4" fill="#5cf2a0"/><circle cx="262" cy="105" r="2.4" fill="#5cf2a0"/></svg>`;
const SDATA_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="sdg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04140a"/><stop offset="1" stop-color="#0a2e1c"/></linearGradient></defs><rect width="320" height="180" fill="url(#sdg)"/><g opacity=".9"><rect x="24" y="96" width="18" height="60" fill="#1f6a3d"/><rect x="50" y="72" width="18" height="84" fill="#2e8b52"/><rect x="76" y="54" width="18" height="102" fill="#8bd450"/><rect x="102" y="84" width="18" height="72" fill="#2e8b52"/><rect x="128" y="110" width="18" height="46" fill="#1f6a3d"/></g><text x="26" y="46" fill="#8bd450" font-family="monospace" font-size="26" font-weight="700">&lt;/&gt;</text><g transform="translate(232 52) rotate(-18)"><rect x="-9" y="-5" width="18" height="10" rx="2" fill="#f0f4ff"/><rect x="-22" y="-3" width="11" height="6" fill="#56e4ff"/><rect x="11" y="-3" width="11" height="6" fill="#56e4ff"/><circle cx="0" cy="0" r="2.2" fill="#8bd450"/></g><path d="M232 66C200 110 170 130 140 142" fill="none" stroke="#8bd450" stroke-width="1.6" stroke-dasharray="3 5"/><circle cx="40" cy="20" r="1.2" fill="#fff" opacity=".8"/><circle cx="290" cy="130" r="1.4" fill="#fff" opacity=".7"/><circle cx="190" cy="24" r="1" fill="#fff" opacity=".6"/></svg>`;

const KPHYS_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="kpg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a6a"/><stop offset="1" stop-color="#6a3fb8"/></linearGradient></defs><rect width="320" height="180" fill="url(#kpg)"/><circle cx="60" cy="40" r="2" fill="#fff"/><circle cx="250" cy="30" r="2" fill="#fff"/><circle cx="180" cy="70" r="1.6" fill="#fff"/><circle cx="90" cy="100" r="30" fill="#ffd479"/><circle cx="215" cy="105" r="18" fill="#d9774c"/><circle cx="270" cy="60" r="10" fill="#cfd3da"/><ellipse cx="90" cy="100" rx="46" ry="9" fill="none" stroke="#fff" stroke-width="3" opacity=".7" transform="rotate(-20 90 100)"/><text x="40" y="168" fill="#fff" font-family="system-ui,sans-serif" font-size="20" font-weight="700">1 + 2 = 3</text></svg>`;
function renderHome(){
  const fact=FACTS[(new Date().getDate())%FACTS.length];
  const last=store.get("lab-last",null);
  let lastHTML=`<p class="muted">${t("contNone")}</p>`;
  if(last){const el=document.getElementById(last.id);if(el){const ti=$(".l-title",el).textContent;lastHTML=`<button type="button" class="cont-btn" data-go="${last.area}" data-id="${last.id}"><i>${ICON[last.area]}</i><span>${ti}</span><em>→</em></button>`}}
  const kidH=typeof kidMode==="function"&&kidMode();
  const cards=["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae"].concat(kidH?["kphys"]:["mphys","wx","sdata","gnav","satml","ctrlest","orbmech"]).map(a=>{
    const key=a[0].toUpperCase()+a.slice(1);
    const media=AREA_PHOTO[a]?`<img src="${PHOTOS[AREA_PHOTO[a]].src}" alt="" loading="lazy">`:a==="rover"?ROVER_IMG:a==="rsense"?RS_IMG:a==="astro"?ASTRO_IMG:a==="speng"?SPENG_IMG:a==="mphys"?MPHYS_IMG:a==="wx"?WX_IMG:a==="sdata"?SDATA_IMG:a==="gnav"?GNAV_IMG:(window.ADV_IMG&&window.ADV_IMG[a])?window.ADV_IMG[a]:(window.ADV_IMG&&window.ADV_IMG[a])?window.ADV_IMG[a]:(window.ADV_IMG&&window.ADV_IMG[a])?window.ADV_IMG[a]:a==="kphys"?KPHYS_IMG:a==="uae"?UAE_IMG:NEURAL;

    const q=store.get("lab-quiz",{})[a];
    return `<article class="area-card ac-${a}" data-go="${a}" tabindex="0" role="link">
      <div class="ac-media">${media}</div>
      <div class="ac-body"><h3><i>${ICON[a]}</i>${t("area"+key)}</h3><p>${t("areaDesc"+key)}</p>
      <div class="prog"><div class="bar"><b id="pb-${a}"></b></div><small id="pt-${a}"></small></div>
      ${q!=null?`<small class="qbest">${t("bestQuiz")}: ${q}${store.get("lab-quiz-n",{})[a]?"/"+store.get("lab-quiz-n",{})[a]:""}</small>`:""}
      <span class="ac-go">${t("startArea")} →</span></div></article>`}).join("");
  let nReels=89;try{nReels=REELS.length}catch(e){/* reels data not ready yet (declared later in the bundle) */}
  const nVids=()=>(window.NJVIDEOS&&window.NJVIDEOS.length)||138;
  const nLess=[typeof LESSONS!=="undefined"?LESSONS:0,typeof ELEC!=="undefined"?ELEC:0,typeof PROJECTS!=="undefined"?PROJECTS:0,typeof ORBTYPES!=="undefined"?ORBTYPES:0,typeof CONCEPTS!=="undefined"?CONCEPTS:0,typeof SPACE_MORE!=="undefined"?SPACE_MORE:0,typeof AI_MORE!=="undefined"?AI_MORE:0,typeof AILESS!=="undefined"?AILESS:0,typeof RVL!=="undefined"?RVL:0].reduce((s,a)=>s+(a&&a.length?a.length:0),0);
  $("#homeRoot").innerHTML=`
  <section class="hero">
    <canvas class="hero-cv" aria-hidden="true"></canvas>
    <div class="orb o1" aria-hidden="true"></div><div class="orb o2" aria-hidden="true"></div>
    <img class="hero-logo" src="assets/nova.svg" alt="" width="84" height="84">
    <p class="hero-kicker">${t("heroKicker")}</p>
    <h2>${t("homeTitle")}</h2><p>${t("homeSub")}</p>
    <div class="search"><input id="hubSearch" type="search" autocomplete="off" placeholder="${t("searchPh")}" aria-label="${t("searchPh")}"><div class="search-res" id="searchRes" hidden></div></div>
    <div class="quick"><button type="button" data-qa="nova">${ic("nova")} ${t("qaNova")}</button><button type="button" data-qa="listen">${ic("mic")} ${t("qaListen")}</button><button type="button" data-qa="quiz">${ic("quiz")} ${t("qaQuiz")}</button><button type="button" data-qa="code"><span class="ic" aria-hidden="true" style="font:700 14px ui-monospace,monospace">{ }</span> ${t("qaCode")}</button><button type="button" data-qa="cap"><span class="ic" aria-hidden="true">🚀</span> ${t("qaCap")}</button><button type="button" data-qa="prog"><span class="ic" aria-hidden="true">📈</span> ${t("qaProg")}</button></div>
    <div class="hero-stats"><div><b data-cv="${nVids()}">${nVids()}</b><span>${t("hsVids")}</span></div><div><b data-cv="${nReels}">${nReels}</b><span>${t("hsReels")}</span></div><div><b data-cv="${kidH?4:7}">${kidH?4:7}</b><span>${t("hsTracks")}</span></div></div>
  </section>
  <div class="area-cards">${cards}</div>
  <div class="home-row">
    <section class="panel"><h2>${t("contTitle")}</h2>${lastHTML}</section>
    <section class="panel fact"><h2>${t("factTitle")}</h2><p>${fact[LANG]}</p></section>
  </div>
  <section class="panel cl-panel" id="classPanel"></section>
  <section class="panel install-card"><div><h2>${t("installTitle")}</h2><p>${t("installBody")}</p><p class="muted">${t("installAndroid")}<br>${t("installIos")}</p></div><button type="button" class="primary" id="installNow">${t("installNow")}</button></section>`;
  $$("[data-go]",$("#homeRoot")).forEach(el=>{
    const go=()=>{setArea(el.dataset.go);if(el.dataset.id)openLesson(el.dataset.id);else window.scrollTo({top:0,behavior:"smooth"})};
    el.addEventListener("click",go);el.addEventListener("keydown",e=>{if(e.key==="Enter")go()});
  });
  $$("[data-qa]",$("#homeRoot")).forEach(b=>b.addEventListener("click",()=>{
    const q=b.dataset.qa;
    if(q==="nova")gotoNova();else if(q==="listen")$("#listenOpen").click();else if(q==="code"){if(window.njPyLab)njPyLab.open()}else if(q==="cap"){if(window.njCapstone)njCapstone.open()}else if(q==="prog"){if(window.njProgress)njProgress.open()}
    else{const la=store.get("lab-last",null),qa=(la&&la.area&&document.getElementById("quiz-"+la.area))?la.area:"robotics";setArea(qa);const jump=()=>{const el=document.getElementById("quiz-"+qa)||$("#quiz-robotics");const sn=$("#subnav");const y=el.getBoundingClientRect().top+scrollY-((sn?sn.offsetHeight:0)+16);window.scrollTo({top:Math.max(0,y),behavior:"instant"})};/* content-visibility panels change height as they render: re-aim a few times */[120,500,1000].forEach(ms=>setTimeout(jump,ms))}
  }));
  $("#installNow").addEventListener("click",doInstall);
  const si=$("#hubSearch");si.addEventListener("input",()=>runSearch(si.value));
  renderHomeProgress();
}
function renderHomeProgress(){
  ["robotics","space","ai","cubesat","rover"].forEach(a=>{
    const s=areaStats(a),b=$("#pb-"+a),tx=$("#pt-"+a);if(!b)return;
    b.style.width=(s.total?Math.round(s.done/s.total*100):0)+"%";tx.textContent=`${s.done}/${s.total} ${t("learnedOf")}`;
  });
}
function openLesson(id){
  const el=document.getElementById(id);if(!el)return;
  $$(".lesson",el.parentElement).forEach(x=>{x.classList.remove("open");x.firstElementChild.setAttribute("aria-expanded","false")});
  el.classList.add("open");el.firstElementChild.setAttribute("aria-expanded","true");
  setTimeout(()=>el.scrollIntoView({behavior:"smooth",block:"start"}),80);
}
function gotoNova(){const x=$("#teacher");x.scrollIntoView({behavior:"smooth",block:"start"});setTimeout(()=>$("#chatInput").focus({preventScroll:true}),500)}

/* ---------- search ---------- */
const SEARCH_ALIAS=[["arduino","اردوينو"],["python","بايثون"],["robot","روبوت"],["raspberry","راسبيري"],["sensor","حساس"],["motor","محرك"],["satellite","قمر صناعي"],["orbit","مدار"],["space","فضاء"],["ai","ذكاء اصطناعي"],["code","برمجة"],["led","ليد"],["battery","بطارية"],["camera","كاميرا"],["wheel","عجلة"],["moon","قمر"],["mars","مريخ"],["earth","ارض"],["sun","شمس"],["star","نجم"]];
let trIndex=null; /* normalized transcript index, built once transcripts.js loads */
function runSearch(q){
  const box=$("#searchRes");q=nrm(q.trim());
  const qs=[q];for(const[a,b]of SEARCH_ALIAS){if(q===a||q.includes(a))qs.push(nrm(b));if(q===nrm(b)||q.includes(nrm(b)))qs.push(a)}
  if(q.length<2){box.hidden=true;box.innerHTML="";return}
  if(!window.NJTRANSCRIPTS&&window.njLoadTranscripts)
    window.njLoadTranscripts().then(()=>{const si=$("#hubSearch");if(si&&nrm(si.value.trim())===q)runSearch(si.value)}).catch(()=>{});
  const hits=[];
  /* advanced areas redirect to home in kids mode (see setArea), so a search
     hit pointing there would dump a kid back on the home page; hide those
     hits in kids mode — the kids version of the topic still shows. */
  const kidBlocked=a=>["mphys","wx","sdata","gnav","satml","ctrlest","orbmech"].includes(a)&&typeof window.kidMode==="function"&&window.kidMode();
  $$(".lesson").forEach(l=>{
    const title=$(".l-title",l).textContent,txt=nrm(title+" "+$(".l-tag",l).textContent+" "+$(".l-body p",l).textContent);
    if(qs.some(x=>txt.includes(x))){const a=l.closest(".area").id.replace("area-","");if(!kidBlocked(a))hits.push({kind:"lesson",id:l.id,area:a,title,score:qs.some(x=>nrm(title).includes(x))?2:1})}
  });
  ["uno","rpi"].forEach(b=>BOARDS[b].parts.forEach((p,i)=>{
    const L=p[LANG],O=p[LANG==="ar"?"en":"ar"],txt=nrm(L.name+" "+L.what+" "+L.does+" "+O.name+" "+O.what+" "+O.does);
    if(qs.some(x=>txt.includes(x)))hits.push({kind:"part",board:b,id:p.id,area:"robotics",title:L.name.split("—")[0].trim()+" ("+(b==="uno"?"Uno":"Pi 4")+")",score:qs.some(x=>nrm(L.name).includes(x))?2:1});
  }));
  /* transcript phrase search: full normalized query must appear in the
     narration / derived lesson text (both languages indexed) */
  if(window.NJTRANSCRIPTS){
    if(!trIndex)trIndex=Object.keys(window.NJTRANSCRIPTS).map(id=>{
      const e=window.NJTRANSCRIPTS[id];
      return{id,e,txt:nrm(((e.title&&e.title.en)||"")+" "+((e.title&&e.title.ar)||"")+" "+e.en+" "+e.ar+(e.kid?" "+e.kid.en+" "+e.kid.ar:""))}});
    const lessonHitIds=new Set(hits.filter(h=>h.kind==="lesson").map(h=>h.id));
    trIndex.forEach(x=>{
      if(x.e.les&&lessonHitIds.has("c-"+x.e.les))return; /* already found as its lesson */
      if(!document.getElementById(x.id))return; /* kids-only panel not mounted */
      if(kidBlocked(x.e.area))return; /* advanced-area video, unreachable in kids mode */
      if(!x.txt.includes(q))return;
      const raw=((x.e.title&&x.e.title[LANG])||x.id).replace(/^(Watch|Video):\s*/i,"").replace(/^(شاهد|فيديو):\s*/,"");
      const title=raw.charAt(0).toUpperCase()+raw.slice(1);
      hits.push({kind:"video",id:x.id,area:x.e.area,title,score:nrm(title).includes(q)?2:1.5});
    });
  }
  hits.sort((a,b)=>b.score-a.score);
  const top=hits.slice(0,8);
  box.hidden=false;
  box.innerHTML=top.length?top.map((h,i)=>`<button type="button" data-i="${i}"><i>${ICON[h.area]}</i><span>${h.title}</span><small>${h.kind==="part"?t("resPart"):h.kind==="video"?t("resVideo"):t("resLesson")}</small></button>`).join(""):`<p>${t("noRes")}</p>`;
  $$("button",box).forEach(b=>b.addEventListener("click",()=>{
    const h=top[+b.dataset.i];
    /* kids mode: an advanced-area hit must never dump the kid on home
       (setArea redirects those areas to home) — land on the nearest
       kids-visible area instead. Hits are already filtered above; this
       guards stale results rendered before an audience switch. */
    if(kidBlocked(h.area)){const fb={ctrlest:"robotics",gnav:"robotics",orbmech:"space",satml:"ai",mphys:"kphys",wx:"space",sdata:"space"}[h.area]||"home";setArea(fb);window.scrollTo({top:0,behavior:"smooth"});return}
    setArea(h.area);
    if(h.kind==="lesson")openLesson(h.id);
    else if(h.kind==="video"){const el=document.getElementById(h.id);if(el)setTimeout(()=>{el.scrollIntoView({behavior:"smooth",block:"start"});const tb=el.querySelector(".vid-tr-btn");if(tb&&tb.getAttribute("aria-expanded")!=="true")tb.click()},80)}
    else{switchBoard(h.board);selectPart(h.id,false);setTimeout(()=>$("#boards").scrollIntoView({behavior:"smooth"}),80)}
  }));
}

/* ---------- quiz ---------- */
const QS={};
function renderQuiz(root){
  const a=root.dataset.area,Q=(typeof LEVELS!=="undefined"&&LEVELS.pool?LEVELS.pool(a):QUIZ[a]),st=QS[a]||(QS[a]={i:0,score:0,done:false,picked:null});
  if(st.done){
    root.innerHTML=`<div class="q-end"><div class="q-score">${st.score}<small>/${Q.length}</small></div><p>${t("quizScore")}</p><div class="q-end-btns"><button type="button" class="primary" id="qa-${a}">${t("quizAgain")}</button><button type="button" class="primary q-share" data-area="${a}" data-score="${st.score}" data-total="${Q.length}"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M12 4L8 8M12 4l4 4"/><path d="M5 12v7a1 1 0 001 1h12a1 1 0 001-1v-7"/></svg> ${t("shareScore")}</button></div>`;
    $("#qa-"+a,root).addEventListener("click",()=>{QS[a]=null;renderQuiz(root)});return;
  }
  const q=Q[st.i][LANG];
  root.innerHTML=`<div class="q-top"><span>${st.i+1}/${Q.length}${Q[st.i].l?` · <em class="lv lv-${Q[st.i].l}">${t("lv"+Q[st.i].l.toUpperCase())}</em>`:""}</span><div class="bar"><b style="width:${st.i/Q.length*100}%"></b></div></div>
   <h3 class="q-text" dir="auto">${q.q}</h3>
   <div class="q-opts">${q.o.map((o,i)=>`<button type="button" data-i="${i}" dir="auto">${o}</button>`).join("")}</div>
   <div class="q-fb" role="status"></div><div class="q-nav"></div>`;
  const opts=$$(".q-opts button",root);
  const pick=i=>{
    if(st.picked!=null)return;st.picked=i;const ok=i===Q[st.i].a;if(ok)st.score++;else{try{window.njMistake&&njMistake(Q[st.i])}catch(e){}}
    opts.forEach((b,j)=>{b.disabled=true;if(j===Q[st.i].a)b.classList.add("right");else if(j===i)b.classList.add("wrong")});
    $(".q-fb",root).innerHTML=(ok?t("quizCorrect"):t("quizWrong"))+((window.QUIZ_WHY&&QUIZ_WHY[Q[st.i].en.q]&&QUIZ_WHY[Q[st.i].en.q][LANG])?'<span class="q-why" dir="auto">'+QUIZ_WHY[Q[st.i].en.q][LANG]+'</span>':"");
    const last=st.i===Q.length-1;
    $(".q-nav",root).innerHTML=`<button type="button" class="primary">${last?t("quizFinish"):t("quizNext")}</button>`;
    $(".q-nav button",root).addEventListener("click",()=>{
      st.picked=null;
      if(last){st.done=true;const best=store.get("lab-quiz",{});const bn=store.get("lab-quiz-n",{});if((best[a]||0)<st.score||bn[a]==null){best[a]=Math.max(best[a]||0,st.score);bn[a]=Q.length}store.set("lab-quiz",best);store.set("lab-quiz-n",bn);renderHome()}else st.i++;
      renderQuiz(root);
    });
  };
  opts.forEach(b=>b.addEventListener("click",()=>pick(+b.dataset.i)));
  if(st.picked!=null){/* language switch mid-question */const p=st.picked;st.picked=null;pick(p);st.score-=(p===Q[st.i].a?1:0)}
}
function renderQuizzes(){$$(".quiz").forEach(renderQuiz)}

/* ---------- subnav ---------- */
const SUB={
 robotics:[["#boards","subBoards"],["#python","subPython"],["#elec","subElec"],["#projects","subProjects"],["#quiz-robotics","subQuiz"]],
 space:[["#orbits","subSim"],["#orbTypes","subTypes",1],["#gnss","subGnss"],["#gallery","subGallery"],["#spConcepts","subConcepts",1],["#quiz-space","subQuiz"]],
 ai:[["#regPanel","subRegress"],["#knnPanel","subKnn"],["#aiLessons","subLessons",1],["#quiz-ai","subQuiz"]],
 cubesat:[["#csSim","subSim"],["#csLessons","subLessons",1],["#quiz-cubesat","subQuiz"]],
 rsense:[["#rsLab","subSim"],["#rsLessons","subLessons",1],["#quiz-rsense","subQuiz"]],
 astro:[["#asLab","subSim"],["#asLessons","subLessons",1],["#quiz-astro","subQuiz"]],
 uae:[["#uaLab","subSim"],["#uaLessons","subLessons",1],["#quiz-uae","subQuiz"]],
 mphys:[["#mpLab","subLabM"],["#mpLessons","subLessons",1],["#quiz-mphys","subQuiz"]],
 wx:[["#wxLab","subLabW"],["#wxLessons","subLessons",1],["#quiz-wx","subQuiz"]],
 orbmech:[["#oLab","subLabOrbmech"],["#oLessons","subLessons",1],["#quiz-orbmech","subQuiz"]],
 ctrlest:[["#xLab","subLabCtrlest"],["#xLessons","subLessons",1],["#quiz-ctrlest","subQuiz"]],
 satml:[["#yLab","subLabSatml"],["#yLessons","subLessons",1],["#quiz-satml","subQuiz"]],
 gnav:[["#gnLab","subLabG"],["#gnLessons","subLessons",1],["#quiz-gnav","subQuiz"]],
 sdata:[["#sdLab","subLabD"],["#sdLessons","subLessons",1],["#quiz-sdata","subQuiz"]],

 kphys:[["#kpGame","subGame"],["#kpLessons","subLessons",1],["#quiz-kphys","subQuiz"]],
 speng:[["#seLab","subSim"],["#seLessons","subLessons",1],["#quiz-speng","subQuiz"]],
 rover:[["#rvSim","subSim"],["#rvLessons","subLessons",1],["#quiz-rover","subQuiz"]]
};
function renderSubnav(){
  const nav=$("#subnav"),a=curArea;
  if(a==="home"||!SUB[a]){nav.innerHTML="";nav.hidden=true;return}
  nav.hidden=false;
  nav.innerHTML=SUB[a].map(([sel,k,up])=>`<button type="button" data-sel="${sel}" data-up="${up?1:0}">${t(k)}</button>`).join("");
  $$("button",nav).forEach(b=>b.addEventListener("click",()=>{
    let el=$(b.dataset.sel);if(!el)return;if(b.dataset.up==="1")el=el.closest(".panel");
    const y=el.getBoundingClientRect().top+scrollY-($("#subnav").offsetHeight+10);
    window.scrollTo({top:y,behavior:"smooth"});
  }));
}
/* bottom nav (mobile) */
function renderBnav(){
  const items=[["home","navHome"],["robotics","areaRobotics"],["space","areaSpace"],["ai","areaAi"],["cubesat","areaCubesat"],["rover","areaRover"],["rsense","areaRsense"],["astro","areaAstro"],["speng","areaSpeng"],["uae","areaUae"],["mphys","areaMphys"],["wx","areaWx"],["sdata","areaSdata"],["gnav","areaGnav"],["satml","areaSatml"],["ctrlest","areaCtrlest"],["orbmech","areaOrbmech"],["kphys","areaKphys"],["books","navBooks"],["nova","navNova"]];
  $("#bnav").innerHTML=items.filter(([k])=>{const kd=typeof kidMode==="function"&&kidMode();return k==="mphys"||k==="wx"||k==="sdata"||k==="gnav"||k==="orbmech"||k==="ctrlest"||k==="satml"?!kd:k==="kphys"?kd:true}).map(([k,l])=>`<button type="button" data-k="${k}" class="${k===curArea?"on":""}"><i>${ICON[k]}</i><span>${t(l)}</span></button>`).join("");

  $$("#bnav button").forEach(b=>b.addEventListener("click",()=>{b.dataset.k==="nova"?gotoNova():(setArea(b.dataset.k),window.scrollTo({top:0,behavior:"smooth"}))}));
}

/* ---------- credits, profile, install ---------- */
function openCredits(){
  const rows=Object.keys(PHOTOS).map(k=>{const p=PHOTOS[k];return `<li><a href="${p.page}" target="_blank" rel="noopener">${p.cap[LANG]}</a><small>${p.by} · ${p.licUrl?`<a href="${p.licUrl}" target="_blank" rel="noopener">${p.lic}</a>`:p.lic}</small></li>`}).join("");
  openModal(`<h2>${t("credTitle")}</h2><p class="hint">${t("credBody")}</p><ul class="credits">${rows}</ul>`);
}
function openProfile(){
  const close=openModal(`<h2>${t("profileTitle")}</h2><p class="hint">${t("profileHint")}</p><textarea id="profTxt" rows="7" dir="auto" maxlength="1500">${(localStorage.getItem("lab-profile")||"").replace(/</g,"&lt;")}</textarea><button type="button" class="primary" id="profSave">${t("profileSave")}</button>`);
  $("#profSave").addEventListener("click",()=>{localStorage.setItem("lab-profile",$("#profTxt").value.trim());close()});
}
let deferredPrompt=null;
const standalone=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;updateInstallBtn()});
window.addEventListener("appinstalled",()=>{deferredPrompt=null;updateInstallBtn()});
function updateInstallBtn(){$("#installBtn").hidden=standalone()}
async function doInstall(){
  if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice.catch(()=>{});deferredPrompt=null;return}
  openModal(`<h2>${t("installTitle")}</h2><p>${t("installBody")}</p><p>${t("installAndroid")}</p><p>${t("installIos")}</p>`);
}
$("#installBtn").addEventListener("click",doInstall);
$("#creditsOpen").addEventListener("click",openCredits);
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))
  window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

/* ---------- wiring ---------- */
$("#navNova").addEventListener("click",gotoNova);
$$(".areas button[data-area]").forEach(b=>$("i",b).innerHTML=ic(b.dataset.area));
$("#navNova i").innerHTML=ic("nova");$("#listenOpen i").innerHTML=ic("mic");
$("#brand").addEventListener("click",e=>{e.preventDefault();setArea("home");window.scrollTo({top:0,behavior:"smooth"})});
$$("#viewSw button").forEach(b=>b.addEventListener("click",()=>setBoardView(b.dataset.v)));
document.body.insertBefore($("#subnav"),$("main"));
/* listen mode: add a "My notes" button */
(function(){const f=document.querySelector(".ls-foot");if(f){const b=document.createElement("button");b.type="button";b.className="linkish";b.id="lsProfile";b.addEventListener("click",openProfile);f.appendChild(b)}})();

function hubRender(){
  renderBoard();renderGallery();renderExtraLists();renderQuizzes();refreshDone();
  const pb=$("#lsProfile");if(pb)pb.textContent=t("profileBtn");
  renderBnav();renderSubnav();renderHome();updateInstallBtn();
}
EXT_RENDER.push(hubRender);
window.addEventListener("areachange",()=>{renderBnav();renderSubnav();$$(".areas button[data-area]").forEach(b=>b.classList.toggle("on",b.dataset.area===curArea));if(curArea==="home")renderHome()});
window.addEventListener("hashchange",()=>{const h=location.hash.slice(1);if(h==="nova")gotoNova();else if(AREAS.includes(h)&&h!==curArea)setArea(h,true)});
window.addEventListener("load",()=>{if(location.hash==="#nova")setTimeout(gotoNova,400)});
/* deep links: ?board=rpi&part=gpio  and  ?open=<lesson id> */
window.addEventListener("load",()=>{
  const q=new URLSearchParams(location.search),b=q.get("board");
  if(b&&BOARDS[b]){switchBoard(b);if(q.get("part"))selectPart(q.get("part"),false)}
  if(q.get("open")&&document.getElementById(q.get("open")))openLesson(q.get("open"));
  const solo=q.get("solo");if(solo&&/^[A-Za-z0-9_-]+$/.test(solo)){const el=document.getElementById(solo);if(el){const p=el.closest(".panel")||el;$$(".panel").forEach(x=>{if(x!==p&&!x.contains(p)&&!p.contains(x)&&x.id!=="teacher")x.style.display="none"})}}
  const go=q.get("go");if(go&&/^[A-Za-z0-9_-]+$/.test(go)){const el=document.getElementById(go);if(el)setTimeout(()=>el.scrollIntoView({block:"start"}),300)}
  if(q.get("lang")==="ar"&&LANG!=="ar")setLang("ar");
});
