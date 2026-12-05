"use strict";
/* Astronomy track: lessons + a Kepler's third law explorer.
   Zero dependencies, offline-first, same patterns as rs.js / rover.js. */
(function(){
if(typeof document==="undefined")return;

Object.assign(STR.en,{
  areaAstro:"Astronomy",
  areaDescAstro:"Read the sky: stars, planets, telescopes and the expanding universe.",
  asLabTitle:"Try it: Kepler's third law",
  asLabHint:"Slide the distance from the Sun and watch the year length respond: farther planets take much longer to orbit.",
  asDist:"Distance from the Sun",
  asPeriod:"Orbital period",
  asSpeed:"Orbital speed",
  asNear:"Closest real planet",
  asNote:"Kepler's third law: the period squared equals the distance cubed, when the period is in years and the distance in AU. Earth is exactly 1 AU and 1 year.",
  asLessonsTitle:"Astronomy lessons"});
Object.assign(STR.ar,{
  areaAstro:"علم الفلك",
  areaDescAstro:"اقرأ السماء: النجوم والكواكب والتلسكوبات والكون المتوسع.",
  asLabTitle:"جرّب: قانون كبلر الثالث",
  asLabHint:"حرّك المسافة عن الشمس وراقب استجابة طول السنة: الكواكب الأبعد تدور أبطأ بكثير.",
  asDist:"المسافة عن الشمس",
  asPeriod:"مدة الدوران",
  asSpeed:"سرعة الدوران",
  asNear:"أقرب كوكب حقيقي",
  asNote:"قانون كبلر الثالث: مربع المدة يساوي مكعب المسافة، حين تكون المدة بالسنوات والمسافة بالوحدات الفلكية. الأرض بالضبط وحدة فلكية واحدة وسنة واحدة.",
  asLessonsTitle:"دروس علم الفلك"});

const ASTL=[
{en:{title:"Mapping the night sky",tag:"addresses for every star",body:"On a dark night you can see about 2,500 stars with the naked eye, all of them inside our own galaxy. To find their way, astronomers divided the sky into 88 official constellations, fixed by the International Astronomical Union, and they give every star an address on the celestial sphere: right ascension and declination, like longitude and latitude projected outward. The whole sky seems to turn once a day, but that is Earth spinning, not the stars. Stars near the pole never set, which is why Polaris, the north star, has guided travellers for centuries."},
 ar:{title:"رسم خريطة سماء الليل",tag:"عنوان لكل نجم",body:"في الليل الصافي ترى بالعين المجردة نحو 2500 نجم، وكلها داخل مجرتنا. وليهتدوا بينها قسّم الفلكيون السماء إلى 88 كوكبة رسمية ثبّتها الاتحاد الفلكي الدولي، وأعطوا كل نجم عنوانًا على الكرة السماوية: المطلع المستقيم والميل، مثل خطوط الطول والعرض مسقطة إلى السماء. وتبدو السماء كلها وكأنها تدور مرة في اليوم، لكن ذلك دوران الأرض لا النجوم. والنجوم القريبة من القطب لا تغرب أبدًا، ولهذا كان النجم القطبي يهدي المسافرين منذ قرون."}},
{en:{title:"The Sun, our star",tag:"the engine we live on",body:"The Sun is a middle-aged yellow dwarf, 4.6 billion years old, holding 99.8 percent of the solar system's mass. In its core, squeezed to 15 million degrees, hydrogen fuses into helium and releases the energy we live on; the light takes about 8 minutes and 20 seconds to cross 150 million km to reach you. The Sun also breathes on an 11-year cycle of sunspots and flares, and big eruptions can disturb satellites, radio links and power grids, which is why space weather is watched around the clock."},
 ar:{title:"الشمس، نجمنا",tag:"المحرك الذي نعيش عليه",body:"الشمس قزم أصفر في منتصف العمر، عمرها 4.6 مليار سنة، وتحمل 99.8 بالمئة من كتلة المجموعة الشمسية. وفي مركزها المضغوط إلى 15 مليون درجة يندمج الهيدروجين إلى هيليوم مطلقًا الطاقة التي نعيش عليها؛ ويستغرق ضوءها نحو 8 دقائق و20 ثانية ليقطع 150 مليون كم إليك. وتتنفس الشمس بدورة 11 سنة من البقع والتوهجات، وقد تضرب الانفجارات الكبيرة الأقمار الصناعية والاتصالات وشبكات الكهرباء، ولهذا تُراقب أحوال الفضاء على مدار الساعة."}},
{en:{title:"The Moon and eclipses",tag:"shadows and tides",body:"The Moon is tidally locked: it spins once per orbit, so we always see the same face. Its phases, new to full and back, come from sunlight falling on different halves as it circles us every 29.5 days, and its gravity pulls the oceans into two tides a day. Eclipses are shadow games: a lunar eclipse is Earth's shadow falling on the full Moon, and a solar eclipse is the Moon's shadow sweeping across Earth. By a striking coincidence the Sun is about 400 times wider than the Moon and about 400 times farther away, so the two look the same size in our sky and total eclipses are possible."},
 ar:{title:"القمر والكسوف",tag:"ظلال ومدّ",body:"القمر مقيّد مديًا: يدور حول نفسه مرة في كل دورة حول الأرض، فنرى الوجه نفسه دائمًا. وأطواره من المحاق إلى البدر وعودة سببها سقوط ضوء الشمس على أنصاف مختلفة وهو يدور حولنا كل 29.5 يومًا، وجاذبيته تسحب المحيطات فتصنع مدًّا وجزرًا مرتين في اليوم. والكسوف والخسوف لعبتا ظل: الخسوف ظل الأرض واقعًا على البدر، والكسوف ظل القمر يكنس الأرض. وبمصادفة لافتة، قطر الشمس أكبر من قطر القمر نحو 400 مرة وهي أبعد منه نحو 400 مرة أيضًا، فيبدوان بالحجم نفسه في سمائنا ويصبح الكسوف الكلي ممكنًا."}},
{en:{title:"The planets of the solar system",tag:"eight worlds, one family",body:"Eight planets circle the Sun. The inner four, Mercury, Venus, Earth and Mars, are small rocky worlds. Jupiter and Saturn are gas giants, and Uranus and Neptune are ice giants. Jupiter alone outweighs all the other planets combined and is about 11 Earth-widths across. Beyond Neptune lies the Kuiper belt, home of dwarf planets like Pluto, reclassified in 2006. Moons, asteroids and comets complete the family: more than 890 moons are known so far, and new ones are still being found."},
 ar:{title:"كواكب المجموعة الشمسية",tag:"ثمانية عوالم وعائلة واحدة",body:"ثمانية كواكب تدور حول الشمس. الأربعة الداخلية، عطارد والزهرة والأرض والمريخ، عوالم صخرية صغيرة. والمشتري وزحل عملاقان غازيان، وأورانوس ونبتون عملاقان جليديان. والمشتري وحده يفوق كتلة كل الكواكب الأخرى مجتمعة، وقطره نحو 11 ضعف قطر الأرض. وخلف نبتون يمتد حزام كايبر موطن الكواكب القزمة مثل بلوتو الذي أُعيد تصنيفه سنة 2006. وتكتمل العائلة بالأقمار والكويكبات والمذنبات: يُعرف اليوم أكثر من 890 قمرًا، وما تزال اكتشافات جديدة تُضاف."}},
{en:{title:"The lives of stars",tag:"born in clouds, ending in light",body:"A star begins when a cold cloud of gas collapses under its own gravity and its core ignites. It then spends most of its life on the main sequence, steadily fusing hydrogen; our Sun gets about 10 billion years in total. What happens next depends on mass: Sun-like stars swell into red giants, shed their outer layers and fade as white dwarfs, while massive stars end in supernovae, leaving neutron stars or black holes. Stars are also forges: the calcium in your bones and the iron in your blood were made inside earlier generations of stars."},
 ar:{title:"حياة النجوم",tag:"تولد في الغيوم وتنتهي بالنور",body:"يبدأ النجم حين ينهار سحاب غاز بارد تحت جاذبيته ويشتعل مركزه. ثم يقضي معظم حياته في النسق الرئيسي يدمج الهيدروجين بثبات؛ وشمسنا تعيش نحو 10 مليارات سنة في المجمل. وما يحدث بعدها يعتمد على الكتلة: النجوم المشابهة للشمس تتضخم عمالقة حمر ثم تلفظ طبقاتها الخارجية وتخبو أقزامًا بيضاء، بينما تنهي النجوم الضخمة حياتها في مستعرات عظمى تاركة نجومًا نيوترونية أو ثقوبًا سوداء. والنجوم مصانع أيضًا: فالكالسيوم في عظامك والحديد في دمك صُنعا داخل أجيال سابقة من النجوم."}},
{en:{title:"Galaxies and the Milky Way",tag:"cities of stars",body:"Stars gather into galaxies, which come in three broad shapes: spiral, elliptical and irregular. Ours is the Milky Way, a barred spiral of a few hundred billion stars; the Sun sits about 26,000 light-years from its centre and completes one lap in roughly 230 million years. The nearest large neighbour, Andromeda, is 2.5 million light-years away and slowly approaching; the two will merge in about 4.5 billion years. Galaxies spin so fast that their visible matter alone cannot hold them together, which is evidence for invisible dark matter."},
 ar:{title:"المجرات ودرب التبانة",tag:"مدن من النجوم",body:"تتجمع النجوم في مجرات بثلاثة أشكال رئيسية: حلزونية وإهليجية وغير منتظمة. ومجرتنا درب التبانة حلزونية قضيبية فيها بضع مئات المليارات من النجوم؛ وتقع الشمس على بُعد نحو 26,000 سنة ضوئية من المركز وتكمل دورة كاملة في نحو 230 مليون سنة. وأقرب جارة كبيرة، أندروميدا، تبعد 2.5 مليون سنة ضوئية وتقترب ببطء؛ وستندمج المجرتان في نحو 4.5 مليار سنة. وتدور المجرات بسرعة تجعل مادتها المرئية وحدها عاجزة عن تماسكها، وهذا دليل على وجود المادة المظلمة غير المرئية."}},
{en:{title:"Telescopes: how we see farther",tag:"bigger buckets for light",body:"A telescope is a light bucket: the bigger its mirror, the more light it collects and the finer the detail it can resolve. Earth's atmosphere blurs starlight and blocks many colours, so we build radio dishes in remote deserts and send telescopes to space. Hubble has photographed the visible and ultraviolet sky since 1990, and Webb, working in infrared since 2022, can see the first galaxies glowing. Telescopes are also time machines: light from a galaxy a million light-years away left it a million years ago, so every deep image is a look into the past."},
 ar:{title:"التلسكوبات: كيف نرى أبعد",tag:"دلاء أكبر للضوء",body:"التلسكوب دلو للضوء: كلما كبرت مرآته جمع ضوءًا أكثر وميّز تفاصيل أدق. وغلاف الأرض الجوي يشوّه ضوء النجوم ويحجب ألوانًا كثيرة، لذلك نبني الأطباق الراديوية في صحاري نائية ونرسل تلسكوبات إلى الفضاء. ويصوّر هابل السماء المرئية وفوق البنفسجية منذ 1990، بينما يرى ويب بالأشعة تحت الحمراء منذ 2022 توهج أولى المجرات. والتلسكوبات آلات زمن أيضًا: ضوء مجرة تبعد مليون سنة ضوئية غادرها قبل مليون سنة، فكل صورة عميقة نظرة إلى الماضي."}},
{en:{title:"The expanding universe",tag:"the biggest story there is",body:"In 1929 Edwin Hubble showed that galaxies are moving away from us, and the farther they are, the faster they recede: the universe is expanding. Run the film backwards and everything begins about 13.8 billion years ago in the hot, dense state we call the Big Bang. We can still see its afterglow, the cosmic microwave background, a faint radio glow arriving from every direction. And the expansion is speeding up, pushed by something we call dark energy, which remains one of the biggest open questions in all of science."},
 ar:{title:"الكون المتوسع",tag:"أعظم قصة على الإطلاق",body:"في سنة 1929 أظهر إدوين هابل أن المجرات تبتعد عنا، وكلما ازدادت بُعدًا ازدادت سرعة ابتعادها: الكون يتوسع. وأعد شريط الزمن إلى الوراء ويبدأ كل شيء قبل نحو 13.8 مليار سنة في حالة حارة كثيفة نسميها الانفجار العظيم. وما زلنا نرى وهجه الباقي، الخلفية الكونية الميكروية، إشعاعًا خافتًا يصل من كل اتجاه. والتوسع يتسارع بدفع من شيء نسميه الطاقة المظلمة، وهي من أكبر الأسئلة المفتوحة في العلم كله."}}];

window.ASTL=ASTL;

const ASTQ=[
{en:{q:"Why does the whole sky seem to rotate once a day?",o:["Earth spins on its axis","The stars orbit Earth daily","The Moon pulls the stars around","The Sun pushes the sky"],a:0},
 ar:{q:"لماذا تبدو السماء كلها وكأنها تدور مرة في اليوم؟",o:["لأن الأرض تدور حول محورها","لأن النجوم تدور حول الأرض يوميًا","لأن القمر يسحب النجوم","لأن الشمس تدفع السماء"],a:0}},
{en:{q:"How long does sunlight take to reach Earth?",o:["About 8 minutes","About 1 second","About 1 day","About 1 year"],a:0},
 ar:{q:"كم يستغرق ضوء الشمس ليصل إلى الأرض؟",o:["نحو 8 دقائق","نحو ثانية واحدة","نحو يوم واحد","نحو سنة واحدة"],a:0}},
{en:{q:"A solar eclipse happens when…",o:["the Moon passes between the Sun and Earth","Earth's shadow covers the Moon","the Sun dims for a day","a comet blocks the Sun"],a:0},
 ar:{q:"يحدث كسوف الشمس عندما…",o:["يمر القمر بين الشمس والأرض","يغطي ظل الأرض القمر","تخفت الشمس ليوم كامل","يعترض مذنب ضوء الشمس"],a:0}},
{en:{q:"The largest planet in the solar system is…",o:["Jupiter","Saturn","Neptune","Earth"],a:0},
 ar:{q:"أكبر كواكب المجموعة الشمسية هو…",o:["المشتري","زحل","نبتون","الأرض"],a:0}},
{en:{q:"The cosmic microwave background is…",o:["the afterglow of the Big Bang","static from phone towers","sunlight reflected by dust","radio noise from Jupiter"],a:0},
 ar:{q:"الخلفية الكونية الميكروية هي…",o:["الوهج الباقي من الانفجار العظيم","تشويش من أبراج الهواتف","ضوء الشمس منعكسًا على الغبار","ضجيج راديوي من المشتري"],a:0}}];

if(typeof QUIZ!=="undefined")QUIZ.astro=ASTQ;

/* ---------- Kepler explorer ---------- */
const S={a:1};
const PLANETS=[["Mercury","عطارد",.39],["Venus","الزهرة",.72],["Earth","الأرض",1],["Mars","المريخ",1.52],["Jupiter","المشتري",5.2],["Saturn","زحل",9.6],["Uranus","أورانوس",19.2],["Neptune","نبتون",30.1]];
function renderAstro(){
  const root=document.getElementById("astroRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="asLab">
    <h2>${t("asLabTitle")}</h2><p class="hint">${t("asLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("asDist")}</b> <output id="asAOut"></output></span><input type="range" id="asA" min="0.3" max="35" step="0.1" value="${S.a}"></label>
    </div>
    <svg id="asOrb" viewBox="0 0 320 200" style="width:100%;max-width:520px;display:block;margin:8px auto" aria-hidden="true">
      <rect width="320" height="200" fill="#050a1e" rx="12"/>
      <circle cx="160" cy="100" r="10" fill="#ffd479"/>
      <circle id="asOrbitC" cx="160" cy="100" r="40" fill="none" stroke="#56e4ff" stroke-width="1.2" opacity=".8"/>
      <circle id="asDot" cx="200" cy="100" r="5" fill="#e8f4ff"/>
    </svg>
    <div class="readouts" id="asRead"></div>
    <p class="note">${t("asNote")}</p>
  </section>
  <section class="panel"><h2>${t("asLessonsTitle")}</h2><div class="lessons" id="asLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-astro"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="astro"></div></section>`;
  mountAcc(document.getElementById("asLessons"),ASTL,-1);
  const el=document.getElementById("asA");
  el.addEventListener("input",()=>{S.a=+el.value;update()});
  function update(){
    const a=S.a,p=Math.sqrt(a*a*a),v=29.8/Math.sqrt(a);
    document.getElementById("asAOut").textContent=a.toFixed(1)+" AU";
    const py=p<0.35?Math.round(p*365.25)+" d":(p<10?p.toFixed(2):p.toFixed(1))+" yr";
    const row=(k,val)=>`<div><i>${k}</i><b>${val}</b></div>`;
    let best=PLANETS[0],bd=1e9;PLANETS.forEach(x=>{const d=Math.abs(Math.log(a/x[2]));if(d<bd){bd=d;best=x}});
    document.getElementById("asRead").innerHTML=
      row(t("asPeriod"),py)+row(t("asSpeed"),v.toFixed(1)+" km/s")+row(t("asNear"),(LANG==="ar"?best[1]:best[0])+" ("+best[2]+" AU)");
    const r=Math.min(88,14+26*Math.sqrt(a/1)),oc=document.getElementById("asOrbitC");
    oc.setAttribute("r",r);
    const dot=document.getElementById("asDot");
    dot.setAttribute("cx",160+r);dot.setAttribute("cy",100);
  }
  update();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderAstro);
renderAstro();
})();
