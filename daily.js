"use strict";
/* Daily space challenge: one kid-friendly question a day (EN + AR), its own streak, XP via the FUN layer. Offline, no data leaves the device. */
(function(){
const LS="nj-daily";
const $=(s,r)=>(r||document).querySelector(s);
const isAr=()=>typeof LANG!=="undefined"&&LANG==="ar";
const T=(e,a)=>isAr()?a:e;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* [question en, question ar, [opts en], [opts ar], correct index, fact en, fact ar] */
const Q=[
["Which planet is known as the Red Planet?","أي كوكب يُعرف بالكوكب الأحمر؟",["Mars","Venus","Jupiter"],["المريخ","الزهرة","المشتري"],0,"Mars looks red because its dust is full of iron rust.","المريخ يبدو أحمر لأن غباره مليء بصدأ الحديد."],
["What do we call a star and all the planets that circle it?","ماذا نسمي النجم وكل الكواكب التي تدور حوله؟",["A galaxy","A solar system","A comet"],["مجرة","نظام شمسي","مذنّب"],1,"Our solar system has the Sun and eight planets.","نظامنا الشمسي فيه الشمس وثمانية كواكب."],
["Which is the biggest planet in our solar system?","ما أكبر كوكب في نظامنا الشمسي؟",["Earth","Saturn","Jupiter"],["الأرض","زحل","المشتري"],2,"More than 1,300 Earths could fit inside Jupiter.","يتّسع المشتري لأكثر من 1300 كرة أرضية."],
["What force keeps the Moon going around the Earth?","ما القوة التي تُبقي القمر يدور حول الأرض؟",["Gravity","Wind","Magnetism of the Sun"],["الجاذبية","الرياح","مغناطيسية الشمس"],0,"Gravity pulls the Moon, and its sideways speed keeps it circling instead of falling.","الجاذبية تشدّ القمر، وسرعته الجانبية تجعله يدور بدل أن يسقط."],
["What is the name of the UAE's Mars probe?","ما اسم مسبار الإمارات إلى المريخ؟",["Hope (Al Amal)","Rashid","Falcon"],["الأمل","راشد","الصقر"],0,"The Hope probe reached Mars orbit in February 2021.","وصل مسبار الأمل إلى مدار المريخ في فبراير 2021."],
["Who was the first UAE astronaut to fly to space?","من أول رائد فضاء إماراتي سافر إلى الفضاء؟",["Hazza Al Mansouri","Sultan Al Neyadi","Nora Al Matrooshi"],["هزاع المنصوري","سلطان النيادي","نورا المطروشي"],0,"Hazza Al Mansouri flew to the space station in September 2019.","سافر هزاع المنصوري إلى محطة الفضاء في سبتمبر 2019."],
["How many planets are in our solar system?","كم عدد كواكب نظامنا الشمسي؟",["Seven","Eight","Nine"],["سبعة","ثمانية","تسعة"],1,"The eight planets are Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.","الكواكب الثمانية: عطارد والزهرة والأرض والمريخ والمشتري وزحل وأورانوس ونبتون."],
["What is a satellite?","ما هو القمر الصناعي؟",["A kind of star","An object that orbits a planet","A space rock that burns up"],["نوع من النجوم","جسم يدور حول كوكب","صخرة فضائية تحترق"],1,"Satellites help with phones, maps, weather and TV.","الأقمار الصناعية تساعد في الهاتف والخرائط والطقس والتلفاز."],
["Which planet has the famous rings you can see in photos?","أي كوكب له الحلقات المشهورة في الصور؟",["Saturn","Mercury","Mars"],["زحل","عطارد","المريخ"],0,"Saturn's rings are made of ice and rock pieces.","حلقات زحل مصنوعة من قطع الجليد والصخور."],
["What is the closest star to Earth?","ما أقرب نجم إلى الأرض؟",["Polaris","The Sun","Sirius"],["النجم القطبي","الشمس","الشعرى"],1,"The Sun is a star. Its light takes about 8 minutes to reach us.","الشمس نجم، وضوؤها يصلنا خلال نحو 8 دقائق."],
["What does a rover do?","ماذا تفعل المركبة الجوّالة (الروفر)؟",["Drives around another world and explores","Flies around a star","Makes rockets"],["تتجوّل في عالم آخر وتستكشفه","تطير حول نجم","تصنع الصواريخ"],0,"Rovers like Perseverance drive on Mars and study its rocks.","مركبات مثل برسيفيرنس تتجوّل على المريخ وتدرس صخوره."],
["Why do astronauts float inside the space station?","لماذا يطفو روّاد الفضاء داخل المحطة؟",["There is no gravity at all up there","They are in free fall around the Earth","The station is very light"],["لا توجد جاذبية هناك أبدًا","هم في سقوط حر حول الأرض","المحطة خفيفة جدًا"],1,"The station and the crew keep falling around the Earth together, so they feel weightless.","المحطة والطاقم يسقطون معًا حول الأرض فيشعرون بانعدام الوزن."],
["What is the Moon?","ما هو القمر؟",["Earth's natural satellite","A small star","A planet"],["تابع طبيعي للأرض","نجم صغير","كوكب"],0,"The Moon is about one quarter the width of Earth.","عرض القمر نحو ربع عرض الأرض."],
["What is a CubeSat?","ما هو الكيوبسات؟",["A tiny box-shaped satellite","A square planet","A telescope on Earth"],["قمر صناعي صغير على شكل مكعب","كوكب مربع","تلسكوب على الأرض"],0,"A basic CubeSat is a 10 cm cube, small enough to hold in your hands.","الكيوبسات الأساسي مكعب طوله 10 سم، تحمله بيديك."],
["What do we call a path an object takes around a planet or star?","ماذا نسمي المسار الذي يسلكه جسم حول كوكب أو نجم؟",["An orbit","A tunnel","A runway"],["مدار","نفق","مدرج"],0,"Planets, moons and satellites all move in orbits.","الكواكب والأقمار والأقمار الصناعية كلها تتحرك في مدارات."],
["Which planet is the hottest in our solar system?","أي كوكب هو الأسخن في نظامنا الشمسي؟",["Mercury","Venus","Mars"],["عطارد","الزهرة","المريخ"],1,"Venus traps heat with thick clouds, so it is hotter than Mercury.","الزهرة تحبس الحرارة بغيوم سميكة، فهي أسخن من عطارد."],
["What do rockets burn so they can push upward?","ماذا يحرق الصاروخ ليندفع إلى الأعلى؟",["Fuel and oxidizer","Only air","Sunlight"],["وقودًا ومؤكسِدًا","هواءً فقط","ضوء الشمس"],0,"In space there is no air, so rockets carry their own oxidizer too.","لا يوجد هواء في الفضاء، لذلك يحمل الصاروخ المؤكسِد معه."],
["What is GPS used for?","فيمَ يُستخدم نظام تحديد المواقع GPS ؟",["Finding where you are on Earth","Making rain","Measuring stars"],["معرفة مكانك على الأرض","صنع المطر","قياس النجوم"],0,"GPS works by timing signals from satellites orbiting high above.","يعمل GPS بقياس زمن وصول إشارات من أقمار تدور عاليًا."],
["How long does the Earth take to go around the Sun once?","كم تستغرق الأرض لتدور حول الشمس دورة كاملة؟",["One day","One month","One year"],["يومًا","شهرًا","سنة"],2,"One trip around the Sun is what we call a year.","الدورة الواحدة حول الشمس هي ما نسميه سنة."],
["What makes day and night on Earth?","ما الذي يصنع الليل والنهار على الأرض؟",["The Earth spinning","The Moon blocking the Sun","The Sun moving around us"],["دوران الأرض حول نفسها","القمر يحجب الشمس","الشمس تدور حولنا"],0,"The Earth spins once about every 24 hours.","تدور الأرض حول نفسها مرة كل 24 ساعة تقريبًا."],
["Which of these is a robot's 'brain'?","أيّ مما يلي هو «عقل» الروبوت؟",["A microcontroller","A wheel","A battery cable"],["متحكّم دقيق","عجلة","سلك البطارية"],0,"Boards like the Arduino are tiny computers that run a robot's program.","لوحات مثل أردوينو حواسيب صغيرة تشغّل برنامج الروبوت."],
["What is a galaxy?","ما هي المجرة؟",["A huge group of stars, gas and dust","A very big planet","A kind of comet"],["مجموعة ضخمة من النجوم والغاز والغبار","كوكب كبير جدًا","نوع من المذنبات"],0,"We live in the Milky Way galaxy.","نحن نعيش في مجرة درب التبانة."],
["What is the Moon's surface covered with?","بماذا يغطّى سطح القمر؟",["Dust and craters","Water and clouds","Green forests"],["غبار وفوهات","ماء وغيوم","غابات خضراء"],0,"Craters on the Moon come from space rocks that crashed into it long ago.","فوهات القمر جاءت من صخور فضائية اصطدمت به قبل زمن طويل."],
["Which planet is the farthest from the Sun?","أي كوكب هو الأبعد عن الشمس؟",["Saturn","Neptune","Mars"],["زحل","نبتون","المريخ"],1,"Neptune takes about 165 Earth years to go around the Sun.","يحتاج نبتون نحو 165 سنة أرضية ليدور حول الشمس."],
["What is a comet mostly made of?","مما يتكوّن المذنّب في الغالب؟",["Ice, dust and rock","Solid gold","Hot gas only"],["جليد وغبار وصخر","ذهب خالص","غاز ساخن فقط"],0,"When a comet nears the Sun, its ice warms up and forms a glowing tail.","عندما يقترب المذنب من الشمس يسخن جليده ويكوّن ذيلًا لامعًا."],
["What does 'AI' stand for?","ماذا يعني اختصار AI ؟",["Artificial Intelligence","Air Instrument","Auto Internet"],["الذكاء الاصطناعي","أداة هوائية","إنترنت آلي"],0,"AI is software that learns patterns from examples.","الذكاء الاصطناعي برنامج يتعلّم الأنماط من الأمثلة."],
["Why can't we hear sounds in space?","لماذا لا نسمع الأصوات في الفضاء؟",["There is almost no air to carry sound","Space is too bright","Sound is too slow"],["لا يوجد هواء تقريبًا لينقل الصوت","الفضاء ساطع جدًا","الصوت بطيء جدًا"],0,"Sound needs air or another material to travel through.","الصوت يحتاج إلى هواء أو مادة ينتقل عبرها."],
["What is the name of the force that pulls things toward the ground?","ما اسم القوة التي تشدّ الأشياء نحو الأرض؟",["Gravity","Friction","Light"],["الجاذبية","الاحتكاك","الضوء"],0,"Gravity is why a ball you drop falls down.","الجاذبية هي سبب سقوط الكرة التي تتركها."],
["Which layer of air do we live in?","في أي طبقة من الغلاف الجوي نعيش؟",["The troposphere","The thermosphere","The exosphere"],["التروبوسفير","الثرموسفير","الإكسوسفير"],0,"Almost all weather happens in the troposphere, the lowest layer.","كل الطقس تقريبًا يحدث في التروبوسفير، أدنى طبقة."],
["What is the Sun?","ما هي الشمس؟",["A star","A planet","A moon"],["نجم","كوكب","قمر"],0,"The Sun is a huge ball of hot glowing gas.","الشمس كرة ضخمة من الغاز الساخن المتوهّج."],
["Which of these helps a spacecraft turn in space?","أي مما يلي يساعد المركبة على الدوران في الفضاء؟",["Small thrusters","Rudders","Propellers"],["دافعات صغيرة","دفّة","مراوح"],0,"There is no air to push on, so spacecraft use tiny thrusters or spinning wheels.","لا يوجد هواء للدفع عليه، فتستخدم المركبات دافعات صغيرة أو عجلات دوّارة."],
["What is an astronaut's special clothing called?","ماذا يُسمّى لباس رائد الفضاء الخاص؟",["A spacesuit","A lab coat","A flight jacket"],["بدلة فضاء","معطف مختبر","سترة طيران"],0,"A spacesuit gives air, warmth and protection outside the station.","بدلة الفضاء توفّر الهواء والدفء والحماية خارج المحطة."],
["Which planet spins on its side, like a rolling ball?","أي كوكب يدور على جانبه كالكرة المتدحرجة؟",["Uranus","Earth","Mercury"],["أورانوس","الأرض","عطارد"],0,"Uranus is tilted by about 98 degrees.","يميل أورانوس بنحو 98 درجة."],
["What is the first thing a rocket must do to reach orbit?","ما أول ما يجب أن يفعله الصاروخ ليصل إلى المدار؟",["Go up and then sideways very fast","Just go straight up","Wait for the Moon"],["يصعد ثم ينطلق جانبيًا بسرعة كبيرة","يصعد عموديًا فقط","ينتظر القمر"],0,"Staying in orbit takes sideways speed of about 28,000 km/h.","البقاء في المدار يحتاج سرعة جانبية نحو 28000 كم/س."]
];
function key(d){d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dayNum(){const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)}
function ago(n){const d=new Date();d.setDate(d.getDate()-n);return key(d)}
function load(){try{return Object.assign({last:"",streak:0,best:0,total:0,right:0,today:null},JSON.parse(localStorage.getItem(LS))||{})}catch(e){return{last:"",streak:0,best:0,total:0,right:0,today:null}}}
let S=load();
function save(){try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}
const streakNow=()=>S.last===key()||S.last===ago(1)?S.streak:0;
const doneToday=()=>S.today&&S.today.d===key();
function todayQ(){return Q[dayNum()%Q.length]}
/* deterministic per-day option order so the right answer is not always first */
function order(q){const n=q[2].length,sh=dayNum()%n,o=[];for(let i=0;i<n;i++)o.push((i+sh)%n);return o}

function css(){
  if($("#njDailyCss"))return;
  const s=document.createElement("style");s.id="njDailyCss";
  s.textContent=".nd-card{margin:12px 0;padding:16px;border-radius:18px;border:1px solid #56e4ff55;background:linear-gradient(135deg,#0a1534,#1b1450);color:#eaf0ff}"+
  ".nd-top{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}.nd-k{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#56e4ff;font-weight:700;margin:0}"+
  ".nd-streak{background:#ffd47922;border:1px solid #ffd47966;color:#ffd479;border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px;white-space:nowrap}"+
  ".nd-q{font-size:18px;font-weight:700;line-height:1.45;margin:6px 0 12px}.nd-opts{display:grid;gap:8px}"+
  ".nd-opt{all:unset;box-sizing:border-box;cursor:pointer;padding:12px 14px;border-radius:12px;border:1px solid #ac8bff66;background:#ffffff0f;color:#eaf0ff;font-size:16px;text-align:start;min-height:44px}"+
  ".nd-opt:hover,.nd-opt:focus-visible{border-color:#56e4ff;background:#56e4ff1a;outline:2px solid #56e4ff55}"+
  ".nd-opt.ok{border-color:#3ddc97;background:#3ddc9730}.nd-opt.no{border-color:#ff6b81;background:#ff6b8130}.nd-opt[disabled]{cursor:default}"+
  ".nd-fact{margin:12px 0 0;padding:10px 12px;border-radius:12px;background:#ffffff12;font-size:15px;line-height:1.5}.nd-sub{margin:8px 0 0;font-size:14px;color:#b8c4ea}"+
  ".nd-done{margin:0 0 4px;font-weight:700;font-size:17px}.nd-dots{display:flex;gap:6px;margin-top:10px}.nd-dots i{width:22px;height:22px;border-radius:50%;background:#ffffff1c;display:grid;place-items:center;font-style:normal;font-size:12px}.nd-dots i.on{background:#ffd479;color:#2a1a00}";
  document.head.appendChild(s);
}
function dots(){let h="";for(let n=6;n>=0;n--){const on=n===0?(doneToday()):S.days&&S.days.includes(ago(n));h+='<i class="'+(on?"on":"")+'" aria-hidden="true">'+(on?"★":"")+'</i>'}return '<div class="nd-dots" aria-hidden="true">'+h+'</div>'}
function html(){
  const q=todayQ(),ar=isAr(),opts=order(q),st=streakNow();
  const head='<div class="nd-top"><p class="nd-k">'+esc(T("Daily space challenge","تحدّي الفضاء اليومي"))+'</p><span class="nd-streak" role="status">🔥 '+st+' '+esc(T(st===1?"day":"days",st===1?"يوم":st===2?"يومان":st<=10?"أيام":"يومًا"))+'</span></div>';
  if(doneToday()){
    const t=S.today,ok=t.ok;
    return head+'<p class="nd-done">'+esc(ok?T("Correct! Nice work, astronaut.","صح! أحسنت يا رائد الفضاء."):T("Good try! You learned something new.","محاولة جميلة! تعلّمت شيئًا جديدًا."))+'</p>'+
      '<p class="nd-q">'+esc(ar?q[1]:q[0])+'</p><p class="nd-fact">💡 '+esc(ar?q[6]:q[5])+'</p>'+
      '<p class="nd-sub">'+esc(T("Come back tomorrow for a new question and keep your streak alive. Best streak: ","ارجع غدًا لسؤال جديد وحافظ على سلسلتك. أفضل سلسلة: "))+S.best+'</p>'+dots();
  }
  return head+'<p class="nd-q">'+esc(ar?q[1]:q[0])+'</p><div class="nd-opts" role="group">'+
    opts.map(i=>'<button type="button" class="nd-opt" data-i="'+i+'">'+esc((ar?q[3]:q[2])[i])+'</button>').join("")+'</div>'+
    '<p class="nd-sub">'+esc(T("Answer to grow your streak and earn XP.","أجب لتزيد سلسلتك وتكسب نقاط الخبرة."))+'</p>'+dots();
}
function answer(i){
  if(doneToday())return;
  const q=todayQ(),ok=i===q[4],t=key();
  S.days=(S.days||[]).filter(d=>d!==t).concat(t).slice(-14);
  S.streak=S.last===ago(1)?S.streak+1:1;S.last=t;S.best=Math.max(S.best,S.streak);S.total++;if(ok)S.right++;
  S.today={d:t,ok:ok,pick:i};save();
  try{window.__fun&&window.__fun.add(ok?12:4,"daily")}catch(e){}
  render(true);
}
function render(focus){
  document.querySelectorAll(".nd-card").forEach(c=>{
    c.innerHTML=html();
    if(doneToday()){const q=todayQ();}
  });
  /* colour the chosen / right buttons is not needed after done; show feedback in the message */
}
function mount(){
  css();
  const root=document.getElementById("homeRoot");if(!root)return;
  const hero=root.querySelector(".hero");if(!hero)return;
  let c=root.querySelector(".nd-card");
  if(!c){
    c=document.createElement("section");c.className="nd-card";c.id="njDaily";c.setAttribute("aria-label","Daily space challenge");
    const fh=root.querySelector("#funHome");
    (fh||hero).insertAdjacentElement("beforebegin",c);
    c.innerHTML=html();
  }
}
document.addEventListener("click",e=>{
  const b=e.target.closest&&e.target.closest(".nd-opt");if(!b||b.disabled)return;
  const i=+b.dataset.i,q=todayQ();
  const card=b.closest(".nd-card");
  card.querySelectorAll(".nd-opt").forEach(x=>{x.disabled=true;if(+x.dataset.i===q[4])x.classList.add("ok");else if(x===b)x.classList.add("no")});
  setTimeout(()=>answer(i),900);
});
new MutationObserver(()=>{const c=document.getElementById("njDaily");if(c)c.innerHTML=html()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
const hr=document.getElementById("homeRoot");
function boot(){const r=document.getElementById("homeRoot");if(!r)return;mount();new MutationObserver(()=>{if(r.querySelector(".hero")&&!r.querySelector(".nd-card"))mount()}).observe(r,{childList:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
window.NJDAILY={state:()=>S,today:todayQ,streak:streakNow,reset:()=>{S={last:"",streak:0,best:0,total:0,right:0,today:null,days:[]};save();render()},setState:o=>{S=Object.assign(S,o);save();render()},count:Q.length};
})();
