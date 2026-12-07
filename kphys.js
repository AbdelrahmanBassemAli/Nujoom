/* Number & Force Lab (kids area, id "kphys"): 8 simple math and physics lessons with space examples, the Jump on Planets game, quiz. Shown in Kids mode only. */
(function(){
"use strict";
Object.assign(STR.en,{areaKphys:"Number & Force Lab",areaDescKphys:"Fun math and physics, with space as the playground",
kpGameTitle:"Game: Jump on Planets",kpGameHint:"Najm jumps 50 cm on Earth. Pick a world and see how high she jumps there. Then weigh her.",
kpPick:"Pick a world",kpJump:"Jump!",kpSay:"Najm jumps {h} on {p}",kpTimes:"That is {x} the height of Earth.",
kpMoon:"Moon",kpMars:"Mars",kpEarth:"Earth",kpVenus:"Venus",kpJup:"Jupiter",
kpHigher:"times higher",kpLower:"times lower",kpSame:"the same height",
kpWeighTitle:"Weigh Najm",kpWeighHint:"Najm weighs 30 kg on Earth. What would a scale show on another world?",
kpQ:"On {p}, Najm's scale shows about…",kpGood:"Correct! Great job!",kpTry:"Not quite. Look at the gravity and try the next one.",kpNext:"Next",kpAgain:"Play again",kpEnd:"You finished! Score:",
kpLessonsTitle:"Lessons"});
Object.assign(STR.ar,{areaKphys:"معمل الأرقام والقوى",areaDescKphys:"رياضيات وفيزياء ممتعة، والفضاء ملعبنا",
kpGameTitle:"لعبة: اقفز على الكواكب",kpGameHint:"تقفز نجم 50 سم على الأرض. اختر عالمًا وانظر كم ترتفع هناك. ثم زِنها.",
kpPick:"اختر عالمًا",kpJump:"اقفز!",kpSay:"تقفز نجم {h} على {p}",kpTimes:"وهذا {x} ارتفاعها على الأرض.",
kpMoon:"القمر",kpMars:"المريخ",kpEarth:"الأرض",kpVenus:"الزهرة",kpJup:"المشتري",
kpHigher:"أضعاف أعلى",kpLower:"أضعاف أقل",kpSame:"الارتفاع نفسه",
kpWeighTitle:"زِن نجم",kpWeighHint:"وزن نجم 30 كغ على الأرض. ماذا سيُظهر الميزان على عالم آخر؟",
kpQ:"على {p} ستُظهر ميزان نجم نحو…",kpGood:"صحيح! أحسنت!",kpTry:"ليس تمامًا. انظر إلى الجاذبية وجرّب السؤال التالي.",kpNext:"التالي",kpAgain:"العب مرة أخرى",kpEnd:"أنهيت اللعبة! النتيجة:",
kpLessonsTitle:"الدروس"});

const KPL=[
{en:{title:"Counting to the stars",tag:"big numbers",body:"Space needs big numbers. A thousand is ten hundreds. A million is a thousand thousands. A billion is a thousand millions. Our galaxy, the Milky Way, has more than a hundred billion stars. We count big numbers by grouping: tens, hundreds, thousands. Try counting the dots on a page in groups of ten. It is much faster than one by one.",cap:"Count in groups and big numbers get easy."},
 ar:{title:"نعدّ حتى النجوم",tag:"الأعداد الكبيرة",body:"يحتاج الفضاء إلى أعداد كبيرة. الألف عشر مئات. والمليون ألف ألف. والمليار ألف مليون. ومجرّتنا درب التبانة فيها أكثر من مئة مليار نجمة. نعدّ الأعداد الكبيرة بالتجميع: عشرات ومئات وآلاف. جرّب عدّ النقاط في صفحة بمجموعات من عشرة. هذا أسرع كثيرًا من العدّ واحدة واحدة.",cap:"عُدّ بمجموعات فتصبح الأعداد الكبيرة سهلة."}},
{en:{title:"How big is space?",tag:"scale and shrinking",body:"Space is so big we shrink it to understand it. Imagine the Sun is a big beach ball, one metre wide. Then Earth is a tiny pea, only 9 millimetres wide, and it sits about 107 metres away, more than 100 big steps! Making a small copy of something big, keeping all the sizes in the same proportion, is called making a scale model.",cap:"Same shapes, smaller size: that is a scale model."},
 ar:{title:"ما أكبر الفضاء؟",tag:"النسبة والتصغير",body:"الفضاء كبير جدًا فنصغّره لنفهمه. تخيّل أن الشمس كرة شاطئ كبيرة عرضها متر واحد. عندها تكون الأرض حبّة بازلاء صغيرة جدًا، بعرض 9 مليمترات فقط، وتبعد نحو 107 أمتار، أي أكثر من 100 خطوة كبيرة! وصنع نسخة صغيرة من شيء كبير مع حفظ كل الأحجام بالنسبة نفسها يسمى نموذجًا مصغّرًا.",cap:"الأشكال نفسها بحجم أصغر: هذا هو النموذج المصغّر."}},
{en:{title:"Gravity: the invisible pull",tag:"why things fall",body:"Gravity is a pull between things. Earth pulls you down, so you do not float off. The bigger and heavier something is, the stronger it pulls. The Moon is smaller than Earth, so it pulls less. The Moon also pulls Earth's oceans a little, and that makes the tides. Astronauts in space stations float because they and the station are falling together, all the time.",cap:"Everything with mass pulls on everything else."},
 ar:{title:"الجاذبية: قوة الجذب الخفية",tag:"لماذا تسقط الأشياء",body:"الجاذبية شدّ بين الأشياء. تشدّك الأرض إلى الأسفل فلا تطير بعيدًا. وكلما كان الشيء أكبر وأثقل كان شدّه أقوى. القمر أصغر من الأرض فيشدّ أقل. ويشدّ القمر محيطات الأرض قليلًا فيحدث المدّ والجزر. ويطفو روّاد الفضاء في المحطات لأنهم والمحطة يسقطون معًا طوال الوقت.",cap:"كل ما له كتلة يشدّ كل شيء آخر."}},
{en:{title:"Weight on other worlds",tag:"times and divide",body:"Mass is how much stuff you are made of. Weight is how hard gravity pulls you, and it changes from world to world. On the Moon, gravity is about one sixth of Earth's, so a 30 kg child would see about 5 kg on a scale (30 divided by 6). On Mars the scale shows about 11 kg, and on Jupiter about 76 kg. Your mass stays the same everywhere. Only the pull changes.",cap:"Your mass stays the same. Your weight changes with the world."},
 ar:{title:"الوزن على عوالم أخرى",tag:"الضرب والقسمة",body:"الكتلة هي كمية المادة التي تتكوّن منها. والوزن هو قوة شدّ الجاذبية لك، وهو يتغيّر من عالم إلى آخر. على القمر الجاذبية نحو سُدس جاذبية الأرض، فيرى طفل كتلته 30 كغ نحو 5 كغ على الميزان (30 مقسومة على 6). وعلى المريخ يُظهر الميزان نحو 11 كغ، وعلى المشتري نحو 76 كغ. كتلتك ثابتة في كل مكان. الذي يتغير هو قوة الجذب فقط.",cap:"كتلتك ثابتة. ووزنك يتغير مع العالم."}},
{en:{title:"Speed, distance and time",tag:"how long is the trip?",body:"Speed tells you how far you go in one hour. Time equals distance divided by speed. The Moon is about 384,000 km away. A car at 100 km/h would need about 3,840 hours, which is about 160 days. A jet at 900 km/h would need about 18 days. The Apollo rockets took about 3 days. Faster speed means less time for the same distance.",cap:"Time = distance ÷ speed. Try it with your own trip to school."},
 ar:{title:"السرعة والمسافة والزمن",tag:"كم تستغرق الرحلة؟",body:"السرعة تخبرك كم تقطع في ساعة واحدة. والزمن يساوي المسافة مقسومة على السرعة. يبعد القمر نحو 384 ألف كم. وستحتاج سيارة بسرعة 100 كم/س إلى نحو 3,840 ساعة، أي نحو 160 يومًا. وطائرة نفاثة بسرعة 900 كم/س تحتاج نحو 18 يومًا. أما صواريخ أبولو فاستغرقت نحو 3 أيام. السرعة الأكبر تعني زمنًا أقل للمسافة نفسها.",cap:"الزمن = المسافة ÷ السرعة. جرّبها مع طريقك إلى المدرسة."}},
{en:{title:"Light is fast, but not instant",tag:"the fastest thing there is",body:"Light travels about 300,000 km every second. That is fast enough to go around Earth seven times in one second! But space is huge, so light still takes time. Moonlight takes about 1 second to reach us. Sunlight takes about 8 minutes. So when you look at the Sun, you see it as it was 8 minutes ago. A message to a rover on Mars needs between 3 and 22 minutes, depending on where Mars is.",cap:"We always see the Sun a little in the past."},
 ar:{title:"الضوء سريع لكنه ليس لحظيًا",tag:"أسرع شيء في الكون",body:"يقطع الضوء نحو 300 ألف كم في كل ثانية. وهذا يكفي للدوران حول الأرض سبع مرات في ثانية واحدة! لكن الفضاء ضخم، فيحتاج الضوء إلى وقت. يصلنا ضوء القمر في نحو ثانية واحدة، وضوء الشمس في نحو 8 دقائق. فحين تنظر إلى الشمس ترى كيف كانت قبل 8 دقائق. ورسالة إلى مركبة على المريخ تحتاج من 3 إلى 22 دقيقة بحسب موقع المريخ.",cap:"نحن نرى الشمس دائمًا في الماضي قليلًا."}},
{en:{title:"Push, pull and balloon rockets",tag:"action and reaction",body:"When you push something, it pushes back on you with the same strength. Let go of a blown-up balloon: the air rushes out one way, and the balloon shoots the other way. A rocket does the same, throwing hot gas down so it goes up. Astronauts floating in space also move this way. If one pushes a wall, she drifts backwards. A heavy thing moves less than a light thing when pushed with the same push.",cap:"Every push has a push back. That is how rockets fly."},
 ar:{title:"دفع وشدّ وصواريخ البالون",tag:"الفعل ورد الفعل",body:"حين تدفع شيئًا يدفعك بالقوة نفسها. أطلق بالونًا منفوخًا: يندفع الهواء في اتجاه ويندفع البالون في الاتجاه الآخر. والصاروخ يفعل الشيء نفسه، فيقذف غازًا ساخنًا إلى الأسفل ليصعد. ويتحرك رواد الفضاء الطافون بالطريقة نفسها. فإذا دفعت رائدة جدارًا ارتدّت إلى الخلف. والشيء الثقيل يتحرك أقل من الخفيف إذا دُفع بالدفعة نفسها.",cap:"لكل دفعة دفعة مقابلة. هكذا تطير الصواريخ."}},
{en:{title:"Shapes in space",tag:"circles, ovals and spheres",body:"Space is full of shapes. Planets and stars are spheres, because gravity pulls evenly toward the middle. Craters on the Moon are circles. Planet paths around the Sun are ovals, called ellipses, a squashed circle. Saturn has rings that make flat circles, and a six-sided shape, a hexagon, swirls around its north pole. Look at the night sky and spot a shape.",cap:"Spot the shape: sphere, circle, oval, hexagon."},
 ar:{title:"أشكال في الفضاء",tag:"دوائر وأشكال بيضاوية وكرات",body:"الفضاء مليء بالأشكال. الكواكب والنجوم كرات لأن الجاذبية تشدّ بالتساوي نحو المركز. وفوهات القمر دوائر. ومسارات الكواكب حول الشمس أشكال بيضاوية تسمى القطع الناقص، أي دائرة مضغوطة. ولزحل حلقات تصنع دوائر مسطحة، وتدور عاصفة سداسية الشكل حول قطبه الشمالي. انظر إلى سماء الليل واكتشف شكلًا.",cap:"اكتشف الشكل: كرة، دائرة، بيضاوي، سداسي."}},
{en:{title:"Day and night: Earth is spinning",tag:"one turn every 24 hours",body:"Earth spins like a top, one full turn every 24 hours. The side facing the Sun has day, and the side turned away has night. The Sun does not really move across the sky, you are the one being carried around. Try it with a grown-up: sit in a dark room, hold a ball (Earth) and shine a torch (Sun) on it, then turn the ball slowly and watch the lit part change. Never look at the real Sun directly.",cap:"One spin of Earth makes one day. Ask a grown-up to help with the torch."},
 ar:{title:"النهار والليل: الأرض تدور",tag:"دورة كاملة كل 24 ساعة",body:"تدور الأرض مثل الخذروف، دورة كاملة كل 24 ساعة. الجهة المواجهة للشمس يكون فيها نهار، والجهة المبتعدة عنها يكون فيها ليل. والشمس لا تتحرك فعلًا في السماء، بل نحن من تحملنا الأرض وهي تدور. جرّب مع شخص بالغ: اجلس في غرفة مظلمة، وأمسك كرة (الأرض) وسلّط عليها مصباحًا (الشمس)، ثم أدر الكرة ببطء وراقب الجزء المضاء يتغير. لا تنظر إلى الشمس الحقيقية مباشرة أبدًا.",cap:"دورة واحدة للأرض تصنع يومًا. اطلب من شخص بالغ مساعدتك بالمصباح."}},
{en:{title:"Why the Moon changes shape",tag:"the Moon phases",body:"The Moon makes no light of its own. It shines because it reflects sunlight, and half of it is always lit. As the Moon travels around Earth, we see more or less of the lit half. That gives the phases: new Moon, crescent, quarter, full Moon, and back again. One full cycle takes about 29.5 days. The Moon's shape does not really change, only our view of it does. Look at the Moon for a week and draw it each night, with a grown-up if it is late.",cap:"Half the Moon is always lit. We just see different amounts."},
 ar:{title:"لماذا يتغير شكل القمر؟",tag:"أطوار القمر",body:"القمر لا يصنع ضوءًا بنفسه. إنه يلمع لأنه يعكس ضوء الشمس، ونصفه مضاء دائمًا. وبينما يدور القمر حول الأرض نرى من نصفه المضاء قدرًا أكبر أو أقل. فتنشأ الأطوار: محاق، هلال، تربيع، بدر، ثم تعود من جديد. والدورة الكاملة تستغرق نحو 29.5 يومًا. شكل القمر لا يتغير فعلًا، بل يتغير منظرنا له فقط. راقب القمر أسبوعًا وارسمه كل ليلة، مع شخص بالغ إن كان الوقت متأخرًا.",cap:"نصف القمر مضاء دائمًا. نحن نرى كميات مختلفة منه فقط."}},
];
window.KPL=KPL;

const KPQ=[
{en:{q:"How many thousands make a million?",o:["1,000","100","10","10,000"],a:0},
 ar:{q:"كم ألفًا في المليون؟",o:["1,000","100","10","10,000"],a:0}},
{en:{q:"If the Sun is a one-metre ball, Earth is about the size of…",o:["a pea","a football","a bus","a coin on the floor"],a:0},
 ar:{q:"إذا كانت الشمس كرة بعرض متر، فالأرض بحجم…",o:["حبة بازلاء","كرة قدم","حافلة","قطعة نقود على الأرض"],a:0}},
{en:{q:"Why does the Moon pull less than Earth?",o:["It is smaller","It is far from Earth","It is round","It is white"],a:0},
 ar:{q:"لماذا يشدّ القمر أقل من الأرض؟",o:["لأنه أصغر","لأنه بعيد عن الأرض","لأنه كروي","لأنه أبيض"],a:0}},
{en:{q:"Which stays the same on every planet?",o:["Your mass","Your weight","How high you jump","What a scale shows"],a:0},
 ar:{q:"أيّ هذه ثابت على كل كوكب؟",o:["كتلتك","وزنك","ارتفاع قفزتك","ما يُظهره الميزان"],a:0}},
{en:{q:"On the Moon, a 30 kg child's scale shows about…",o:["5 kg","30 kg","180 kg","15 kg"],a:0},
 ar:{q:"على القمر يُظهر ميزان طفل كتلته 30 كغ نحو…",o:["5 كغ","30 كغ","180 كغ","15 كغ"],a:0}},
{en:{q:"A trip is 600 km and you go 100 km each hour. How long?",o:["6 hours","60 hours","600 hours","1 hour"],a:0},
 ar:{q:"رحلة طولها 600 كم وتسير 100 كم كل ساعة. كم تستغرق؟",o:["6 ساعات","60 ساعة","600 ساعة","ساعة واحدة"],a:0}},
{en:{q:"Sunlight takes about how long to reach Earth?",o:["8 minutes","1 second","1 day","1 year"],a:0},
 ar:{q:"يستغرق ضوء الشمس للوصول إلى الأرض نحو…",o:["8 دقائق","ثانية","يوم","سنة"],a:0}},
{en:{q:"A balloon rocket flies because…",o:["air pushes out one way and the balloon goes the other","the balloon is light","the wall pulls it","the balloon is red"],a:0},
 ar:{q:"يطير بالون الصاروخ لأن…",o:["الهواء يخرج في اتجاه فيندفع البالون في الاتجاه الآخر","البالون خفيف","الجدار يشدّه","البالون أحمر"],a:0}},
{en:{q:"Planets are round because gravity pulls…",o:["evenly toward the middle","only down","only sideways","only up"],a:0},
 ar:{q:"الكواكب كروية لأن الجاذبية تشدّ…",o:["بالتساوي نحو المركز","إلى الأسفل فقط","جانبيًا فقط","إلى الأعلى فقط"],a:0}},
{en:{q:"A squashed circle is called…",o:["an oval, or ellipse","a square","a triangle","a line"],a:0},
 ar:{q:"الدائرة المضغوطة تسمى…",o:["شكلًا بيضاويًا أو قطعًا ناقصًا","مربعًا","مثلثًا","خطًا"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.kphys=KPQ;

const SRC={
"Counting to the stars":[["NASA Science: galaxies","https://science.nasa.gov/universe/galaxies/"]],
"How big is space?":[["NASA Science: the Sun by the numbers","https://science.nasa.gov/sun/facts/"],["NASA Solar System Exploration: Earth facts","https://science.nasa.gov/earth/facts/"]],
"Gravity: the invisible pull":[["NASA Space Place: what is gravity?","https://spaceplace.nasa.gov/what-is-gravity/en/"]],
"Weight on other worlds":[["NASA StarChild: Planet Hop, weight on each planet","https://starchild.gsfc.nasa.gov/docs/StarChild/solar_system_level2/planet_hop.html"],["NASA Planetary Fact Sheet (surface gravity)","https://nssdc.gsfc.nasa.gov/planetary/factsheet/"]],
"Speed, distance and time":[["NASA: Earth's Moon facts","https://science.nasa.gov/moon/facts/"]],
"Light is fast, but not instant":[["Smithsonian How Things Fly: how long does sunlight take to reach Earth?","https://howthingsfly.si.edu/ask-an-explainer/how-long-does-it-take-light-sun-get-earth"],["NASA Space Place: what is a light-year?","https://spaceplace.nasa.gov/light-year/en/"]],
"Push, pull and balloon rockets":[["NASA Glenn: Newton's third law","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/"]],
"Shapes in space":[["NASA Science: Saturn's hexagon","https://science.nasa.gov/saturn/"]],
"Day and night: Earth is spinning":[["NASA Space Place: how long is one day on other planets?","https://spaceplace.nasa.gov/days/en/"],["NASA StarChild: why is there day and night?","https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question31.html"]],
"Why the Moon changes shape":[["NASA Space Place: what are the Moon's phases?","https://spaceplace.nasa.gov/moon-phases/en/"],["NASA Science: Moon phases","https://science.nasa.gov/moon/moon-phases/"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

/* worlds: surface gravity in m/s2 (NASA planetary fact sheet) */
const W=[["moon","kpMoon",1.62,"#cfd3da"],["mars","kpMars",3.71,"#d9774c"],["earth","kpEarth",9.81,"#3f86d8"],["venus","kpVenus",8.87,"#e8c27a"],["jup","kpJup",24.79,"#d9b38c"]];
const EARTH_JUMP_CM=50;
const WEIGH=[["moon",5],["mars",11],["venus",27],["jup",76]];
const GS={sel:2,rnd:0,score:0,picked:null,order:[]};
function fmt(cm){const a=LANG==="ar";return cm>=100?(cm/100).toFixed(1).replace(/\.0$/,"")+(a?" م":" m"):Math.round(cm)+(a?" سم":" cm")}
function ntext(x){return (Math.round(x*10)/10).toString()}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function drawJump(anim){
  const w=W[GS.sel],cm=EARTH_JUMP_CM*9.81/w[2],x=cm/EARTH_JUMP_CM;
  const out=document.getElementById("kpOut");
  const pl=t(w[1]);
  let msg=t("kpSay").replace("{h}",fmt(cm)).replace("{p}",pl);
  let cmp=w[0]==="earth"?t("kpSame"):(x>1?ntext(x)+" "+t("kpHigher"):ntext(1/x)+" "+t("kpLower"));
  out.innerHTML=`<b>${msg}</b><br><span>${cmp}</span>`;
  const el=document.getElementById("kpNajm"),box=document.getElementById("kpStage");
  const maxH=box.clientHeight-84,rel=Math.min(1,Math.max(0.08,cm/320))*maxH;
  el.style.transition="none";el.style.transform="translateY(0)";
  document.getElementById("kpGround").style.background=w[3];
  if(anim){void el.offsetWidth;el.style.transition="transform .55s cubic-bezier(.2,.7,.4,1)";el.style.transform="translateY(-"+rel+"px)";setTimeout(()=>{el.style.transition="transform .55s cubic-bezier(.6,0,.9,.4)";el.style.transform="translateY(0)"},650)}
}
function renderWeigh(){
  const box=document.getElementById("kpWeigh");if(!box)return;
  if(GS.rnd>=GS.order.length){
    box.innerHTML=`<p class="kp-end">${t("kpEnd")} <b>${GS.score}/${GS.order.length}</b></p><button type="button" class="primary" id="kpAgain">${t("kpAgain")}</button>`;
    document.getElementById("kpAgain").addEventListener("click",()=>{GS.rnd=0;GS.score=0;GS.picked=null;GS.order=shuffle(WEIGH);renderWeigh()});return;
  }
  const [k,ans]=GS.order[GS.rnd],name=t(W.find(z=>z[0]===k)[1]);
  const opts=shuffle([ans,Math.round(ans*2)+1,Math.max(2,Math.round(ans/2)),30]).filter((v,i,a)=>a.indexOf(v)===i).slice(0,4);
  while(opts.length<4)opts.push(ans+opts.length*7);
  const fin=shuffle(opts);
  box.innerHTML=`<p class="kp-q">${t("kpQ").replace("{p}",name)}</p><div class="kp-opts">${fin.map(v=>`<button type="button" class="kp-opt" data-v="${v}">${v} ${LANG==="ar"?"كغ":"kg"}</button>`).join("")}</div><p class="kp-fb" id="kpFb" aria-live="polite"></p>`;
  box.querySelectorAll(".kp-opt").forEach(b=>b.addEventListener("click",()=>{
    if(GS.picked!=null)return;GS.picked=+b.dataset.v;const ok=GS.picked===ans;
    if(ok)GS.score++;
    box.querySelectorAll(".kp-opt").forEach(x=>{x.disabled=true;if(+x.dataset.v===ans)x.classList.add("ok");else if(x===b)x.classList.add("bad")});
    const fb=document.getElementById("kpFb");fb.textContent=t(ok?"kpGood":"kpTry");
    const nb=document.createElement("button");nb.type="button";nb.className="primary";nb.textContent=t("kpNext");
    nb.addEventListener("click",()=>{GS.rnd++;GS.picked=null;renderWeigh()});fb.after(nb);
  }));
}
function renderKphys(){
  const root=document.getElementById("kphysRoot");if(!root)return;
  if(!GS.order.length)GS.order=shuffle(WEIGH);
  root.innerHTML=`
  <section class="panel" id="kpGame">
    <h2>${t("kpGameTitle")}</h2><p class="hint">${t("kpGameHint")}</p>
    <p class="kp-lab">${t("kpPick")}</p>
    <div class="kp-worlds" role="group">${W.map((w,i)=>`<button type="button" class="kp-world${i===GS.sel?" on":""}" data-i="${i}" style="--w:${w[3]}"><i></i><span>${t(w[1])}</span></button>`).join("")}</div>
    <div class="kp-stage" id="kpStage"><img id="kpNajm" src="assets/najm-mascot.svg" alt="" width="64" height="64"><div class="kp-ground" id="kpGround"></div></div>
    <p class="kp-out" id="kpOut" aria-live="polite"></p>
    <div style="text-align:center"><button type="button" class="primary" id="kpJump">${t("kpJump")}</button></div>
  </section>
  <section class="panel" id="kpWeighPanel"><h2>${t("kpWeighTitle")}</h2><p class="hint">${t("kpWeighHint")}</p><div id="kpWeigh"></div></section>
  <section class="panel"><h2>${t("kpLessonsTitle")}</h2><div class="lessons" id="kpLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-kphys"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="kphys"></div></section>`;
  mountAcc(document.getElementById("kpLessons"),KPL,-1);
  root.querySelectorAll(".kp-world").forEach(b=>b.addEventListener("click",()=>{
    GS.sel=+b.dataset.i;root.querySelectorAll(".kp-world").forEach(x=>x.classList.toggle("on",x===b));drawJump(true)}));
  document.getElementById("kpJump").addEventListener("click",()=>drawJump(true));
  drawJump(false);renderWeigh();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderKphys);
renderKphys();
})();
