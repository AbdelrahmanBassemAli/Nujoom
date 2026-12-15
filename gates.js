"use strict";
/* Mission Lab GATES: every track is a hangar gate on the home page. Tapping a
   closed gate plays the unlock animation (seal pops, doors part) and opens a
   full-screen door reveal into the track; opened gates stay open (localStorage
   nj-gates). Design follows the portfolio project gates. Additive: renders into
   #homeRoot via EXT_RENDER, touches nothing else. No network, no data leaves
   the device. Reduced-motion / lite phones: no theatrics, instant navigation. */
(function(){
const KEY="nj-gates";
const GATES=[["robotics","#5ef0b8"],["space","#56e4ff"],["ai","#ac8bff"],["cubesat","#ffd479"],["rover","#ff9d5c"],["books","#ff6e9c"],["rsense","#3fd0c9"],["astro","#ac8bff"],["speng","#ff6e4a"],["uae","#ff5a5f"],["mphys","#56e4ff"],["gnav","#8ad0ff"],["satml","#7cf0ff"],["ctrlest","#ff7ad9"],["orbmech","#ffb347"],["kphys","#ffd479"],["sdata","#8bd450"]];

const SAT='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 12H4M4 9v6M15 12h5M20 9v6M12 9V5M12 5l2-2M12 15v4M12 19l-2 2"/></svg>';
/* Inline SVG icons: emoji glyphs are missing on many Android devices, so the
   map and gates never rely on emoji fonts. */
const ICONS={
 robot:'<rect x="5" y="8" width="14" height="11" rx="3"/><circle cx="10" cy="13" r="1.4" fill="currentColor" stroke="none"/><circle cx="14" cy="13" r="1.4" fill="currentColor" stroke="none"/><path d="M12 8V5M12 5l2-2M9 19v2M15 19v2M5 12H3M21 12h-2"/>',
 planet:'<circle cx="12" cy="12" r="6"/><ellipse cx="12" cy="12" rx="10" ry="3.4" transform="rotate(-18 12 12)"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 12h4M12 10v4M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/>',
 sat:'<rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 12H4M4 9v6M15 12h5M20 9v6M12 9V5M12 5l2-2M12 15v4M12 19l-2 2"/>',
 rover:'<rect x="4" y="9" width="13" height="5" rx="1.5"/><path d="M17 9l3-4M20 5l1-1M6 14l-1 1.5M18 14l1 1.5"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="17.5" r="2.5"/>',
 books:'<path d="M12 6c-2-1.5-5-2-8-2v13c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v13"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9L6.6 19.6l1.1-6L3.2 9.4l6.1-.8z" fill="currentColor" stroke="none"/>',
 lock:'<rect x="5" y="10" width="14" height="10" rx="2.5"/><path d="M8 10V7.5a4 4 0 018 0V10"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>'};
function ICON(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[k]||'')+'</svg>'}
ICONS.go='<circle cx="12" cy="12" r="10"/><path d="M10 8l4 4-4 4"/>';
Object.assign(STR.en,{gtTitle:"MISSION GATES",gtHint:"Tap a gate to open it",gtOpen:"OPEN",gtEnter:"ENTER",gtTap:"TAP TO OPEN",gtGate:"GATE",gtOpening:"OPENING"});
Object.assign(STR.ar,{gtTitle:"بوابات المهمة",gtHint:"اضغط على بوابة لفتحها",gtOpen:"افتح",gtEnter:"ادخل",gtTap:"اضغط للفتح",gtGate:"بوابة",gtOpening:"تُفتَح"});
Object.assign(STR.en,{mcEntry:"Najm's Mission: build and launch your own satellite",mcGo:"START"});
Object.assign(STR.ar,{mcEntry:"مهمة نجم: ابنِ قمرك الصناعي وأطلقه",mcGo:"ابدأ"});
Object.assign(STR.en,{audKidT:"KIDS GATE",audKid:"Play with Najm",audKidS:"Easy lessons, big fun",audAdT:"ADULTS GATE",audAd:"Full Mission Lab",audAdS:"Every track in depth, with references"});
Object.assign(STR.ar,{audKidT:"بوابة الأطفال",audKid:"العب مع نجم",audAdT:"بوابة الكبار",audAd:"المعمل كاملًا",audKidS:"دروس سهلة ومرح كبير",audAdS:"كل مسار بعمق ومع المراجع"});
Object.assign(STR.en,{stDock:"DOCKING",stTitle:"Mission Lab HQ",stTag:"Learn \u2022 Build \u2022 Explore",stToday:"TODAY'S MISSION",stProg:"Your Progress",stCont:"Continue Learning",stHead:"Labs",stHi:"Hey Explorer! Choose your mission...",stLabs:"labs"});
Object.assign(STR.ar,{stDock:"إرساء",stTitle:"مقر معمل المهام",stTag:"تعلّم \u2022 ابنِ \u2022 استكشف",stToday:"مهمة اليوم",stProg:"تقدّمك",stCont:"تابع التعلّم",stHead:"المعامل",stHi:"أهلًا أيها المستكشف! اختر مهمتك...",stLabs:"معامل"});
const KN={robotics:["Robot Workshop","ورشة الروبوت"],space:["Planet Lab","معمل الكواكب"],ai:["Smart Brain Lab","معمل العقل الذكي"],cubesat:["Mini Satellite Lab","معمل القمر الصغير"],rover:["Rover Garage","مرآب المركبات"],books:["Story Library","مكتبة القصص"],rsense:["Earth Watch Lab","معمل مراقبة الأرض"],astro:["Stargazer Lab","معمل مرصد النجوم"],speng:["Rocket Lab","معمل الصواريخ"],uae:["Emirates Space Lab","معمل الفضاء الإماراتي"],mphys:["Math & Physics Lab","معمل الرياضيات والفيزياء"],wx:["Storm Watch Lab","معمل مراقبة العواصف"],sdata:["Data Detective Lab","معمل محقق البيانات"],kphys:["Number & Force Lab","معمل الأرقام والقوى"]};
const LN={robotics:["Robotics Lab","معمل الروبوتات"],space:["Space & Orbits Lab","معمل الفضاء والمدارات"],ai:["AI Lab","معمل الذكاء الاصطناعي"],cubesat:["CubeSat Lab","معمل الأقمار الصغيرة"],rover:["Rover Lab","معمل المركبات الجوالة"],books:["Library","المكتبة"],rsense:["Remote Sensing Lab","معمل الاستشعار عن بعد"],astro:["Astronomy Lab","معمل علم الفلك"],speng:["Space Engineering Lab","معمل هندسة الفضاء"],uae:["Space in the UAE","الفضاء في الإمارات"],mphys:["Space Math & Physics Lab","معمل رياضيات وفيزياء الفضاء"],gnav:["Navigation & GNSS Lab","معمل الملاحة والـ GNSS"],satml:["Deep Learning for Satellites Lab","معمل التعلم العميق للأقمار الصناعية"],ctrlest:["Control & Estimation Lab","معمل التحكم والتقدير"],orbmech:["Orbital Mechanics Lab","معمل ميكانيكا المدارات"],wx:["Space Weather Lab","معمل طقس الفضاء"],sdata:["Space Data with Python Lab","معمل بيانات الفضاء مع بايثون"],kphys:["Number & Force Lab","معمل الأرقام والقوى"]};

function labName(a,kid){const L=document.documentElement.lang==="ar"||(localStorage.getItem("lab-lang")==="ar")?1:0;return (kid?KN:LN)[a][L]}
function labProg(a){
  const ds=new Set(store.get("lab-done",[]));let ls=$$("#area-"+a+" .lesson");
  const kid=typeof window.kidMode==="function"&&kidMode();
  if(kid)ls=ls.filter(l=>!(l.dataset.level==="a"&&!l.classList.contains("kid")));
  if(!ls.length)return stopDone(a)==="done"?5:0;
  const n=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return Math.round(5*n/ls.length);
}
function hiLine(){var n="";try{n=(JSON.parse(localStorage.getItem("nj-profile"))||{}).name||""}catch(e){}n=n.replace(/[<>&"]/g,"");return n?(L2()?"أهلًا "+n+"! اختر مهمتك...":"Hey "+n+"! Choose your mission..."):t("stHi")}
function L2(){return document.documentElement.lang==="ar"||(localStorage.getItem("lab-lang")==="ar")}
const TIPS={satml:["جرّب المحاكي وراقب كيف تتغير الأرقام.","Move the sliders and watch the numbers change."],ctrlest:["جرّب المحاكي وراقب كيف تتغير الأرقام.","Move the sliders and watch the numbers change."],orbmech:["جرّب المحاكي وراقب كيف تتغير الأرقام.","Move the sliders and watch the numbers change."],gnav:["ارفع انحياز القصورية وراقب كيف يصمد المسار المدموج.","Raise the IMU bias and watch the fused track hold."],sdata:["حرّك عتبة NDVI وراقب أي البكسلات تصبح خضراء.","Move the NDVI threshold and watch which pixels turn green."],mphys:["جرّب إطلاق القمر الصناعي بسرعات مختلفة وراقب أعمدة الطاقة.","Try launching at different speeds and watch the energy bars."],kphys:["اقفز على القمر وعلى المشتري، وقارن الارتفاع!","Jump on the Moon and on Jupiter, and compare the heights!"],robotics:["ابدأ بتوصيل دائرة بسيطة، ثم أضف الكود خطوة خطوة.","Start with a simple circuit, then add code one step at a time."],space:["جرّب المحاكي أولًا، ثم اقرأ الأرقام.","Try the simulator first, then read the numbers."],ai:["شغّل المثال، توقّع الناتج، ثم تحقق من إجابتك.","Run the example, guess the output, then check your answer."],cubesat:["كل اختيار يكلّف كتلة أو طاقة. وازن بينها.","Every choice costs mass or power. Balance them."],rover:["خطّط الحركة أولًا، ثم دع المركبة تتحقق من الأرض.","Plan the move first, then let the rover check the ground."],books:["اختر كتابًا واحدًا وابدأ بفصله الأول.","Pick one book and start with its first chapter."],rsense:["ابدأ بدرس «ما هو الاستشعار عن بعد» ثم جرّب مختبر NDVI.","Start with 'What is remote sensing', then try the NDVI lab."],astro:["ابدأ بدرس «رسم خريطة سماء الليل» ثم جرّب قانون كبلر.","Start with 'Mapping the night sky', then try Kepler's law."],speng:["ابدأ بدرس «ما هندسة الفضاء» ثم جرّب معادلة الصاروخ.","Start with 'What space engineering is', then try the rocket equation."],uae:["ابدأ بالخط الزمني ثم جرّب زمن وصول الإشارة.","Start with the timeline, then try the signal delay."],wx:["جرّب إطلاق العاصفة بسرعات مختلفة، ثم قارن التدريع.","Launch the storm at different speeds, then compare shielding."]};

function labTip(a){try{if(localStorage.getItem("nj-tip-"+a))return;localStorage.setItem("nj-tip-"+a,"1")}catch(e){return}
 if(typeof window.najmToast==="function"&&TIPS[a])setTimeout(function(){najmToast(TIPS[a][0],TIPS[a][1])},1400)}
const ART={
robotics:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8f6ff"/><stop offset="1" stop-color="#1a6bd0"/></linearGradient><radialGradient id="rID" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#9ff3ff"/><stop offset="1" stop-color="#1a6bd0"/></radialGradient></defs><ellipse cx="14" cy="42" rx="11" ry="4" fill="url(#gID)" fill-opacity=".55" stroke="#9ff3ff" stroke-width="1.6"/><rect x="11.5" y="30" width="5" height="11" rx="2.5" fill="url(#gID)" stroke="#bff9ff" stroke-width="1.4"/><path d="M14 31L26 16" stroke="#0b3a82" stroke-width="7" stroke-linecap="round"/><path d="M14 31L26 16" stroke="url(#gID)" stroke-width="5" stroke-linecap="round"/><path d="M13 29.500L25 14.800" stroke="#e6fdff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/><path d="M26 16L38 22" stroke="#0b3a82" stroke-width="6" stroke-linecap="round"/><path d="M26 16L38 22" stroke="url(#gID)" stroke-width="4" stroke-linecap="round"/><circle cx="14" cy="31" r="4" fill="#0b1530" stroke="#56e4ff" stroke-width="1.8"/><circle cx="14" cy="31" r="1.6" fill="url(#rID)"/><circle cx="26" cy="16" r="4" fill="#0b1530" stroke="#56e4ff" stroke-width="1.8"/><circle cx="26" cy="16" r="1.6" fill="url(#rID)"/><path d="M38 22l6-4M38 22l6 6" stroke="#e6fdff" stroke-width="3" stroke-linecap="round"/><path d="M42 8l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="#ffffff" opacity=".9"/>',
space:'<defs><linearGradient id="gID" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2d6ff"/><stop offset="1" stop-color="#4a2fb0"/></linearGradient><radialGradient id="rID" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d9c9ff"/><stop offset=".55" stop-color="#8a62f0"/><stop offset="1" stop-color="#2a1a7a"/></radialGradient></defs><path d="M3 30C8 38 36 30 45 18" stroke="#ac8bff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".55"/><circle cx="24" cy="24" r="12.500" fill="url(#rID)"/><path d="M13.500 20c6-3 15-3 21 0M12.500 27c7 3 16 3 23 0" stroke="#f2ecff" stroke-width="1.4" fill="none" opacity=".55"/><path d="M16 15a12 12 0 0 1 15-3" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".85"/><path d="M3 29c5 6 30 3 41-11" stroke="#d8c8ff" stroke-width="2.6" fill="none" stroke-linecap="round" transform="rotate(0)"/><circle cx="42" cy="9" r="3" fill="#ffd479"/><circle cx="42" cy="9" r="1.200" fill="#fff4cf"/><path d="M6 8l.8 2.200 2.200.8-2.200.8L6 14l-.8-2.200L3 11l2.200-.8z" fill="#fff" opacity=".85"/>',
ai:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd88a"/><stop offset="1" stop-color="#c46b00"/></linearGradient></defs><path d="M17 11V5M24 11V5M31 11V5M17 43v-6M24 43v-6M31 43v-6M11 17H5M11 24H5M11 31H5M43 17h-6M43 24h-6M43 31h-6" stroke="#ffcf6a" stroke-width="2.200" stroke-linecap="round"/><rect x="10" y="10" width="28" height="28" rx="6" fill="#0b1530" stroke="url(#gID)" stroke-width="2.800"/><rect x="14" y="14" width="20" height="20" rx="3.500" fill="url(#gID)" fill-opacity=".28" stroke="#ffe2a8" stroke-width="1.200"/><path d="M14 20h3l2 2M34 28h-3l-2-2" stroke="#ffe2a8" stroke-width="1.200" fill="none" stroke-linecap="round" opacity=".7"/><text x="24" y="29.500" text-anchor="middle" font-size="13" font-weight="800" fill="#fff3d1" font-family="system-ui,sans-serif">AI</text><path d="M13 13h9" stroke="#fff" stroke-width="1.600" stroke-linecap="round" opacity=".7"/>',
cubesat:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5ffe6"/><stop offset="1" stop-color="#139a6c"/></linearGradient><linearGradient id="hID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ef4cc"/><stop offset="1" stop-color="#1b7a62"/></linearGradient><radialGradient id="eID" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#3aa6ff"/><stop offset="1" stop-color="#3aa6ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="24" cy="46" rx="24" ry="10" fill="url(#eID)" opacity=".7"/><rect x="2" y="19" width="12.500" height="9" rx="1.200" fill="#0e3a5c" stroke="#9ff7d6" stroke-width="1.600"/><path d="M6 19v9M10 19v9M2 23.500h12.500" stroke="#5ef0b8" stroke-width=".9" opacity=".8"/><rect x="33.500" y="19" width="12.500" height="9" rx="1.200" fill="#0e3a5c" stroke="#9ff7d6" stroke-width="1.600"/><path d="M38 19v9M42 19v9M33.500 23.500H46" stroke="#5ef0b8" stroke-width=".9" opacity=".8"/><path d="M14.500 23.500h3M30.500 23.500h3" stroke="#9ff7d6" stroke-width="2"/><path d="M17 17l5-4h13l-5 4z" fill="url(#hID)" stroke="#b5ffe6" stroke-width="1.400" stroke-linejoin="round"/><path d="M30 17l5-4v14l-5 4z" fill="#0f6d52" stroke="#b5ffe6" stroke-width="1.400" stroke-linejoin="round"/><rect x="17" y="17" width="13" height="14" rx="1.500" fill="url(#gID)" stroke="#d6fff0" stroke-width="1.600"/><circle cx="23.500" cy="24" r="3" fill="#0b1530" stroke="#fff" stroke-width="1"/><path d="M22 9l1.500-4M23.500 5h3" stroke="#d6fff0" stroke-width="1.400" stroke-linecap="round"/>',
rover:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc2ad"/><stop offset="1" stop-color="#c24620"/></linearGradient></defs><path d="M2 44h44" stroke="#ff7a5c" stroke-width="1.600" stroke-linecap="round" opacity=".5"/><path d="M33 19l4-9" stroke="#ffd9cc" stroke-width="2.200" stroke-linecap="round"/><rect x="33.500" y="6" width="8" height="5" rx="1.500" fill="#0b1530" stroke="#ffb199" stroke-width="1.600"/><circle cx="38.500" cy="8.500" r="1.200" fill="#9ff3ff"/><path d="M8 21l8-3h10l3 3z" fill="#0e3a5c" stroke="#ffb199" stroke-width="1.400" stroke-linejoin="round"/><path d="M12 19.500l2-1M17 19.500l2-1M22 19.500l2-1" stroke="#ff9a7a" stroke-width=".9"/><rect x="8" y="21" width="30" height="11" rx="3.500" fill="url(#gID)" stroke="#ffd9cc" stroke-width="1.800"/><path d="M11 23.500h18" stroke="#fff" stroke-width="1.400" stroke-linecap="round" opacity=".7"/><rect x="26" y="24.500" width="8" height="4.500" rx="1.200" fill="#0b1530" opacity=".7"/><path d="M11 32l-3 6M24 32v5M35 32l3 6" stroke="#ff9a7a" stroke-width="2.200" stroke-linecap="round"/><g fill="#0b1530" stroke="#ffb199" stroke-width="2"><circle cx="7.500" cy="40" r="4.500"/><circle cx="23" cy="40.500" r="4"/><circle cx="39" cy="40" r="4.500"/></g><g fill="#ffb199"><circle cx="7.500" cy="40" r="1.300"/><circle cx="23" cy="40.500" r="1.200"/><circle cx="39" cy="40" r="1.300"/></g>',
books:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efdcff"/><stop offset="1" stop-color="#8a52d6"/></linearGradient></defs><path d="M24 15c-5-4-12-4-18-2v26c6-2 13-2 18 2 5-4 12-4 18-2V13c-6-2-13-2-18 2z" fill="url(#gID)" fill-opacity=".45" stroke="#e1c7ff" stroke-width="2" stroke-linejoin="round"/><path d="M24 15v26" stroke="#f4e6ff" stroke-width="1.800"/><path d="M10 21c3-1 6-1 9 0M10 27c3-1 6-1 9 0M10 33c3-1 6-1 9 0M29 21c3-1 6-1 9 0M29 27c3-1 6-1 9 0M29 33c3-1 6-1 9 0" stroke="#f4e6ff" stroke-width="1.400" stroke-linecap="round" opacity=".85"/><path d="M24 3l1.800 4.200 4.200.4-3.200 2.800 1 4.200-3.800-2.300-3.800 2.300 1-4.200L18 7.600l4.200-.4z" fill="#ffd479" stroke="#fff4cf" stroke-width=".8"/>',
rsense:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8f0e4"/><stop offset="1" stop-color="#0f8a76"/></linearGradient><radialGradient id="eID" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#3aa6ff"/><stop offset="1" stop-color="#3aa6ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="24" cy="47" rx="26" ry="12" fill="url(#eID)" opacity=".8"/><path d="M2 42a26 12 0 0 1 44 0" stroke="#7df0d8" stroke-width="1.8" fill="none" opacity=".8"/><rect x="20" y="14" width="8" height="6" rx="1.200" fill="url(#gID)" stroke="#d6fff0" stroke-width="1.400"/><path d="M20 17h-9m26 0h-9M24 14V8m0 12v4" stroke="#9ff7d6" stroke-width="2" stroke-linecap="round"/><rect x="8" y="15" width="6" height="4" rx=".8" fill="#0e3a5c" stroke="#9ff7d6" stroke-width="1.200"/><rect x="34" y="15" width="6" height="4" rx=".8" fill="#0e3a5c" stroke="#9ff7d6" stroke-width="1.200"/><path d="M24 24L10 38M24 24l14 14" stroke="#7df0d8" stroke-width="1" opacity=".5" stroke-dasharray="3 3"/><circle cx="38" cy="7" r="2" fill="#ffd479"/>',
astro:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c9ff"/><stop offset="1" stop-color="#5b3fb8"/></linearGradient></defs><circle cx="36" cy="10" r="4" fill="#efdcff"/><circle cx="34.5" cy="9" r="1" fill="#c9b8e8"/><path d="M18 34l14-16" stroke="url(#gID)" stroke-width="6" stroke-linecap="round"/><path d="M18 34l14-16" stroke="#f2ecff" stroke-width="1.4" stroke-linecap="round" opacity=".7"/><rect x="28" y="14" width="8" height="7" rx="1.5" transform="rotate(-38 32 17.5)" fill="#0b1530" stroke="#d9c9ff" stroke-width="1.4"/><path d="M18 34l-5 9M18 34l8 8M18 34v10" stroke="#ac8bff" stroke-width="2" stroke-linecap="round"/><path d="M8 8l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="#fff" opacity=".9"/><circle cx="10" cy="20" r="1" fill="#fff" opacity=".7"/>',
speng:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#c24620"/></linearGradient></defs><path d="M24 6 C 31 14 33 26 31.5 34 L 16.5 34 C 15 26 17 14 24 6 Z" fill="url(#gID)" stroke="#ffd9c2" stroke-width="1.5"/><path d="M24 6 C 27 10 28.5 14 29 18 L 19 18 C 19.5 14 21 10 24 6 Z" fill="#ff6e4a"/><circle cx="24" cy="24" r="3" fill="#0b1530" stroke="#ffd9c2" stroke-width="1.3"/><path d="M16.5 34 L 10 44 L 16.5 41 Z M31.5 34 L 38 44 L 31.5 41 Z" fill="#ff6e4a"/><path d="M24 36 C 27 41 27 45 24 48 C 21 45 21 41 24 36 Z" fill="#ffd479" opacity=".9"/><circle cx="40" cy="10" r="1" fill="#fff" opacity=".8"/><circle cx="8" cy="14" r="1.2" fill="#fff" opacity=".7"/>',
mphys:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8f1ff"/><stop offset="1" stop-color="#1a6bd0"/></linearGradient></defs><circle cx="24" cy="46" r="20" fill="url(#gID)"/><path d="M6 36C12 8 36 6 44 28" fill="none" stroke="#ffd479" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="1 5"/><circle cx="25" cy="10" r="3.2" fill="#fff"/><path d="M25 10l8 3" stroke="#ff9d5c" stroke-width="2.2" stroke-linecap="round"/><circle cx="40" cy="8" r="1" fill="#fff" opacity=".8"/>',
sdata:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9f7d6"/><stop offset="1" stop-color="#2e8b52"/></linearGradient></defs><rect x="5" y="9" width="30" height="22" rx="3" fill="#0b1530" stroke="#b9f5cf" stroke-width="1.6"/><path d="M11 25v-5M16 25v-9M21 25v-6M26 25v-12" stroke="#8bd450" stroke-width="2.2" stroke-linecap="round"/><path d="M13 35h16" stroke="#b9f5cf" stroke-width="2" stroke-linecap="round"/><circle cx="39" cy="10" r="4.5" fill="url(#gID)"/><path d="M36 13.5l-7 4.5" stroke="#8bd450" stroke-width="1.3" stroke-dasharray="1 2.5"/>',
 orbmech:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs><circle cx="24" cy="26" r="14" fill="url(#gID)"/><ellipse cx="24" cy="26" rx="21" ry="7" fill="none" stroke="#ffd479" stroke-width="1.6" transform="rotate(-25 24 26)"/><circle cx="40" cy="15" r="2.6" fill="#ffd479"/>',
 ctrlest:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ff7ad9"/></linearGradient></defs><circle cx="24" cy="26" r="14" fill="url(#gID)"/><ellipse cx="24" cy="26" rx="21" ry="7" fill="none" stroke="#ffd479" stroke-width="1.6" transform="rotate(-25 24 26)"/><circle cx="40" cy="15" r="2.6" fill="#ffd479"/>',
 satml:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#7cf0ff"/></linearGradient></defs><circle cx="24" cy="26" r="14" fill="url(#gID)"/><ellipse cx="24" cy="26" rx="21" ry="7" fill="none" stroke="#ffd479" stroke-width="1.6" transform="rotate(-25 24 26)"/><circle cx="40" cy="15" r="2.6" fill="#ffd479"/>',
 gnav:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8f1ff"/><stop offset="1" stop-color="#1a6bd0"/></linearGradient></defs><circle cx="24" cy="27" r="13" fill="url(#gID)"/><ellipse cx="24" cy="27" rx="21" ry="8" fill="none" stroke="#56e4ff" stroke-width="1.6" transform="rotate(-20 24 27)"/><circle cx="41" cy="17" r="2.6" fill="#ffd479"/><path d="M24 5v5M24 44v3M5 27h5M38 27h5" stroke="#8ad0ff" stroke-width="1.8" stroke-linecap="round"/>',
 wx:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2a8"/><stop offset="1" stop-color="#c46b00"/></linearGradient></defs><circle cx="18" cy="24" r="11" fill="url(#gID)"/><circle cx="18" cy="24" r="16" fill="none" stroke="#ff9d5c" stroke-width="2" stroke-dasharray="4 4" opacity=".8"/><path d="M30 10l2-4M34 14l4-3" stroke="#ffd479" stroke-width="2" stroke-linecap="round"/><circle cx="40" cy="38" r="4.5" fill="#1c4d8f"/><ellipse cx="40" cy="38" rx="9" ry="5" fill="none" stroke="#56e4ff" stroke-width="1.2" transform="rotate(-20 40 38)"/>',

kphys:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#f09a1a"/></linearGradient></defs><circle cx="22" cy="26" r="13" fill="url(#gID)"/><ellipse cx="22" cy="26" rx="21" ry="5" fill="none" stroke="#fff" stroke-width="2.4" opacity=".85" transform="rotate(-20 22 26)"/><circle cx="39" cy="10" r="5" fill="#d9774c"/><circle cx="10" cy="42" r="3.4" fill="#cfd3da"/><circle cx="40" cy="40" r="1.2" fill="#fff"/>',
uae:'<defs><linearGradient id="gID" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd0d0"/><stop offset="1" stop-color="#c0313a"/></linearGradient></defs><circle cx="22" cy="26" r="14" fill="url(#gID)" fill-opacity=".5" stroke="#ffd9d9" stroke-width="2"/><path d="M10 26h24M22 12v28" stroke="#ffe9e9" stroke-width="1.6" opacity=".7"/><rect x="30" y="8" width="10" height="6" rx="1.5" fill="#fff"/><path d="M32 14l-3 6M38 14l3 6" stroke="#ffd9d9" stroke-width="1.5"/><circle cx="35" cy="11" r="1.4" fill="#c0313a"/>'};
let _artN=0;function labArt(a){const n=++_artN;return '<svg viewBox="0 0 48 48" aria-hidden="true">'+ART[a].replace(/(gID|hID|rID|eID)/g,m=>m.charAt(0)+'A'+n)+'</svg>'}
window.njLabArt=labArt;window.njLabProg=labProg;window.njLabName=labName;
function hubHTML(kid){
  const rows=["robotics","ai","space","cubesat","rover","books"].concat(kid?["uae","kphys"]:["rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech"]),HC={satml:"#7cf0ff",ctrlest:"#ff7ad9",orbmech:"#ffb347",gnav:"#8ad0ff",sdata:"#8bd450",wx:"#ff9d5c",mphys:"#56e4ff",kphys:"#ffd479",robotics:"#56e4ff",ai:"#ffb23d",space:"#ac8bff",cubesat:"#5ef0b8",rover:"#ff7a5c",books:"#c28bff",rsense:"#3fd0c9",astro:"#ac8bff",speng:"#ff6e4a",uae:"#ff5a5f"};let tot=0,nxt=null;

  const li=rows.map(a=>{const c=HC[a],p=labProg(a),st=stopDone(a);tot+=p;if(!nxt&&p<5)nxt=a;
   return '<li><button type="button" class="st-lab '+st+'" style="--c:'+c+'" data-g="'+a+'" aria-label="'+labName(a,kid)+'"><i class="st-ic" aria-hidden="true">'+labArt(a)+'</i><span class="st-tx"><b>'+labName(a,kid)+'</b><s aria-hidden="true">'+[0,1,2,3,4].map(k=>'<u class="'+(k<p?"on":"")+'">'+ICON("star")+'</u>').join("")+'</s></span><em class="st-go" aria-hidden="true">'+ICON("go")+'</em></button></li>'}).join("");
  return '<div class="st-hub"><div class="st-view"><img src="assets/img/hub-bg.webp" alt="" width="480" height="731" decoding="async"><div class="st-ttl"><b>'+t("stTitle")+'</b><span>'+t("stTag")+'</span></div><div class="st-bub">'+hiLine()+'</div></div><div class="st-head"><span>'+t("stHead")+'</span><span class="st-aud"><button type="button" class="aud-door st-a'+(kid?" on":"")+'" data-aud="kid">'+(L2()?"أطفال":"Kids")+'</button><button type="button" class="aud-door st-a'+(kid?"":" on")+'" data-aud="adult">'+(L2()?"كبار":"Adults")+'</button></span><b>'+ICON("star")+' '+tot+'/'+(rows.length*5)+'</b></div><div class="st-grid"><ul class="st-labs">'+li+'</ul></div><div class="st-prog"><div class="st-ring" style="--p:'+Math.round(100*tot/(rows.length*5))+'"><b>'+Math.round(100*tot/(rows.length*5))+'%</b></div><div class="st-pt"><small>'+t("stProg")+'</small></div><button type="button" class="st-cont" data-g="'+(nxt||'robotics')+'"><span><b>'+t("stCont")+'</b><small>'+labName(nxt||'robotics',kid)+'</small></span><em aria-hidden="true">'+ICON("go")+'</em></button></div></div>';
}
Object.assign(STR.en,{mapPhotos:"Photos",mapTitle:"Najm's Journey",mapStars:"stars",mapStart:"Start here!"});
Object.assign(STR.ar,{mapPhotos:"الصور",mapTitle:"رحلة نجم",mapStars:"نجوم",mapStart:"ابدأ من هنا!"});
const STOPS=[["robotics","robot",13,82],["space","planet",33,57],["ai","chip",51,73],["cubesat","sat",66,40],["rover","rover",82,62],["books","books",88,18],["rsense","sat",48,30],["astro","planet",20,40],["speng","sat",62,88],["uae","planet",34,90]];
function stopDone(a){
  const ds=new Set(store.get("lab-done",[]));
  let ls=$$("#area-"+a+" .lesson");
  if(!ls.length)return store.get(KEY,{})[a]?"done":"";
  const kid=typeof window.kidMode==="function"&&kidMode();
  if(kid)ls=ls.filter(l=>!(l.dataset.level==="a"&&!l.classList.contains("kid")));
  if(!ls.length)return store.get(KEY,{})[a]?"done":"";
  const n=ls.filter(l=>{const k=$(".l-done",l);return k&&ds.has(k.dataset.k)}).length;
  return n>=ls.length?"done":(store.get(KEY,{})[a]?"visited":"");
}
function mapHTML(){
  const states=STOPS.map(g=>stopDone(g[0]));
  const nDone=states.filter(s=>s==="done").length;
  const next=states.findIndex(s=>s!=="done");
  const njm=next<0?STOPS[STOPS.length-1]:STOPS[next];
  return '<div class="gt-map"><div class="gt-map-head"><span>'+ICON("map")+' '+t("mapTitle")+'</span><b>'+ICON("star")+' '+nDone+"/"+STOPS.length+" "+t("mapStars")+"</b></div>"+
   '<div class="gt-map-stage"><svg viewBox="0 0 920 520" aria-hidden="true">'+
   '<defs><linearGradient id="mgsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070d24"/><stop offset="1" stop-color="#111c46"/></linearGradient></defs>'+
   '<rect width="920" height="520" fill="url(#mgsky)" rx="18"/>'+
   [[70,60,2],[180,120,1.6],[260,50,2.2],[420,90,1.5],[560,60,2],[700,110,1.6],[860,60,2.2],[120,220,1.5],[520,180,1.8],[880,300,1.6],[60,340,1.8],[300,470,1.6]].map((s,i)=>'<circle class="mg-tw" style="animation-delay:'+(i*.4)+'s" cx="'+s[0]+'" cy="'+s[1]+'" r="'+s[2]+'" fill="#cfe0ff"/>').join("")+
   '<path d="M120,427 C200,380 240,330 304,296 S420,340 469,380 S560,260 607,208 S700,300 754,322 S800,150 810,94" fill="none" stroke="#ffd479" stroke-width="3" stroke-dasharray="2 14" stroke-linecap="round" opacity=".8"/>'+
   '<circle cx="304" cy="296" r="30" fill="#1c4d8f"/><circle cx="296" cy="288" r="9" fill="#3f9e5f"/><circle cx="312" cy="302" r="6" fill="#3f9e5f"/>'+
   '<circle cx="754" cy="322" r="24" fill="#a4552f"/><circle cx="748" cy="316" r="5" fill="#7c3f27"/>'+
   '<ellipse cx="469" cy="380" rx="26" ry="9" fill="none" stroke="#ac8bff" stroke-width="2" transform="rotate(-20 469 380)"/><circle cx="469" cy="380" r="13" fill="#2c1e5e"/>'+
   '</svg>'+
   STOPS.map((g,i)=>{const[area,emo,x,y]=g,st=states[i];
    return '<button type="button" class="map-stop '+st+(i===next?" next":"")+'" style="left:'+x+'%;top:'+y+'%;--c:'+(GATES.find(z=>z[0]===area)||["","#ffd479"])[1]+'" data-g="'+area+'" aria-label="'+name(area)+'">'+
     '<i class="ph" aria-hidden="true"><img src="assets/img/stop-'+(["robotics","space","ai","cubesat","rover","books"].includes(area)?area:"space")+'.webp" onerror="this.src=\'assets/img/stop-space.webp\'" alt="" width="40" height="40" loading="lazy" decoding="async"></i><span>'+name(area)+'</span>'+(st==="done"?'<b class="map-star" aria-hidden="true">'+ICON("star")+'</b>':st==="visited"?'<b class="map-dot" aria-hidden="true"></b>':"")+'</button>'}).join("")+
   '<span class="map-najm-w'+(njm[3]<40?' flip':'')+'" style="left:'+njm[2]+'%;top:'+njm[3]+'%"><img class="map-najm" src="assets/najm-mascot.svg" alt="">'+
   (next>=0?'<span class="map-hint">'+t("mapStart")+"</span>":"")+"</span></div>"+'<p class="map-credit">'+t("mapPhotos")+': <a href="https://commons.wikimedia.org/wiki/File:Arduino_Uno_006.jpg" target="_blank" rel="noopener">Arduino Uno (oomlout, CC BY-SA 2.0)</a> · <a href="https://commons.wikimedia.org/wiki/File:ISS-56_International_Space_Station_fly-around_(05).jpg" target="_blank" rel="noopener">ISS (NASA/Roscosmos)</a> · <a href="https://commons.wikimedia.org/wiki/File:ISS-29_second_onboard_tests_of_Robonaut_2.jpg" target="_blank" rel="noopener">Robonaut 2 (NASA)</a> · <a href="https://commons.wikimedia.org/wiki/File:ISS-45_Cubesats_deployed_from_the_ISS.jpg" target="_blank" rel="noopener">CubeSats (NASA)</a> · <a href="https://commons.wikimedia.org/wiki/File:PIA16149_MSL_Curiosity_Rover_Self_Portrait_colour_correction.jpg" target="_blank" rel="noopener">Curiosity (NASA/JPL-Caltech/MSSS)</a> · <a href="https://commons.wikimedia.org/wiki/File:Simon_Room_mezzanine_bookshelves.jpg" target="_blank" rel="noopener">Library (MSwierenga, CC0)</a></p>'+"</div>";
}
const RM=matchMedia("(prefers-reduced-motion: reduce)");
const name=a=>a==="books"?t("navBooks"):t("area"+a[0].toUpperCase()+a.slice(1));
const icon=a=>a==="cubesat"?SAT:ic(a);
window.njAreaIcon=icon;
const state=()=>store.get(KEY,{});
function reveal(area,color){
  if(RM.matches)return;
  const r=document.createElement("div");r.className="gt-reveal";r.style.setProperty("--c",color);r.setAttribute("aria-hidden","true");
  r.innerHTML='<span class="gt-door l"></span><span class="gt-door r"></span><span class="gt-mid">'+icon(area)+"<b>"+name(area).toUpperCase()+"</b><span>"+t("stDock")+"</span></span>";
  document.body.appendChild(r);setTimeout(()=>r.remove(),1500);
}
function openGate(btn,area,color){
  const st=state(),first=!st[area];
  if(first){st[area]=Date.now();store.set(KEY,st);
    try{window.__fun&&__fun.add(3);if(Object.keys(st).length===1)__fun.unlock("rocket")}catch(e){}}
  btn.classList.add("gt-open");
  const go=()=>{setArea(area);window.scrollTo({top:0});reveal(area,color)};
  if(RM.matches||btn.classList.contains("opening")){go();return}
  btn.classList.add("opening");
  const lab=$(".gd-seal b",btn);if(lab)lab.textContent=t("gtOpening");
  setTimeout(go,640);
}
function mount(){
  const root=document.getElementById("homeRoot");if(!root||!root.querySelector(".hero"))return;
  const old=root.querySelector(".gt-hangar");if(old)old.remove();
  const st=state();
  const h=document.createElement("section");h.className="gt-hangar";h.setAttribute("aria-label",t("gtTitle"));
  const aud=(typeof window.audMode==="function")?audMode():"adult";
  const audRow='<div class="gt-aud">'+
   '<button type="button" class="aud-door aud-kid'+(aud==="kid"?" chosen":"")+'" style="--c:#ffd479" data-aud="kid">'+
    '<span class="gd-frame"><span class="ga aud-art"><img src="assets/najm-mascot.svg" alt="" loading="lazy"></span><span class="aud-stars" aria-hidden="true"><i></i><i></i><i></i></span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span><span class="gd-lamp"></span></span>'+
    '<span class="gd-id">'+t("audKidT")+'</span><span class="gd-name">'+t("audKid")+'</span><span class="gd-state">'+t("audKidS")+"</span></button>"+
   '<button type="button" class="aud-door aud-adult'+(aud!=="kid"?" chosen":"")+'" style="--c:#56e4ff" data-aud="adult">'+
    '<span class="gd-frame"><span class="ga aud-art aud-blue" aria-hidden="true"></span><span class="aud-scan" aria-hidden="true"></span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span><span class="gd-lamp"></span></span>'+
    '<span class="gd-id">'+t("audAdT")+'</span><span class="gd-name">'+t("audAd")+'</span><span class="gd-state">'+t("audAdS")+"</span></button></div>";
  const kid=typeof window.kidMode==="function"&&kidMode();
  h.innerHTML='<div class="gt-intro"><span>'+t("gtTitle")+'</span><span class="gt-hint">'+t("gtHint")+"</span></div>"+audRow+
   (true?hubHTML(kid):
   '<ul class="gt-doors">'+GATES.map((g,i)=>{
    const[area,c]=g,open=!!st[area];
    return '<li><button type="button" class="gate-door'+(open?" gt-open":"")+'" style="--c:'+c+'" data-g="'+area+'" aria-label="'+t("gtGate")+" "+(i+1)+": "+name(area)+'">'+
     '<span class="gd-frame"><span class="ga">'+icon(area)+'</span><span class="gd-glow"></span><span class="gd-leaf l"></span><span class="gd-leaf r"></span>'+
     '<span class="gd-seal">'+(open?"✓":ICON("lock"))+"<b>"+(open?t("gtEnter"):t("gtOpen"))+'</b></span><span class="gd-lamp"></span></span>'+
     '<span class="gd-id">'+t("gtGate")+" "+String(i+1).padStart(2,"0")+'</span><span class="gd-name">'+name(area)+'</span>'+
     '<span class="gd-state">'+(open?t("gtEnter"):t("gtTap"))+"</span></button></li>"}).join("")+"</ul>")+
   '<button type="button" class="gt-mission" id="njMissionBtn"><i aria-hidden="true">'+ICON("sat")+'</i><span><small>'+t("stToday")+'</small>'+t("mcEntry")+'</span><b>'+t("mcGo")+"</b></button>";
  root.insertBefore(h,root.firstChild);
  $("#njMissionBtn",h).addEventListener("click",()=>{try{window.njMission&&window.njMission()}catch(e){}});
  $$(".map-stop,.st-lab,.st-cont",h).forEach(btn=>btn.addEventListener("click",()=>{
    const st=state();
    if(!st[btn.dataset.g]){st[btn.dataset.g]=Date.now();store.set(KEY,st);try{window.__fun&&__fun.add(3)}catch(e){}}
    setArea(btn.dataset.g);window.scrollTo({top:0});reveal(btn.dataset.g,btn.style.getPropertyValue("--c")||"#ffd479");labTip(btn.dataset.g);
  }));
  $$(".aud-door",h).forEach(btn=>btn.addEventListener("click",()=>{try{window.setAudience&&setAudience(btn.dataset.aud)}catch(e){}}));
  $$(".gate-door",h).forEach(btn=>btn.addEventListener("click",()=>{const g=GATES.find(x=>x[0]===btn.dataset.g);openGate(btn,g[0],g[1])}));
  /* kid moment: Najm celebrates a newly earned journey star (MSA) */
  if(kid){
   const nd=STOPS.filter(g=>stopDone(g[0])).length;
   let prev=-1;try{prev=parseInt(localStorage.getItem("nj-map-stars")||"-1",10)}catch(e){}
   if(prev>=0&&nd>prev&&typeof window.najmToast==="function"){
    if(nd>=STOPS.length)najmToast("مذهل! أكملت كل المسارات! أنت بطل الفضاء!","Amazing! You finished every track! You are a space hero!");
    else najmToast("رائع! نجمة جديدة في رحلتك! تبقّى "+(STOPS.length-nd)+"!","A new star on your journey! "+(STOPS.length-nd)+" to go!");
   }
   try{localStorage.setItem("nj-map-stars",String(nd))}catch(e){}
  }
}
/* visiting a track any other way (nav, search) also opens its gate; hub
   rebuilds the home DOM on every return, so re-mount the hangar there */
window.addEventListener("areachange",()=>{
  if(typeof curArea==="undefined")return;
  if(curArea==="home"){setTimeout(mount,0);return}
  const st=state();if(st[curArea])return;st[curArea]=Date.now();store.set(KEY,st);
});
try{(window.EXT_RENDER=window.EXT_RENDER||[]).push(mount)}catch(e){}
})();
