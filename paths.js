/* Learning paths: pick a goal, get an ordered list of courses with progress and a Continue button.
   Progress is counted from the lesson check marks already stored on this device (lab-done). Nothing leaves the device. */
(function(){
"use strict";
var D=document,KEY="nj-path";
function ar(){try{return localStorage.getItem("lab-lang")==="ar"}catch(e){return false}}
function kid(){try{return localStorage.getItem("nj-aud")==="kid"}catch(e){return false}}
function T(e,a){return ar()?a:e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var NAMES={robotics:["Robotics","الروبوتات"],space:["Orbits & Space","المدارات والفضاء"],ai:["AI in Python","الذكاء الاصطناعي ببايثون"],cubesat:["CubeSat Design","تصميم الكيوبسات"],rover:["Planetary Rovers","المركبات الجوالة"],rsense:["Remote Sensing","الاستشعار عن بعد"],astro:["Astronomy","علم الفلك"],speng:["Space Engineering","هندسة الفضاء"],uae:["Space in the UAE","الفضاء في الإمارات"],mphys:["Space Math & Physics","رياضيات وفيزياء الفضاء"],wx:["Space Weather","طقس الفضاء"],sdata:["Space Data with Python","بيانات الفضاء ببايثون"],gnav:["Navigation & GNSS","الملاحة و GNSS"],satml:["Deep Learning for Satellites","التعلم العميق للأقمار الصناعية"],ctrlest:["Control & Estimation","التحكم والتقدير"],orbmech:["Orbital Mechanics","ميكانيكا المدارات"],kphys:["Number & Force Lab","معمل الأرقام والقوى"]};
var KIDN={robotics:["Robot Builders","بناة الروبوتات"],space:["Space Explorers","مستكشفو الفضاء"],ai:["Smart Machines","الآلات الذكية"],cubesat:["Tiny Satellites","الأقمار الصغيرة"],rover:["Moon and Mars Rovers","مركبات القمر والمريخ"],rsense:["Eyes in the Sky","عيون في السماء"],astro:["Stars and Planets","النجوم والكواكب"],speng:["Build a Spaceship","ابنِ سفينة فضاء"],kphys:["Number & Force Lab","معمل الأرقام والقوى"]};
var PATHS=[
 {id:"maker",ic:"🤖",en:"Robot maker",ar:"صانع الروبوتات",de:"Build and program robots, then send one to another planet.",da:"ابنِ روبوتات وبرمجها، ثم أرسل أحدها إلى كوكب آخر.",steps:["robotics","ai","rover"],kids:true,w:"6 weeks",wa:"6 أسابيع"},
 {id:"engineer",ic:"🚀",en:"Space engineer",ar:"مهندس فضاء",de:"Orbits first, then design a CubeSat, then the whole mission and its navigation.",da:"المدارات أولًا، ثم تصميم كيوبسات، ثم المهمة كلها وملاحتها.",steps:["space","cubesat","speng","gnav"],w:"10 weeks",wa:"10 أسابيع"},
 {id:"observer",ic:"🌍",en:"Earth observer",ar:"راصد الأرض",de:"Read satellite images, learn Python for data, and track space weather.",da:"اقرأ صور الأقمار، وتعلّم بايثون للبيانات، وتتبّع طقس الفضاء.",steps:["rsense","sdata","wx"],w:"6 weeks",wa:"6 أسابيع"},
 {id:"uae",ic:"🇦🇪",en:"UAE space story",ar:"قصة الفضاء الإماراتية",de:"From the first Emirati satellite to the Moon, with the orbits and astronomy behind it.",da:"من أول قمر إماراتي إلى القمر، مع المدارات وعلم الفلك خلفه.",steps:["uae","space","astro"],w:"5 weeks",wa:"5 أسابيع"},
 {id:"ai",ic:"🧠",en:"AI and data",ar:"الذكاء الاصطناعي والبيانات",de:"Python and machine learning, then use them on real space data.",da:"بايثون وتعلّم الآلة، ثم طبّقهما على بيانات فضاء حقيقية.",steps:["ai","sdata","rsense"],w:"8 weeks",wa:"8 أسابيع"},
 {id:"advanced",ic:"🎓",en:"Advanced engineer",ar:"مهندس متقدم",de:"University-level tracks for adults: orbits, control and estimation, and machine learning for satellites.",da:"مسارات بمستوى جامعي للكبار: المدارات والتحكم والتقدير وتعلم الآلة للأقمار الصناعية.",steps:["orbmech","ctrlest","satml"],w:"12 weeks",wa:"12 أسبوعًا"},
 {id:"physics",ic:"📐",en:"Math and physics base",ar:"أساس الرياضيات والفيزياء",de:"The maths and physics that every space course quietly uses.",da:"الرياضيات والفيزياء التي تعتمد عليها كل دورات الفضاء.",steps:["mphys","space","speng"],w:"8 weeks",wa:"8 أسابيع"},
 {id:"kexp",ic:"🧑‍🚀",en:"Little astronaut",ar:"رائد الفضاء الصغير",de:"Numbers and forces first, then planets and stars, then orbits.",da:"الأرقام والقوى أولًا، ثم الكواكب والنجوم، ثم المدارات.",steps:["kphys","astro","space"],kids:true,k:1,w:"4 weeks",wa:"4 أسابيع"},
 {id:"kbuild",ic:"🛠️",en:"Young builder",ar:"البنّاء الصغير",de:"Build robots, roll a rover over the Moon, then make a tiny satellite.",da:"ابنِ روبوتات، وسيّر مركبة على القمر، ثم اصنع قمرًا صغيرًا.",steps:["robotics","rover","cubesat"],kids:true,k:1,w:"5 weeks",wa:"5 أسابيع"},
 {id:"kdata",ic:"🔭",en:"Sky detective",ar:"محقق السماء",de:"Spot the Earth from space and learn how smart machines find clues.",da:"راقب الأرض من الفضاء وتعلّم كيف تجد الآلات الذكية الأدلة.",steps:["rsense","ai"],kids:true,k:1,w:"3 weeks",wa:"3 أسابيع"}
];
var KIDS_OK=["robotics","space","ai","cubesat","rover","rsense","astro","speng","kphys"];
function nm(a,kd){var n=(kd&&KIDN[a])||NAMES[a];return ar()?n[1]:n[0]}
function doneSet(){try{return new Set(JSON.parse(localStorage.getItem("lab-done")||"[]"))}catch(e){return new Set()}}
function prog(a){var area=D.getElementById("area-"+a),ls=area?area.querySelectorAll(".lesson"):[],ds=doneSet(),n=0,d=0;
 for(var i=0;i<ls.length;i++){var b=ls[i].querySelector(".l-done");if(!b)continue;n++;if(ds.has(b.dataset.k))d++}
 return{done:d,total:n}}
function list(){var kd=kid();return PATHS.filter(function(p){return kd?p.kids:!p.k})}
function chosen(){try{return localStorage.getItem(KEY)||""}catch(e){return""}}
function pathStat(p){var kd=kid(),steps=p.steps.map(function(a){var s=prog(a);return{a:a,done:s.done,total:s.total,ok:s.total>0&&s.done>=s.total}});
 var d=0,t=0;steps.forEach(function(s){d+=s.done;t+=s.total});var next=steps.filter(function(s){return!s.ok})[0];
 return{steps:steps,done:d,total:t,pct:t?Math.round(100*d/t):0,next:next,complete:t>0&&!next}}
function card(p,open){
 var kd=kid(),st=pathStat(p),on=chosen()===p.id;
 var steps=st.steps.map(function(s,i){var pc=s.total?Math.round(100*s.done/s.total):0;
  return '<li class="pt-step'+(s.ok?' ok':'')+(st.next&&st.next.a===s.a?' now':'')+'"><span class="pt-n">'+(s.ok?'✓':(i+1))+'</span><a href="#'+s.a+'" data-go="'+s.a+'"><b>'+esc(nm(s.a,kd))+'</b><small><bdi dir="ltr">'+s.done+'/'+s.total+'</bdi> '+esc(T("lessons","دروس"))+'</small></a><i class="pt-bar" aria-hidden="true"><s style="width:'+pc+'%"></s></i></li>'}).join("");
 var btn=st.complete?'<span class="pt-done">🎓 '+esc(T("Path complete! Badge earned. Get your certificates in each course.","أنهيت المسار! كسبت شارته. احصل على شهاداتك داخل كل دورة."))+'</span>':
  '<button type="button" class="primary pt-go" data-go="'+(st.next?st.next.a:p.steps[0])+'" data-pick="'+p.id+'">'+esc(st.done?T("Continue: ","تابع: "):T("Start: ","ابدأ: "))+esc(nm(st.next?st.next.a:p.steps[0],kd))+'</button>';
 return '<article class="pt-card'+(on?' mine':'')+'" style="--c:'+(on?'#ffd479':'#56e4ff')+'"><button type="button" class="pt-top" data-open="'+p.id+'" aria-expanded="'+(!!open)+'"><i class="pt-ic" aria-hidden="true">'+p.ic+'</i><span><b>'+esc(ar()?p.ar:p.en)+(on?' <em>'+esc(T("my path","مساري"))+'</em>':'')+'</b><small>'+esc(ar()?p.da:p.de)+'</small></span><span class="pt-pct"><bdi dir="ltr">'+st.pct+'%</bdi></span></button>'+
  '<div class="pt-body"'+(open?'':' hidden')+'><p class="pt-meta">'+esc(T(p.steps.length+" courses · about "+p.w,p.steps.length+" دورات · نحو "+p.wa))+'</p><ol class="pt-steps">'+steps+'</ol>'+btn+'</div></article>';
}
var openId="";
function html(){
 var kd=kid(),ls=list(),mine=chosen();
 if(!openId||!ls.some(function(p){return p.id===openId}))openId=(ls.filter(function(p){return p.id===mine})[0]||{}).id||"";
 return '<div class="pt-h"><h2>🧭 '+esc(kd?T("Where should I start?","من أين أبدأ؟"):T("Start here: pick your path","ابدأ من هنا: اختر مسارك"))+'</h2><button type="button" class="pt-find" data-find="1">🎯 '+esc(T("Find my path (1 minute)","اعثر على مساري (دقيقة)"))+'</button></div>'+
  '<p class="hint">'+esc(kd?T("Pick a goal. We will show which course to do first, second and third.","اختر هدفًا. سنريك أي دورة تبدأ بها ثم التي بعدها."):T("Pick a goal and follow the courses in order. Your progress counts from the lessons you tick as done.","اختر هدفًا وتابع الدورات بالترتيب. يُحسب تقدمك من الدروس التي تعلّمها كمكتملة."))+'</p>'+
  '<div class="pt-grid">'+ls.map(function(p){return card(p,p.id===openId)}).join("")+'</div>';
}
function mount(){
 var hr=D.getElementById("homeRoot");if(!hr||!hr.querySelector(".hero"))return;
 var p=D.getElementById("pathsHome");
 if(!p){p=D.createElement("section");p.id="pathsHome";p.className="panel paths-home";var a=D.getElementById("funHome")||hr.querySelector(".hero");a.insertAdjacentElement("afterend",p);
  p.addEventListener("click",function(e){
   if(e.target.closest("[data-find]")){if(window.njPlace)njPlace.open();return}
   var o=e.target.closest("[data-open]");if(o){var id=o.dataset.open;openId=openId===id?"":id;paint();return}
   var g=e.target.closest("[data-pick]");if(g){try{localStorage.setItem(KEY,g.dataset.pick)}catch(x){}}
   var go=e.target.closest("[data-go]");if(go){e.preventDefault();location.hash="#"+go.dataset.go;setTimeout(function(){var t=D.getElementById("area-"+go.dataset.go);if(t&&t.scrollIntoView)window.scrollTo({top:0,behavior:"smooth"})},60)}});
 }
 paint();
}
var BADGE={maker:"pt-maker",engineer:"pt-engineer",observer:"pt-observer",uae:"pt-uae",ai:"pt-ai",physics:"pt-physics",kexp:"pt-kexp",kbuild:"pt-kbuild",kdata:"pt-kdata"};
function award(){var F=window.__fun;if(!F||!F.unlock)return;var have=F.state().badges||{};
 PATHS.forEach(function(p){var id=BADGE[p.id];if(id&&!have[id]&&pathStat(p).complete)F.unlock(id)})}
function paint(){award();var p=D.getElementById("pathsHome");if(p){p.dir=ar()?"rtl":"ltr";p.innerHTML=html()}}
(window.EXT_RENDER=window.EXT_RENDER||[]).push(function(){setTimeout(mount,40)});
D.addEventListener("DOMContentLoaded",function(){setTimeout(mount,150)});
var hr0=D.getElementById("homeRoot");if(hr0)new MutationObserver(function(){if(hr0.querySelector(".hero")&&!D.getElementById("pathsHome"))setTimeout(mount,40)}).observe(hr0,{childList:true});
var _k="";function key(){return(ar()?"a":"e")+(kid()?"k":"d")}
function chk(){var k=key();if(k!==_k){_k=k;paint()}}
new MutationObserver(function(){setTimeout(chk,50)}).observe(D.documentElement,{attributes:true,attributeFilter:["lang","dir"]});
D.addEventListener("click",function(e){setTimeout(chk,80);if(e.target.closest&&e.target.closest(".l-done"))setTimeout(paint,80)});
function info(id){for(var i=0;i<PATHS.length;i++)if(PATHS[i].id===id){var x=PATHS[i];return{id:x.id,ic:x.ic,name:ar()?x.ar:x.en,desc:ar()?x.da:x.de,steps:x.steps.map(function(a){return{a:a,name:nm(a,kid())}})}}return null}
function pick(id){try{localStorage.setItem(KEY,id)}catch(e){}openId=id;paint()}
window.njPaths={paint:paint,prog:prog,info:info,pick:pick,chosen:chosen};
})();
