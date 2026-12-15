/* Space in the UAE area: 8 lessons, timeline + signal-delay lab, quiz. Facts checked 2026-12-05 against UAE Space Agency, MBRSC, NASA, WAM and SPA pages (see sources.js). */
(function(){
"use strict";
const UPD_EN="5 December 2026",UPD_AR="5 ديسمبر 2026";
Object.assign(STR.en,{areaUae:"Space in the UAE",areaDescUae:"Hope Probe, Rashid, astronauts, satellites and the road to the asteroid belt",
uaLabTitle:"Try it: the UAE space timeline",uaLabHint:"Filter the milestones from 2009 to 2028. Items marked planned are not launched yet and dates can change.",
uaAll:"All",uaSat:"Satellites",uaPlan:"Planets and Moon",uaPpl:"People",uaStr:"Strategy",uaPlanned:"Planned",uaDone:"Done",
uaDelayTitle:"Try it: how long does a signal take?",uaDelayHint:"Radio travels at the speed of light. Pick a distance and see the one-way delay for a message to or from a spacecraft.",
uaDist:"Distance from Earth",uaMoon:"Moon",uaMarsN:"Mars (closest)",uaMarsF:"Mars (farthest)",uaOne:"One-way delay",uaRound:"Round trip",
uaDelayNote:"Mars is between about 55 and 400 million km from Earth, so Hope's signals take roughly 3 to 22 minutes to arrive. Mission control cannot joystick a probe: it sends commands and waits.",
uaUpdated:"Last updated: "+UPD_EN+". Planned dates (marked planned) can change.",uaLessonsTitle:"Lessons"});
Object.assign(STR.ar,{areaUae:"الفضاء في الإمارات",areaDescUae:"مسبار الأمل وراشد والرواد والأقمار والطريق إلى حزام الكويكبات",
uaLabTitle:"جرّب: الخط الزمني للفضاء الإماراتي",uaLabHint:"صفِّ المحطات من 2009 إلى 2028. العناصر المعلّمة «مخطط» لم تُطلق بعد وقد تتغير مواعيدها.",
uaAll:"الكل",uaSat:"الأقمار",uaPlan:"الكواكب والقمر",uaPpl:"الأشخاص",uaStr:"الاستراتيجية",uaPlanned:"مخطط",uaDone:"أُنجز",
uaDelayTitle:"جرّب: كم تستغرق الإشارة؟",uaDelayHint:"ينتقل الراديو بسرعة الضوء. اختر مسافة وانظر إلى زمن التأخير في اتجاه واحد لرسالة من مركبة أو إليها.",
uaDist:"البعد عن الأرض",uaMoon:"القمر",uaMarsN:"المريخ (الأقرب)",uaMarsF:"المريخ (الأبعد)",uaOne:"التأخير في اتجاه واحد",uaRound:"الذهاب والإياب",
uaDelayNote:"يبعد المريخ عن الأرض بين نحو 55 و400 مليون كم، لذلك تصل إشارات الأمل بعد نحو 3 إلى 22 دقيقة. لا يستطيع مركز التحكم قيادة المسبار بعصا تحكم: يرسل الأوامر وينتظر.",
uaUpdated:"آخر تحديث: "+UPD_AR+". المواعيد المعلّمة «مخطط» قد تتغير.",uaLessonsTitle:"الدروس"});

const UAL=[
{en:{title:"The Hope Probe: Emirates Mars Mission",tag:"first Arab mission to another planet",body:"The Hope Probe left Tanegashima, Japan, on 20 July 2020 and entered Mars orbit on 9 February 2021, making the UAE the fifth space agency to reach Mars. It is the first interplanetary mission by an Arab nation. Its three instruments watch the Martian atmosphere: EXI takes images, EMIRS reads infrared and EMUS reads ultraviolet. Hope found new details of Mars's auroras and made close flybys of the moon Deimos. By February 2026 it had gathered about 10 terabytes of data in 16 public releases, and the UAE Space Agency extended the mission to 2028. Why it matters: it shows a new space nation can reach Mars on its first interplanetary mission, and its open data helps scientists everywhere. Try it: list the three questions Hope's instruments try to answer."},
 ar:{title:"مسبار الأمل: مشروع الإمارات لاستكشاف المريخ",tag:"أول مهمة عربية إلى كوكب آخر",body:"انطلق مسبار الأمل من تانيغاشيما في اليابان يوم 20 يوليو 2020، ودخل مدار المريخ يوم 9 فبراير 2021، فصارت الإمارات خامس جهة تصل إلى المريخ. وهي أول مهمة بين الكواكب لدولة عربية. وتراقب أجهزته الثلاثة الغلاف الجوي للمريخ: EXI يلتقط الصور، و EMIRS يقرأ الأشعة تحت الحمراء، و EMUS يقرأ فوق البنفسجية. واكتشف الأمل تفاصيل جديدة في شفق المريخ، وحلّق قرب القمر ديموس. وبحلول فبراير 2026 جمع نحو 10 تيرابايت من البيانات في 16 إصدارًا مفتوحًا، ومدّدت وكالة الإمارات للفضاء المهمة حتى 2028. لماذا يهم: يثبت أن دولة جديدة في الفضاء تستطيع بلوغ المريخ في أول مهمة بين الكواكب، وتفيد بياناتها المفتوحة العلماء في كل مكان. جرّب: اكتب الأسئلة الثلاثة التي تحاول أجهزة الأمل الإجابة عنها."}},
{en:{title:"The Rashid rovers",tag:"from a setback to the far side of the Moon",body:"Rashid 1 was the UAE's first Moon rover. It rode on the Japanese ispace lander Hakuto-R Mission 1, which crashed during its landing attempt in April 2023, so the rover never drove. MBRSC said it had met its goal of designing and building the rover and carried on. Rashid Rover 2 is now being prepared for the far side of the Moon aboard Firefly's Blue Ghost Mission 2, planned for 2027. In September 2026 MBRSC announced that its ground-penetrating radar transmitter, RTx, was integrated on the rover. Why it matters: it shows how hard landing is, and that a failure still teaches engineers what to fix. Try it: write down three things that must go right between launch and the first wheel turn."},
 ar:{title:"مركبتا راشد",tag:"من انتكاسة إلى الجانب البعيد من القمر",body:"كان راشد 1 أول مستكشف إماراتي للقمر. حملته مركبة الهبوط اليابانية هاكوتو-آر من شركة ispace ، وقد تحطمت أثناء محاولة الهبوط في أبريل 2023، فلم يتحرك المستكشف على السطح. وقال مركز محمد بن راشد للفضاء إنه حقق هدفه في تصميم المستكشف وبنائه، ثم واصل العمل. ويُجهَّز الآن راشد 2 للجانب البعيد من القمر على متن مركبة بلو غوست 2 من شركة فايرفلاي، المخطط لها في 2027. وفي سبتمبر 2026 أعلن المركز اكتمال تركيب مرسل الرادار الأرضي RTx على المستكشف. لماذا يهم: يوضح مدى صعوبة الهبوط، وأن الفشل يعلّم المهندسين ما يجب إصلاحه. جرّب: اكتب ثلاثة أشياء يجب أن تنجح بين الإطلاق ودوران العجلة الأولى."}},
{en:{title:"MBRSC and its satellites",tag:"from DubaiSat to MBZ-SAT",body:"The Mohammed Bin Rashid Space Centre in Dubai builds the UAE's Earth-observation satellites. DubaiSat-1 launched in 2009 and DubaiSat-2 in 2013, both built with a partner. KhalifaSat, launched on 29 October 2018, was the first satellite designed and built entirely in the UAE, by Emirati engineers. Student CubeSats such as Nayif-1 (2017) and HCT-SAT 1 trained the next generation. MBZ-SAT, launched on 14 January 2025, is described by MBRSC as the most advanced satellite in the region, and it sends high-resolution images for the environment, infrastructure and disaster relief. Why it matters: Earth-observation satellites give the UAE its own eyes on its land and coast. Try it: pick a place you know and say what a satellite photo of it could show."},
 ar:{title:"مركز محمد بن راشد للفضاء وأقماره",tag:"من دبي سات إلى MBZ-SAT",body:"يبني مركز محمد بن راشد للفضاء في دبي أقمار الإمارات لمراقبة الأرض. أُطلق دبي سات-1 سنة 2009 ودبي سات-2 سنة 2013، وكلاهما بُني بالتعاون مع شريك. أما خليفة سات، الذي أُطلق في 29 أكتوبر 2018، فكان أول قمر صُمم وصُنع بالكامل في الإمارات على أيدي مهندسين إماراتيين. وساهمت أقمار الطلبة الصغيرة مثل نايف-1 (2017) و HCT-SAT 1 في تدريب الجيل التالي. أما MBZ-SAT الذي أُطلق في 14 يناير 2025 فيصفه المركز بأنه الأكثر تقدمًا في المنطقة، ويرسل صورًا عالية الدقة لمراقبة البيئة والبنية التحتية والإغاثة من الكوارث. لماذا يهم: أقمار مراقبة الأرض تمنح الإمارات عينًا خاصة على أرضها وسواحلها. جرّب: اختر مكانًا تعرفه وقل ماذا يمكن أن تُظهر صورة قمر صناعي له."}},
{en:{title:"The UAE Space Agency and the National Space Strategy 2031",tag:"a plan for a space economy",body:"The UAE Space Agency was created in 2014 by Federal Decree-Law No. 1 and organises and supervises the national space sector. A space law followed in 2019. The UAE Cabinet approved the National Space Strategy 2031 on 29 March 2026. Its key targets include doubling space economy revenues, doubling the number of national space companies and start-ups, and doubling export markets, with the UAE ranking among the top 10 space economies by 2031. By March 2026 the UAE had developed and launched 30 satellites. The plan treats space as an economy and a source of skilled jobs, not only as missions. Why it matters: an agency and a strategy turn single missions into a long-term sector with jobs. Try it: re-read the strategy's aims and name one skill you would need to join it."},
 ar:{title:"وكالة الإمارات للفضاء والاستراتيجية الوطنية للفضاء 2031",tag:"خطة لاقتصاد فضائي",body:"أُنشئت وكالة الإمارات للفضاء سنة 2014 بمرسوم بقانون اتحادي رقم 1، وهي تنظّم قطاع الفضاء الوطني وتشرف عليه. وتلاه قانون للفضاء سنة 2019. واعتمد مجلس الوزراء الاستراتيجية الوطنية للفضاء 2031 يوم 29 مارس 2026. ومن أهدافها الرئيسية مضاعفة إيرادات اقتصاد الفضاء، ومضاعفة عدد الشركات الوطنية الناشئة والقائمة في الفضاء، ومضاعفة أسواق التصدير، مع أن تكون الإمارات بين أفضل 10 اقتصادات فضائية بحلول 2031. وحتى مارس 2026 كانت الإمارات قد طوّرت وأطلقت 30 قمرًا اصطناعيًا. وتنظر الخطة إلى الفضاء بوصفه اقتصادًا ومصدرًا لوظائف ماهرة، لا مهمات فحسب. لماذا يهم: الوكالة والاستراتيجية تحوّلان المهمات المنفردة إلى قطاع طويل الأمد يوفر وظائف. جرّب: أعد قراءة أهداف الاستراتيجية وسمِّ مهارة واحدة تحتاجها للمشاركة فيها."}},
{en:{title:"Emirati astronauts",tag:"from the ISS to a new generation",body:"The UAE Astronaut Programme began in April 2017. Hazzaa AlMansoori became the first Emirati in space, flying to the International Space Station on 25 September 2019 for eight days. Sultan AlNeyadi launched on 2 March 2023 and returned on 4 September 2023, the longest Arab space mission, and became the first Arab to spacewalk, for 7 hours and 1 minute. Nora AlMatrooshi and Mohammad AlMulla were announced in April 2021 as the second group, and trained with NASA's 2021 astronaut candidate class. Why it matters: astronauts make space real for students, and every flight depends on a large team on the ground. Try it: list the ground jobs that support one astronaut in orbit."},
 ar:{title:"رواد الفضاء الإماراتيون",tag:"من المحطة الدولية إلى جيل جديد",body:"بدأ برنامج الإمارات لرواد الفضاء في أبريل 2017. وأصبح هزاع المنصوري أول إماراتي في الفضاء حين سافر إلى محطة الفضاء الدولية يوم 25 سبتمبر 2019 لمدة ثمانية أيام. وانطلق سلطان النيادي يوم 2 مارس 2023 وعاد يوم 4 سبتمبر 2023 في أطول مهمة فضائية عربية، وأصبح أول عربي يمشي في الفضاء، لمدة 7 ساعات ودقيقة واحدة. وأُعلن عن نورا المطروشي ومحمد الملا في أبريل 2021 بوصفهما الدفعة الثانية، وتدربا مع دفعة مرشحي ناسا لعام 2021. لماذا يهم: رواد الفضاء يجعلون الفضاء قريبًا من الطلاب، وكل رحلة تعتمد على فريق كبير على الأرض. جرّب: اذكر الوظائف الأرضية التي تدعم رائد فضاء واحدًا في المدار."}},
{en:{title:"The space economy and careers",tag:"jobs that did not exist twenty years ago",body:"More than 170 organisations now work in the UAE space economy, and their number tripled between 2020 and 2025. The 2026 Space Economic Survey found spending grew 27.1 percent to AED 5.52 billion, and 48 percent of it came from the commercial sector. Companies such as Space42 run Earth-observation satellites and turn the images into data for emergency response and infrastructure. Between 2015 and 2025 the number of UAE universities offering aerospace and space degrees roughly doubled, so a student can now follow a space career without leaving the country. Why it matters: the space sector needs engineers, data analysts, lawyers and technicians, not only astronauts. Try it: choose one career here and find the lesson in this lab that teaches its first skill."},
 ar:{title:"اقتصاد الفضاء والوظائف",tag:"مهن لم تكن موجودة قبل عشرين سنة",body:"تعمل اليوم أكثر من 170 جهة في اقتصاد الفضاء الإماراتي، وقد تضاعف عددها ثلاث مرات بين 2020 و2025. ووجد مسح اقتصاد الفضاء لعام 2026 أن الإنفاق نما بنسبة 27.1 بالمئة ليبلغ 5.52 مليار درهم، وجاءت 48 بالمئة منه من القطاع التجاري. وتشغّل شركات مثل Space42 أقمارًا لمراقبة الأرض وتحوّل صورها إلى بيانات للاستجابة للطوارئ والبنية التحتية. وبين 2015 و2025 تضاعف تقريبًا عدد الجامعات الإماراتية التي تقدّم برامج في الفضاء والطيران، فصار بإمكان الطالب أن يبني مسارًا مهنيًا في الفضاء دون أن يغادر بلده. لماذا يهم: قطاع الفضاء يحتاج مهندسين ومحللي بيانات ومحامين وفنيين، لا رواد الفضاء فقط. جرّب: اختر وظيفة واحدة هنا وابحث عن الدرس في هذا المعمل الذي يعلّم أول مهاراتها."}},
{en:{title:"Beyond Mars: the Asteroid Belt mission and the Arab space scene",tag:"MBR Explorer and neighbours",body:"The Emirates Mission to the Asteroid Belt will send the MBR Explorer probe to study seven asteroids between Mars and Jupiter. Launch is planned for the first quarter of 2028, March in current reports, on a Japanese H3 rocket from Tanegashima, and the probe will travel about five billion kilometres. In 2026 it completed vibration tests and moved to thermal vacuum tests. The region is growing too: Saudi Arabia's satellite Shams flew on NASA's Artemis II in April 2026, and Saudi Arabia approved a joint satellite with Egypt in June 2026. Why it matters: a long trip to the asteroid belt tests navigation, power and communication at a new scale. Try it: use the signal-delay idea from the rover lessons to explain why a distant probe must act on its own."},
 ar:{title:"ما بعد المريخ: مهمة حزام الكويكبات والمشهد الفضائي العربي",tag:"مسبار MBR Explorer وجيران",body:"ستُرسل مهمة الإمارات لحزام الكويكبات المسبار MBR Explorer لدراسة سبعة كويكبات بين المريخ والمشتري. والإطلاق مخطط في الربع الأول من 2028، وفي مارس بحسب التقارير الحالية، على صاروخ H3 الياباني من تانيغاشيما، وسيقطع المسبار نحو خمسة مليارات كيلومتر. وفي 2026 أنهى اختبارات الاهتزاز وانتقل إلى اختبارات الفراغ الحراري. والمنطقة كلها تتحرك: فقد طار القمر السعودي «شمس» على متن أرتميس 2 من ناسا في أبريل 2026، ووافقت السعودية في يونيو 2026 على قمر مشترك مع مصر. لماذا يهم: الرحلة الطويلة إلى حزام الكويكبات تختبر الملاحة والطاقة والاتصال بمقياس جديد. جرّب: استخدم فكرة تأخر الإشارة من دروس المركبات الجوالة لتشرح لماذا يجب أن يتصرف مسبار بعيد وحده."}},
{en:{title:"The Emirates and the Moon",tag:"when plans change",body:"In January 2024 NASA and MBRSC agreed that the UAE would provide the Crew and Science Airlock for Gateway, a planned station orbiting the Moon, and that NASA would fly an Emirati astronaut to it. On 24 March 2026 NASA paused Gateway as a standalone station and shifted its focus to a Moon surface base. MBRSC said on 27 March that its partnership with NASA and its Artemis engagement continue. Space plans change, and the UAE's own lunar mission, Rashid Rover 2, remains planned for 2027. Why it matters: the Moon is where the UAE's rover and astronaut work can meet. Try it: look at the Moon tonight and decide where you would land a rover, and why."},
 ar:{title:"الإمارات والقمر",tag:"حين تتغير الخطط",body:"في يناير 2024 اتفقت ناسا ومركز محمد بن راشد للفضاء على أن توفر الإمارات حجرة العبور للطاقم والعلوم لمحطة غيتواي، وهي محطة مخططة تدور حول القمر، وأن تُرسل ناسا رائد فضاء إماراتيًا إليها. وفي 24 مارس 2026 أوقفت ناسا مشروع غيتواي بوصفه محطة مستقلة وحوّلت تركيزها إلى قاعدة على سطح القمر. وقال المركز يوم 27 مارس إن شراكته مع ناسا ومشاركته في أرتميس مستمرتان. وخطط الفضاء تتغير، وتبقى مهمة الإمارات القمرية الخاصة، راشد 2، مخططة لسنة 2027. لماذا يهم: القمر هو المكان الذي قد يلتقي فيه عمل الإمارات في المركبات الجوالة والرواد. جرّب: انظر إلى القمر الليلة وقرر أين ستهبط بمركبة، ولماذا."}}];
window.UAL=UAL;

const UAQ=[
{en:{q:"When did the Hope Probe enter Mars orbit?",o:["9 February 2021","20 July 2020","14 January 2025","2 March 2023"],a:0},
 ar:{q:"متى دخل مسبار الأمل مدار المريخ؟",o:["9 فبراير 2021","20 يوليو 2020","14 يناير 2025","2 مارس 2023"],a:0}},
{en:{q:"Which instrument on Hope reads ultraviolet light?",o:["EMUS","EXI","EMIRS","RTx"],a:0},
 ar:{q:"أي جهاز في مسبار الأمل يقرأ الأشعة فوق البنفسجية؟",o:["EMUS","EXI","EMIRS","RTx"],a:0}},
{en:{q:"What happened to Rashid 1?",o:["Its lander crashed in April 2023 before it could drive","It reached Mars in 2021","It is orbiting the Moon today","It was never built"],a:0},
 ar:{q:"ماذا حدث لراشد 1؟",o:["تحطمت مركبة الهبوط في أبريل 2023 قبل أن يتحرك","وصل إلى المريخ سنة 2021","يدور حول القمر اليوم","لم يُبنَ قط"],a:0}},
{en:{q:"Where is Rashid Rover 2 planned to go?",o:["The far side of the Moon","The surface of Mars","An asteroid","Low Earth orbit"],a:0},
 ar:{q:"إلى أين يُخطط أن يذهب راشد 2؟",o:["الجانب البعيد من القمر","سطح المريخ","كويكب","مدار أرضي منخفض"],a:0}},
{en:{q:"Which satellite was the first designed and built entirely in the UAE?",o:["KhalifaSat","DubaiSat-1","DubaiSat-2","Hope"],a:0},
 ar:{q:"أي قمر كان أول قمر صُمم وصُنع بالكامل في الإمارات؟",o:["خليفة سات","دبي سات-1","دبي سات-2","الأمل"],a:0}},
{en:{q:"Who was the first Arab to walk in space?",o:["Sultan AlNeyadi","Hazzaa AlMansoori","Nora AlMatrooshi","Mohammad AlMulla"],a:0},
 ar:{q:"من أول عربي مشى في الفضاء؟",o:["سلطان النيادي","هزاع المنصوري","نورا المطروشي","محمد الملا"],a:0}},
{en:{q:"What does the National Space Strategy 2031 aim to do?",o:["Double the number of space companies and grow the sector's value","Merge all space companies into one","Stop building satellites","Only fund astronauts"],a:0},
 ar:{q:"ماذا تهدف الاستراتيجية الوطنية للفضاء 2031؟",o:["مضاعفة عدد شركات الفضاء ورفع قيمة القطاع","دمج كل شركات الفضاء في شركة واحدة","التوقف عن بناء الأقمار","تمويل الرواد فقط"],a:0}},
{en:{q:"How many asteroids will the MBR Explorer study?",o:["Seven","One","Twenty","Three"],a:0},
 ar:{q:"كم كويكبًا سيدرس المسبار MBR Explorer ؟",o:["سبعة","واحدًا","عشرين","ثلاثة"],a:0}},
{en:{q:"Why did NASA's March 2026 announcement matter to the UAE's airlock?",o:["NASA paused Gateway, the station the airlock was meant for","NASA cancelled the Hope Probe","NASA bought the airlock","The airlock launched early"],a:0},
 ar:{q:"لماذا كان إعلان ناسا في مارس 2026 مهمًا لحجرة العبور الإماراتية؟",o:["أوقفت ناسا غيتواي، المحطة المخصصة لها","ألغت ناسا مسبار الأمل","اشترت ناسا الحجرة","أُطلقت الحجرة مبكرًا"],a:0}},
{en:{q:"A radio signal from Mars at 400 million km takes about…",o:["22 minutes one way","2 seconds one way","4 hours one way","no time at all"],a:0},
 ar:{q:"تستغرق إشارة راديو من المريخ على بعد 400 مليون كم نحو…",o:["22 دقيقة في اتجاه واحد","ثانيتين في اتجاه واحد","4 ساعات في اتجاه واحد","لا وقت على الإطلاق"],a:0}}];
if(typeof QUIZ!=="undefined")QUIZ.uae=UAQ;

/* t=type: s satellites, p planets and Moon, h people, g strategy. st=1 planned. */
const TL=[
{y:"2009",t:"s",en:"DubaiSat-1, the UAE's first Earth-observation satellite, launches.",ar:"إطلاق دبي سات-1، أول قمر إماراتي لمراقبة الأرض."},
{y:"2013",t:"s",en:"DubaiSat-2 launches.",ar:"إطلاق دبي سات-2."},
{y:"2014",t:"g",en:"The UAE Space Agency is created by Federal Decree-Law No. 1.",ar:"إنشاء وكالة الإمارات للفضاء بمرسوم بقانون اتحادي رقم 1."},
{y:"2017",t:"s",en:"Nayif-1, built with Emirati students, launches on 15 February.",ar:"إطلاق نايف-1، المبني مع طلبة إماراتيين، في 15 فبراير."},
{y:"2017",t:"h",en:"The UAE Astronaut Programme begins in April.",ar:"بدء برنامج الإمارات لرواد الفضاء في أبريل."},
{y:"2018",t:"s",en:"KhalifaSat, fully designed and built in the UAE, launches on 29 October.",ar:"إطلاق خليفة سات، المصمم والمصنوع بالكامل في الإمارات، في 29 أكتوبر."},
{y:"2019",t:"h",en:"Hazzaa AlMansoori flies to the ISS on 25 September.",ar:"سفر هزاع المنصوري إلى محطة الفضاء الدولية في 25 سبتمبر."},
{y:"2020",t:"p",en:"The Hope Probe launches toward Mars on 20 July.",ar:"إطلاق مسبار الأمل نحو المريخ في 20 يوليو."},
{y:"2021",t:"p",en:"Hope enters Mars orbit on 9 February.",ar:"دخول الأمل مدار المريخ في 9 فبراير."},
{y:"2021",t:"h",en:"Nora AlMatrooshi and Mohammad AlMulla are announced in April.",ar:"الإعلان عن نورا المطروشي ومحمد الملا في أبريل."},
{y:"2023",t:"p",en:"The Rashid 1 lander crashes in April, before the rover could drive.",ar:"تحطم مركبة هبوط راشد 1 في أبريل قبل أن يتحرك المستكشف."},
{y:"2023",t:"h",en:"Sultan AlNeyadi spends six months on the ISS (2 March to 4 September) and spacewalks.",ar:"قضاء سلطان النيادي ستة أشهر في المحطة (من 2 مارس إلى 4 سبتمبر) ومشيه في الفضاء."},
{y:"2025",t:"s",en:"MBZ-SAT launches on 14 January.",ar:"إطلاق MBZ-SAT في 14 يناير."},
{y:"2026",t:"p",en:"Hope's mission is extended to 2028 (17 February).",ar:"تمديد مهمة الأمل حتى 2028 (17 فبراير)."},
{y:"2026",t:"g",en:"The Cabinet approves the National Space Strategy 2031 (29 March).",ar:"اعتماد مجلس الوزراء الاستراتيجية الوطنية للفضاء 2031 (29 مارس)."},
{y:"2027",t:"p",st:1,en:"Rashid Rover 2 is planned to fly to the Moon's far side on Blue Ghost Mission 2.",ar:"مخطط أن يطير راشد 2 إلى الجانب البعيد من القمر على متن بلو غوست 2."},
{y:"2028",t:"p",st:1,en:"The MBR Explorer is planned to launch toward seven asteroids (first quarter).",ar:"مخطط إطلاق MBR Explorer نحو سبعة كويكبات (الربع الأول)."}];

const UA={f:"all",d:384400,pre:"moon"};
const KM_S=299792.458;
const AR=()=>LANG==="ar";
const nf=(n,d)=>{const x=n.toFixed(d);return AR()?x.replace(/\./g,"\u066b").replace(/\d/g,c=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[c]):x};
function fmtT(s){if(s<60)return nf(s<10?s:Math.round(s),s<10?1:0)+(AR()?" ث":" s");const m=s/60;if(m<60)return nf(m,m<10?1:0)+(AR()?" دقيقة":" min");return nf(m/60,1)+(AR()?" ساعة":" h")}
function fmtD(km){return km>=1e6?nf(km/1e6,km>=1e8?0:1)+(AR()?" مليون كم":" M km"):(AR()?nf(Math.round(km),0).replace(/\u066b/g,""):Math.round(km).toLocaleString("en"))+(AR()?" كم":" km")}
function renderUae(){
  const root=document.getElementById("uaeRoot");if(!root)return;
  root.innerHTML=`
  <section class="panel" id="uaLab">
    <h2>${t("uaLabTitle")}</h2><p class="hint">${t("uaLabHint")}</p>
    <div class="tabs uae-f" id="uaF" role="group"></div>
    <div class="readouts uae-tl" id="uaTL"></div>
    <p class="note">${t("uaUpdated")}</p>
  </section>
  <section class="panel" id="uaDelay">
    <h2>${t("uaDelayTitle")}</h2><p class="hint">${t("uaDelayHint")}</p>
    <div class="tabs uae-f" id="uaP" role="group"></div>
    <div class="sliders"><label><span><b>${t("uaDist")}</b> <output id="uaDOut"></output></span><input type="range" id="uaD" min="0" max="1000" step="1" aria-label="${t("uaDist")}"></label></div>
    <div class="readouts" id="uaRead"></div>
    <p class="note">${t("uaDelayNote")}</p>
  </section>
  <section class="panel"><h2>${t("uaLessonsTitle")}</h2><p class="hint">${t("uaUpdated")}</p><div class="lessons" id="uaLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-uae"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="uae"></div></section>`;
  mountAcc(document.getElementById("uaLessons"),UAL,-1);
  const F=[["all","uaAll"],["s","uaSat"],["p","uaPlan"],["h","uaPpl"],["g","uaStr"]];
  const fe=document.getElementById("uaF");
  function drawTL(){
    fe.innerHTML=F.map(([k,l])=>`<a href="#" role="button" data-k="${k}" aria-pressed="${UA.f===k}" class="${UA.f===k?"on":""}">${t(l)}</a>`).join("");
    fe.querySelectorAll("a").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();UA.f=a.dataset.k;drawTL()}));
    document.getElementById("uaTL").innerHTML=TL.filter(e=>UA.f==="all"||e.t===UA.f).map(e=>`<div><i>${e.y} · ${t(e.st?"uaPlanned":"uaDone")}</i><b>${LANG==="ar"?e.ar:e.en}</b></div>`).join("");
  }
  drawTL();
  const P=[["moon",384400,"uaMoon"],["marsN",54600000,"uaMarsN"],["marsF",401000000,"uaMarsF"]];
  const pe=document.getElementById("uaP"),sl=document.getElementById("uaD");
  const toKm=v=>Math.round(Math.pow(10,5.5+(+v/1000)*3.15));   /* 316 km .. ~400 M km, log scale */
  const toV=km=>Math.round((Math.log10(km)-5.5)/3.15*1000);
  function upd(){
    const km=UA.d,s=km/KM_S;
    document.getElementById("uaDOut").textContent=fmtD(km);
    const row=(k,v)=>`<div><i>${k}</i><b>${v}</b></div>`;
    document.getElementById("uaRead").innerHTML=row(t("uaDist"),fmtD(km))+row(t("uaOne"),fmtT(s))+row(t("uaRound"),fmtT(2*s));
    pe.querySelectorAll("a").forEach(a=>a.classList.toggle("on",a.dataset.k===UA.pre));
  }
  pe.innerHTML=P.map(([k,km,l])=>`<a href="#" role="button" data-k="${k}" data-km="${km}">${t(l)}</a>`).join("");
  pe.querySelectorAll("a").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();UA.d=+a.dataset.km;UA.pre=a.dataset.k;sl.value=toV(UA.d);upd()}));
  sl.value=toV(UA.d);
  sl.addEventListener("input",()=>{UA.d=toKm(sl.value);UA.pre="";upd()});
  upd();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderUae);
renderUae();
})();
