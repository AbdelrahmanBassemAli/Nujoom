"use strict";
/* Why-explanations shown after answering each quiz question (v254). Keyed by exact English question text. */
window.QUIZ_WHY={
"A 5 V pin, an LED dropping 2 V, 15 mA. What resistor?": {
"ar": "يجب أن تأخذ المقاومة الجهد المتبقّي، وهو 5 − 2 = 3 فولت. وبقانون أوم: المقاومة = الجهد ÷ التيار = 3 ÷ 0.015 = 200 أوم.",
"en": "The resistor must drop the leftover voltage: 5 − 2 = 3 V. By Ohm's law, R = V/I = 3 / 0.015 = 200 Ω."
},
"A Hohmann transfer between circular orbits needs…": {
"ar": "يحوّل الحرق الأول المدار الدائري إلى مدار إهليلجي يلامس المدار الهدف، ثم يعيد الحرق الثاني عند الطرف البعيد جعله دائريًّا. وهذان الحرقان هما الحد الأدنى لهذا الانتقال الموفّر للوقود.",
"en": "The first burn stretches the circular orbit into an ellipse that touches the target orbit, and the second burn at the far end circularises it again. Two burns are the minimum for this fuel-efficient transfer."
},
"A Kalman filter weighs each measurement by…": {
"ar": "يثق مرشح كالمان بكل مصدر بحسب درجة عدم يقينه، فالقياس الدقيق يجذب التقدير بقوة بينما لا يحرّكه القياس المشوّش إلا قليلًا. كما يتتبع المرشح كيف يكبر عدم يقين التقدير نفسه أو يصغر مع الزمن.",
"en": "A Kalman filter trusts each source in proportion to its uncertainty: a precise measurement pulls the estimate strongly, while a noisy one barely moves it. It also tracks how the estimate's own uncertainty grows and shrinks over time."
},
"A balloon rocket flies because…": {
"ar": "يندفع الهواء خارجًا من عنق البالون في اتجاه، ويقول قانون نيوتن الثالث إن لكل دفع دفعًا مساويًا في الاتجاه المعاكس. فيدفع الهواء الخارج البالون إلى الأمام، تمامًا كما يفعل عادم الصاروخ الحقيقي.",
"en": "Air rushes out of the balloon's neck in one direction, and Newton's third law says every push has an equal push back. So the escaping air pushes the balloon forward in the opposite direction, just like a real rocket's exhaust."
},
"A learning rate that is too large makes the loss…": {
"ar": "تتناسب كل خطوة تحديث مع معدل التعلم، فإذا كان كبيرًا جدًا قفز النموذج متجاوزًا أدنى نقطة للخسارة بدل الاستقرار عندها. عندئذ تتذبذب الخسارة أو تكبر، وهو ما يسمى التباعد.",
"en": "Each update step is proportional to the learning rate, so an oversized rate jumps past the minimum of the loss instead of settling into it. The loss then oscillates or grows, which is called divergence."
},
"A mission design begins with…": {
"ar": "تبدأ كل مهمة من سؤال علمي، لأن السؤال يحدد الأجهزة اللازمة. ثم تحدد الأجهزة حجم المركبة وطاقتها ومدارها وتكلفتها، فيسير التصميم من العلم إلى الخارج.",
"en": "Every mission starts from a science question, because the question decides what instruments are needed. The instruments then drive the spacecraft's size, power, orbit and cost, so design flows from the science outward."
},
"A model that memorises training data but fails on new data is…": {
"ar": "هذا هو فرط التلاؤم، إذ يحفظ النموذج أمثلة التدريب بما فيها من ضوضاء وتفاصيل خاصة بدل تعلّم النمط العام. ولذلك ينجح على البيانات التي رآها ويفشل على البيانات الجديدة.",
"en": "That is overfitting: the model has memorised the training examples, including their noise and quirks, instead of learning the general pattern. It scores well on data it has seen but poorly on new data."
},
"A radar satellite can see at night and through clouds because…": {
"ar": "قمر الرادار حساس نشط، إذ يرسل نبضات ميكروويف خاصة به ويقيس زمن أصدائها، فلا يحتاج إلى ضوء الشمس. كما تخترق الموجات الميكروية الغيوم التي تحجب الضوء المرئي، فتعطي صورًا في كل الطقوس ليلًا ونهارًا.",
"en": "A radar satellite is an active sensor: it transmits its own microwave pulses and times their echoes, so it needs no sunlight. Microwaves also pass through clouds that block visible light, giving all-weather, day-and-night images."
},
"A radio signal from Mars at 400 million km takes about…": {
"ar": "تسافر موجات الراديو بسرعة الضوء، نحو 300,000 كم في الثانية، فتستغرق مسافة 400 مليون كم نحو 1,333 ثانية. وهذا يعادل 22 دقيقة تقريبًا في اتجاه واحد، ولذلك لا يمكن قيادة مركبات المريخ مباشرة.",
"en": "Radio waves travel at light speed, about 300,000 km per second, so 400 million km takes roughly 1,333 seconds. That is about 22 minutes one way, which is why Mars rovers cannot be driven live."
},
"A solar eclipse happens when…": {
"ar": "في كسوف الشمس يمر القمر مباشرة بين الشمس والأرض فيقع ظله على سطح الأرض. وهذا الاصطفاف نادر لأن مدار القمر مائل، فيمر معظم المحاق فوق الشمس أو تحتها.",
"en": "In a solar eclipse the Moon passes directly between the Sun and Earth, so its shadow falls on Earth's surface. The alignment is rare because the Moon's orbit is tilted, so most new moons pass above or below the Sun."
},
"A squashed circle is called…": {
"ar": "مطّ الدائرة أو ضغطها يعطي قطعًا ناقصًا، يسمى أيضًا شكلًا بيضاويًّا، وهو شكل مدارات الكواكب. وللقطع الناقص نقطتان خاصتان تسميان البؤرتين، وتقع الشمس عند إحدى بؤرتي مدار كل كوكب.",
"en": "Stretching or squashing a circle gives an ellipse, also called an oval, which is the shape of planets' orbits. An ellipse has two special points called foci, and the Sun sits at one focus of each planet's orbit."
},
"A trip is 600 km and you go 100 km each hour. How long?": {
"ar": "الزمن يساوي المسافة مقسومة على السرعة، أي 600 كم ÷ 100 كم في الساعة = 6 ساعات. وبالتحقق بالضرب: 6 ساعات × 100 كم في كل ساعة تغطي 600 كم كاملة.",
"en": "Time equals distance divided by speed, so 600 km ÷ 100 km per hour = 6 hours. Checking by multiplication, 6 hours × 100 km each hour covers the full 600 km."
},
"An NDVI value near 1 indicates…": {
"ar": "يقارن مؤشر NDVI انعكاس الأشعة تحت الحمراء القريبة والضوء الأحمر وفق الصيغة (NIR − Red) ÷ (NIR + Red)، والنباتات الكثيفة السليمة تعكس كثيرًا من الأولى وقليلًا من الثاني. وهذا يدفع القيمة نحو +1، بينما يكون الماء والأرض العارية قرب الصفر أو دونه.",
"en": "NDVI compares near-infrared and red reflectance as (NIR − Red)/(NIR + Red), and dense healthy plants reflect much NIR and little red. That pushes the value toward +1, while water and bare ground sit near zero or below."
},
"An RTG's main advantage over solar is…": {
"ar": "يحوّل مولّد RTG حرارة التحلل الإشعاعي إلى كهرباء باستمرار ليلًا ونهارًا، بصرف النظر عن الغبار أو البعد عن الشمس. أما الألواح الشمسية فتتوقف في الظلام وتضعف عندما يغطيها الغبار.",
"en": "An RTG turns heat from radioactive decay into electricity continuously, day and night, regardless of dust or distance from the Sun. Solar panels, by contrast, stop in darkness and weaken when dust covers them."
},
"At what altitude is a geostationary orbit?": {
"ar": "على ارتفاع نحو 35,786 كم فوق خط الاستواء، تتساوى مدة دورة القمر الصناعي مع مدة دوران الأرض حول محورها. ولذلك يبدو ثابتًا فوق النقطة نفسها، وهو ما يناسب أقمار الطقس والاتصالات.",
"en": "At about 35,786 km above the equator, a satellite's orbital period matches Earth's rotation period of one sidereal day. That is why it appears to hang over the same spot, which is ideal for weather and communications satellites."
},
"B-dot detumbling needs which measurement?": {
"ar": "يحتاج التحكم بطريقة B-dot إلى معدل تغيّر المجال المغناطيسي الذي يقيسه مقياس المغناطيسية. فعندما يدور القمر الصناعي المتقلّب داخل مجال الأرض يكشف هذا التغيّر عن الدوران، فتُشغَّل الملفات المغناطيسية لمقاومته.",
"en": "B-dot control needs the rate of change of the magnetic field measured by a magnetometer, written Ḃ. As the tumbling satellite rotates through Earth's field, that change reveals the spin, and magnetorquers are fired to oppose it."
},
"Below about 600 km, what ends most CubeSat missions?": {
"ar": "حتى على ارتفاع بضع مئات من الكيلومترات توجد بقايا رقيقة من الغلاف الجوي، ويزيل سحبُها طاقةَ المدار تدريجيًّا. فيهبط المدار أكثر فأكثر حتى يحترق القمر الصناعي، وهو ما يخلّصنا أيضًا من الحطام الفضائي.",
"en": "Even at a few hundred kilometres there is a whisper of atmosphere, and its drag steadily removes orbital energy. The orbit sinks lower and lower until the satellite burns up, which also conveniently clears space debris."
},
"By vis-viva, an elliptical orbit moves fastest at…": {
"ar": "تعطي معادلة vis-viva سرعة أكبر كلما صغرت المسافة r، لأن v² = μ(2/r − 1/a). وأصغر مسافة في المدار الإهليلجي تكون عند الحضيض، ولذلك تكون سرعة القمر الصناعي هناك هي القصوى.",
"en": "The vis-viva equation, v² = μ(2/r − 1/a), gives a larger speed when the distance r is smaller. The smallest r in an elliptical orbit is at perigee, so the satellite moves fastest there."
},
"Free-space path loss grows with…": {
"ar": "تنتشر قدرة الموجات الراديوية على سطح كرة تتسع مساحتها مع مربع المسافة. ولذلك فإن مضاعفة المسافة تخفض القدرة المستقبَلة إلى الربع، أي فقدًا قدره نحو 6 ديسيبل.",
"en": "Radio power spreads over the surface of an expanding sphere, whose area grows with distance squared. So doubling the distance quarters the received power, a loss of about 6 dB."
},
"High recall means…": {
"ar": "الاستدعاء (recall) هو الإيجابيات الصحيحة مقسومة على كل الحالات الحقيقية، فارتفاعه يعني أن النموذج يفوّت عددًا قليلًا جدًّا منها. وقد يطلق مع ذلك إنذارات كاذبة كثيرة، وتقيس الدقة النوعية هذا الجانب.",
"en": "Recall is true positives divided by all real cases, so high recall means the model misses very few of them. It may still raise many false alarms; that trade-off is measured by precision."
},
"How big is one CubeSat unit (1U)?": {
"ar": "يعرّف معيار الكيوبسات الوحدة 1U بأنها مكعب أبعاده 10 × 10 × 10 سم، أي بحجم كوب كبير تقريبًا، وكتلته القصوى نحو 2 كغ. وتسمح الأحجام الموحّدة لأقمار صغيرة كثيرة بأن تتشارك أجهزة الإطلاق نفسها.",
"en": "The CubeSat standard defines 1U as a cube 10 × 10 × 10 cm, roughly the size of a large mug, with a mass limit of about 2 kg. Standard sizes let many small satellites share the same launch deployers."
},
"How long does sunlight take to reach Earth?": {
"ar": "تبعد الأرض عن الشمس نحو 150 مليون كم، ويسافر الضوء بسرعة نحو 300,000 كم في الثانية. وقسمة المسافة على السرعة تعطي نحو 500 ثانية، أي 8 دقائق تقريبًا، فنرى الشمس دائمًا كما كانت قبل 8 دقائق.",
"en": "Earth is about 150 million km from the Sun and light travels at about 300,000 km per second. Dividing distance by speed gives roughly 500 seconds, or about 8 minutes, so we always see the Sun as it was 8 minutes ago."
},
"How many asteroids will the MBR Explorer study?": {
"ar": "ستجوب مهمة MBR Explorer حزام الكويكبات الرئيسي وتدرس سبعة كويكبات، فتحلّق قرب ستة منها وتهبط على السابع. وزيارة عدة كويكبات بدائية تساعد على فهم كيفية تشكّل المجموعة الشمسية المبكرة.",
"en": "The MBR Explorer mission will tour the main asteroid belt and study seven asteroids, flying by six and landing on the seventh. Visiting several primitive asteroids helps reveal how the early solar system formed."
},
"How many thousands make a million?": {
"ar": "المليون يساوي 1,000 × 1,000، فهو يحتوي على ألفٍ من الآلاف. ويمكنك التحقق بعدّ الأصفار: للألف ثلاثة أصفار وللمليون ستة، أي الضعف تمامًا.",
"en": "A million is 1,000 × 1,000, so it contains one thousand thousands. You can check by counting zeros: a thousand has three zeros and a million has six, exactly twice as many."
},
"If the Sun is a one-metre ball, Earth is about the size of…": {
"ar": "عرض الشمس أكبر من عرض الأرض بنحو 109 مرات، فإذا صغّرناها إلى كرة بعرض متر صغُرت الأرض إلى نحو 9 مليمترات. وهذا قريب من حجم حبة البازلاء.",
"en": "The Sun is about 109 times wider than Earth, so shrinking it to a one-metre ball shrinks Earth to about 9 millimetres. That is roughly the size of a pea."
},
"In a PID loop, what does the derivative term mainly do?": {
"ar": "يتفاعل الجزء التفاضلي مع سرعة تغيّر الخطأ، فيكبح النظام عند اقترابه من الهدف. وهذا التخميد يقلل التجاوز والاهتزاز، بخلاف الجزء التكاملي الذي يزيل الخطأ الثابت.",
"en": "The derivative term reacts to how fast the error is changing, so it brakes the system as it approaches the target. This damping reduces overshoot and oscillation, unlike the integral term, which removes steady error."
},
"In a cost map, a steep rocky cell gets…": {
"ar": "تقيّم خريطة التكلفة كل خلية بحسب صعوبة عبورها أو خطورته، ويبحث مخطط المسار عن الطريق الأقل تكلفة إجمالًا. وإعطاء الخلايا المائلة الصخرية تكلفة عالية أو منعها يوجّه المركبة بعيدًا عن المخاطر.",
"en": "A cost map scores each cell by how hard or dangerous it is to cross, and the path planner searches for the cheapest total route. Giving steep, rocky cells a high or forbidden cost steers the rover around hazards."
},
"In a false-colour image where near-infrared is shown as red, bright red usually means…": {
"ar": "تمتص الأوراق السليمة الضوء الأحمر للبناء الضوئي لكنها تعكس الأشعة تحت الحمراء القريبة بقوة، فيتوهّج النبات عندما تُعرض تلك الأشعة باللون الأحمر. أما الماء والتربة العارية فيعكسان قليلًا منها فيظهران داكنين أو باهتين.",
"en": "Healthy leaves absorb red light for photosynthesis but strongly reflect near-infrared, so vegetation glows when that infrared is displayed as red. Water and bare soil reflect little near-infrared and appear dark or dull instead."
},
"In k-NN, what does k mean?": {
"ar": "في خوارزمية أقرب الجيران، تعني k عدد أقرب أمثلة التدريب التي تصوّت على فئة النقطة الجديدة. وزيادة k تجعل القرار أكثر سلاسة لكنها قد تطمس الحدود الحقيقية، ولذلك تُختار قيمتها بالتجربة.",
"en": "In k-nearest neighbours, k is how many of the closest training examples get to vote on the new point's class. A larger k smooths the decision but can blur real boundaries, so k is chosen by testing."
},
"In the rocket equation, doubling delta-v…": {
"ar": "تعتمد الدلتا-في على لوغاريتم نسبة الكتلة، ولذلك يجب أن تنمو نسبة الكتلة نموًا أسيًّا مع الدلتا-في. ومضاعفة الدلتا-في المطلوبة تربّع نسبة الكتلة، أي تكلّف وقودًا أكثر بكثير من الضعف.",
"en": "Delta-v depends on the logarithm of the mass ratio, so the mass ratio must grow exponentially with delta-v. Doubling the required delta-v squares the mass ratio, meaning far more than twice the fuel."
},
"Kepler's second law says a satellite moves fastest at…": {
"ar": "ينص قانون كبلر الثاني على أن الخط الواصل بين الأرض والقمر الصناعي يمسح مساحات متساوية في أزمنة متساوية. وعند الحضيض، وهو أقرب نقطة، يكون هذا الخط أقصر، فيتحرك القمر بأقصى سرعة ليمسح المساحة نفسها.",
"en": "Kepler's second law says the line from Earth to the satellite sweeps equal areas in equal times. At perigee, the closest point, that line is shortest, so the satellite must move fastest to sweep the same area."
},
"Landsat's multispectral pixels cover about…": {
"ar": "يسجّل كل نطاق متعدد الأطياف في Landsat رقعة أرضية قدرها 30 × 30 مترًا في البكسل الواحد، وهو توازن بين التفصيل وتغطية الأرض كلها بانتظام. وهذا يكفي لرؤية الحقول وأحياء المدن، لا السيارات المفردة.",
"en": "Landsat's multispectral bands each record a 30 m × 30 m patch of ground per pixel, a compromise between detail and covering the whole Earth regularly. That is fine enough to see fields and city blocks, but not individual cars."
},
"On the Moon, a 30 kg child's scale shows about…": {
"ar": "يقيس ميزان الحمام القوة في الحقيقة لكنه معاير على جاذبية الأرض، والقمر يشدّ أضعف بنحو ست مرات. ولذلك يُظهر الميزان نحو 30 ÷ 6 = 5 كغ، مع أن كتلة الطفل لم تتغير.",
"en": "A bathroom scale really measures force but is labelled for Earth's gravity, and the Moon pulls about six times more weakly. So the scale shows roughly 30 ÷ 6 = 5 kg, even though the child's mass is unchanged."
},
"Only 1% of readings are faults and a model says normal every time. Its accuracy is about…": {
"ar": "بما أن 99% من القراءات طبيعية فعلًا، فإن الإجابة الدائمة بـ«طبيعي» تكون صحيحة في 99% من الحالات. وهذا يوضح أن الدقة وحدها مضلّلة مع الأحداث النادرة، لأن النموذج لا يكتشف أيًّا من الأعطال المهمة.",
"en": "Since 99% of readings really are normal, always answering 'normal' is right 99% of the time. This shows why accuracy alone misleads with rare events: the model catches none of the faults that matter."
},
"Planets are round because gravity pulls…": {
"ar": "تشدّ جاذبية الكوكب كل جزء منه نحو مركزه، من كل الاتجاهات بالتساوي. ومع الزمن يضغط هذا الصخور والغاز في الشكل الذي يكون فيه كل شيء أقرب ما يمكن إلى المركز، وهو الكرة.",
"en": "A planet's gravity pulls every part of it toward its centre, from all directions equally. Over time this squeezes rock and gas into the shape where everything is as close to the centre as possible: a sphere."
},
"Precision asks which question?": {
"ar": "الدقة النوعية (precision) هي الإيجابيات الصحيحة مقسومة على كل ما وسَمه النموذج، فهي تسأل: كم من إنذاراتي كان حقيقيًّا؟ وارتفاعها يعني قلة الإنذارات الكاذبة، وهو أمر مختلف عن التقاط كل الحالات الحقيقية.",
"en": "Precision is true positives divided by everything the model flagged, so it asks: of all my alarms, how many were real? High precision means few false alarms, which is different from catching every real case."
},
"Reaction wheels desaturate over time, so CubeSats…": {
"ar": "تزيد عزوم الاضطراب سرعة عجلات رد الفعل تدريجيًّا حتى تبلغ حدها الأقصى فلا تستطيع امتصاص مزيد من العزم الزاوي. عندئذ تدفع الملفات المغناطيسية ضد المجال المغناطيسي للأرض لتفريغ هذا العزم وإبطاء العجلات من جديد.",
"en": "Disturbance torques slowly spin reaction wheels up to their speed limit, where they can absorb no more angular momentum. Magnetorquers then push against Earth's magnetic field to dump that momentum and slow the wheels back down."
},
"Reaction wheels turn a spacecraft by…": {
"ar": "عندما تدور عجلة رد الفعل في اتجاه تدور المركبة في الاتجاه المعاكس، لأن العزم الزاوي الكلي يجب أن يبقى محفوظًا. وهكذا تدور المركبة بدقة دون استهلاك أي وقود.",
"en": "Spinning a reaction wheel one way makes the spacecraft rotate the other way, because total angular momentum must be conserved. This turns the craft precisely without spending any propellant."
},
"SLAM means the rover…": {
"ar": "تعني SLAM تحديد الموقع ورسم الخريطة في آن واحد، إذ تبني المركبة خريطة للمعالم وتستخدم المعالم نفسها لتعرف مكانها. وحلّ المسألتين معًا يمنع تقدير موقعها من الانحراف بعيدًا.",
"en": "SLAM stands for simultaneous localisation and mapping: the rover builds a map of landmarks while using those same landmarks to work out where it is. Solving both together keeps its position estimate from drifting away."
},
"Sunlight takes about how long to reach Earth?": {
"ar": "الضوء أسرع شيء موجود، إذ يسافر نحو 300,000 كم في كل ثانية، لكن الشمس تبعد نحو 150 مليون كم. ومع ذلك تستغرق الرحلة نحو 500 ثانية، أي 8 دقائق تقريبًا.",
"en": "Light is the fastest thing there is, travelling about 300,000 km every second, but the Sun is about 150 million km away. The journey still takes roughly 500 seconds, about 8 minutes."
},
"The Deep Space Network has antennas on three continents so that…": {
"ar": "تتوزع محطات الشبكة في كاليفورنيا وإسبانيا وأستراليا بفارق نحو 120 درجة في خط الطول، فمع دوران الأرض تواجه إحداها دائمًا المركبة البعيدة. وهذا يمنح اتصالًا مستمرًّا بالمسابير في أنحاء المجموعة الشمسية.",
"en": "Its stations in California, Spain and Australia are spaced roughly 120° apart in longitude, so as Earth rotates at least one always faces a distant spacecraft. That gives continuous contact with probes across the solar system."
},
"The cosmic microwave background is…": {
"ar": "الخلفية الكونية الميكروية إشعاع ميكروي خافت يأتي من كل الاتجاهات، وهو بقايا باردة للكون المبكر الساخن بعد الانفجار العظيم. وقد كانت اختلافات حرارته الضئيلة بذور المجرات التي نراها اليوم.",
"en": "The cosmic microwave background is faint microwave radiation coming from every direction, the cooled remnant of the hot early universe after the Big Bang. Its tiny temperature variations seeded the galaxies we see today."
},
"The largest planet in the solar system is…": {
"ar": "يبلغ عرض المشتري نحو 11 ضعف عرض الأرض، وكتلته أكبر من كتل بقية الكواكب مجتمعة. وتشكّل جاذبيته الهائلة مدارات الكويكبات والمذنّبات في أنحاء المجموعة الشمسية.",
"en": "Jupiter is about 11 times wider than Earth and more massive than all the other planets combined. Its huge gravity shapes the orbits of asteroids and comets across the solar system."
},
"The rocket equation says delta-v grows with…": {
"ar": "تُظهر معادلة الصاروخ Δv = vₑ ln(m₀/m_f) أن الدلتا-في تزيد مع سرعة العادم ومع لوغاريتم نسبة الكتلة الابتدائية إلى النهائية. وبسبب اللوغاريتم تتطلب كل وحدة إضافية من الدلتا-في نسبة كتلة أكبر بكثير.",
"en": "The rocket equation, Δv = vₑ ln(m₀/m_f), shows delta-v grows with exhaust velocity and with the logarithm of the ratio of starting to final mass. Because of the logarithm, each extra unit of delta-v demands a much larger mass ratio."
},
"Visual odometry estimates motion by…": {
"ar": "تقارن الملاحة البصرية صور الكاميرا المتتالية وتتتبع كيف تنزاح الصخور والمعالم الأخرى بينها. ومن هذه الحركة الظاهرية وهندسة الكاميرا تقدّر مقدار تحرك المركبة ودورانها، دون اعتماد على انزلاق العجلات.",
"en": "Visual odometry compares consecutive camera images and tracks how rocks and other features shift between them. From that apparent motion and the camera geometry it estimates how far the rover moved and turned, independent of wheel slip."
},
"What does INPUT_PULLUP do?": {
"ar": "تربط INPUT_PULLUP مقاومة داخلية تُبقي الطرف في حالة HIGH عندما لا يُضغط الزر، فلا تتذبذب القراءة عشوائيًا. وعند توصيل الزر بالأرضي، يؤدي الضغط عليه إلى سحب الطرف إلى حالة LOW واضحة.",
"en": "INPUT_PULLUP connects an internal resistor that holds the pin at HIGH when nothing is pressed, so the reading never floats randomly. Wiring the button to ground then makes a press pull the pin down to a clear LOW."
},
"What does supervised learning need?": {
"ar": "يتدرّب التعلم المُشرَف عليه على أمثلة تحمل الإجابة الصحيحة مسبقًا، وتسمى هذه الإجابة وسمًا، مثل صور موسومة بـ«قطة» أو «كلب». فيتعلم النموذج العلاقة بين المدخلات والوسوم ليتنبأ بوسوم بيانات جديدة غير موسومة.",
"en": "Supervised learning trains on examples that already carry the correct answer, called a label, such as photos tagged 'cat' or 'dog'. The model learns the pattern connecting inputs to labels so it can predict labels for new, unlabelled data."
},
"What does the B-dot algorithm do?": {
"ar": "بعد الإطلاق يكون الكيوبسات عادة متقلّبًا، فتستخدم خوارزمية B-dot مقياسًا مغناطيسيًّا لاستشعار سرعة تغيّر مجال الأرض المغناطيسي ظاهريًّا. ثم تشغّل الملفات المغناطيسية لتوليد عزم يقاوم التقلّب حتى يستقر القمر.",
"en": "After deployment a CubeSat usually tumbles, and B-dot uses a magnetometer to sense how fast Earth's magnetic field appears to change. It then fires magnetorquers to create a torque opposing the tumble until the satellite is steady."
},
"What does the National Space Strategy 2031 aim to do?": {
"ar": "تهدف الاستراتيجية الوطنية الإماراتية للفضاء 2031 إلى مضاعفة عدد شركات الفضاء ورفع القيمة الاقتصادية للقطاع. وهي تبني على مهمات مثل الأمل وMBZ-SAT لتحويل الفضاء إلى صناعة دائمة لا مجرد مشروعات لافتة.",
"en": "The UAE's National Space Strategy 2031 aims to double the number of space companies and grow the sector's economic value. It builds on missions like Hope and MBZ-SAT to turn space into a lasting industry, not just headline projects."
},
"What does the Raspberry Pi GPIO tolerate?": {
"ar": "تعمل أطراف GPIO في الراسبيري باي بجهد منطقي قدره 3.3 فولت ولا تتحمّل 5 فولت، فقد يؤدي إدخال 5 فولت إلى تلف الشريحة. لذلك نستخدم محوّل مستوى أو مقسّم جهد عند توصيل أجهزة تعمل بـ5 فولت.",
"en": "The Pi's GPIO pins work at 3.3 V logic and are not 5 V tolerant, so feeding 5 V into an input can damage the chip. Use a level shifter or voltage divider when connecting 5 V devices."
},
"What does the rocker-bogie suspension do?": {
"ar": "يربط نظام روكر-بوجي العجلات الست بأذرع دوّارة دون نوابض، فعندما تصعد عجلة فوق صخرة تبقى العجلات الأخرى مضغوطة على الأرض. وهذا يحافظ على التماسك ويوزّع وزن المركبة، فيسمح لها بتجاوز عوائق أطول من العجلة.",
"en": "The rocker-bogie links the six wheels with pivoting arms and no springs, so when one wheel climbs a rock the others stay pressed to the ground. This keeps traction and spreads the rover's weight, letting it crawl over obstacles taller than a wheel."
},
"What finally ended the solar-powered Opportunity rover?": {
"ar": "في عام 2018 أظلمت عاصفة ترابية غطّت الكوكب سماء المريخ لأسابيع، فحرمت ألواح أوبورتيونيتي الشمسية من الضوء. ونفدت بطارياته في البرد ولم يستيقظ أبدًا، منهيًا مهمة دامت نحو 15 عامًا.",
"en": "In 2018 a planet-wide dust storm darkened the Martian sky for weeks, starving Opportunity's solar panels. Its batteries drained in the cold and it never woke up, ending a mission that had lasted nearly 15 years."
},
"What happened to Rashid 1?": {
"ar": "سافر راشد 1 إلى القمر على متن مركبة الهبوط اليابانية هاكوتو-آر، التي فقدت الاتصال أثناء هبوطها في أبريل 2023 وتحطمت. فدُمّرت المركبة قبل أن تتحرك، وإن كان خلفها راشد 2 مخططًا له.",
"en": "Rashid 1 rode to the Moon aboard the Japanese Hakuto-R lander, which lost contact during its descent in April 2023 and crashed. The rover was destroyed before it could drive, though its successor Rashid 2 is planned."
},
"What is a Sun-synchronous orbit good for?": {
"ar": "يدور مستوى المدار المتزامن مع الشمس ببطء بحيث يمر القمر الصناعي فوق كل مكان في التوقيت الشمسي المحلي نفسه. وبذلك تتشابه الإضاءة والظلال في كل مرور، فيسهل مقارنة الصور عبر الزمن.",
"en": "A Sun-synchronous orbit slowly precesses so the satellite passes each place at the same local solar time. The sunlight and shadows are then similar on every pass, making images easy to compare over time."
},
"When did the Hope Probe enter Mars orbit?": {
"ar": "أُطلق مسبار الأمل في يوليو 2020 وسافر نحو سبعة أشهر قبل أن تشتعل محركاته ليدخل مدار المريخ في 9 فبراير 2021. وبذلك أصبحت الإمارات أول دولة عربية تصل إلى المريخ.",
"en": "Hope launched in July 2020 and cruised for about seven months before its engines fired to capture it into Mars orbit on 9 February 2021. That made the UAE the first Arab nation to reach Mars."
},
"Where is Rashid Rover 2 planned to go?": {
"ar": "يُخطط أن يهبط راشد 2 على الجانب البعيد من القمر، وهو النصف الذي لا يواجه الأرض أبدًا. وهذا الجانب مهم علميًّا لكنه يحتاج إلى قمر ترحيل، لأن القمر نفسه يحجب الاتصال الراديوي المباشر بالأرض.",
"en": "Rashid 2 is planned to land on the far side of the Moon, the hemisphere that never faces Earth. That side is scientifically valuable but needs a relay satellite, since direct radio contact with Earth is blocked by the Moon itself."
},
"Which Arduino Uno pins can do PWM?": {
"ar": "الأطراف التي تحمل علامة ~ وحدها متصلة بمؤقّتات الأردوينو أونو، ولذلك تستطيع الدالة analogWrite() تشغيلها وإطفاءها بسرعة كبيرة. وتغيير نسبة زمن التشغيل يغيّر متوسط الجهد، وهكذا يحاكي PWM الخرج التناظري.",
"en": "Only the pins marked ~ are connected to the Uno's hardware timers, so analogWrite() can switch them on and off very fast. Changing the fraction of on-time changes the average voltage, which is how PWM imitates an analog output."
},
"Which UAE Earth-observation satellite launched in January 2025?": {
"ar": "أُطلق MBZ-SAT، قمر الإمارات المتقدم لمراقبة الأرض، في 14 يناير 2025 لالتقاط صور عالية الدقة للخرائط ورصد البيئة. أما خليفة سات فقد أُطلق قبل ذلك في عام 2018، وذهب مسبار الأمل إلى المريخ.",
"en": "MBZ-SAT, the UAE's advanced Earth-observation satellite, launched on 14 January 2025 to capture high-resolution images for mapping and environmental monitoring. KhalifaSat flew earlier, in 2018, and the Hope Probe went to Mars."
},
"Which instrument on Hope reads ultraviolet light?": {
"ar": "يقيس جهاز EMUS، وهو مطياف الإمارات للأشعة فوق البنفسجية على المريخ، انبعاثات الهيدروجين والأكسجين فوق البنفسجية في أعالي غلاف المريخ الجوي. وتكشف هذه القياسات كيف يهرب الغلاف الجوي إلى الفضاء.",
"en": "EMUS, the Emirates Mars Ultraviolet Spectrometer, measures ultraviolet emissions from hydrogen and oxygen high in Mars's atmosphere. Those measurements reveal how the atmosphere is escaping into space."
},
"Which library gives fast arrays in Python?": {
"ar": "تخزّن مكتبة NumPy الأعداد في مصفوفات مدمجة محددة النوع وتنفّذ العمليات على المصفوفة كلها بشيفرة مترجمة سريعة. وهذا أسرع بكثير من المرور على قوائم بايثون العادية عنصرًا عنصرًا.",
"en": "NumPy stores numbers in compact typed arrays and runs operations on whole arrays in fast compiled code. That is far quicker than looping over ordinary Python lists element by element."
},
"Which satellite was the first designed and built entirely in the UAE?": {
"ar": "صُمّم خليفة سات وصُنع بالكامل بأيدي مهندسين إماراتيين في مركز محمد بن راشد للفضاء، وأُطلق في عام 2018. أما قمرا دبي سات السابقان فقد بُنيا مع شركاء من كوريا الجنوبية درّبوا الفريق لهذه الخطوة.",
"en": "KhalifaSat, launched in 2018, was designed and built entirely by Emirati engineers at the Mohammed Bin Rashid Space Centre. Earlier DubaiSat satellites were built with South Korean partners, which trained the team for this step."
},
"Which sensor combination do rovers use where there is no GNSS?": {
"ar": "عند غياب أقمار تحديد الموقع، تقدّر المركبة حركتها من صور الكاميرا، وتقيس الدوران والميل بوحدة IMU، وتستخدم SLAM لبناء خريطة وتحديد موقعها فيها. ودمج هذه الوسائل يصحّح الانحراف الذي يحدث عند استخدام كل وسيلة وحدها.",
"en": "With no positioning satellites, a rover estimates its motion from camera images (visual odometry), measures turns and tilts with an IMU, and uses SLAM to build a map and locate itself in it. Combining them corrects the drift each one has alone."
},
"Which stays the same on every planet?": {
"ar": "الكتلة هي مقدار المادة في جسمك، وهي لا تتغير أينما ذهبت. أما الوزن فهو قوة شدّ الجاذبية لهذه الكتلة، ولذلك يتغير من كوكب إلى آخر.",
"en": "Mass is the amount of matter in your body, and it does not change wherever you go. Weight is the force of gravity pulling on that mass, so it changes from planet to planet."
},
"Who was the first Arab to walk in space?": {
"ar": "قام سلطان النيادي بمشية فضائية خارج محطة الفضاء الدولية في أبريل 2023 أثناء مهمته التي دامت ستة أشهر. أما هزاع المنصوري فكان أول إماراتي في الفضاء عام 2019، لكنه لم يقم بمشية فضائية.",
"en": "Sultan AlNeyadi performed a spacewalk outside the International Space Station in April 2023 during his six-month mission. Hazzaa AlMansoori was the first Emirati in space, in 2019, but he did not do a spacewalk."
},
"Why can't you drive a Mars rover live with a joystick?": {
"ar": "تسافر إشارات الراديو بسرعة الضوء، لكن المريخ بعيد جدًّا بحيث يستغرق وصول الأمر من 3 إلى 22 دقيقة بحسب موقعي الكوكبين. فعندما ترى صخرة وتتفاعل معها تكون المركبة قد اصطدمت بها، ولذلك تقود المركبات نفسها ذاتيًّا وفق تعليمات مخططة.",
"en": "Radio signals travel at light speed, yet Mars is so far away that a command takes 3 to 22 minutes to arrive, depending on the planets' positions. By the time you saw a rock and reacted, the rover would already have hit it, so rovers drive autonomously from planned instructions."
},
"Why did NASA's March 2026 announcement matter to the UAE's airlock?": {
"ar": "كانت حجرة العبور الإماراتية تُبنى بوصفها مساهمة الإمارات في غيتواي، محطة ناسا المخططة في مدار القمر. وعندما أوقفت ناسا غيتواي في مارس 2026 أصبح مصير المحطة التي صُممت الحجرة للالتحام بها غير مؤكد.",
"en": "The UAE's airlock was being built as its contribution to Gateway, NASA's planned lunar-orbiting station. When NASA paused Gateway in March 2026, the station the airlock was designed to attach to was put in doubt."
},
"Why do distant probes like Voyager use nuclear power?": {
"ar": "يضعف ضوء الشمس مع مربع المسافة، فعند المشتري، الذي يبعد عن الشمس نحو خمسة أضعاف بُعد الأرض، لا يعطي إلا نحو 50 واطًا في المتر المربع. أما التحلل الإشعاعي في مولّد RTG فيوفّر طاقة ثابتة بصرف النظر عن المسافة، وهو ضروري في أطراف المجموعة الشمسية.",
"en": "Sunlight weakens with the square of distance, so at Jupiter, about five times farther from the Sun than Earth, it delivers only around 50 W/m². An RTG's radioactive decay provides steady power regardless of distance, which is essential in the outer solar system."
},
"Why do imaging CubeSats like Sun-synchronous orbits?": {
"ar": "يحافظ المدار المتزامن مع الشمس على التوقيت الشمسي المحلي نفسه في كل مرور، فتُضاء الأرض من الزاوية نفسها كل مرة. وثبات الإضاءة والظلال يجعل من الممكن رصد التغيّرات الحقيقية بين الصور.",
"en": "A Sun-synchronous orbit keeps the same local solar time on every pass, so the ground is lit from the same angle each time. Consistent lighting and shadows make it possible to spot real changes between images."
},
"Why does GNSS need at least four satellites?": {
"ar": "يحتاج المستقبِل إلى حساب أربعة مجاهيل: إحداثيات موقعه الثلاثة وخطأ ساعته الداخلية الرخيصة. وكل قمر صناعي يعطي معادلة توقيت واحدة، ولذلك يلزم أربعة أقمار على الأقل.",
"en": "The receiver must solve for four unknowns: its three position coordinates and the error in its own cheap clock. Each satellite gives one timing equation, so at least four are needed."
},
"Why does every CubeSat need a battery?": {
"ar": "في المدار الأرضي المنخفض يمر القمر الصناعي في ظل الأرض في كل لفة، فيقضي نحو ثلث مداره في الخسوف دون طاقة شمسية. فتشغّل البطارية المركبة عندئذ ثم تُشحن من جديد في ضوء الشمس.",
"en": "In low Earth orbit the satellite passes through Earth's shadow on every lap, spending roughly a third of each orbit in eclipse with no solar power. The battery powers the spacecraft then and recharges in sunlight."
},
"Why does the Moon pull less than Earth?": {
"ar": "يعتمد شدّ الجاذبية على الكتلة، وكتلة القمر أصغر بكثير من كتلة الأرض، فجاذبيته السطحية نحو سُدس جاذبية الأرض فقط. ولذلك استطاع رواد الفضاء القفز بسهولة على القمر.",
"en": "Gravity's pull depends on mass, and the Moon has far less mass than Earth, so its surface gravity is only about one sixth as strong. That is why astronauts could bounce so easily on the Moon."
},
"Why does the whole sky seem to rotate once a day?": {
"ar": "دوران السماء اليومي وهمٌ سببه دوران الأرض حول محورها مرة كل 24 ساعة. فبينما ندور نحن تبدو النجوم وكأنها تدور فوقنا في الاتجاه المعاكس، كما يبدو المنظر متحركًا لمن يدور على أرجوحة دوّارة.",
"en": "The sky's daily rotation is an illusion caused by Earth spinning on its axis once every 24 hours. As we turn, the stars appear to wheel overhead in the opposite direction, just as scenery seems to move past a turning carousel."
},
"Why fuse wheel odometry, IMU and visual odometry?": {
"ar": "يفشل عدّاد العجلات عند انزلاقها، وينحرف قياس وحدة IMU مع الزمن، وتضعف الملاحة البصرية في الظلام أو الأرض الخالية من المعالم. ودمجها يجعل كل حساس يصحّح أخطاء الآخرين، فينتج تقدير للموقع أكثر موثوقية بكثير.",
"en": "Wheel odometry fails when wheels slip, an IMU drifts over time, and visual odometry struggles in darkness or featureless terrain. Fusing them lets each sensor correct the others' errors, giving a far more reliable position estimate."
},
"Why keep interrupt service routines short?": {
"ar": "أثناء تنفيذ شيفرة المقاطعة يتوقف البرنامج الرئيسي وقد تتأخر مقاطعات أخرى أو تضيع تمامًا. لذلك ينبغي أن تسجّل الشيفرة الحدث فقط، كأن تضع علامة، وتترك العمل البطيء للحلقة الرئيسية.",
"en": "While an interrupt service routine runs, the main program is paused and other interrupts may be delayed or missed entirely. So the routine should just record the event, for example by setting a flag, and let the main loop do the slow work."
},
"Why not drive a motor directly from a GPIO pin?": {
"ar": "لا يستطيع طرف GPIO أن يعطي بأمان إلا نحو 20 مللي أمبير، بينما يحتاج حتى المحرك الصغير إلى تيار أكبر بكثير، ولا سيما عند بدء الحركة أو التوقّف القسري. لذلك يرسل الطرف إشارة التحكم إلى ترانزستور أو مشغّل محرك، ويوفّر مصدر منفصل الطاقة اللازمة.",
"en": "A GPIO pin can safely supply only about 20 mA, while even a small motor needs far more current, especially when starting or stalled. A transistor or motor driver lets the pin send the signal while a separate supply provides the power."
},
"A vector differs from a plain number because it also has…": {
"en": "A scalar such as mass is fully described by its size, but a vector also needs a direction to say where it points. That is why velocity and force are vectors, while speed and mass are not.",
"ar": "الكمية القياسية مثل الكتلة يكفي لوصفها مقدارها، أما المتجه فيحتاج أيضًا إلى اتجاه يوضح إلى أين يشير. لذلك السرعة المتجهة والقوة متجهان، بينما السرعة العددية والكتلة ليستا كذلك."
},
"Integrating thrust over time gives…": {
"en": "Thrust divided by mass is acceleration, and integrating acceleration over time gives the change in velocity. So the area under a thrust-versus-time curve, per unit mass, is the delta-v.",
"ar": "الدفع مقسومًا على الكتلة يساوي التسارع، وتكامل التسارع عبر الزمن يعطي التغير في السرعة. لذلك فإن المساحة تحت منحنى الدفع مع الزمن، لكل وحدة كتلة، هي دلتا-في."
},
"Astronauts float inside the ISS mainly because…": {
"en": "Gravity at the station's altitude is still strong, but the astronauts and the station accelerate toward Earth together at the same rate. With nothing pushing up on them, they feel weightless.",
"ar": "الجاذبية عند ارتفاع المحطة ما زالت قوية، لكن رواد الفضاء والمحطة يتسارعون معًا نحو الأرض بالمعدل نفسه. ولأنه لا يوجد شيء يدفعهم إلى الأعلى، يشعرون بانعدام الوزن."
},
"If you double the distance from Earth's centre, gravity becomes…": {
"en": "Gravity follows an inverse-square law, so it weakens with the square of the distance. Doubling the distance therefore divides gravity by 2 squared, leaving one quarter.",
"ar": "تتبع الجاذبية قانون التربيع العكسي، فتضعف مع مربع المسافة. لذلك فإن مضاعفة المسافة تقسم الجاذبية على مربع العدد 2، فيبقى الربع."
},
"With no thrust and no drag, a falling spacecraft's kinetic energy rises because…": {
"en": "With no thrust or drag, total mechanical energy is conserved while gravity does the work. As the spacecraft falls, lost potential energy reappears as kinetic energy, so it speeds up.",
"ar": "من دون دفع أو مقاومة تبقى الطاقة الميكانيكية الكلية ثابتة بينما تقوم الجاذبية بالعمل. وعندما تسقط المركبة تتحول طاقة الوضع المفقودة إلى طاقة حركة، فتزداد سرعتها."
},
"A total orbital energy of zero or more means the path…": {
"en": "Negative total energy means the spacecraft is gravitationally bound in a closed orbit. At zero or above it has enough energy to reach infinity, so the path escapes instead of returning.",
"ar": "الطاقة الكلية السالبة تعني أن المركبة مقيدة بالجاذبية في مدار مغلق. أما عند الصفر أو أكثر فلديها طاقة كافية للوصول إلى ما لا نهاية، فيفلت مسارها بدلًا من العودة."
},
"Angular momentum L equals…": {
"en": "Angular momentum is the rotational version of linear momentum: how hard the body is to spin, its moment of inertia, multiplied by how fast it spins, its angular velocity. Hence L = Iω.",
"ar": "الزخم الزاوي هو الصورة الدورانية للزخم الخطي: صعوبة تدوير الجسم، أي عزم القصور الذاتي، مضروبة في سرعة دورانه، أي السرعة الزاوية. لذلك L = Iω."
},
"A reaction wheel turns a spacecraft by…": {
"en": "With no outside torque, total angular momentum must stay constant, so spinning the wheel one way makes the spacecraft body rotate the other way. This exchanges momentum internally, with no fuel or air needed.",
"ar": "من دون عزم خارجي يجب أن يبقى الزخم الزاوي الكلي ثابتًا، فتدوير العجلة في اتجاه يجعل جسم المركبة يدور في الاتجاه المعاكس. وهكذا يتبادلان الزخم داخليًا من دون وقود أو هواء."
},
"For any wave, speed equals…": {
"en": "In each cycle a wave advances by exactly one wavelength, and frequency counts the cycles per second. Multiplying them gives the distance travelled per second, the wave speed.",
"ar": "في كل دورة تتقدم الموجة بمقدار طول موجي واحد بالضبط، والتردد يعد الدورات في الثانية. وضربهما يعطي المسافة المقطوعة في الثانية، أي سرعة الموجة."
},
"In vacuum, a spacecraft loses heat mainly by…": {
"en": "Conduction and convection need matter to carry heat, and space is almost empty. A spacecraft can therefore shed heat mainly as infrared radiation from its surfaces.",
"ar": "التوصيل والحمل يحتاجان إلى مادة تحمل الحرارة، والفضاء شبه فارغ. لذلك تستطيع المركبة التخلص من الحرارة أساسًا على صورة إشعاع تحت أحمر من أسطحها."
},
"If a surface's absolute temperature doubles, the power it radiates per square metre becomes…": {
"en": "Radiated power follows the Stefan-Boltzmann law and grows with the fourth power of absolute temperature. Doubling the temperature multiplies the power by 2 to the fourth power, which is 16.",
"ar": "تتبع القدرة المشعة قانون ستيفان-بولتزمان وتزداد مع القوة الرابعة لدرجة الحرارة المطلقة. ومضاعفة درجة الحرارة تضرب القدرة في 2 أس 4، أي في 16."
},
"Averaging many readings reduces…": {
"en": "Random errors scatter above and below the true value, so averaging lets them partly cancel. A constant bias shifts every reading the same way, so the average keeps that shift.",
"ar": "الأخطاء العشوائية تتوزع فوق القيمة الحقيقية وتحتها، فيلغي بعضها بعضًا عند أخذ المتوسط. أما الانحياز الثابت فيزيح كل قراءة بالمقدار نفسه، فيبقى في المتوسط."
},
"A flare and a CME leave the Sun together. Which arrives first?": {
"en": "A flare is light, so it travels at light speed and reaches Earth in about eight minutes. A CME is a cloud of particles moving far more slowly, so it takes hours to days.",
"ar": "التوهج ضوء، فيسير بسرعة الضوء ويصل إلى الأرض في نحو ثماني دقائق. أما الانبعاث الكتلي الإكليلي فسحابة جسيمات أبطأ بكثير، فيستغرق ساعات إلى أيام."
},
"Sunspot numbers rise and fall over a cycle of about…": {
"en": "The Sun's magnetic activity, traced by sunspot numbers, waxes and wanes in the roughly eleven-year solar cycle. Storms are most frequent near the maximum of that cycle.",
"ar": "ينشط المجال المغناطيسي للشمس ويضعف، كما تظهر أعداد البقع الشمسية، في دورة شمسية طولها نحو إحدى عشرة سنة. وتكون العواصف أكثر حدوثًا قرب ذروة هذه الدورة."
},
"The solar wind's magnetic field winds into a spiral because…": {
"en": "The solar wind streams radially outward while its magnetic footpoints are carried around by the Sun's rotation. Combining outward flow with rotation bends the field lines into the Parker spiral.",
"ar": "تهب الرياح الشمسية إلى الخارج شعاعيًا بينما يحمل دوران الشمس نقاط ارتكاز مجالها المغناطيسي حولها. واجتماع التدفق الخارجي مع الدوران يثني خطوط المجال إلى شكل حلزوني يسمى حلزون باركر."
},
"The magnetopause is…": {
"en": "The magnetopause is where the pressure of Earth's magnetic field balances the pressure of the incoming solar wind. Inside it Earth's field dominates; outside it the solar wind does.",
"ar": "الحد المغناطيسي هو المكان الذي يتوازن فيه ضغط المجال المغناطيسي للأرض مع ضغط الرياح الشمسية القادمة. وداخله يسيطر مجال الأرض، وخارجه تسيطر الرياح الشمسية."
},
"Energy enters the magnetosphere most easily when the arriving field points…": {
"en": "When the arriving field points south it is opposite to Earth's dayside field, so the two can reconnect and open a path for energy to enter. A northward field points the same way and largely stays closed.",
"ar": "عندما يشير المجال القادم إلى الجنوب يكون معاكسًا لمجال الأرض في جهة النهار، فيمكن أن يعيدا الاتصال ويفتحا طريقًا لدخول الطاقة. أما المجال المتجه شمالًا فيشير في الاتجاه نفسه ويبقى مغلقًا في الغالب."
},
"The Van Allen belts were discovered by…": {
"en": "Explorer 1, launched in 1958, carried a Geiger counter whose unexpected readings revealed the trapped radiation belts. They were named for James Van Allen, who led the instrument team.",
"ar": "حمل القمر إكسبلورر 1، الذي أطلق عام 1958، عداد غايغر كشفت قراءاته غير المتوقعة أحزمة الإشعاع المحتجزة. وسُميت باسم جيمس فان ألين الذي قاد فريق الجهاز."
},
"The South Atlantic Anomaly matters to satellites because there…": {
"en": "Over the South Atlantic Earth's magnetic field is weaker, so the inner radiation belt dips to lower altitudes there. Satellites in low orbit therefore pass through stronger radiation and take a higher dose.",
"ar": "فوق جنوب المحيط الأطلسي يكون المجال المغناطيسي للأرض أضعف، فينخفض حزام الإشعاع الداخلي إلى ارتفاعات أقل هناك. لذلك تمر الأقمار في المدار المنخفض عبر إشعاع أقوى وتتلقى جرعة أعلى."
},
"The 1989 Quebec blackout was caused by…": {
"en": "A geomagnetic storm makes Earth's field change rapidly, which induces extra currents in long power lines. Those currents overloaded and tripped Quebec's grid in 1989, causing the blackout.",
"ar": "تجعل العاصفة المغناطيسية الأرضية مجال الأرض يتغير بسرعة، فيستحث تيارات إضافية في خطوط الكهرباء الطويلة. وقد حمّلت هذه التيارات شبكة كيبيك فوق طاقتها وفصلتها عام 1989 فحدث الانقطاع."
},
"A single-event upset is…": {
"en": "One energetic particle can deposit enough charge in a memory cell to flip its stored bit from 0 to 1 or back. The hardware is usually undamaged, but the data is wrong until corrected.",
"ar": "يمكن لجسيم واحد عالي الطاقة أن يودع شحنة كافية في خلية ذاكرة لقلب البت المخزن من 0 إلى 1 أو العكس. ولا يتضرر الجهاز عادة، لكن البيانات تصبح خاطئة حتى تُصحح."
},
"In February 2022, dozens of new Starlink satellites were lost because a storm…": {
"en": "The storm heated and expanded the upper atmosphere, raising air density at the satellites' low insertion altitude. The extra drag slowed them before they could climb, so they re-entered.",
"ar": "سخّنت العاصفة الغلاف الجوي العلوي ومددته، فازدادت كثافة الهواء عند ارتفاع الإدخال المنخفض للأقمار. وأبطأتها المقاومة الإضافية قبل أن تستطيع الصعود، فسقطت عائدة إلى الغلاف الجوي."
},
"The best storm-shelter material per kilogram is…": {
"en": "Light hydrogen nuclei are very effective at slowing energetic protons in collisions, and hydrogen-rich material produces fewer harmful secondary particles than heavy metals. So water or plastic shields better per kilogram than lead.",
"ar": "نوى الهيدروجين الخفيفة فعالة جدًا في إبطاء البروتونات عالية الطاقة عند التصادم، والمادة الغنية بالهيدروجين تنتج جسيمات ثانوية ضارة أقل من المعادن الثقيلة. لذلك يحمي الماء أو البلاستيك أفضل من الرصاص لكل كيلوغرام."
},
"Monitors at the L1 point give how much warning of a solar-wind change?": {
"en": "L1 sits about 1.5 million kilometres sunward of Earth, upstream in the solar wind. At typical wind speeds the plasma measured there needs roughly 15 to 60 minutes to reach Earth, giving that much warning.",
"ar": "تقع نقطة L1 على بعد نحو 1.5 مليون كيلومتر من الأرض باتجاه الشمس، أي قبل الأرض في مجرى الرياح الشمسية. وبسرعات الرياح المعتادة تحتاج البلازما المقاسة هناك إلى نحو 15 إلى 60 دقيقة للوصول إلى الأرض، وهذا هو زمن الإنذار."
},
"Landsat imagery is downloaded from…": {
"en": "The USGS distributes the Landsat archive through its EarthExplorer portal. CelesTrak instead publishes satellite orbit elements, not Landsat scenes.",
"ar": "توزع هيئة المسح الجيولوجي الأمريكية أرشيف لاندسات عبر بوابتها EarthExplorer. أما CelesTrak فتنشر عناصر مدارات الأقمار، لا مشاهد لاندسات."
},
"A GeoTIFF differs from a normal image because it also stores…": {
"en": "A GeoTIFF embeds georeferencing tags: the coordinate system, projection and the map position of its pixels. That lets software place the image correctly on a map, unlike a plain picture.",
"ar": "يحمل ملف GeoTIFF وسوم إسناد جغرافي: نظام الإحداثيات والإسقاط والموقع الخرائطي لبكسلاته. وهذا يتيح للبرامج وضع الصورة في مكانها الصحيح على الخريطة، بخلاف الصورة العادية."
},
"In pandas, resampling a time series means…": {
"en": "Resampling changes the spacing of a time series, for example aggregating minute readings into hourly means. It changes the time step, not the meaning of the columns.",
"ar": "إعادة المعاينة تغير تباعد السلسلة الزمنية، مثل تجميع قراءات الدقائق في متوسطات كل ساعة. فهي تغير الخطوة الزمنية، لا معنى الأعمدة."
},
"One band of a satellite image, in Python, is…": {
"en": "Each band is a grid of pixel values arranged in rows and columns. In Python that is naturally a two-dimensional array of numbers you can compute with.",
"ar": "كل نطاق شبكة من قيم البكسلات مرتبة في صفوف وأعمدة. وفي بايثون يكون ذلك بطبيعته مصفوفة أرقام ثنائية الأبعاد يمكن الحساب عليها."
},
"FITS is the standard file format of…": {
"en": "FITS was designed for astronomy to store images, spectra and tables together with descriptive header metadata. It remains the standard exchange format in that field.",
"ar": "صُمم تنسيق FITS لعلم الفلك لتخزين الصور والأطياف والجداول مع بيانات وصفية في الترويسة. وما زال هو تنسيق التبادل القياسي في هذا المجال."
},
"An API key such as DEMO_KEY is used to…": {
"en": "An API key tells the service who is making each request. The service can then enforce quotas and rate limits per user and block abuse.",
"ar": "يخبر مفتاح واجهة البرمجة الخدمة بمن يقوم بكل طلب. وعندها تستطيع الخدمة فرض حصص وحدود لمعدل الطلبات على كل مستخدم ومنع إساءة الاستخدام."
},
"A TLE (two-line element set) describes…": {
"en": "A TLE encodes a satellite's mean orbital elements at a stated epoch. Fed to a propagator such as SGP4, it predicts where the satellite will be.",
"ar": "يشفّر TLE العناصر المدارية المتوسطة لقمر صناعي عند لحظة مرجعية محددة. وعند إدخاله في نموذج انتشار مثل SGP4 يتنبأ بمكان القمر."
},
"SGP4 is…": {
"en": "SGP4 is the standard propagator built to work with TLE mean elements. It turns those elements into a predicted position and velocity at a chosen time.",
"ar": "SGP4 هو نموذج الانتشار القياسي المصمم للعمل مع العناصر المتوسطة في TLE. وهو يحول هذه العناصر إلى موقع وسرعة متوقعين في وقت مختار."
},
"NDVI combines which two bands?": {
"en": "Healthy leaves absorb red light for photosynthesis but strongly reflect near-infrared. NDVI exploits exactly that contrast between the near-infrared and red bands.",
"ar": "تمتص الأوراق السليمة الضوء الأحمر للبناء الضوئي لكنها تعكس الأشعة تحت الحمراء القريبة بقوة. ويستغل مؤشر NDVI هذا التباين بالضبط بين نطاقي الأشعة تحت الحمراء القريبة والأحمر."
},
"In two-date change detection, a positive NDVI difference means…": {
"en": "NDVI rises with the amount and vigour of green vegetation. So if the later date minus the earlier date is positive, vegetation has increased or become healthier, assuming comparable images.",
"ar": "يرتفع مؤشر NDVI مع كمية الغطاء النباتي الأخضر ونشاطه. فإذا كان الفرق بين التاريخ الأحدث والأقدم موجبًا، فقد ازداد الغطاء النباتي أو صار أكثر صحة، بافتراض أن الصورتين قابلتان للمقارنة."
},
"Dead reckoning finds your position by…": {
"en": "Dead reckoning starts from a known position and adds each measured movement, step by step. It needs no outside reference, but every small error is carried into the sum and grows.",
"ar": "التقدير بالحساب الميت يبدأ من موقع معروف ويضيف كل حركة مقاسة خطوة بخطوة. وهو لا يحتاج إلى مرجع خارجي، لكن كل خطأ صغير يدخل في المجموع ويكبر."
},
"A GNSS satellite's pseudo-random code lets the receiver measure…": {
"en": "The receiver aligns a copy of the satellite's pseudo-random code with the arriving signal to find how long it was delayed. That delay is the signal's travel time, which times light speed gives a range.",
"ar": "يطابق المستقبل نسخة من شيفرة القمر شبه العشوائية مع الإشارة الواصلة ليعرف مقدار تأخرها. وهذا التأخر هو زمن سفر الإشارة، وضربه في سرعة الضوء يعطي المسافة."
},
"The range to a satellite is called pseudo because…": {
"en": "The satellite clocks are precise, but the receiver's cheap clock has an unknown offset that shifts every measured travel time. Because of that bias the ranges are only pseudoranges, not true ranges.",
"ar": "ساعات الأقمار دقيقة، لكن ساعة المستقبل الرخيصة لها انحراف مجهول يزيح كل زمن سفر مقاس. وبسبب هذا الانحياز تكون المسافات شبه مسافات فقط، لا مسافات حقيقية."
},
"The minimum satellites for a full 3D fix is four, because you must solve for…": {
"en": "A fix must solve for three position coordinates plus the receiver clock bias: four unknowns. Each satellite supplies one equation, so at least four satellites are needed.",
"ar": "يجب أن يحل تحديد الموقع ثلاث إحداثيات للموقع إضافة إلى انحياز ساعة المستقبل: أربعة مجاهيل. وكل قمر يعطي معادلة واحدة، فيلزم أربعة أقمار على الأقل."
},
"A 10 nanosecond timing error costs roughly how much range error?": {
"en": "Range error equals light speed times timing error. Light travels about 3 metres in 10 nanoseconds, so that timing error costs about 3 metres of range.",
"ar": "خطأ المسافة يساوي سرعة الضوء مضروبة في خطأ التوقيت. والضوء يقطع نحو 3 أمتار في 10 نانوثوانٍ، فيكلف خطأ التوقيت هذا نحو 3 أمتار في المسافة."
},
"RTK reaches centimetre accuracy mainly by measuring…": {
"en": "The code gives metre-level timing, but the carrier wave's phase can be measured to a small fraction of its roughly 19-centimetre wavelength. Resolving that phase with a base station yields centimetre positions.",
"ar": "تعطي الشيفرة توقيتًا بدقة المتر، أما طور الموجة الحاملة فيمكن قياسه إلى جزء صغير من طولها الموجي البالغ نحو 19 سنتيمترًا. وحل هذا الطور بمساعدة محطة قاعدة يعطي مواقع بدقة السنتيمتر."
},
"Differential GNSS works because most errors…": {
"en": "Nearby receivers see almost the same satellite clock, orbit and atmospheric errors. A reference station at a known position can measure those shared errors and broadcast corrections to subtract.",
"ar": "ترى المستقبلات القريبة أخطاء ساعات الأقمار ومداراتها والغلاف الجوي نفسها تقريبًا. وتستطيع محطة مرجعية في موقع معروف قياس هذه الأخطاء المشتركة وبث تصحيحات لطرحها."
},
"A two-line element set (TLE) is…": {
"en": "A TLE is a set of mean orbital elements fitted to tracking observations and published for everyone to use. It is an estimate meant for SGP4, not an exact instantaneous state.",
"ar": "TLE مجموعة عناصر مدارية متوسطة ملاءمة لرصد التتبع ومنشورة ليستخدمها الجميع. وهي تقدير معد لنموذج SGP4، لا حالة لحظية دقيقة تمامًا."
},
"Delta-DOR measures a deep-space probe's angular position by comparing its signal with…": {
"en": "Delta-DOR compares the probe's signal arrival at two distant antennas with that of a quasar whose direction is known precisely. The calibrated delay difference fixes the probe's angle on the plane of the sky.",
"ar": "تقارن تقنية Delta-DOR وصول إشارة المسبار إلى هوائيين بعيدين بوصول إشارة كوازار معروف الاتجاه بدقة. ويحدد فرق التأخير المعاير زاوية المسبار في مستوى السماء."
},
"A small constant accelerometer bias b grows into a position error of about…": {
"en": "Integrating a constant acceleration bias once gives a velocity error growing as b times t. Integrating again gives a position error of one half b times t squared, so it grows quickly.",
"ar": "تكامل انحياز تسارع ثابت مرة واحدة يعطي خطأ سرعة ينمو مثل b مضروبة في t. وتكامله مرة أخرى يعطي خطأ موقع مقداره نصف b مضروبة في مربع t، فينمو بسرعة."
},
"Tight coupling in GNSS-inertial fusion means the filter consumes…": {
"en": "Loose coupling only accepts a finished GNSS position, which needs at least four satellites. Tight coupling feeds raw pseudoranges into the filter, so even two or three satellites still constrain the inertial solution.",
"ar": "الاقتران الفضفاض لا يقبل إلا موقعًا جاهزًا من نظام الملاحة، وهذا يحتاج إلى أربعة أقمار على الأقل. أما الاقتران المحكم فيدخل شبه المسافات الخام إلى المرشح، فحتى قمران أو ثلاثة يقيدان حل القصور الذاتي."
},
"A star tracker measures a spacecraft's…": {
"en": "A star tracker photographs stars and matches their pattern against a catalogue to learn which way the spacecraft is pointing. That orientation is attitude, not position or speed.",
"ar": "يصور متعقب النجوم النجوم ويطابق نمطها مع فهرس ليعرف اتجاه توجيه المركبة. وهذا الاتجاه هو الوضعية، لا الموقع أو السرعة."
},
"A model that always predicts 'no fire' on a dataset where 2% of tiles contain fire has…": {
"en": "If only 2% of tiles contain fire, always answering 'no fire' is right 98% of the time, giving high accuracy. But it finds none of the real fires, so recall is zero and the metric hides total failure.",
"ar": "إذا كانت 2% فقط من المربعات تحتوي على نار، فالإجابة دائمًا بلا نار صحيحة في 98% من الحالات، فتكون الدقة العامة عالية. لكنها لا تجد أي نار حقيقية، فيكون الاستدعاء صفرًا ويخفي المقياس فشلًا كاملًا."
},
"NDVI is computed as…": {
"en": "NDVI is the normalised difference of near-infrared and red reflectance: (NIR − Red) / (NIR + Red). Vegetation reflects much NIR and absorbs red, so the value is high and positive for plants.",
"ar": "مؤشر NDVI هو الفرق المعياري بين انعكاس الأشعة تحت الحمراء القريبة والأحمر: (NIR − Red) / (NIR + Red). والنبات يعكس كثيرًا من الأولى ويمتص الأحمر، فتكون القيمة عالية وموجبة للنبات."
},
"A 256 × 256 tile with 4 bands holds how many numbers?": {
"en": "Each band has 256 × 256 = 65,536 pixels, and there are 4 bands. Multiplying gives 65,536 × 4 = 262,144 numbers.",
"ar": "في كل نطاق 256 × 256 = 65,536 بكسلًا، وعدد النطاقات 4. والضرب يعطي 65,536 × 4 = 262,144 رقمًا."
},
"In gradient descent the weights move…": {
"en": "The gradient points in the direction where the loss increases fastest. Stepping against it is therefore the direction that reduces the loss most steeply.",
"ar": "يشير التدرج إلى الاتجاه الذي تزداد فيه الخسارة بأسرع ما يمكن. لذلك فإن التحرك عكسه هو الاتجاه الذي يقلل الخسارة بأشد انحدار."
},
"A learning rate that is far too large usually causes…": {
"en": "Too large a step overshoots the minimum and lands higher on the other side. Repeating this makes the loss bounce around or diverge instead of settling.",
"ar": "الخطوة الكبيرة جدًا تتجاوز الحد الأدنى وتهبط في مكان أعلى في الجهة الأخرى. وتكرار ذلك يجعل الخسارة تتذبذب أو تتباعد بدلًا من الاستقرار."
},
"A 3 × 3 convolution from 4 bands to 16 filters (with biases) has how many parameters?": {
"en": "Each of the 16 filters has 3 × 3 weights for each of 4 input bands: 3 × 3 × 4 × 16 = 576 weights. Adding one bias per filter gives 576 + 16 = 592 parameters.",
"ar": "لكل مرشح من المرشحات الستة عشر أوزان 3 × 3 لكل نطاق من النطاقات الأربعة: 3 × 3 × 4 × 16 = 576 وزنًا. وإضافة انحياز واحد لكل مرشح تعطي 576 + 16 = 592 معاملًا."
},
"Why does a U-Net use skip connections?": {
"en": "Downsampling in the encoder captures context but throws away fine spatial detail needed for sharp boundaries. Skip connections pass the high-resolution encoder features directly to the decoder to restore that detail.",
"ar": "يخفض المشفر الدقة فيلتقط السياق لكنه يفقد التفاصيل المكانية الدقيقة اللازمة لحدود حادة. وتمرر وصلات التخطي سمات المشفر عالية الدقة مباشرة إلى مفكك الترميز لاستعادة تلك التفاصيل."
},
"Two masks have 6 true positives, 1 false positive and 2 false negatives. IoU is…": {
"en": "IoU is intersection over union: true positives divided by true positives plus false positives plus false negatives. Here that is 6 / (6 + 1 + 2) = 6/9 ≈ 0.67.",
"ar": "مقياس IoU هو التقاطع على الاتحاد: الإيجابيات الصحيحة مقسومة على مجموعها مع الإيجابيات الخاطئة والسلبيات الخاطئة. وهنا يساوي 6 / (6 + 1 + 2) = 6/9 ≈ 0.67."
},
"Why can a random train/test split of neighbouring tiles give a misleading score?": {
"en": "Neighbouring tiles look almost alike and may even overlap, so a random split puts near-copies of test tiles in training. The model is then partly memorising rather than generalising, inflating the score.",
"ar": "المربعات المتجاورة متشابهة جدًا وقد تتداخل، فيضع التقسيم العشوائي نسخًا شبه مطابقة لمربعات الاختبار في التدريب. وعندها يحفظ النموذج جزئيًا بدلًا من التعميم، فتتضخم النتيجة."
},
"Which split best tests a cloud mask meant for use in a new country?": {
"en": "Use in a new country means facing new landscapes the model has never seen. Holding out whole regions from training mimics that, while shuffling tiles leaks local similarity into the test.",
"ar": "الاستخدام في بلد جديد يعني مواجهة مناظر طبيعية جديدة لم يرها النموذج قط. وحجز مناطق كاملة من التدريب يحاكي ذلك، بينما خلط المربعات يسرب التشابه المحلي إلى الاختبار."
},
"Quantising 1.2 million float32 weights to int8 changes the size from…": {
"en": "A float32 weight uses 4 bytes, so 1.2 million weights take 4.8 MB. An int8 weight uses 1 byte, so the same count takes 1.2 MB, a fourfold saving.",
"ar": "الوزن بصيغة float32 يستخدم 4 بايتات، فيأخذ 1.2 مليون وزن 4.8 ميغابايت. أما وزن int8 فيستخدم بايتًا واحدًا، فيأخذ العدد نفسه 1.2 ميغابايت، أي توفيرًا بمقدار أربعة أضعاف."
},
"Why is a raw rolling z-score weak on telemetry with a strong orbital cycle?": {
"en": "A strong orbital cycle makes telemetry swing regularly, which inflates the rolling standard deviation. Real spikes then fall within that widened spread and look normal unless the cycle is removed first.",
"ar": "الدورة المدارية القوية تجعل القياسات تتأرجح بانتظام، فيتضخم الانحراف المعياري المتحرك. وعندها تقع الطفرات الحقيقية داخل هذا الانتشار الواسع وتبدو طبيعية ما لم تُزل الدورة أولًا."
},
"A pure double integrator (a spacecraft axis with no friction) under proportional control only will…": {
"en": "Proportional control on a frictionless double integrator acts like a spring with no damper. Energy is never dissipated, so the axis oscillates around the target forever.",
"ar": "التحكم التناسبي في مكامل مزدوج بلا احتكاك يعمل مثل نابض بلا مخمد. ولا تتبدد الطاقة أبدًا، فيتذبذب المحور حول الهدف إلى ما لا نهاية."
},
"For a second-order system, ζ = 0.5 gives roughly what overshoot?": {
"en": "Overshoot for a second-order system is exp(−πζ/√(1−ζ²)). With ζ = 0.5 this gives about 0.16, i.e. roughly 16% overshoot.",
"ar": "تجاوز الهدف في نظام من الدرجة الثانية يساوي exp(−πζ/√(1−ζ²)). وعند ζ = 0.5 يعطي هذا نحو 0.16، أي تجاوزًا بنحو 16%."
},
"What is the main job of the integral term?": {
"en": "A constant disturbance leaves a steady error under proportional control alone, because some error is needed to generate the opposing effort. The integral term keeps accumulating that error until its output cancels the disturbance and the error reaches zero.",
"ar": "يترك الاضطراب الثابت خطأ مستقرًا مع التحكم التناسبي وحده، لأن بعض الخطأ لازم لتوليد الجهد المعاكس. ويستمر حد التكامل في تجميع ذلك الخطأ حتى يلغي خرجه الاضطراب ويصل الخطأ إلى الصفر."
},
"Integral windup happens when…": {
"en": "When the actuator is saturated it cannot deliver more, yet the integrator keeps adding up the persisting error. The stored-up integral then causes a large overshoot when the error finally reverses.",
"ar": "عندما يتشبع المشغل لا يستطيع تقديم المزيد، ومع ذلك يستمر المكامل في جمع الخطأ المستمر. فيسبب التكامل المتراكم تجاوزًا كبيرًا عندما ينعكس الخطأ أخيرًا."
},
"For L = K/(s(s+1)), raising K from 2 to 10 makes the phase margin…": {
"en": "Raising K pushes the gain crossover to a higher frequency, where this plant's phase lag is larger. The phase margin therefore shrinks and the loop rings more.",
"ar": "رفع K يدفع تردد عبور الكسب إلى تردد أعلى، حيث يكون تأخر الطور في هذا النظام أكبر. لذلك يصغر هامش الطور ويتذبذب النظام أكثر."
},
"State feedback can place the closed-loop poles anywhere if the system is…": {
"en": "Controllability means the input can influence every mode of the system. Only then can state feedback move all closed-loop poles to chosen locations.",
"ar": "قابلية التحكم تعني أن المدخل يستطيع التأثير في كل أنماط النظام. وعندها فقط تستطيع تغذية الحالة الراجعة نقل كل أقطاب الحلقة المغلقة إلى أماكن مختارة."
},
"In LQR, making R smaller (cheaper control effort) typically gives…": {
"en": "In LQR, R prices control effort, so a smaller R makes torque cheaper relative to state error. The optimiser then uses larger gains and more torque for a faster response.",
"ar": "في LQR يحدد R ثمن جهد التحكم، فكلما صغر R صار العزم أرخص مقارنة بخطأ الحالة. فيستخدم المحسّن مكاسب أكبر وعزمًا أكثر لاستجابة أسرع."
},
"A good rule for a sampled controller is to sample…": {
"en": "Sampling 10 to 20 times faster than the closed-loop bandwidth keeps delay and discretisation effects small. The digital controller then behaves close to the continuous design it came from.",
"ar": "أخذ العينات أسرع من عرض نطاق الحلقة المغلقة بمقدار 10 إلى 20 مرة يبقي آثار التأخير والتقطيع صغيرة. فيتصرف المتحكم الرقمي قريبًا من التصميم المستمر الذي جاء منه."
},
"Why combine a gyro with a star tracker?": {
"en": "A gyro gives smooth, fast rotation rates, but integrating them drifts as its bias accumulates. A star tracker gives an absolute, unbiased attitude but is noisier and slower, so combining them cancels each weakness.",
"ar": "يعطي الجيروسكوب معدلات دوران سلسة وسريعة، لكن تكاملها ينحرف مع تراكم انحيازه. ويعطي متعقب النجوم وضعية مطلقة بلا انحياز لكنه أكثر ضوضاء وأبطأ، فجمعهما يلغي ضعف كل منهما."
},
"In a Kalman filter, increasing the measurement noise R makes the filter…": {
"en": "R is the assumed measurement-noise variance, so increasing it tells the filter the measurements are less reliable. The Kalman gain falls and the filter leans more on its model prediction.",
"ar": "R هو تباين ضوضاء القياس المفترض، فزيادته تخبر المرشح أن القياسات أقل موثوقية. فينخفض كسب كالمان ويميل المرشح أكثر إلى تنبؤ نموذجه."
},
"A healthy Kalman filter's innovations should look like…": {
"en": "Innovations are the part of each measurement the filter could not predict. If the model and noise settings are right, that remainder should be zero-mean, uncorrelated white noise with the predicted variance; patterns mean a mismatch.",
"ar": "الابتكارات هي جزء كل قياس الذي لم يستطع المرشح التنبؤ به. وإذا كان النموذج وإعدادات الضوضاء صحيحة، فيجب أن يكون هذا الباقي ضوضاء بيضاء بمتوسط صفر وغير مترابطة وبالتباين المتوقع؛ والأنماط تعني عدم تطابق."
},
"Why do spacecraft combine at least two non-parallel reference vectors to find attitude?": {
"en": "Matching one reference vector fixes two of the three attitude degrees of freedom, but rotation about that vector itself stays unknown. A second, non-parallel vector removes that remaining freedom.",
"ar": "مطابقة متجه مرجعي واحد تثبت درجتين من درجات حرية الوضعية الثلاث، لكن الدوران حول المتجه نفسه يبقى مجهولًا. ويزيل متجه ثانٍ غير موازٍ هذه الحرية الباقية."
},
"Two orbits have the same semi-major axis but different eccentricity. Their periods are…": {
"en": "Kepler's third law makes the period depend only on the semi-major axis (and μ), T = 2π√(a³/μ). Eccentricity changes the orbit's shape, not its period.",
"ar": "يجعل قانون كبلر الثالث الدورة تعتمد فقط على نصف المحور الأكبر (وعلى μ)، أي T = 2π√(a³/μ). أما اللامركزية فيغير شكل المدار، لا دورته."
},
"In the vis-viva equation v² = μ(2/r − 1/a), what happens to speed when r is smallest?": {
"en": "In vis-viva, a smaller r makes 2/r larger, so v² is larger. The spacecraft is therefore fastest at perigee, having been accelerated by gravity as it fell inward.",
"ar": "في معادلة فيس-فيفا تجعل r الأصغر قيمة 2/r أكبر، فتكبر v². لذلك تكون المركبة أسرع ما يمكن عند الحضيض، بعد أن سرّعتها الجاذبية أثناء سقوطها إلى الداخل."
},
"Which element says where the ellipse points inside its orbital plane?": {
"en": "Ω and i orient the orbital plane, while ω is measured inside that plane from the ascending node to perigee. So ω says where the ellipse's long axis points within its plane.",
"ar": "يحدد Ω و i اتجاه مستوى المدار، أما ω فتقاس داخل ذلك المستوى من العقدة الصاعدة إلى الحضيض. لذلك تقول ω إلى أين يشير المحور الطويل للقطع الناقص داخل مستواه."
},
"Why is Kepler's equation solved by iteration?": {
"en": "Kepler's equation M = E − e sin E contains E both outside and inside a sine, so it cannot be rearranged into a closed-form formula for E. Numerical iteration, such as Newton's method, solves it instead.",
"ar": "تحتوي معادلة كبلر M = E − e sin E على E خارج الجيب وداخله، فلا يمكن إعادة ترتيبها في صيغة مغلقة لحساب E. وبدلًا من ذلك يحلها التكرار العددي، مثل طريقة نيوتن."
},
"A 28.5° plane change is cheapest to do…": {
"en": "A plane change costs Δv = 2v sin(Δi/2), so it is cheaper where the speed v is lowest, at apogee. Merging it with the apogee burn shares the manoeuvre instead of paying for two separate ones.",
"ar": "يكلف تغيير المستوى Δv = 2v sin(Δi/2)، فيكون أرخص حيث تكون السرعة v أقل ما يمكن، عند الأوج. ودمجه مع حرق الأوج يشارك المناورة بدلًا من دفع ثمن مناورتين منفصلتين."
},
"A bi-elliptic transfer beats Hohmann on Δv only when…": {
"en": "A bi-elliptic transfer adds a third burn, which only pays off when the final orbit is far larger and the intermediate apoapsis is raised very high, where burns are cheap. For modest radius ratios the Hohmann transfer uses less Δv.",
"ar": "يضيف الانتقال ثنائي القطع الناقص حرقًا ثالثًا، ولا يجدي إلا عندما يكون المدار النهائي أكبر بكثير ويرفع الأوج الوسيط عاليًا جدًا حيث تكون الحروق رخيصة. أما لنسب أنصاف الأقطار المتواضعة فيستخدم انتقال هوهمان دلتا-في أقل."
},
"J2 makes the orbital plane precess. For a prograde orbit the node moves…": {
"en": "Earth's equatorial bulge (J2) torques the orbit plane, and for a prograde orbit the nodal regression rate is negative. The ascending node therefore drifts westward, opposite to the direction of travel.",
"ar": "يؤثر انتفاخ الأرض الاستوائي (J2) بعزم في مستوى المدار، وللمدار المتقدم يكون معدل تراجع العقدة سالبًا. لذلك تنجرف العقدة الصاعدة غربًا، عكس اتجاه الحركة."
},
"What is special about the sun-synchronous inclination at 700 km?": {
"en": "At about 700 km an inclination near 98°, slightly retrograde, makes J2 precess the node eastward by about 0.99° per day. That matches Earth's motion around the Sun, so the orbit keeps the same lighting geometry all year.",
"ar": "عند نحو 700 كم يجعل ميل قرب 98 درجة، وهو تراجعي قليلًا، تأثير J2 يدير العقدة شرقًا بنحو 0.99 درجة في اليوم. وهذا يوافق حركة الأرض حول الشمس، فيحتفظ المدار بهندسة الإضاءة نفسها طوال السنة."
},
"To catch a target that is ahead of you on the same circular orbit, you should first…": {
"en": "Thrusting forward raises your orbit, lengthens your period and makes you fall behind in angle. Dropping to a lower orbit shortens the period and raises angular speed, so you phase forward to catch the target, then rise to meet it.",
"ar": "الدفع إلى الأمام يرفع مدارك ويطيل دورتك ويجعلك تتخلف في الزاوية. أما النزول إلى مدار أقل فيقصر الدورة ويرفع السرعة الزاوية، فتتقدم في الطور للحاق بالهدف ثم تصعد للقائه."
},
"For Earth to Mars, the hyperbolic excess speed v∞ at departure for the cheapest path is about…": {
"en": "The cheapest Earth-Mars transfer is roughly a Hohmann ellipse around the Sun, needing only about 2.9 km/s of hyperbolic excess speed relative to Earth at departure. That is far less than Earth's 11.2 km/s surface escape speed, because the spacecraft starts already moving with Earth.",
"ar": "أرخص انتقال من الأرض إلى المريخ هو تقريبًا قطع ناقص هوهمان حول الشمس، ويحتاج فقط إلى نحو 2.9 كم/ث من سرعة الفائض الزائدية بالنسبة إلى الأرض عند المغادرة. وهذا أقل بكثير من سرعة إفلات سطح الأرض 11.2 كم/ث، لأن المركبة تبدأ متحركة أصلًا مع الأرض."
},
"A two-line element set gives an orbit that is typically…": {
"en": "A TLE contains mean elements fitted to tracking data, not an exact state, so SGP4 predictions are typically good to about a kilometre near the epoch. Drag and modelling errors then grow the error day by day.",
"ar": "يحتوي TLE على عناصر متوسطة ملاءمة لبيانات التتبع، لا حالة دقيقة تمامًا، فتكون تنبؤات SGP4 جيدة عادة إلى نحو كيلومتر قرب اللحظة المرجعية. ثم تكبر المقاومة وأخطاء النمذجة الخطأ يومًا بعد يوم."
},
"Which Lagrange points of the Sun-Earth system are unstable and need station-keeping?": {
"en": "L1, L2 and L3 lie on the Sun-Earth line at saddle points of the effective potential, so small displacements grow exponentially. Spacecraft there need regular station-keeping, unlike the stable regions around L4 and L5.",
"ar": "تقع L1 وL2 وL3 على خط الشمس والأرض عند نقاط سرجية في الجهد الفعال، فتنمو الإزاحات الصغيرة أسيًا. وتحتاج المركبات هناك إلى حفظ موقع منتظم، بخلاف المنطقتين المستقرتين حول L4 وL5."
},
"Which orbital element tilts the orbit plane against the equator?": {
"en": "Inclination i is defined as the angle between the orbital plane and Earth's equatorial plane. The other elements describe the ellipse's shape, its orientation in the plane, or the satellite's position.",
"ar": "يُعرّف الميل i بأنه الزاوية بين مستوى المدار ومستوى استواء الأرض. أما العناصر الأخرى فتصف شكل القطع الناقص أو اتجاهه في المستوى أو موقع القمر."
},
"For an ideal two-body orbit, which element changes with time?": {
"en": "In ideal two-body motion the size, shape and orientation elements (a, e, i, Ω, ω) stay constant. Only the true anomaly θ advances as the satellite moves along its fixed ellipse.",
"ar": "في الحركة المثالية لجسمين تبقى عناصر الحجم والشكل والاتجاه (a وe وi وΩ وω) ثابتة. وتتقدم فقط الزاوية الحقيقية θ أثناء حركة القمر على قطعه الناقص الثابت."
},
"An orbit with e = 1 is called…": {
"en": "Eccentricity classifies conics: e = 0 is a circle, below 1 an ellipse, exactly 1 a parabola, and above 1 a hyperbola. The parabola is the escape boundary between bound and unbound paths.",
"ar": "يصنف اللامركزية القطوع المخروطية: e = 0 دائرة، وأقل من 1 قطع ناقص، ويساوي 1 تمامًا قطع مكافئ، وأكبر من 1 قطع زائد. والقطع المكافئ هو حد الإفلات بين المسارات المقيدة وغير المقيدة."
},
"A spacecraft has positive specific energy. Its path is…": {
"en": "Specific energy is negative for a bound ellipse, zero for a parabola and positive when the spacecraft has energy to spare at infinity. That excess-energy, unbound path is a hyperbola.",
"ar": "الطاقة النوعية سالبة للقطع الناقص المقيد، وصفر للقطع المكافئ، وموجبة عندما يكون لدى المركبة طاقة فائضة عند ما لا نهاية. وهذا المسار غير المقيد ذو الطاقة الفائضة هو قطع زائد."
},
"Perigee radius 7,000 km and apogee radius 21,000 km. What is e?": {
"en": "Eccentricity is e = (r_a − r_p)/(r_a + r_p). Substituting gives (21,000 − 7,000)/(21,000 + 7,000) = 14,000/28,000 = 0.5.",
"ar": "اللامركزية هو e = (r_a − r_p)/(r_a + r_p). والتعويض يعطي (21,000 − 7,000)/(21,000 + 7,000) = 14,000/28,000 = 0.5."
},
"The argument of perigee ω is measured…": {
"en": "The argument of perigee ω is measured inside the orbital plane, in the direction of motion, from the ascending node to the perigee direction. Measuring from the vernal equinox in the equator would instead give the node Ω.",
"ar": "تقاس حجة الحضيض ω داخل مستوى المدار، في اتجاه الحركة، من العقدة الصاعدة إلى اتجاه الحضيض. أما القياس من الاعتدال الربيعي في مستوى الاستواء فيعطي العقدة Ω بدلًا من ذلك."
}
};
