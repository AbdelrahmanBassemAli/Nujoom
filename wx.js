/* Space Weather & Radiation (adult area, id "wx"): 8 lessons, the Race the Storm lab, quiz. Adults only, like mphys. */
(function(){
"use strict";
Object.assign(STR.en,{areaWx:"Space Weather & Radiation",areaDescWx:"The Sun's storms, and how we live with them",
wxLabTitle:"Try it: Race the Storm",wxLabHint:"A coronal mass ejection leaves the Sun. Set its speed and launch it toward Earth, then set the aluminium shielding on your craft and see how much of the dose gets through. Fast storms arrive in under a day; thick shielding stops more dose but costs mass.",
wxSpeed:"CME speed",wxShield:"Shielding",wxGo:"Launch the storm",wxReset:"Reset",
wxDist:"Distance from the Sun",wxEta:"Arrival time",wxDose:"Dose getting through",wxMass:"Shield mass",
wxV0:"Slow storm: days of warning",wxV1:"Fast storm: less than a day of warning",
wxDoseHi:"High dose inside",wxDoseOk:"Well shielded",
wxNote:"Arrival time is 1 AU (149.6 million km) divided by the CME speed; real storms are also slowed or sped by the solar wind they plough through. The dose curve uses exponential attenuation, dose = dose-zero times e to the minus x over x-zero, with x-zero about 9 g/cm² of aluminium for storm protons: a toy model, not a mission tool. Shield mass assumes 2.7 g/cm³ aluminium over one square metre.",
wxLessonsTitle:"Lessons",subLabW:"Lab"});
Object.assign(STR.ar,{areaWx:"طقس الفضاء والإشعاع",areaDescWx:"عواصف الشمس، وكيف نتعايش معها",
wxLabTitle:"جرّب: سباق مع العاصفة",wxLabHint:"ينطلق انبعاث كتلي إكليلي من الشمس. اضبط سرعته وأطلقه نحو الأرض، ثم اضبط تدريع الألمنيوم على مركبتك وراقب كم يتسرب من الجرعة. العواصف السريعة تصل في أقل من يوم، والتدريع السميك يوقف جرعة أكبر لكنه يكلّف كتلة.",
wxSpeed:"سرعة الانبعاث",wxShield:"التدريع",wxGo:"أطلق العاصفة",wxReset:"إعادة",
wxDist:"المسافة عن الشمس",wxEta:"زمن الوصول",wxDose:"الجرعة المتسربة",wxMass:"كتلة التدريع",
wxV0:"عاصفة بطيئة: أيام من التحذير",wxV1:"عاصفة سريعة: أقل من يوم من التحذير",
wxDoseHi:"جرعة عالية في الداخل",wxDoseOk:"تدريع جيد",
wxNote:"زمن الوصول هو وحدة فلكية واحدة (149.6 مليون كم) مقسومة على سرعة الانبعاث؛ أما العواصف الحقيقية فتُبطئها أو تُسرّعها الرياح الشمسية التي تشقّ طريقها خلالها. ومنحنى الجرعة يستخدم توهينًا أسّيًا: الجرعة تساوي الجرعة الابتدائية في e أس سالب x على x-صفر، حيث x-صفر نحو 9 غ/سم² من الألمنيوم لبروتونات العاصفة: نموذج مبسّط لا أداة تصميم مهمات. وكتلة التدريع تفترض ألمنيومًا بكثافة 2.7 غ/سم³ على مساحة متر مربع واحد.",
wxLessonsTitle:"الدروس",subLabW:"المعمل"});

const WXL=[
{en:{title:"The active Sun",tag:"sunspots, flares, and the eleven-year rhythm",body:"The Sun is not a steady lamp. Its face carries dark sunspots, cooler patches where the magnetic field is tangled and strong, and their number rises and falls over a cycle of about eleven years. Around cycle maximum the field snaps and reconnects, releasing two kinds of eruption. A flare is a flash of light across the spectrum, from radio to X-rays, and it reaches Earth in eight minutes. A coronal mass ejection, or CME, is a bubble of billions of tonnes of magnetised plasma thrown into space at 300 to 3,000 km/s, needing one to four days to cross to Earth. Flares disturb radio at once; CMEs drive the big magnetic storms. The structure of the Sun itself is in Astronomy, The Sun, our star.",cap:"A flare is light; a CME is matter. They often come together, but they travel very differently."},
 ar:{title:"الشمس النشطة",tag:"البقع والتوهجات وإيقاع الأحد عشر عامًا",body:"الشمس ليست مصباحًا ثابتًا. يحمل وجهها بقعًا شمسية داكنة، وهي مناطق أبرد يتشابك فيها المجال المغناطيسي ويقوى، ويصعد عددها ويهبط خلال دورة نحو أحد عشر عامًا. وقرب ذروة الدورة ينقطع المجال ويعيد الاتصال، مطلقًا نوعين من الثوران. التوهج ومضة ضوء عبر الطيف من الراديو إلى الأشعة السينية، ويصل الأرض في ثماني دقائق. أما الانبعاث الكتلي الإكليلي ففقاعة من بلايين الأطنان من البلازما الممغنطة تُقذف إلى الفضاء بسرعة 300 إلى 3,000 كم/ث، وتحتاج يومًا إلى أربعة أيام لتعبر إلى الأرض. تشوش التوهجات الراديو فورًا، وتقود الانبعاثات العواصف المغناطيسية الكبرى. أما بنية الشمس نفسها ففي علم الفلك، درس الشمس نجمنا.",cap:"التوهج ضوء، والانبعاث الكتلي مادة. كثيرًا ما يأتيان معًا، لكنهما يسيران بشكل مختلف تمامًا."}},
{en:{title:"The solar wind and the heliosphere",tag:"the river everything swims in",body:"Even on quiet days the Sun blows a solar wind: a stream of protons and electrons leaving the corona at 400 to 800 km/s. It carries the solar magnetic field with it, and because the Sun rotates, the field winds into a spiral, like water from a spinning sprinkler. This wind inflates a bubble around the Sun, the heliosphere, which stretches past Pluto and shields us from much of the galactic cosmic radiation. Voyager 1 crossed its edge, the heliopause, in 2012, about 122 astronomical units out. Everything in the Solar System swims in this river, so its speed and density set the background on which every storm rides. Parker Solar Probe now flies through the corona itself to study where the wind is born.",cap:"The Sun's rotation twists its magnetic field into a spiral that fills the whole Solar System."},
 ar:{title:"الرياح الشمسية والغلاف الشمسي",tag:"النهر الذي يسبح فيه كل شيء",body:"حتى في الأيام الهادئة تنفخ الشمس رياحًا شمسية: تيارًا من البروتونات والإلكترونات يغادر الإكليل بسرعة 400 إلى 800 كم/ث. وتحمل معها المجال المغناطيسي الشمسي، ولأن الشمس تدور يلتف المجال حلزونيًا كماء يخرج من رشاش دوّار. وتنفخ هذه الرياح فقاعة حول الشمس هي الغلاف الشمسي، تمتد وراء بلوتو وتحمينا من كثير من الأشعة الكونية المجرية. عبر فوياجر 1 حافتها، الغلاف الساكن، عام 2012 على بعد نحو 122 وحدة فلكية. وكل شيء في المجموعة الشمسية يسبح في هذا النهر، فسرعته وكثافته تحددان الخلفية التي تركب عليها كل عاصفة. ويطير مسبار باركر الشمسي الآن عبر الإكليل نفسه ليدرس مولد الرياح.",cap:"دوران الشمس يلوي مجالها المغناطيسي حلزونًا يملأ المجموعة الشمسية كلها."}},
{en:{title:"Earth's magnetosphere",tag:"the shield you never see",body:"In plain words: Earth's magnetic field is a shield that bends most of the solar wind around the planet. Earth's core acts as a giant magnet, and its field carves a cavity in the solar wind called the magnetosphere. Upstream, a bow shock slows the wind like the wave at a ship's bow. The boundary, the magnetopause, sits about ten Earth radii out on the day side, while the night side stretches into a long magnetotail past the Moon's orbit. The field deflects most of the wind, but it is not a perfect wall. When the arriving magnetic field points south, opposite to Earth's, the two fields reconnect and energy and particles pour in. That stored energy later snaps the tail back, driving substorms. The magnetosphere is why we can have satellites, power grids and life at the surface under a stormy star.",cap:"When the solar wind's field points south, Earth's shield opens a door."},
 ar:{title:"الغلاف المغناطيسي للأرض",tag:"الدرع الذي لا تراه أبدًا",body:"بكلمات بسيطة: مجال الأرض المغناطيسي درع يحرف معظم الرياح الشمسية حول الكوكب. يعمل لبّ الأرض كمغناطيس عملاق، ويحفر مجاله تجويفًا في الرياح الشمسية هو الغلاف المغناطيسي. وفي المنبع تُبطئ موجة صدمية قوسية الرياح كموجة عند مقدمة سفينة. ويقع الحد، الغلاف الساكن المغناطيسي، على نحو عشرة أنصاف أقطار أرضية في جهة النهار، بينما يمتد جانب الليل في ذيل مغناطيسي طويل وراء مدار القمر. يصدّ المجال معظم الرياح لكنه ليس جدارًا كاملًا. فحين يتجه المجال القادم جنوبًا، معاكسًا لمجال الأرض، يعيد المجالان الاتصال وتتدفق الطاقة والجسيمات إلى الداخل. ثم يفك الذيل المخزون لاحقًا مولدًا العواصف الفرعية. والغلاف المغناطيسي هو سبب قدرتنا على امتلاك أقمار وشبكات كهرباء وحياة على السطح تحت نجم عاصف.",cap:"حين يتجه مجال الرياح الشمسية جنوبًا، يفتح درع الأرض بابًا."}},
{en:{title:"The Van Allen belts",tag:"two doughnuts of trapped radiation",body:"In plain words: two doughnut-shaped zones of trapped charged particles circle Earth, and satellites avoid them or are built to survive them. The same field that shields us also traps charged particles in two great doughnuts around Earth, the Van Allen belts, discovered by Explorer 1 in 1958. The inner belt, out to about 2 Earth radii, holds energetic protons; the outer belt, around 4 to 6, holds electrons, and both wax and wane with solar storms. Where the belts dip toward Earth over the South Atlantic, the South Atlantic Anomaly, satellites crossing it suffer extra upsets, and Hubble switches instruments off there. The Apollo astronauts crossed the belts in about an hour on a fast path, keeping the dose small. The Van Allen Probes spent 2012 to 2019 mapping how the belts swell, drain and even split into three. Designers choose orbits with the belts in mind, as the Space lesson Space weather and radiation explains for electronics.",cap:"Explorer 1's counter going silent was the clue: it was saturated by radiation nobody knew was there."},
 ar:{title:"أحزمة فان ألين",tag:"كعكتان من الإشعاع المحبوس",body:"بكلمات بسيطة: حزامان على شكل كعكة من الجسيمات المشحونة المحبوسة يحيطان بالأرض، وتتجنبهما الأقمار أو تُبنى لتتحمّلهما. المجال نفسه الذي يحمينا يحبس جسيمات مشحونة في كعكتين عظيمتين حول الأرض هما حزاما فان ألين، واكتشفهما إكسبلورر 1 عام 1958. يحوي الحزام الداخلي، حتى نحو ضعفَي نصف قطر الأرض، بروتونات نشطة؛ ويحوي الخارجي، حول 4 إلى 6، إلكترونات، وكلاهما ينتفخ ويخبو مع العواصف الشمسية. وحيث تنخفض الأحزمة نحو الأرض فوق جنوب الأطلسي، في شذوذ جنوب الأطلسي، تعاني الأقمار العابرة اضطرابات إضافية، ويطفئ هابل أجهزته هناك. وعبر رواد أبولو الأحزمة في نحو ساعة في مسار سريع فبقيت الجرعة صغيرة. وقضى مسبارا فان ألين من 2012 إلى 2019 في رسم كيف تنتفخ الأحزمة وتُفرغ بل تنقسم إلى ثلاثة. ويختار المصممون المدارات وعينهم على الأحزمة، كما يشرح درس طقس الفضاء والإشعاع في قسم المدارات للإلكترونيات.",cap:"صمت عداد إكسبلورر 1 كان الدليل: لقد تشبّع بإشعاع لم يكن أحد يعرف بوجوده."}},
{en:{title:"Geomagnetic storms and the aurora",tag:"when the sky itself moves",body:"In plain words: when a burst from the Sun hits Earth's field, the field shakes, auroras glow, and satellites and power grids can be disturbed. When a CME hits the magnetosphere, the whole system rings. The Kp index grades the disturbance from 0 to 9, and the NOAA G scale turns that into storm categories, G1 minor to G5 extreme. Currents surge around the auroral oval, and the sky lights up: oxygen glows green and red, nitrogen purple, as the particles rain in. Storms also induce currents in the ground itself, and long conductors, power lines, pipelines, railways, pick them up. In March 1989 a storm tripped Quebec's grid, leaving six million people without power for nine hours. The Carrington event of 1859 was larger still, with aurora seen in the tropics and telegraph lines sparking. Today grid operators, airlines and satellite teams all get storm warnings, as the Forecasting lesson explains.",cap:"In 1859 the aurora was bright enough to read a newspaper by, as far south as the Caribbean."},
 ar:{title:"العواصف المغناطيسية الأرضية والشفق",tag:"حين تتحرك السماء نفسها",body:"بكلمات بسيطة: عندما يصطدم انفجار شمسي بمجال الأرض يهتز المجال ويلمع الشفق وقد تتأثر الأقمار وشبكات الكهرباء. حين يضرب انبعاث كتلي الغلاف المغناطيسي يرنّ النظام كله. يقيس مؤشر Kp الاضطراب من 0 إلى 9، ويحوّله مقياس G الأمريكي إلى فئات من G1 صغيرة إلى G5 شديدة. تندفع تيارات حول البيضوي الشفقي فتضيء السماء: يتوهج الأكسجين أخضر وأحمر، والنيتروجين بنفسجيًا، بينما تهطل الجسيمات. وتولّد العواصف تيارات في الأرض نفسها، فتلتقطها الموصلات الطويلة كخطوط الكهرباء والأنابيب والسكك. وفي مارس 1989 أسقطت عاصفة شبكة كيبيك فبقي ستة ملايين إنسان بلا كهرباء تسع ساعات. وكانت عاصفة كارينغتون عام 1859 أعظم، بشفق رُصد في المناطق المدارية وخطوط تلغراف تتناثر منها الشرر. واليوم تصل تحذيرات العواصف إلى مشغلي الشبكات وشركات الطيران وفرق الأقمار، كما يشرح درس التنبؤ.",cap:"عام 1859 كان الشفق ساطعًا لدرجة قراءة الصحيفة على ضوئه، حتى قرب الكاريبي."}},
{en:{title:"Radiation versus satellites",tag:"what storms do to machines",body:"Space weather bills satellites in several currencies. A single energetic ion can flip a memory bit, a single-event upset, or trigger a latch-up, a parasitic short that needs a power cycle to clear. Plasmas charge a craft's surface, and the discharge can fry electronics or mimic commands. Over years, protons degrade solar cells and sensors. And a storm heats the upper atmosphere until it puffs up: at 400 km the drag on a low-orbit satellite can jump several times over, pulling it down early, as 40 Starlink satellites found in February 2022 when a modest storm dropped them before they could climb. Engineers answer with error-correcting memory, watchdog timers, rad-tolerant parts, safe modes and margins on drag, the mitigations covered in the Orbits & Space lesson and Space Engineering.",cap:"February 2022: a mild geomagnetic storm cost 40 brand-new Starlink satellites."},
 ar:{title:"الإشعاع في مواجهة الأقمار",tag:"ماذا تفعل العواصف بالآلات",body:"تُحاسب عواصف الفضاء الأقمارَ بعدة عملات. فأيون نشط واحد قد يقلب بتًّا في الذاكرة، وهو اضطراب الحدث الواحد، أو يشعل قفلًا latch-up ، وهو قصور طفيلي لا ينقطع إلا بإعادة التشغيل. وتشحن البلازما سطح المركبة، وقد يحرق تفريغها الإلكترونيات أو يحاكي الأوامر. وعبر السنين تُتلف البروتونات الخلايا الشمسية والحساسات. وتسخّن العاصفة الغلاف الجوي العلوي حتى ينتفخ: فعلى ارتفاع 400 كم قد تقفز المقاومة على قمر منخفض المدار أضعافًا، فيهبط مبكرًا، كما اكتشفت 40 قمر ستارلينك في فبراير 2022 حين أسقطتها عاصفة متوسطة قبل أن تصعد. ويرد المهندسون بذاكرة مصححة للأخطاء ومؤقتات حارسة وقطع تتحمل الإشعاع وأوضاع أمان وهوامش للمقاومة، وهي الإجراءات المشروحة في درس المدارات والفضاء وفي هندسة الفضاء.",cap:"فبراير 2022: عاصفة مغناطيسية متوسطة كلّفت 40 قمر ستارلينك جديدًا."}},
{en:{title:"Radiation and the human body",tag:"dose, shielding, and the storm shelter",body:"Radiation dose is measured in sieverts, and the numbers set the rules. A chest CT scan is about 7 millisieverts; six months on the ISS, partly protected by the magnetosphere, adds about 80; a return trip to Mars without better shielding would approach 1,000, brushing astronaut career limits set for cancer risk. The danger spikes during solar particle events, when a flare or CME accelerates protons to near light speed. Crews then shelter in the most shielded spot, behind water and food stores, because hydrogen-rich material stops protons far better than metal per kilogram. That is why storm shelters on deep-space craft are wrapped in water tanks, and why storm forecasts matter to people, not just machines.",cap:"Water is the best shield per kilogram, so the storm shelter doubles as the pantry."},
 ar:{title:"الإشعاع وجسم الإنسان",tag:"الجرعة والتدريع وملاذ العاصفة",body:"تُقاس جرعة الإشعاع بالسيفرت، والأرقام هي التي تضع القواعد. فصورة مقطعية للصدر تعطي نحو 7 مللي سيفرت؛ وستة أشهر على المحطة الدولية، المحمية جزئيًا بالغلاف المغناطيسي، تضيف نحو 80؛ ورحلة ذهاب وعودة إلى المريخ دون تدريع أفضل تقترب من 1,000، ملامسةً حدود الجرعة المهنية للرواد الموضوعة لمخاطر السرطان. ويشتد الخطر أثناء أحداث الجسيمات الشمسية، حين تسرّع التوهجات أو الانبعاثات البروتونات إلى قرب سرعة الضوء. فيلجأ الطاقم حينها إلى أكثر نقطة مدرّعة، خلف مخازن الماء والغذاء، لأن المواد الغنية بالهيدروجين توقف البروتونات أفضل بكثير من المعدن لكل كيلوغرام. ولهذا تُلفّ ملاذات العواصف في مركبات الفضاء العميق بخزانات الماء، ولهذا تهمّ تنبؤات العواصف البشر لا الآلات فقط.",cap:"الماء أفضل درع لكل كيلوغرام، لذلك يكون ملاذ العاصفة هو المخزن نفسه."}},
{en:{title:"Forecasting space weather",tag:"watching the Sun from a million miles closer",body:"Space weather is forecast like weather, with upstream sensors. ACE and DSCOVR sit at the L1 point, about 1.5 million km sunward of Earth, measuring the solar wind's speed, density and magnetic field before it arrives: 15 to 60 minutes of warning. Coronagraphs on SOHO and the Solar Orbiter watch CMEs leave the Sun, giving one to four days of heads-up, though the critical southward field cannot be known until the cloud passes L1. Forecasters at NOAA's Space Weather Prediction Center issue watches and warnings on the R, S and G scales, for radio blackouts, solar radiation storms and geomagnetic storms. Grid operators reconfigure, airlines reroute polar flights, satellite teams delay maneuvers, and aurora watchers grab cameras. The models keep improving, but the star they watch still surprises us.",cap:"L1 gives under an hour of certainty and days of warning; forecasters work with both."},
 ar:{title:"التنبؤ بطقس الفضاء",tag:"مراقبة الشمس من مسافة أقرب بمليون ميل",body:"يُتنبأ بطقس الفضاء كما يُتنبأ بالطقس، بحساسات في المنبع. يرقد ACE و DSCOVR عند نقطة لاغرانج الأولى، على نحو 1.5 مليون كم نحو الشمس من الأرض، فيقيسان سرعة الرياح الشمسية وكثافتها ومجالها قبل وصولها: من 15 إلى 60 دقيقة من التحذير. وترصد أجهزة قياس الإكليل على SOHO والمسبار الشمسي الانبعاثات لحظة مغادرة الشمس، فتعطي إنذارًا مبكرًا من يوم إلى أربعة أيام، وإن كان اتجاه المجال جنوبًا، وهو العامل الحاسم، لا يُعرف حتى يمر السحاب بالنقطة L1. ويصدر متنبئو مركز التنبؤ بطقس الفضاء الأمريكي مراقبات وتحذيرات على المقاييس R وS وG لانقطاعات الراديو وعواصف الإشعاع الشمسية والعواصف المغناطيسية الأرضية. فيعيد مشغلو الشبكات تشكيلها، وتحوّل شركات الطيران مساراتها القطبية، وتؤجل فرق الأقمار المناورات، ويلتقط مراقبو الشفق كاميراتهم. والنماذج تتحسن باستمرار، لكن النجم الذي تراقبه لا يزال يفاجئنا.",cap:"تعطي L1 أقل من ساعة من اليقين وأيامًا من الإنذار، والمتنبئون يعملون بكليهما."}}
];
window.WXL=WXL;

const WXQ=[
{en:{q:"A flare and a CME leave the Sun together. Which arrives first?",o:["The flare, in about 8 minutes","The CME, in about 8 minutes","They arrive together","Neither reaches Earth"],a:0},
 ar:{q:"انطلق توهج وانبعاث كتلي من الشمس معًا. أيهما يصل أولًا؟",o:["التوهج، خلال نحو 8 دقائق","الانبعاث الكتلي، خلال نحو 8 دقائق","يصلان معًا","لا يصل أي منهما إلى الأرض"],a:0}},
{en:{q:"Sunspot numbers rise and fall over a cycle of about…",o:["11 years","11 months","11 days","110 years"],a:0},
 ar:{q:"يصعد عدد البقع الشمسية ويهبط خلال دورة نحو…",o:["11 عامًا","11 شهرًا","11 يومًا","110 أعوام"],a:0}},
{en:{q:"The solar wind's magnetic field winds into a spiral because…",o:["the Sun rotates while the wind flows outward","Earth's magnet pulls it","the Moon stirs it","light bends it"],a:0},
 ar:{q:"يلتف المجال المغناطيسي للرياح الشمسية حلزونًا لأن…",o:["الشمس تدور بينما تنساب الرياح إلى الخارج","مغناطيس الأرض يشده","القمر يحرّكه","الضوء يحنيه"],a:0}},
{en:{q:"The magnetopause is…",o:["the boundary where Earth's field meets the solar wind","the core of the Sun","a type of aurora","a satellite instrument"],a:0},
 ar:{q:"الغلاف الساكن المغناطيسي (magnetopause) هو…",o:["الحد حيث يلتقي مجال الأرض بالرياح الشمسية","لبّ الشمس","نوع من الشفق","جهاز على قمر صناعي"],a:0}},
{en:{q:"Energy enters the magnetosphere most easily when the arriving field points…",o:["south, opposite to Earth's field","north, with Earth's field","straight up","it makes no difference"],a:0},
 ar:{q:"تدخل الطاقة إلى الغلاف المغناطيسي بسهولة أكبر حين يتجه المجال القادم…",o:["جنوبًا، معاكسًا لمجال الأرض","شمالًا، مع مجال الأرض","رأسيًا للأعلى","لا فرق"],a:0}},
{en:{q:"The Van Allen belts were discovered by…",o:["Explorer 1 in 1958","Apollo 11 in 1969","Hubble in 1990","Voyager 1 in 2012"],a:0},
 ar:{q:"اكتشف حزامَي فان ألين…",o:["إكسبلورر 1 عام 1958","أبولو 11 عام 1969","هابل عام 1990","فوياجر 1 عام 2012"],a:0}},
{en:{q:"The South Atlantic Anomaly matters to satellites because there…",o:["the radiation belts dip closer to Earth","gravity is zero","GPS stops working","the atmosphere ends"],a:0},
 ar:{q:"يهمّ شذوذ جنوب الأطلسي الأقمارَ لأن…",o:["أحزمة الإشعاع تنخفض هناك مقتربة من الأرض","الجاذبية معدومة","GPS يتوقف عن العمل","الغلاف الجوي ينتهي"],a:0}},
{en:{q:"The 1989 Quebec blackout was caused by…",o:["storm-induced currents in the power grid","a lightning strike","a software bug","an eclipse"],a:0},
 ar:{q:"سبب انقطاع كهرباء كيبيك عام 1989 كان…",o:["تيارات ولّدتها العاصفة في شبكة الكهرباء","صاعقة برق","خطأ برمجيًا","كسوفًا"],a:0}},
{en:{q:"A single-event upset is…",o:["a memory bit flipped by one energetic particle","a failed launch","a broken solar panel","a software update"],a:0},
 ar:{q:"اضطراب الحدث الواحد هو…",o:["بتّ ذاكرة قلبه جسيم نشط واحد","إطلاق فاشل","لوح شمسي مكسور","تحديث برمجي"],a:0}},
{en:{q:"In February 2022, dozens of new Starlink satellites were lost because a storm…",o:["puffed up the atmosphere and increased drag","flipped their bits","froze their batteries","blinded their cameras"],a:0},
 ar:{q:"في فبراير 2022 فُقدت عشرات أقمار ستارلينك الجديدة لأن عاصفة…",o:["نفخت الغلاف الجوي فزادت المقاومة","قلبت بتاتها","جمّدت بطارياتها","أعمت كاميراتها"],a:0}},
{en:{q:"The best storm-shelter material per kilogram is…",o:["hydrogen-rich, like water","lead","gold foil","glass"],a:0},
 ar:{q:"أفضل مادة لملاذ العاصفة لكل كيلوغرام هي…",o:["الغنية بالهيدروجين كالماء","الرصاص","رقائق الذهب","الزجاج"],a:0}},
{en:{q:"Monitors at the L1 point give how much warning of a solar-wind change?",o:["15 to 60 minutes","2 seconds","one week","none"],a:0},
 ar:{q:"كم تحذيرًا تعطي المقاييس عند نقطة L1 قبل تغير الرياح الشمسية؟",o:["من 15 إلى 60 دقيقة","ثانيتان","أسبوع واحد","لا شيء"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.wx=WXQ;

const SRC={
"The active Sun":[["NOAA SWPC: solar flares and radio blackouts","https://www.swpc.noaa.gov/phenomena/solar-flares-radio-blackouts"],["NOAA SWPC: solar cycle progression","https://www.swpc.noaa.gov/products/solar-cycle-progression"]],
"The solar wind and the heliosphere":[["NOAA SWPC: the solar wind","https://www.swpc.noaa.gov/phenomena/solar-wind"],["NASA Science: Parker Solar Probe","https://science.nasa.gov/mission/parker-solar-probe/"]],
"Earth's magnetosphere":[["NASA Science: Earth's magnetosphere","https://science.nasa.gov/earth/earths-magnetosphere/"],["NASA Science: Heliophysics","https://science.nasa.gov/heliophysics/"]],
"The Van Allen belts":[["NOAA SWPC: radiation belts","https://www.swpc.noaa.gov/phenomena/radiation-belts"],["NASA Science: Van Allen Probes","https://science.nasa.gov/mission/van-allen-probes/"]],
"Geomagnetic storms and the aurora":[["NOAA SWPC: geomagnetic storms","https://www.swpc.noaa.gov/phenomena/geomagnetic-storms"],["NOAA SWPC: the aurora","https://www.swpc.noaa.gov/phenomena/aurora"]],
"Radiation versus satellites":[["NOAA SWPC: solar radiation storms","https://www.swpc.noaa.gov/phenomena/solar-radiation-storm"],["ESA Space Safety: space weather","https://www.esa.int/Space_Safety/Space_weather"]],
"Radiation and the human body":[["NASA Human Research Program: space radiation","https://www.nasa.gov/hrp/space-radiation/"],["NOAA SWPC: the NOAA space weather scales","https://www.swpc.noaa.gov/noaa-scales-explanation"]],
"Forecasting space weather":[["NOAA Space Weather Prediction Center","https://www.swpc.noaa.gov/"],["NOAA SWPC: real-time solar wind (ACE / DSCOVR)","https://www.swpc.noaa.gov/products/real-time-solar-wind"],["NASA Science: SOHO","https://science.nasa.gov/mission/soho/"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

/* ---------- Race the Storm lab ---------- */
const AU=149.6e6,X0=9; /* km; g/cm2 of aluminium for storm protons */
const S={v:800,sh:4,k:0,timer:null,launched:false};
const etaH=v=>AU/v/3600;
const doseFrac=x=>Math.exp(-x/X0);
const shieldMass=x=>10*x; /* kg per m2 of aluminium */
function fmtEta(h){
  if(h<48)return Math.round(h)+" h";
  return (h/24).toFixed(1)+" d";
}
function drawWx(){
  const cv=document.getElementById("wxCv");if(!cv)return;
  const W=640,H=400,g=fitCanvas(cv,W,H);
  const sx=80,sy=H/2,ex=W-90,ey=H/2,k=S.k;
  g.fillStyle="#050a1e";g.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){g.fillStyle="rgba(255,255,255,"+(0.2+((i*37)%10)/22)+")";g.fillRect((i*97)%W,(i*53)%H,1.4,1.4)}
  /* Parker spiral field lines */
  g.strokeStyle="rgba(255,212,121,.22)";g.lineWidth=1;
  for(let s2=0;s2<6;s2++){
    const a0=s2*Math.PI/3;
    g.beginPath();
    for(let r=26;r<300;r+=8){
      const a=a0+r*0.006;
      const px=sx+r*Math.cos(a),py=sy+r*Math.sin(a)*0.62;
      r===26?g.moveTo(px,py):g.lineTo(px,py);
    }
    g.stroke();
  }
  /* Sun */
  const gr=g.createRadialGradient(sx,sy,4,sx,sy,30);
  gr.addColorStop(0,"#fff4cf");gr.addColorStop(0.5,"#ffd479");gr.addColorStop(1,"rgba(255,157,92,0)");
  g.fillStyle=gr;g.beginPath();g.arc(sx,sy,30,0,7);g.fill();
  g.fillStyle="#ffd479";g.beginPath();g.arc(sx,sy,15,0,7);g.fill();
  /* Earth + magnetosphere (compressed when the storm is close) */
  const press=k>0.85?1-(k-0.85)*2:1;
  g.strokeStyle="rgba(86,228,255,.5)";g.lineWidth=1.4;
  for(const rr of [22,32]){
    g.beginPath();
    g.ellipse(ex,ey,rr*press,rr*0.8,-0.35,0,7);
    g.stroke();
  }
  g.fillStyle="#1c4d8f";g.beginPath();g.arc(ex,ey,11,0,7);g.fill();
  g.fillStyle="#3f9e5f";g.beginPath();g.arc(ex-3,ey-3,4,0,7);g.fill();
  if(k>=1){ /* aurora flash */
    g.fillStyle="rgba(92,242,160,.9)";
    g.beginPath();g.arc(ex,ey-10,3,0,7);g.fill();
    g.beginPath();g.arc(ex,ey+10,3,0,7);g.fill();
  }
  /* the CME cloud */
  if(S.launched||k>0){
    const cx=sx+(ex-sx)*k,cy=sy+(ey-sy)*k;
    for(let i=0;i<26;i++){
      const a=i*2.39996,r=(i%7)*4+6+18*k;
      const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*0.7;
      g.fillStyle="rgba(255,157,92,"+(0.85-i*0.025)+")";
      g.beginPath();g.arc(px,py,3.5-(i%3),0,7);g.fill();
    }
    g.strokeStyle="rgba(255,157,92,.8)";g.lineWidth=2;
    g.beginPath();g.arc(cx,cy,10+16*k,-0.6,0.6);g.stroke();
    g.beginPath();g.arc(cx,cy,10+16*k,Math.PI-0.6,Math.PI+0.6);g.stroke();
  }
  /* dose bar + shield mass bar */
  const bx=W-180,bw=150;
  const fr=doseFrac(S.sh),ms=shieldMass(S.sh);
  g.fillStyle="rgba(5,10,30,.78)";g.fillRect(bx-12,10,bw+24,86);
  g.font="11px system-ui,sans-serif";g.textAlign="left";
  g.fillStyle="#cfe";g.fillText(t("wxDose"),bx-6,24);
  g.fillStyle="#22304f";g.fillRect(bx,28,bw,12);
  g.fillStyle=fr>0.5?"#ff5a5f":fr>0.2?"#ffd479":"#5cf2a0";
  g.fillRect(bx,28,Math.max(2,bw*fr),12);
  g.fillStyle="#cfe";g.fillText(t("wxMass"),bx-6,58);
  g.fillStyle="#22304f";g.fillRect(bx,62,bw,12);
  g.fillStyle="#ac8bff";g.fillRect(bx,62,Math.min(bw,bw*ms/200),12);
  g.fillStyle="#9fb0d8";g.fillText(Math.round(fr*100)+"% · "+Math.round(ms)+" kg/m²",bx,88);
  /* readouts */
  const rd=document.getElementById("wxRead");
  if(rd){
    const row=(a,b)=>`<div><i>${a}</i><b>${b}</b></div>`;
    const left=Math.max(0,(1-k))*149.6;
    rd.innerHTML=row(t("wxDist"),left.toFixed(1)+" M km")+row(t("wxEta"),fmtEta(etaH(S.v)))+row(t("wxSpeed"),S.v+" km/s")+row(t("wxShield"),S.sh+" g/cm²");
  }
  const v=document.getElementById("wxVerdict");
  if(v){
    if(k>=1){
      v.textContent=(etaH(S.v)<24?t("wxV1"):t("wxV0"))+" · "+(fr>0.5?t("wxDoseHi"):t("wxDoseOk"));
      v.className="mp-verdict "+((etaH(S.v)<24||fr>0.5)?"r0":"r1");
    }else{v.textContent="";v.className="mp-verdict"}
  }
}
function stopWx(){if(S.timer){clearInterval(S.timer);S.timer=null}}
function playWx(){
  stopWx();S.k=0;S.launched=true;
  const step=1/110;
  S.timer=setInterval(()=>{
    if(!document.getElementById("wxCv")){stopWx();return}
    S.k=Math.min(1,S.k+step);drawWx();if(S.k>=1)stopWx();
  },33);
}
function renderWx(){
  const root=document.getElementById("wxRoot");if(!root)return;
  stopWx();
  root.innerHTML=`
  <section class="panel" id="wxLab">
    <h2>${t("wxLabTitle")}</h2><p class="hint">${t("wxLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("wxSpeed")}</b> <output id="wxVOut"></output></span><input type="range" id="wxV" min="300" max="3000" step="50" value="${S.v}"></label>
      <label><span><b>${t("wxShield")}</b> <output id="wxSOut"></output></span><input type="range" id="wxS" min="0" max="20" step="0.5" value="${S.sh}"></label>
    </div>
    <canvas id="wxCv" style="width:100%;max-width:640px;aspect-ratio:8/5;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("wxLabTitle")}"></canvas>
    <div class="mp-verdict" id="wxVerdict" aria-live="polite"></div>
    <div class="readouts" id="wxRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" class="primary" id="wxGo">${t("wxGo")}</button><button type="button" id="wxReset">${t("wxReset")}</button></div>
    <p class="note">${t("wxNote")}</p>
  </section>
  <section class="panel"><h2>${t("wxLessonsTitle")}</h2><div class="lessons" id="wxLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-wx"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="wx"></div></section>`;
  mountAcc(document.getElementById("wxLessons"),WXL,-1);
  const iv=document.getElementById("wxV"),is=document.getElementById("wxS");
  const lab=()=>{document.getElementById("wxVOut").textContent=S.v+" km/s";document.getElementById("wxSOut").textContent=S.sh+" g/cm²"};
  lab();
  iv.addEventListener("input",()=>{S.v=+iv.value;lab();drawWx()});
  is.addEventListener("input",()=>{S.sh=+is.value;lab();drawWx()});
  document.getElementById("wxGo").addEventListener("click",playWx);
  document.getElementById("wxReset").addEventListener("click",()=>{S.v=800;S.sh=4;S.k=0;S.launched=false;iv.value=800;is.value=4;lab();drawWx()});
  S.k=0;S.launched=false;drawWx();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k2=el.dataset.i18n;if(STR[LANG][k2])el.textContent=STR[LANG][k2]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderWx);
renderWx();
})();
