/* Space Navigation and GNSS (adult area, id "gnav"): 8 lessons, the Fuse it lab (GNSS + IMU fusion), quiz. Adults only, like mphys. */
(function(){
"use strict";
Object.assign(STR.en,{areaGnav:"Navigation & GNSS",areaDescGnav:"How ships, phones and spacecraft find their way",
gnLabTitle:"Try it: Fuse it, GNSS plus IMU",gnLabHint:"A drone flies a loop. The inertial track drifts, the GNSS fixes jump around, and the Kalman filter blends them into one smooth path. Raise the noise or the bias and watch the blend hold.",
gnNoise:"GNSS noise",gnDrift:"IMU bias",gnGo:"Fly",gnReset:"Reset",
gnTruth:"True path",gnIns:"IMU only",gnGps:"GNSS fixes",gnFus:"Fused",
gnErrIns:"IMU error",gnErrGps:"GNSS error",gnErrFus:"Fused error",gnDone:"Fused track beats GNSS alone by",
gnNote:"The inertial track integrates the noisy acceleration twice, so a small constant bias grows into a position error that rises with the square of time. The GNSS fixes are noisy but never drift. The Kalman filter predicts with the IMU between fixes and corrects with each fix, weighing each source by its uncertainty, so the fused path keeps the smoothness of the IMU and the honesty of GNSS. This is a simplified flat 2D model; real receivers also estimate the IMU biases inside the filter.",
gnLessonsTitle:"Lessons",subLabG:"Lab"});
Object.assign(STR.ar,{areaGnav:"الملاحة والـ GNSS",areaDescGnav:"كيف تعرف السفن والهواتف والمركبات الفضائية طريقها",
gnLabTitle:"جرّب: الدمج، GNSS مع وحدة القصور",gnLabHint:"تحلّق طائرة مسيّرة في حلقة. مسار القصورية ينحرف، وتحديدات GNSS تقفز حوله، ويمزج مرشح كالمان بينهما في مسار واحد ناعم. ارفع التشويش أو الانحياز وراقب المزيج وهو يصمد.",
gnNoise:"تشويش GNSS",gnDrift:"انحياز القصورية",gnGo:"حلّق",gnReset:"إعادة",
gnTruth:"المسار الحقيقي",gnIns:"القصورية وحدها",gnGps:"تحديدات GNSS",gnFus:"المدموج",
gnErrIns:"خطأ القصورية",gnErrGps:"خطأ GNSS",gnErrFus:"خطأ الدمج",gnDone:"المسار المدموج يتفوق على GNSS وحده بمقدار",
gnNote:"مسار القصورية يكامل التسارع المشوش مرتين، فينمو انحياز ثابت صغير إلى خطأ موضع يتزايد مع مربع الزمن. وتحديدات GNSS مشوشة لكنها لا تنحرف أبدًا. يتنبأ مرشح كالمان باستخدام القصورية بين التحديدات ويصحح مع كل تحديد، موزنًا كل مصدر بحسب عدم يقينه، فيحتفظ المسار المدموج بنعومة القصورية وصدق GNSS. هذا نموذج مسطّح ثنائي الأبعاد مبسّط؛ والمستقبِلات الحقيقية تقدّر انحيازات القصورية داخل المرشح نفسه.",
gnLessonsTitle:"الدروس",subLabG:"المعمل"});

const GNL=[
{en:{title:"What navigation really is",tag:"position, velocity, time",body:"Navigation answers three questions: where am I, how fast am I moving, and what time is it. There are two ways to answer them. Dead reckoning starts from a known point and adds up every move since, as a ship's log does with speed and heading; it needs no outside help, but every small error stays in the sum and grows. A fix instead measures you against outside references, a lighthouse, a radio beacon, a satellite, so its error does not care how long you have been travelling, but you only get one when a reference is in view. Every real system, from a phone to a Mars rover, blends the two. One more choice shapes everything: the frame you measure in, Earth-centred for orbit work, a local map grid for driving. Frames are covered in Space Math & Physics, Vectors and coordinate frames.",cap:"Dead reckoning drifts and fixes reset the drift; good navigation uses both."},
 ar:{title:"ما الملاحة حقًا",tag:"الموضع والسرعة والزمن",body:"تجيب الملاحة عن ثلاثة أسئلة: أين أنا، وبأي سرعة أتحرك، وكم الساعة. وهناك طريقتان للإجابة. التقدير المتراكم يبدأ من نقطة معلومة ويجمع كل حركة منذ البداية، كما يفعل سجل السفينة مع السرعة والاتجاه؛ وهو لا يحتاج عونًا خارجيًا، لكن كل خطأ صغير يبقى في المجموع وينمو. أما التحديد فيقيسك مقابل مراجع خارجية، منارة أو منشأ راديوي أو قمر صناعي، فخطؤه لا يهتم بطول رحلتك، لكنك لا تحصل عليه إلا حين يكون المرجع في المتناول. وكل نظام حقيقي، من الهاتف إلى مركبة المريخ، يمزج الاثنين. وهناك اختيار آخر يشكّل كل شيء: الإطار الذي تقيس فيه، فمركز الأرض يناسب حسابات المدار وشبكة الخريطة المحلية تناسب القيادة. والأُطر مشروحة في رياضيات وفيزياء الفضاء، درس المتجهات وأُطر الإحداثيات.",cap:"التقدير المتراكم ينحرف والتحديد يصحّح الانحراف؛ والملاحة الجيدة تستخدم كليهما."}},
{en:{title:"GNSS signals and codes",tag:"how a satellite says what time it is",body:"Each GNSS satellite carries atomic clocks and broadcasts on L-band frequencies, for GPS these are L1 at 1,575.42 MHz, L2 at 1,227.60 and L5 at 1,176.45. Spread over each carrier is a pseudo-random code, a long, known pattern of bits unique to that satellite, plus a slow navigation message that carries the satellite's orbit and clock correction. Your receiver keeps a copy of every code, generates the pattern itself, and slides it in time until it lines up with what arrives. The shift that gives the strongest match is the signal's travel time. All the satellites transmit on the same few frequencies at once and stay separable because their codes barely correlate with each other. That trick, code division multiple access, is why a cheap antenna can hear a dozen satellites at once.",cap:"Every satellite shouts the same song with its own signature; the receiver matches its copy against what it hears."},
 ar:{title:"إشارات GNSS ورموزها",tag:"كيف يقول القمر كم الساعة",body:"يحمل كل قمر من أقمار GNSS ساعات ذرية ويبث على ترددات النطاق L، وهي في GPS التردد L1 عند 1,575.42 ميغاهرتز وL2 عند 1,227.60 وL5 عند 1,176.45. وتُبسط على كل موجة حاملة شفرة شبه عشوائية، أي نمط طويل معلوم من البتات فريد لكل قمر، مع رسالة ملاحة بطيئة تحمل مدار القمر وتصحيح ساعته. ويحتفظ مستقبِلك بنسخة من كل شفرة ويولّد النمط بنفسه ويزيحه في الزمن حتى يتطابق مع الواصل؛ والإزاحة التي تعطي أقوى تطابق هي زمن انتقال الإشارة. وتبث الأقمار كلها على الترددات القليلة نفسها في آن واحد وتظل متميزة لأن شفراتها بالكاد تترابط فيما بينها. وهذه الحيلة، أي الوصول المتعدد بتقسيم الشفرة، هي سبب قدرة هوائي رخيص على سماع دستة من الأقمار دفعة واحدة.",cap:"كل قمر يصدح بالأغنية نفسها ببصمته الخاصة؛ والمستقبِل يطابق نسخته على ما يسمع."}},
{en:{title:"From signal to position: the pseudorange solution",tag:"four unknowns, four satellites",body:"In plain words: each satellite tells you how far away it is, and with four of those distances you can work out where you are. Travel time times the speed of light gives a range to the satellite, but only a pseudorange, because your receiver's cheap clock is off by an unknown bias that inflates every measurement by the same amount. So a fix solves for four unknowns at once: your three position coordinates and that clock bias, which needs at least four satellites in view. Each satellite's known position comes from its navigation message, the linearised equations are solved by least squares, and extra satellites average the errors down. The scale to remember: light covers about 30 cm in a nanosecond, so a 10 ns timing slip is a 3 m range error. How the satellites' spread across the sky helps or hurts the fix (geometry and DOP), and the catalogue of error sources, is surveyed in the Orbits & Space card GNSS constellations and accuracy and in its GNSS demo.",cap:"You solve for where you are and what time it is in one calculation."},
 ar:{title:"من الإشارة إلى الموقع: حل المدى الزائف",tag:"أربعة مجاهيل وأربعة أقمار",body:"بكلمات بسيطة: كل قمر يخبرك كم يبعد عنك، ومن أربع مسافات تعرف مكانك. زمن الانتقال ضرب سرعة الضوء يعطي المسافة إلى القمر، لكنها مسافة زائفة، لأن ساعة مستقبِلك الرخيصة منحرفة بمقدار مجهول يضخّم كل القياسات بالقدر نفسه. لذا يحل التحديد أربعة مجاهيل دفعة واحدة: إحداثيات موضعك الثلاثة وانحياز الساعة، وهذا يحتاج أربعة أقمار على الأقل في مرمى الرؤية. ويأتي موضع كل قمر المعلوم من رسالته الملاحية، وتُحل المعادلات الخطّية بطريقة المربعات الصغرى، وتُقلّل الأقمار الإضافية الأخطاء بالمتوسط. وتذكّر هذا المقياس: الضوء يقطع نحو 30 سم في النانوثانية، فانزلاق توقيت بمقدار 10 نانوثوانٍ يعني خطأ مسافة قدره 3 أمتار. أما كيف ينفع أو يضر توزع الأقمار في السماء (الهندسة و DOP) وقائمة مصادر الخطأ، فهي في بطاقة كوكبات GNSS والدقة في قسم المدارات والفضاء وفي عرض GNSS هناك.",cap:"تحسب موضعك والوقت الصحيح في عملية حسابية واحدة."}},
{en:{title:"Centimetre GNSS: differential, RTK and PPP",tag:"share the error, then subtract it",body:"In plain words: by comparing your receiver with a known fixed station, or with precise satellite data, you remove most of the errors and get centimetres instead of metres. Most GNSS errors, ionosphere delay, satellite clock and orbit slips, are nearly identical for receivers that are close together. So park a base station at a surveyed point, let it measure those errors live, and broadcast corrections: that is differential GNSS, good to a metre or so. RTK goes further by using the carrier wave itself, not just the code. The L1 wavelength is about 19 cm, and if you can count the whole waves between satellite and receiver plus the fractional part, ranges sharpen to centimetres. The hard part is that count, the integer ambiguity, which the system resolves by watching the geometry change over minutes. PPP skips the local base entirely and instead applies precise satellite clock and orbit products computed from a global tracking network, reaching decimetres after a convergence wait. The Orbits & Space card names these techniques; this lesson is how they work.",cap:"Measure the error once at a known place, and every receiver nearby can subtract it."},
 ar:{title:"GNSS بدقة السنتيمترات: التفاضلية و RTK و PPP",tag:"قِس الخطأ ثم اطرحه",body:"بكلمات بسيطة: بمقارنة جهازك بمحطة ثابتة معروفة المكان، أو ببيانات أقمار دقيقة، تزول معظم الأخطاء فتحصل على سنتيمترات بدل أمتار. معظم أخطاء GNSS ، كتأخر الأيونوسفير وانزلاقات ساعة القمر ومداره، متطابقة تقريبًا لدى المستقبِلات المتقاربة. لذا أوقف محطة قاعدة عند نقطة معلومة الإحداثيات ودعها تقس تلك الأخطاء لحظيًا وتبث التصحيحات: هذه هي GNSS التفاضلية، بدقة متر أو نحوه. وتذهب تقنية RTK أبعد باستخدام الموجة الحاملة نفسها لا الشفرة فقط. الطول الموجي للتردد L1 نحو 19 سم، وإذا أمكنك عَدّ الموجات الكاملة بين القمر والمستقبِل مع الجزء الكسري دُقّت المسافات إلى سنتيمترات. والجزء الصعب هو ذلك العدد، أي الغموض الصحيح، الذي يحله النظام بمراقبة تغيّر الهندسة عبر دقائق. أما PPP فيستغني عن المحطة المحلية كليًا ويطبق بدلًا منها نواتج دقيقة لساعات الأقمار ومداراتها محسوبة من شبكة تتبع عالمية، فيبلغ الديسيمترات بعد فترة تقارب. بطاقة المدارات والفضاء تسمّي هذه التقنيات؛ وهذا الدرس يشرح كيف تعمل.",cap:"قِس الخطأ مرة في مكان معلوم، فيطرحه كل مستقبِل قريب."}}
];
GNL.push(
{en:{title:"Orbit determination: tracking a satellite from the ground",tag:"finding the path from the echoes",body:"In plain words: you watch where a satellite appears in the sky over time, then find the orbit that explains every sighting. Nobody hands you a satellite's orbit; you measure it. A ground station can time the signal's round trip for range, read the Doppler shift of the carrier for range rate, and point a dish for angles. A single pass over one station fixes almost nothing, so analysts collect measurements over long arcs and fit an orbit to all of them, minimising the residuals with batch least squares or a sequential filter, the same maths a GNSS receiver runs inside out. For public tracking the results are published as two-line element sets, the TLE files on CelesTrak. Farther out, NASA's Deep Space Network does two-way ranging and Delta-DOR, comparing a probe's signal against a quasar's at two distant antennas, to pin down angular position across billions of kilometres. This lesson is how we know an orbit; how orbits behave, Kepler's laws, transfers, delta-v, is in Orbits & Space.",cap:"An orbit is six numbers; tracking data votes on them until they stop moving."},
 ar:{title:"تحديد المدار: تتبع القمر من الأرض",tag:"إيجاد المسار من الصدى",body:"بكلمات بسيطة: ترصد أين يظهر القمر في السماء عبر الوقت، ثم تجد المدار الذي يفسّر كل المشاهدات. لا أحد يهديك مدار القمر؛ فأنت تقيسه. تستطيع المحطة الأرضية قياس زمن رحلة الإشارة ذهابًا وإيابًا لمعرفة المسافة، وقراءة انزياح دوبلر في الحاملة لمعرفة معدل تغيّر المسافة، وتوجيه الصحن لمعرفة الزوايا. ومرور واحد فوق محطة واحدة لا يثبت شيئًا يُذكر، فيجمع المحللون القياسات عبر أقواس طويلة ويلائمون مدارًا عليها كلها، مصغّرين البواقي بالمربعات الصغرى الدفعية أو بمرشح تتابعي، وهي الرياضيات نفسها التي يجريها مستقبِل GNSS مقلوبة. وللتتبع العام تُنشر النتائج في مجموعات عناصر ثنائية الأسطر، وهي ملفات TLE على موقع CelesTrak. وفي العمق تستخدم شبكة الفضاء العميق التابعة لناسا القياس المداري ثنائي الاتجاه وتقنية Delta-DOR التي تقارن إشارة المسبار بإشارة كوازار عبر هوائيين بعيدين، لتحديد الموضع الزاوي عبر مليارات الكيلومترات. هذا الدرس عن كيف نعرف المدار؛ أما سلوك المدارات، قوانين كبلر والانتقالات ودلتا-في، ففي قسم المدارات والفضاء.",cap:"المدار ستة أرقام؛ وبيانات التتبع تصوّت عليها حتى تثبت."}},
{en:{title:"Inertial navigation: gyros and accelerometers",tag:"navigation by feel",body:"An inertial measurement unit holds accelerometers, which read specific force, and gyroscopes, which read rotation rate. Integrate the gyro to track attitude, use that attitude to point the accelerations into the navigation frame and remove gravity, then integrate twice for position. In a strapdown system the sensors are bolted to the body and a computer does this bookkeeping thousands of times a second. Quality spans orders of magnitude: a phone's MEMS unit wanders by kilometres within minutes of free integration, while ring-laser and fibre-optic gyros keep aircraft honest for hours. The killer is the double integral: a tiny constant accelerometer bias b becomes a position error of one half b t squared, and a gyro bias rotates your idea of down, which leaks gravity into the horizontal channels and grows error even faster. That is why pure inertial navigation always pairs with fixes.",cap:"An IMU is brilliant for seconds and lost within minutes, which is why it never works alone."},
 ar:{title:"الملاحة القصورية: الجيروسكوبات ومقاييس التسارع",tag:"الملاحة بالإحساس",body:"تحوي وحدة القياس القصورية مقاييس تسارع تقرأ القوة النوعية وجيروسكوبات تقرأ معدل الدوران. كامِل قراءة الجيروسكوب لتتبع الاتجاه، واستخدمه لتوجيه التسارعات في إطار الملاحة وإزالة الجاذبية، ثم كامِل مرتين لتحصل على الموضع. وفي النظام المثبّت تُشدّ الحساسات على الجسم ويقوم حاسوب بهذه الحسابات آلاف المرات في الثانية. وتتفاوت الجودة بمراتب كبرى: وحدة MEMS في الهاتف تهيم كيلومترات خلال دقائق من التكامل الحر، بينما تحفظ جيروسكوبات الليزر الحلقي والألياف الضوئية دقة الطائرات لساعات. والقاتل هو التكامل المزدوج: انحياز ثابت ضئيل b في مقياس التسارع يصير خطأ موضع قدره نصف b في مربع الزمن، وانحياز الجيروسكوب يدوّر تصورك لاتجاه الأسفل فيسرّب الجاذبية إلى القنوات الأفقية وينمّي الخطأ أسرع. ولهذا تقترن الملاحة القصورية دائمًا بالتحديدات.",cap:"وحدة القصور بارعة لثوانٍ وتاهت خلال دقائق، ولهذا لا تعمل وحدها أبدًا."}},
{en:{title:"GNSS + inertial fusion and the Kalman filter at work",tag:"each sensor covers the other's weakness",body:"In plain words: a Kalman filter blends a smooth but drifting sensor with a noisy but honest one, and trusts each as much as it deserves. GNSS gives an absolute fix to a few metres, but only a handful of times a second, and it vanishes in tunnels and between towers. An IMU answers a hundred times a second with silky smooth motion, but drifts. Fused together they cover each other: between fixes the filter predicts with the IMU, and every fix corrects the state and also teaches the filter the IMU's biases, which improves the next prediction. In loose coupling the filter consumes ready-made GNSS positions; in tight coupling it takes the raw pseudoranges, so it can still update with two or three satellites when a full fix is impossible. The standard design is the error-state Kalman filter, which tracks the errors rather than the state itself, keeping the maths small and well behaved. The filter itself, predict, update, and weighing by uncertainty, is derived step by step in the Robotics levels lesson Sensor fusion with a Kalman filter; this lesson is that tool at work. Try the Fuse it lab above to see it.",cap:"A good filter learns not just where you are, but how badly each sensor is lying."},
 ar:{title:"دمج GNSS والقصورية: مرشح كالمان في العمل",tag:"كل حساس يغطي ضعف الآخر",body:"بكلمات بسيطة: مرشح كالمان يمزج حساسًا ناعمًا لكنه ينحرف مع حساس مشوّش لكنه صادق، ويثق بكل منهما بقدر ما يستحق. يعطي GNSS تحديدًا مطلقًا ببضعة أمتار، لكن بضع مرات في الثانية فقط، ويختفي في الأنفاق وبين الأبراج. وتجيب وحدة القصور مئة مرة في الثانية بحركة ناعمة كالحرير، لكنها تنحرف. ومدموجين يغطي كل منهما الآخر: بين التحديدات يتنبأ المرشح بالقصورية، وكل تحديد يصحح الحالة ويعلّم المرشح أيضًا انحيازات القصورية، فيتحسن التنبؤ التالي. وفي الدمج المرخي يستهلك المرشح مواضع GNSS الجاهزة؛ أما في الدمج المحكم فيأخذ المدى الزائف الخام، فيستطيع التحديث ولو بقمرين أو ثلاثة حين يستحيل تحديد كامل. والتصميم القياسي هو مرشح كالمان لحالة الخطأ، الذي يتتبع الأخطاء لا الحالة نفسها، فيبقي الحساب صغيرًا ومستقرًا. والمرشح نفسه، التنبؤ والتحديث والموازنة بحسب عدم اليقين، مشتق خطوة بخطوة في درس دمج الحساسات بفلتر كالمان في مستويات الروبوتات؛ وهذا الدرس يريه وهو يعمل. جرّب معمل الدمج في الأعلى لتراه.",cap:"المرشح الجيد لا يتعلم موضعك فقط، بل مقدار كذب كل حساس أيضًا."}},
{en:{title:"Star trackers and celestial fixes",tag:"the oldest reference is the sharpest sensor",body:"Stars are the one frame nothing moves. A sextant turned their angles into a ship's position good to a few kilometres; a star tracker turns them into a spacecraft's attitude good to arcseconds, making it the most accurate attitude sensor flown. It photographs a patch of sky, finds the bright points, computes their separations, and pattern-matches them against an onboard star catalogue, the lost-in-space step, before returning the craft's orientation many times a second. Sun sensors and Earth horizon sensors are cheaper but far coarser. Attitude is only half of navigation, though: to get position from the sky a deep-space probe images planets or asteroids against the star background, and at the frontier, NASA's SEXTANT experiment on the space station timed millisecond X-ray pulsars, nature's lighthouses, to fix the station's orbit autonomously to within a few kilometres. The survey of attitude sensors and actuators stays in Space Engineering, Attitude determination and control; this lesson is the instruments in depth.",cap:"When every other reference fails, the stars are still there."},
 ar:{title:"متتبعات النجوم والتحديد السماوي",tag:"أقدم مرجع هو أحدّ حساس",body:"النجوم هي الإطار الوحيد الذي لا يحركه شيء. حوّل السدس زواياها إلى موضع سفينة بدقة بضعة كيلومترات؛ ويحوّلها متتبع النجوم إلى اتجاه مركبة فضائية بدقة ثوانٍ قوسية، فيكون أدق حساس اتجاه يطير. يصوّر بقعة من السماء ويجد النقاط الساطعة ويحسب فواصلها ويطابق أنماطها على فهرس نجوم محمول، في خطوة التيهان في الفضاء، ثم يعيد توجيه المركبة مرات عديدة في الثانية. وحساسات الشمس وأفق الأرض أرخص لكنها أخشَن بكثير. غير أن الاتجاه نصف الملاحة فقط: فلتحصل على الموضع من السماء يصوّر المسبار البعيد الكواكب أو الكويكبات على خلفية النجوم، وفي الطليعة قاس تجربة SEXTANT التابعة لناسا على المحطة الفضائية توقيت النوابض الدوارة بالأشعة السينية، وهي منارات الطبيعة، فحددت مدار المحطة ذاتيًا ضمن بضعة كيلومترات. ويبقى مسح حساسات الاتجاه ومنفذاته في هندسة الفضاء، درس تحديد الاتجاه والتحكم فيه؛ أما هذا الدرس فيتعمق في الأدوات.",cap:"حين يخذلك كل مرجع آخر، تبقى النجوم هناك."}}
);
window.GNL=GNL;

const GNQ=[
{en:{q:"Dead reckoning finds your position by…",o:["adding up your motion from a known starting point","listening to satellite clocks","photographing star patterns","measuring air pressure"],a:0},
 ar:{q:"يجد التقدير المتراكم موضعك عن طريق…",o:["جمع حركتك منذ نقطة بداية معلومة","الاستماع إلى ساعات الأقمار","تصوير أنماط النجوم","قياس ضغط الهواء"],a:0}},
{en:{q:"A GNSS satellite's pseudo-random code lets the receiver measure…",o:["the signal's travel time","the satellite's temperature","Earth's magnetic field","the solar wind"],a:0},
 ar:{q:"تتيح الشفرة شبه العشوائية لقمر GNSS للمستقبِل قياس…",o:["زمن انتقال الإشارة","حرارة القمر","المجال المغناطيسي للأرض","الرياح الشمسية"],a:0}},
{en:{q:"The range to a satellite is called pseudo because…",o:["the receiver clock has an unknown bias","the satellite keeps moving","radio waves bend in air","the code repeats every second"],a:0},
 ar:{q:"يُسمى المدى إلى القمر زائفًا لأن…",o:["ساعة المستقبِل لها انحياز مجهول","القمر يتحرك باستمرار","الموجات الراديوية تنحني في الهواء","الشفرة تتكرر كل ثانية"],a:0}},
{en:{q:"The minimum satellites for a full 3D fix is four, because you must solve for…",o:["x, y, z and the clock bias","four different frequencies","altitude four times","the four seasons of the orbit"],a:0},
 ar:{q:"أقل عدد من الأقمار لتحديد ثلاثي الأبعاد كامل هو أربعة، لأن عليك حل…",o:["س وص وع وانحياز الساعة","أربعة ترددات مختلفة","الارتفاع أربع مرات","فصول المدار الأربعة"],a:0}},
{en:{q:"A 10 nanosecond timing error costs roughly how much range error?",o:["3 metres","3 centimetres","3 kilometres","nothing at all"],a:0},
 ar:{q:"خطأ توقيت قدره 10 نانوثوانٍ يكلّف خطأ مسافة يقارب…",o:["3 أمتار","3 سنتيمترات","3 كيلومترات","لا شيء"],a:0}},
{en:{q:"RTK reaches centimetre accuracy mainly by measuring…",o:["the carrier wave's phase","the weather at the base station","the code twice as fast","the satellite's spin"],a:0},
 ar:{q:"تبلغ تقنية RTK دقة السنتيمترات أساسًا بقياس…",o:["طور الموجة الحاملة","طقس المحطة القاعدة","الشفرة بسرعة مضاعفة","دوران القمر"],a:0}},
{en:{q:"Differential GNSS works because most errors…",o:["are nearly the same for nearby receivers and can be subtracted","cancel themselves over time","only happen at night","come from the receiver"],a:0},
 ar:{q:"تعمل GNSS التفاضلية لأن معظم الأخطاء…",o:["متقاربة جدًا لدى المستقبِلات القريبة فيمكن طرحها","تلغي نفسها مع الوقت","تحدث ليلًا فقط","مصدرها المستقبِل"],a:0}},
{en:{q:"A two-line element set (TLE) is…",o:["a published orbit estimate fitted to tracking data","a weather report for satellites","a launch licence","a rocket's fuel log"],a:0},
 ar:{q:"مجموعة العناصر ثنائية الأسطر (TLE) هي…",o:["تقدير مداري منشور ملائم لبيانات التتبع","نشرة طقس للأقمار","رخصة إطلاق","سجل وقود صاروخ"],a:0}},
{en:{q:"Delta-DOR measures a deep-space probe's angular position by comparing its signal with…",o:["a quasar's signal at two distant antennas","the Moon's reflection","a second probe's beacon","GPS satellites"],a:0},
 ar:{q:"تقيس تقنية Delta-DOR الموضع الزاوي لمسبار بعيد بمقارنة إشارته مع…",o:["إشارة كوازار عبر هوائيين بعيدين","انعكاس القمر","منارة مسبار ثانٍ","أقمار GPS"],a:0}},
{en:{q:"A small constant accelerometer bias b grows into a position error of about…",o:["one half b times time squared","b divided by time","b times the square root of time","a fixed offset that never grows"],a:0},
 ar:{q:"انحياز ثابت صغير b في مقياس التسارع ينمو إلى خطأ موضع يقارب…",o:["نصف b في مربع الزمن","b مقسومًا على الزمن","b في الجذر التربيعي للزمن","إزاحة ثابتة لا تنمو"],a:0}},
{en:{q:"Tight coupling in GNSS-inertial fusion means the filter consumes…",o:["raw pseudoranges, so it updates even with two or three satellites","only ready-made positions","the gyro data once per hour","star images"],a:0},
 ar:{q:"الدمج المحكم بين GNSS والقصورية يعني أن المرشح يستهلك…",o:["المدى الزائف الخام، فيحدّث ولو بقمرين أو ثلاثة","المواضع الجاهزة فقط","بيانات الجيروسكوب مرة كل ساعة","صور النجوم"],a:0}},
{en:{q:"A star tracker measures a spacecraft's…",o:["attitude, by matching star patterns","speed, by Doppler","temperature, by colour","altitude, by horizon glow"],a:0},
 ar:{q:"يقيس متتبع النجوم…",o:["اتجاه المركبة بمطابقة أنماط النجوم","سرعتها بانزياح دوبلر","حرارتها باللون","ارتفاعها بتوهج الأفق"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.gnav=GNQ;

const SRC={
"What navigation really is":[["NASA: Basics of Space Flight","https://science.nasa.gov/learn/basics-of-space-flight/"],["ESA Navipedia: GNSS basic observables","https://gssc.esa.int/navipedia/index.php/GNSS_Basic_Observables"]],
"GNSS signals and codes":[["ESA Navipedia: GNSS signal","https://gssc.esa.int/navipedia/index.php/GNSS_signal"],["GPS.gov: GPS accuracy","https://www.gps.gov/gps-accuracy"]],
"From signal to position: the pseudorange solution":[["ESA Navipedia: GNSS basic observables","https://gssc.esa.int/navipedia/index.php/GNSS_Basic_Observables"],["GPS.gov: GPS accuracy","https://www.gps.gov/gps-accuracy"]],
"Centimetre GNSS: differential, RTK and PPP":[["ESA Navipedia: Real Time Kinematics","https://gssc.esa.int/navipedia/index.php/Real_Time_Kinematics"],["ESA Navipedia: Precise Point Positioning","https://gssc.esa.int/navipedia/index.php/Precise_Point_Positioning"]],
"Orbit determination: tracking a satellite from the ground":[["NASA: Basics of Space Flight","https://science.nasa.gov/learn/basics-of-space-flight/"],["CelesTrak: TLE format","https://celestrak.org/NORAD/documentation/tle-fmt.php"],["JPL DESCANSO monograph series","https://descanso.jpl.nasa.gov/monograph/mono.html"]],
"Inertial navigation: gyros and accelerometers":[["VectorNav: Inertial Navigation Primer","https://www.vectornav.com/resources/inertial-navigation-primer"],["NASA SmallSat Institute: guidance, navigation and control","https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/"]],
"GNSS + inertial fusion and the Kalman filter at work":[["Kalman Filter Explained Through Examples","https://www.kalmanfilter.net/"],["VectorNav: Inertial Navigation Primer","https://www.vectornav.com/resources/inertial-navigation-primer"]],
"Star trackers and celestial fixes":[["NASA SmallSat Institute: guidance, navigation and control","https://www.nasa.gov/smallsat-institute/sst-soa/guidance-navigation-and-control/"],["NASA NICER: pulsar navigation (SEXTANT)","https://heasarc.gsfc.nasa.gov/docs/nicer/technology/spinoffs/pulsar-pnt.html"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

/* ---------- Fuse it lab: GNSS + IMU fusion ---------- */
const S={sg:5,b:0.15,run:null,k:0,timer:null};
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function simulate(sg,b){
  const dt=0.02,W=0.25,T=8*Math.PI,n=Math.round(T/dt);
  const rng=mulberry(1234+Math.round(sg*10)+Math.round(b*1000));
  const randn=()=>(rng()+rng()+rng()+rng()-2)*1.732;
  const sa=0.05,bx=b*(0.8+0.4*rng()),by=b*(0.8+0.4*rng());
  const tp=[],ti=[],tf=[],tg=[];
  /* truth, plus per-axis 3-state Kalman filters (pos, vel, accel bias) */
  const mk=()=>({p:0,v:0,b:0,P:[[sg*sg,0,0],[0,0.25,0],[0,0,0.04]]});
  const fx=mk(),fy=mk();
  const q=sa*sa,qb=2.5e-5,R=sg*sg;
  const pred=(f,a)=>{const dt2=dt*dt,ab=a-f.b,P=f.P;
    f.p+=f.v*dt+0.5*ab*dt2;f.v+=ab*dt;
    const F=[[1,dt,-0.5*dt2],[0,1,-dt],[0,0,1]];
    const FP=[[0,0,0],[0,0,0],[0,0,0]],N=[[0,0,0],[0,0,0],[0,0,0]];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)FP[i][j]+=F[i][k]*P[k][j];
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)N[i][j]+=FP[i][k]*F[j][k];
    N[0][0]+=q*dt2*dt2/4;N[0][1]+=q*dt2*dt/2;N[1][0]+=q*dt2*dt/2;N[1][1]+=q*dt2;N[2][2]+=qb*dt;
    f.P=N};
  const upd=(f,z)=>{const P=f.P,y=z-f.p,Sm=P[0][0]+R,K=[P[0][0]/Sm,P[1][0]/Sm,P[2][0]/Sm];
    f.p+=K[0]*y;f.v+=K[1]*y;f.b+=K[2]*y;
    for(let i=0;i<3;i++)for(let j=0;j<3;j++)P[i][j]-=K[i]*P[0][j]};
  let ix=0,iy=0,ivx=15,ivy=20; /* dead reckoning starts on the true state */
  fx.p=0;fy.p=0;fx.v=15;fy.v=20;
  let eIns=0,eGps=0,eFus=0,nGps=0;
  for(let i=0;i<n;i++){
    const t=i*dt,s1=Math.sin(W*t),c1=Math.cos(W*t),s2=Math.sin(2*W*t),c2=Math.cos(2*W*t);
    const x=60*s1,y=40*s2,vx=15*c1,vy=20*c2,ax=-3.75*s1,ay=-10*s2;
    const amx=ax+bx+sa*randn(),amy=ay+by+sa*randn();
    ivx+=amx*dt;ivy+=amy*dt;ix+=ivx*dt;iy+=ivy*dt;
    pred(fx,amx);pred(fy,amy);
    tp.push({x,y});
    ti.push({x:ix,y:iy});
    if(i%50===0){
      const gx=x+sg*randn(),gy=y+sg*randn();
      tg.push({x:gx,y:gy});
      upd(fx,gx);upd(fy,gy);
      eGps+=(gx-x)*(gx-x)+(gy-y)*(gy-y);nGps++;
    }
    tf.push({x:fx.p,y:fy.p});
    eIns+=(ix-x)*(ix-x)+(iy-y)*(iy-y);
    eFus+=(fx.p-x)*(fx.p-x)+(fy.p-y)*(fy.p-y);
  }
  return {tp,ti,tf,tg,rmsIns:Math.sqrt(eIns/n),rmsGps:Math.sqrt(eGps/nGps),rmsFus:Math.sqrt(eFus/n)};
}
function drawLab(){
  const cv=document.getElementById("gnCv");if(!cv||!S.run)return;
  const Wc=640,Hc=400,g=fitCanvas(cv,Wc,Hc),R=S.run,k=Math.min(S.k,R.tp.length-1);
  g.fillStyle="#050a1e";g.fillRect(0,0,Wc,Hc);
  for(let i=0;i<60;i++){g.fillStyle="rgba(255,255,255,"+(0.25+((i*37)%10)/20)+")";g.fillRect((i*97)%Wc,(i*53)%Hc,1.4,1.4)}
  const sc=Math.min(Wc,Hc)/2/95,cx=Wc/2,cy=Hc/2,X=x=>cx+x*sc,Y=y=>cy-y*sc;
  const path=(arr,up,col,w,dash)=>{g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash||[]);g.beginPath();
    for(let i=0;i<=up;i++){const p=arr[i];i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y))}g.stroke();g.setLineDash([])};
  path(R.tp,R.tp.length-1,"rgba(207,238,255,.35)",1.2,[5,5]);
  path(R.ti,k,"#ff9d5c",1.5);
  g.fillStyle="#ff5c5c";for(let i=0;i<R.tg.length&&i*50<=k;i++){const p=R.tg[i];g.beginPath();g.arc(X(p.x),Y(p.y),2.6,0,7);g.fill()}
  path(R.tf,k,"#5cf2a0",2.5);
  const c=R.tp[k];g.fillStyle="#ffd479";g.beginPath();g.arc(X(c.x),Y(c.y),5,0,7);g.fill();
  const rd=document.getElementById("gnRead");
  const row=(a,b,col)=>`<div><i>${a}</i><b style="color:${col}">${b}</b></div>`;
  rd.innerHTML=row(t("gnErrIns"),R.rmsIns.toFixed(1)+" m","#ff9d5c")+row(t("gnErrGps"),R.rmsGps.toFixed(1)+" m","#ff5c5c")+row(t("gnErrFus"),R.rmsFus.toFixed(1)+" m","#5cf2a0");
  const v=document.getElementById("gnVerdict");
  const done=k>=R.tp.length-1;
  v.textContent=done?t("gnDone")+" "+(R.rmsGps/Math.max(0.01,R.rmsFus)).toFixed(1)+"×":"";
}
function gnStop(){if(S.timer){clearInterval(S.timer);S.timer=null}}
function gnSetup(){S.run=simulate(S.sg,S.b);S.k=0;gnStop();drawLab()}
function gnPlay(){
  gnStop();if(!S.run||S.k>=S.run.tp.length-1)gnSetup();
  const n=S.run.tp.length,step=Math.max(1,Math.round(n/500));
  S.timer=setInterval(()=>{
    if(!document.getElementById("gnCv")){gnStop();return}
    S.k=Math.min(S.k+step,n-1);drawLab();if(S.k>=n-1)gnStop();
  },33);
}
function renderGnav(){
  const root=document.getElementById("gnavRoot");if(!root)return;
  gnStop();
  root.innerHTML=`
  <section class="panel" id="gnLab">
    <h2>${t("gnLabTitle")}</h2><p class="hint">${t("gnLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("gnNoise")}</b> <output id="gnNOut"></output></span><input type="range" id="gnN" min="1" max="15" step="0.5" value="${S.sg}"></label>
      <label><span><b>${t("gnDrift")}</b> <output id="gnBOut"></output></span><input type="range" id="gnB" min="0" max="0.5" step="0.01" value="${S.b}"></label>
    </div>
    <canvas id="gnCv" style="width:100%;max-width:640px;aspect-ratio:8/5;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("gnLabTitle")}"></canvas>
    <div class="gn-legend"><span class="gn-lg" style="--c:#cfeeff">${t("gnTruth")}</span><span class="gn-lg" style="--c:#ff9d5c">${t("gnIns")}</span><span class="gn-lg" style="--c:#ff5c5c">${t("gnGps")}</span><span class="gn-lg" style="--c:#5cf2a0">${t("gnFus")}</span></div>
    <div class="mp-verdict" id="gnVerdict" aria-live="polite"></div>
    <div class="readouts" id="gnRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" class="primary" id="gnGo">${t("gnGo")}</button><button type="button" id="gnReset">${t("gnReset")}</button></div>
    <p class="note">${t("gnNote")}</p>
  </section>
  <section class="panel"><h2>${t("gnLessonsTitle")}</h2><div class="lessons" id="gnLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-gnav"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="gnav"></div></section>`;
  mountAcc(document.getElementById("gnLessons"),GNL,-1);
  const in1=document.getElementById("gnN"),in2=document.getElementById("gnB");
  const lab=()=>{document.getElementById("gnNOut").textContent=S.sg.toFixed(1)+" m";document.getElementById("gnBOut").textContent=S.b.toFixed(2)+" m/s²"};
  lab();
  in1.addEventListener("input",()=>{S.sg=+in1.value;lab();gnSetup()});
  in2.addEventListener("input",()=>{S.b=+in2.value;lab();gnSetup()});
  document.getElementById("gnGo").addEventListener("click",gnPlay);
  document.getElementById("gnReset").addEventListener("click",()=>{S.sg=5;S.b=0.15;in1.value=5;in2.value=0.15;lab();gnSetup()});
  gnSetup();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderGnav);
renderGnav();
})();
