"use strict";
/* Remote Sensing Fundamentals track: lessons + an NDVI explorer.
   Zero dependencies, offline-first, same patterns as cubesat.js / rover.js. */
(function(){
if(typeof document==="undefined")return;

Object.assign(STR.en,{
  areaRsense:"Remote Sensing",
  areaDescRsense:"Read Earth from space: sensors, bands, indices and real satellite data.",
  rsLabTitle:"Try it: NDVI, the plant meter",
  rsLabHint:"Slide the red and near-infrared reflectance and watch the index respond, the same math a satellite does to judge plant health.",
  rsRed:"Red reflectance",rsNir:"Near-infrared reflectance",rsNdvi:"NDVI",
  rsWater:"Water, cloud or shadow: at or below zero",
  rsBare:"Bare soil or rock: little plant life",
  rsSparse:"Sparse or stressed vegetation",
  rsDense:"Dense, healthy vegetation",
  rsNote:"Typical numbers for learning: Landsat 8-9 at 30 m, Sentinel-2 at 10 m and MODIS at 250 m are the free workhorses.",
  rsLessonsTitle:"Remote sensing lessons"});
Object.assign(STR.ar,{
  areaRsense:"الاستشعار عن بعد",
  areaDescRsense:"اقرأ الأرض من الفضاء: الحساسات والنطاقات والمؤشرات وبيانات الأقمار الحقيقية.",
  rsLabTitle:"جرّب: NDVI ، مقياس النباتات",
  rsLabHint:"حرّك انعكاس الأحمر وتحت الأحمر القريب وراقب استجابة المؤشر، وهي العملية نفسها التي يجريها القمر ليحكم على صحة النباتات.",
  rsRed:"انعكاس الأحمر",rsNir:"انعكاس تحت الأحمر القريب",rsNdvi:"NDVI",
  rsWater:"ماء أو غيم أو ظل: صفر أو أقل",
  rsBare:"تربة عارية أو صخر: نباتات قليلة",
  rsSparse:"نباتات متناثرة أو متعبة",
  rsDense:"نباتات كثيفة وسليمة",
  rsNote:"أرقام نموذجية للتعلم: Landsat 8-9 بدقة 30 م، و Sentinel-2 بدقة 10 م، و MODIS بدقة 250 م هي الأعمدة المجانية.",
  rsLessonsTitle:"دروس الاستشعار عن بعد"});

const RSL=[
{en:{title:"What is remote sensing?",tag:"seeing without touching",body:"Remote sensing means learning about something without touching it: a satellite takes Earth's picture from 700 km up and tells you how healthy a farm is. It works because everything reflects or emits electromagnetic energy, light, heat and radio, and each material has its own signature: healthy leaves bounce near-infrared strongly, while water swallows it. A sensor on a satellite measures that energy band by band, and computers turn the numbers into maps. The idea is old, balloon photographs in the 1800s, but today hundreds of satellites watch Earth every day."},
 ar:{title:"ما هو الاستشعار عن بعد؟",tag:"الرؤية دون لمس",body:"الاستشعار عن بعد يعني أن تتعلم عن شيء دون أن تلمسه: قمر صناعي يصوّر الأرض من ارتفاع 700 كم ويخبرك عن صحة مزرعة. ويعمل لأن كل شيء يعكس أو يبعث طاقة كهرومغناطيسية، ضوءًا وحرارة وراديو، ولكل مادة بصمتها: الأوراق السليمة تعكس تحت الأحمر القريب بقوة، بينما يبتلعه الماء. ويقيس الحساس على القمر تلك الطاقة نطاقًا نطاقًا، وتحوّل الحواسيب الأرقام إلى خرائط. والفكرة قديمة، صور من المناطيد في القرن التاسع عشر، لكن مئات الأقمار اليوم تراقب الأرض كل يوم."}},
{en:{title:"Sensors and platforms",tag:"passive and active eyes",body:"A sensor can be passive or active. Passive sensors, like the cameras on Landsat, catch sunlight that Earth reflects, so they need daytime and a clear sky. Active sensors carry their own flashlight: radar satellites like Sentinel-1 send radio pulses and time the echo, so they see at night and straight through clouds. Platforms carry the sensors: satellites cover the whole planet on a schedule, aircraft give sharp detail over one region, and drones map a single field. Serious monitoring usually mixes all three."},
 ar:{title:"الحساسات والمنصات",tag:"عيون سلبية ونشطة",body:"الحساس إما سلبي أو نشط. فالحساسات السلبية، مثل كاميرات Landsat ، تلتقط ضوء الشمس الذي تعكسه الأرض، فتحتاج إلى النهار وسماء صافية. والحساسات النشطة تحمل كشافها الخاص: أقمار الرادار مثل Sentinel-1 ترسل نبضات راديو وتقيس زمن الصدى، فترى في الليل وتخترق الغيوم. والمنصات تحمل الحساسات: الأقمار تغطي الكوكب كله بجدول ثابت، والطائرات تعطي تفاصيل أدق لمنطقة واحدة، والدرونز ترسم حقلًا واحدًا. والمراقبة الجادة تمزج الثلاثة عادة."}},
{en:{title:"The four resolutions",tag:"how sharp, how rich, how often",body:"Every image is a trade between four resolutions. Spatial resolution is the pixel size on the ground: Landsat sees 30 m pixels, Sentinel-2 sees 10 m, and KhalifaSat sees details under one metre. Spectral resolution is how many bands, slices of the rainbow, the sensor records. Temporal resolution is how often it revisits: MODIS images daily but coarsely, while Landsat returns every 16 days but sharper. Radiometric resolution is how finely it measures brightness. No satellite wins all four, so you pick the sensor that fits the question."},
 ar:{title:"الدقات الأربع",tag:"ما مدى الوضوح والغنى والتكرار",body:"كل صورة مفاضلة بين أربع دقات. الدقة المكانية هي حجم البكسل على الأرض: Landsat يرى بكسلات 30 م، و Sentinel-2 يرى 10 م، وخليفة سات يرى تفاصيل أقل من متر. والدقة الطيفية هي عدد النطاقات، أي شرائح الطيف التي يسجلها الحساس. والدقة الزمنية هي عدد مرات العودة: MODIS يصوّر يوميًا لكن بخشونة، بينما يعود Landsat كل 16 يومًا لكن بصورة أوضح. والدقة الإشعاعية هي مدى دقة قياس السطوع. ولا يتفوق قمر في الأربع كلها، فاختر الحساس الذي يناسب سؤالك."}},
{en:{title:"Bands and false-colour images",tag:"beyond red, green, blue",body:"A satellite photo is not one picture but a stack: the same scene recorded in separate wavelength bands, blue, green, red, near-infrared and more. Screens only show three channels, so we choose which bands to show. Natural colour shows red, green and blue as they are. A false-colour image swaps in invisible bands: put near-infrared in the red channel and healthy plants glow bright red, because they reflect it so strongly. Band choice is how analysts make water, burn scars and city growth stand out."},
 ar:{title:"النطاقات والصور بالألوان الزائفة",tag:"أبعد من الأحمر والأخضر والأزرق",body:"صورة القمر ليست صورة واحدة بل طبقات: المشهد نفسه مسجل في نطاقات موجية منفصلة، أزرق وأخضر وأحمر وتحت أحمر قريب وغيرها. والشاشات تعرض ثلاث قنوات فقط، فنختار أي النطاقات نعرض. اللون الطبيعي يعرض الأحمر والأخضر والأزرق كما هي. واللون الزائف يبدّل بنطاقات غير مرئية: ضع تحت الأحمر القريب مكان قناة الأحمر فتتوهج النباتات السليمة بالأحمر الفاتح، لأنها تعكسه بقوة. وباختيار النطاقات يُبرز المحللون المياه وندوب الحرائق ونمو المدن."}},
{en:{title:"NDVI and other indices",tag:"band math that finds plants",body:"An index turns two bands into one number that answers a question. NDVI, the normalized difference vegetation index, is (NIR minus Red) over (NIR plus Red). Healthy leaves absorb red light for photosynthesis and bounce near-infrared, so the index climbs towards 1, while water and bare rock sit near or below zero. A farmer can watch NDVI across a season and spot stressed fields weeks before the eye can see it. Cousins do similar tricks: NDWI finds water and NBR maps burn severity. Try the lab above to feel how the two bands steer the number."},
 ar:{title:"NDVI ومؤشرات أخرى",tag:"حساب النطاقات الذي يجد النباتات",body:"المؤشر يحوّل نطاقين إلى رقم واحد يجيب عن سؤال. ومؤشر NDVI (مؤشر الغطاء النباتي المعياري) هو (تحت الأحمر القريب ناقص الأحمر) على (تحت الأحمر القريب زائد الأحمر). الأوراق السليمة تمتص الأحمر للبناء الضوئي وتعكس تحت الأحمر القريب، فيقترب المؤشر من 1، بينما يقبع الماء والصخر العاري قرب الصفر أو تحته. ويستطيع المزارع متابعة NDVI عبر الموسم ويكتشف الحقول المتعبة قبل أن تراها العين بأسابيع. وأخواته تفعل حيلًا مشابهة: NDWI يجد الماء و NBR يرسم شدة الحروق. جرّب المختبر أعلاه لتشعر كيف يقود النطاقان الرقم."}},
{en:{title:"What remote sensing is used for",tag:"from farms to floods",body:"The same numbers answer very different questions. Farmers irrigate only the fields that need it, using weekly vegetation maps. During floods and fires, cloud-piercing radar shows where the water reached and which roads are cut. Cities track their own growth and heat islands year by year. Scientists measure shrinking glaciers and rising seas across decades. After oil spills, the slick shows clearly against the sea. One archive of images, decades deep, turns anecdotes into evidence."},
 ar:{title:"استخدامات الاستشعار عن بعد",tag:"من المزارع إلى الفيضانات",body:"الأرقام نفسها تجيب عن أسئلة شديدة الاختلاف. المزارعون يسقون الحقول المحتاجة فقط بخرائط نباتية أسبوعية. وأثناء الفيضانات والحرائق، يُظهر الرادار المخترق للغيوم أين وصلت المياه وأي الطرق مقطوعة. والمدن تتابع نموها وجزرها الحرارية سنة بعد سنة. ويقيس العلماء انكماش الأنهار الجليدية وارتفاع البحار عبر عقود. وبعد تسربات النفط تظهر البقعة واضحة على البحر. أرشيف واحد من الصور بعمق عقود يحوّل القصص إلى أدلة."}},
{en:{title:"Getting real satellite data",tag:"free imagery and UAE missions",body:"The best data is free. NASA's Landsat archive, unbroken since 1972, and Europe's Sentinel images are open to everyone through portals like USGS EarthExplorer and NASA Earthdata. Commercial constellations sell sharper images for urgent jobs. The UAE flies its own: KhalifaSat, built in Dubai and launched in 2018, photographs details under one metre, and MBZ-SAT, launched on 14 January 2025, is the region's most advanced Earth-observation satellite. Start with the free archives; they are the same pixels professionals train on."},
 ar:{title:"الحصول على بيانات أقمار حقيقية",tag:"صور مجانية وأقمار الإمارات",body:"أفضل البيانات مجانية. أرشيف Landsat من ناسا، المتواصل منذ 1972، وصور Sentinel الأوروبية متاحة للجميع عبر بوابات مثل USGS EarthExplorer و NASA Earthdata. والكوكبات التجارية تبيع صورًا أدق للمهمات العاجلة. وللإمارات أقمارها: خليفة سات، الذي بُني في دبي وأُطلق سنة 2018، يصوّر تفاصيل أقل من متر، و MBZ-SAT ، الذي أُطلق في 14 يناير 2025، هو أحدث أقمار مراقبة الأرض في المنطقة وأكثرها تقدمًا. ابدأ بالأرشيفات المجانية؛ فهي البكسلات نفسها التي يتدرب عليها المحترفون."}},
{en:{title:"Reading a satellite image",tag:"a guided first look",body:"Reading an image is a skill you can practise. First, check the scale: what does one pixel cover? Then find anchors you know: a coastline, a river, a runway. Colours are a language: deep blue-black is usually water, bright white is cloud or concrete, and in false colour, red is plant life. Texture tells more: fields make patchwork, cities make grids and forests look like felt. Finally, compare two dates, because change is usually the real story. Open a free archive, pick your neighbourhood, and try it."},
 ar:{title:"قراءة صورة قمر صناعي",tag:"نظرة أولى موجّهة",body:"قراءة صورة قمر صناعي مهارة تُكتسب بالتدريب. أولًا افحص المقياس: ماذا يغطي البكسل الواحد؟ ثم جد معالم تعرفها: ساحلًا أو نهرًا أو مدرج طائرات. والألوان لغة: الأزرق الداكن المائل للأسود غالبًا ماء، والأبيض الساطع غيم أو خرسانة، وفي اللون الزائف الأحمر نباتات. والملمس يقول أكثر: الحقول خليط مترقّع، والمدن شبكات، والغابات كاللباد. وأخيرًا قارن تاريخين، فالتغيّر هو القصة الحقيقية غالبًا. افتح أرشيفًا مجانيًا، واختر حيّك، وجرّب."}}
];

if(typeof QUIZ!=="undefined")QUIZ.rsense=[
{en:{q:"A radar satellite can see at night and through clouds because…",o:["it sends its own radio pulses","its camera is very large","it flies lower than the clouds","it uses flash photography"]},ar:{q:"يستطيع قمر الرادار أن يرى ليلًا وعبر الغيوم لأن…",o:["يرسل نبضات راديو خاصة به","كاميرته كبيرة جدًا","يطير أسفل الغيوم","يستخدم فلاش تصوير"]},a:0},
{en:{q:"Landsat's multispectral pixels cover about…",o:["30 m on the ground","1 cm on the ground","300 km on the ground","3 mm on the ground"]},ar:{q:"تغطي بكسلات Landsat متعددة الأطياف نحو…",o:["30 مترًا على الأرض","1 سم على الأرض","300 كم على الأرض","3 مم على الأرض"]},a:0},
{en:{q:"In a false-colour image where near-infrared is shown as red, bright red usually means…",o:["healthy vegetation","deep water","fresh snow","desert sand"]},ar:{q:"في صورة بالألوان الزائفة يظهر فيها تحت الأحمر القريب باللون الأحمر، فالأحمر الفاتح يعني غالبًا…",o:["نباتات سليمة","ماء عميقًا","ثلجًا طازجًا","رمال صحراء"]},a:0},
{en:{q:"An NDVI value near 1 indicates…",o:["dense, healthy plants","open water","bare rock","thick cloud"]},ar:{q:"قيمة NDVI قريبة من 1 تشير إلى…",o:["نباتات كثيفة وسليمة","ماء مفتوحًا","صخرًا عاريًا","غيمًا كثيفًا"]},a:0},
{en:{q:"Which UAE Earth-observation satellite launched in January 2025?",o:["MBZ-SAT","KhalifaSat","the Hope Probe","Rashid"]},ar:{q:"أيّ قمر إماراتي لمراقبة الأرض أُطلق في يناير 2025؟",o:["MBZ-SAT","خليفة سات","مسبار الأمل","راشد"]},a:0}];

window.RSL=RSL;

/* ---------- NDVI explorer ---------- */
const S={red:15,nir:55};
function renderRsense(){
  const root=document.getElementById("rsRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="rsLab">
    <h2>${t("rsLabTitle")}</h2><p class="hint">${t("rsLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("rsRed")}</b> <output id="rsRedOut"></output></span><input type="range" id="rsRed" min="0" max="90" step="1" value="${S.red}"></label>
      <label><span><b>${t("rsNir")}</b> <output id="rsNirOut"></output></span><input type="range" id="rsNir" min="0" max="90" step="1" value="${S.nir}"></label>
    </div>
    <div class="readouts" id="rsRead"></div>
    <div id="rsStatus" class="cs-status"></div>
    <p class="note">${t("rsNote")}</p>
  </section>
  <section class="panel"><h2>${t("rsLessonsTitle")}</h2><div class="lessons" id="rsLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-rsense"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="rsense"></div></section>`;
  mountAcc(document.getElementById("rsLessons"),RSL,-1);
  const bind=(id,key,out)=>{const el=document.getElementById(id);el.addEventListener("input",()=>{S[key]=+el.value;update()})};
  bind("rsRed","red");bind("rsNir","nir");
  function update(){
    document.getElementById("rsRedOut").textContent=S.red+"%";
    document.getElementById("rsNirOut").textContent=S.nir+"%";
    const sum=S.red+S.nir,v=sum>0?(S.nir-S.red)/sum:0;
    const row=(k,val)=>`<div><i>${k}</i><b>${val}</b></div>`;
    document.getElementById("rsRead").innerHTML=row(t("rsNdvi"),(v>0?"+":"")+v.toFixed(2));
    const st=document.getElementById("rsStatus");
    let key,col;
    if(v<=0){key="rsWater";col="#56b6ff"}
    else if(v<0.2){key="rsBare";col="#ffd479"}
    else if(v<0.5){key="rsSparse";col="#c9e265"}
    else{key="rsDense";col="#5ef0b8"}
    st.style.borderInlineStart="4px solid "+col;
    st.style.background=col+"14";
    st.textContent=t(key);
  }
  update();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderRsense);
renderRsense();
})();
