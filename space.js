"use strict";
/* Orbits & Space area: orbit simulator, GNSS demo, concept cards, NOVA knowledge */
Object.assign(STR.en,{
 orbTitle:"Orbit simulator",orbHint:"Set the lowest and highest point of an orbit. The satellite moves with Kepler's laws: faster near Earth, slower far away. The flag on Earth turns with the planet, so you can see why GEO looks fixed.",
 perigee:"Lowest point (perigee)",apogee:"Highest point (apogee)",alt:"km",
 rPeriod:"Orbital period",rSpeed:"Speed now",rEcc:"Eccentricity",rClass:"Orbit type",
 pISS:"ISS",pStar:"Starlink",pGPS:"GPS",pGEO:"GEO",pMol:"Molniya",
 warp:"Time is sped up. Real periods are shown above; the picture is not to scale.",
 cLEO:"LEO — Low Earth Orbit",cMEO:"MEO — Medium Earth Orbit",cGEO:"GEO — Geostationary",cHEO:"HEO — Highly elliptical",cOther:"Custom orbit",
 typesTitle:"Orbit types, tap to open",
 gnssTitle:"How GNSS finds you",gnssHint:"Tap anywhere on the map to move the receiver. Each satellite measures its distance by signal travel time. Add a clock error and watch the circles stop meeting, then fix it with one more satellite.",
 gClock:"Receiver clock error",gMode2:"2 satellites (ignore clock)",gMode3:"3 satellites (solve clock too)",gErr:"Position error",gErr0:"none",
 gNote:"Toy 2D model. Real GNSS works in 3D, so it needs 4 satellites: x, y, z and time. A clock error of 1 microsecond is about 300 m.",
 conceptsTitle:"Space concepts"});
Object.assign(STR.ar,{
 orbTitle:"محاكي المدار",orbHint:"حدد أقل نقطة وأعلى نقطة في المدار. يتحرك القمر الصناعي وفق قوانين كبلر: أسرع قرب الأرض وأبطأ بعيدًا عنها. والعلم على الأرض يدور مع الكوكب، فترى لماذا يبدو الـGEO ثابتًا.",
 perigee:"أقل نقطة (الحضيض)",apogee:"أعلى نقطة (الأوج)",alt:"كم",
 rPeriod:"زمن الدورة",rSpeed:"السرعة الآن",rEcc:"الانحراف المداري",rClass:"نوع المدار",
 pISS:"محطة الفضاء",pStar:"ستارلينك",pGPS:"GPS",pGEO:"GEO",pMol:"مولنيا",
 warp:"الزمن مسرَّع. الأزمنة الحقيقية في الأعلى، والرسم ليس بمقياس حقيقي.",
 cLEO:"LEO — مدار أرضي منخفض",cMEO:"MEO — مدار أرضي متوسط",cGEO:"GEO — مدار ثابت بالنسبة للأرض",cHEO:"HEO — مدار إهليلجي عالي",cOther:"مدار مخصص",
 typesTitle:"أنواع المدارات، اضغط لتفتح",
 gnssTitle:"كيف يعرف الـGNSS مكانك",gnssHint:"اضغط في أي مكان على الخريطة لتحريك المستقبِل. كل قمر يقيس بعده من زمن وصول الإشارة. زد خطأ في الساعة وشاهد الدوائر لا تتقاطع، ثم أصلحه بقمر إضافي.",
 gClock:"خطأ ساعة المستقبِل",gMode2:"قمرين (تجاهل الساعة)",gMode3:"3 أقمار (واحسب الساعة أيضًا)",gErr:"خطأ الموقع",gErr0:"صفر",
 gNote:"نموذج ثنائي الأبعاد للتبسيط. الـGNSS الحقيقي ثلاثي الأبعاد فيحتاج 4 أقمار: x وy وz والوقت. خطأ ساعة ميكروثانية واحدة يساوي نحو 300 متر.",
 conceptsTitle:"مفاهيم الفضاء"});

const MU=398600.4418,RE=6378.137;
const hm=min=>{const h=Math.floor(min/60),m=Math.round(min-h*60);return h?`${h}h ${m}m`:`${m} min`};

const ORBTYPES=[
{en:{title:"LEO — Low Earth Orbit",tag:"160 to 2,000 km",body:"Close to Earth: one lap takes about 90 to 127 minutes, at roughly 7.5 to 7.8 km/s. Great for Earth imaging, the ISS, CubeSats and internet constellations like Starlink (about 550 km). Low altitude means low signal delay, but each satellite sees a small patch of Earth, so you need many of them. Thin air at the bottom of LEO slowly drags satellites down.",cap:"Most satellites live here."},
 ar:{title:"LEO — مدار أرضي منخفض",tag:"من 160 لـ 2,000 كم",body:"قريب من الأرض: تستغرق الدورة نحو 90 إلى 127 دقيقة، بسرعة نحو 7.5 إلى 7.8 كم/ث. ممتاز لتصوير الأرض ومحطة الفضاء والكيوبسات ومجموعات الإنترنت مثل ستارلينك (نحو 550 كم). الارتفاع المنخفض يعني تأخير إشارة قليلًا، لكن كل قمر يرى مساحة صغيرة فنحتاج أقمارًا كثيرة. والهواء الرقيق في أسفل الـLEO يسحب الأقمار إلى الأسفل ببطء.",cap:"أغلب الأقمار هنا."}},
{en:{title:"MEO — Medium Earth Orbit",tag:"2,000 to 35,000 km",body:"Home of navigation. GPS flies at about 20,200 km with a period near 11 h 58 min (half a sidereal day), Galileo at about 23,200 km, GLONASS at about 19,100 km. At this height a satellite covers a big part of Earth, so about 24 satellites give worldwide coverage, with at least 4 visible almost anywhere.",cap:"Higher orbit means fewer satellites for global coverage."},
 ar:{title:"MEO — مدار أرضي متوسط",tag:"من 2,000 لـ 35,000 كم",body:"موطن أنظمة الملاحة. يطير الـGPS على ارتفاع نحو 20,200 كم وزمن دورة نحو 11 ساعة و58 دقيقة (نصف يوم نجمي)، وGalileo على نحو 23,200 كم، وGLONASS على نحو 19,100 كم. عند هذا الارتفاع يغطي القمر جزءًا كبيرًا من الأرض، فيغطي نحو 24 قمرًا العالم، ويظهر 4 منها على الأقل تقريبًا في أي مكان.",cap:"مدار أعلى يعني أقمارًا أقل للتغطية العالمية."}},
{en:{title:"GEO — Geostationary Orbit",tag:"35,786 km, over the equator",body:"At exactly 35,786 km above the equator a satellite takes one sidereal day (23 h 56 min) per lap, the same as Earth's spin, so it hangs over one spot. A fixed dish can talk to it forever. Used for TV, weather satellites and communications. The price is a signal delay of about a quarter second for a round trip and poor coverage near the poles.",cap:"Radius from Earth's centre is about 42,164 km."},
 ar:{title:"GEO — مدار ثابت بالنسبة للأرض",tag:"35,786 كم فوق خط الاستواء",body:"على ارتفاع 35,786 كم بالضبط فوق خط الاستواء يستغرق القمر يومًا نجميًا (23 ساعة و56 دقيقة) للدورة، مثل دوران الأرض، فيبقى فوق نقطة واحدة. يمكن لطبق ثابت أن يخاطبه باستمرار. يُستخدم في التلفزيون والطقس والاتصالات. الثمن: تأخير إشارة نحو ربع ثانية ذهابًا وإيابًا، وتغطية ضعيفة قرب القطبين.",cap:"نصف القطر من مركز الأرض حوالي 42,164 كم."}},
{en:{title:"SSO — Sun-synchronous orbit",tag:"about 600 to 800 km, inclination near 98°",body:"A slightly retrograde, nearly polar LEO. Earth's bulge makes the orbit plane turn about one degree per day, matching the Sun, so the satellite passes over each place at the same local solar time. Perfect for imaging, because shadows and light stay consistent from one picture to the next.",cap:"Used by many Earth observation satellites."},
 ar:{title:"SSO — مدار متزامن مع الشمس",tag:"حوالي 600 لـ 800 كم، ميل قرب 98 درجة",body:"مدار LEO شبه قطبي ورجعي قليلًا. انتفاخ الأرض يجعل مستوى المدار يدور نحو درجة في اليوم، مثل الشمس، فيمرّ القمر فوق كل مكان في الساعة الشمسية المحلية نفسها. مثالي للتصوير لأن الظل والإضاءة يبقيان ثابتين من صورة إلى أخرى.",cap:"تستخدمه أقمار رصد الأرض الكثيرة."}},
{en:{title:"HEO — Molniya and other elliptical orbits",tag:"12 h period, inclination 63.4°",body:"A very stretched ellipse: low perigee, very high apogee. The satellite crawls near apogee (Kepler's second law), so it hangs over high latitudes for hours. Russia used Molniya orbits because GEO covers its far north poorly. 63.4° is the special inclination where the ellipse does not rotate.",cap:"Try the Molniya preset in the simulator."},
 ar:{title:"HEO — مولنيا والمدارات الإهليلجية",tag:"زمن دورة 12 ساعة، ميل 63.4 درجة",body:"قطع ناقص مستطيل جدًا: حضيض منخفض وأوج مرتفع جدًا. يزحف القمر قرب الأوج (قانون كبلر الثاني) فيبقى فوق خطوط العرض العالية ساعات. استخدمت روسيا مدارات مولنيا لأن الـGEO يغطي أقصى شمالها تغطية ضعيفة. 63.4 درجة هو الميل الخاص الذي لا يدور عنده المدار.",cap:"جرّب إعداد Molniya في المحاكي."}}];

const CONCEPTS=[
{en:{title:"What is an orbit?",tag:"falling around the Earth",body:"An orbit is falling that keeps missing the ground. A satellite moves sideways so fast (about 7.7 km/s in LEO) that as it falls, the Earth's surface curves away beneath it. Gravity never switches off up there; the astronauts float because they and the station are in free fall together.",cap:"One sentence to remember: an orbit is a balance between sideways speed and gravity."},
 ar:{title:"ما هو المدار؟",tag:"سقوط حول الأرض",body:"المدار سقوط دائم يخطئ الأرض. يتحرك القمر جانبيًا بسرعة كبيرة (نحو 7.7 كم/ث في LEO)، فكلما سقط انحنى سطح الأرض من تحته. الجاذبية لا تختفي هناك؛ ويطفو رواد الفضاء لأنهم والمحطة في سقوط حر معًا.",cap:"جملة تتذكرها: المدار توازن بين السرعة الجانبية والجاذبية."}},
{en:{title:"Kepler's three laws",tag:"the rules of motion",body:"1) Orbits are ellipses with the Earth at one focus. 2) A line from Earth to the satellite sweeps equal areas in equal times, so the satellite is fastest at perigee and slowest at apogee. 3) The period squared is proportional to the semi-major axis cubed: T = 2π √(a³ / μ), with μ = 398,600 km³/s² for Earth. The speed at distance r is v = √(μ (2/r − 1/a)), called the vis-viva equation.",cap:"The simulator above uses exactly these formulas."},
 ar:{title:"قوانين كبلر الثلاثة",tag:"قواعد الحركة",body:"1) المدارات قطع ناقص والأرض في إحدى البؤرتين. 2) الخط الواصل من الأرض إلى القمر يمسح مساحات متساوية في أزمنة متساوية، فالقمر أسرع ما يكون عند الحضيض وأبطأ عند الأوج. 3) مربع زمن الدورة يتناسب مع مكعب نصف المحور الأكبر: <bdi dir='ltr'>T = 2π √(a³ / μ)</bdi>، و<bdi dir='ltr'>μ = 398,600</bdi> كم³/ث² للأرض. والسرعة عند بعد r هي <bdi dir='ltr'>v = √(μ (2/r − 1/a))</bdi>، وتسمى معادلة <bdi dir='ltr'>vis-viva</bdi>.",cap:"المحاكي أعلاه يستخدم هذه المعادلات بالضبط."}},
{en:{title:"Anatomy of a satellite",tag:"subsystems",body:"Payload (camera, radio, navigation signal generator) is the reason for the mission. The bus keeps it alive: power (solar panels + battery), on-board computer (OBC), communications (antennas, radio), attitude control (ADCS) to point correctly, thermal control (hot in sun, freezing in shadow), structure, and sometimes propulsion. A CubeSat is a standard small satellite built from 10 cm cubes called units (1U, 3U, 6U).",cap:"Every subsystem trades mass, power and cost."},
 ar:{title:"تشريح القمر الصناعي",tag:"الأنظمة الفرعية",body:"الحمولة (كاميرا أو راديو أو مولّد إشارة ملاحة) هي سبب المهمة. والـbus هو ما يُبقيها عاملة: الطاقة (ألواح شمسية وبطارية)، والحاسوب على المتن (OBC)، والاتصالات (هوائيات وراديو)، والتحكم في الاتجاه (ADCS) ليوجّه القمر توجيهًا صحيحًا، والتحكم الحراري (سخونة في الشمس وبرودة في الظل)، والهيكل، وأحيانًا الدفع. الكيوبسات قمر صغير قياسي مبني من مكعبات طول ضلعها 10 سم تسمى وحدات (1U و3U و6U).",cap:"كل نظام فرعي يوازن بين الوزن والطاقة والتكلفة."}},
{en:{title:"Attitude control (ADCS)",tag:"pointing the satellite",body:"Attitude means which way the satellite faces. Sensors: sun sensors, magnetometers, gyroscopes and star trackers (the most accurate, they recognise star patterns). Actuators: reaction wheels (spin up a wheel and the satellite turns the other way), magnetorquers (coils that push against Earth's magnetic field) and thrusters. A Kalman filter blends all the noisy sensors into one best estimate.",cap:"Same ideas as robot localisation and balance."},
 ar:{title:"التحكم في الاتجاه (ADCS)",tag:"توجيه القمر",body:"الاتجاه يعني نحو أين يتجه وجه القمر. الحساسات: حساسات الشمس والمغناطيسية والجيروسكوب ومتتبعات النجوم (الأدق، تتعرف على أنماط النجوم). المنفّذات: عجلات رد الفعل (تدير عجلة فيدور القمر عكسها)، ومغناطيسات التحكم (ملفات تدفع ضد المجال المغناطيسي للأرض) والدافعات. ويدمج مرشح كالمان الحساسات الكثيرة المليئة بالتشويش في تقدير واحد أفضل.",cap:"نفس أفكار تحديد موقع الروبوت واتزانه."}},
{en:{title:"Hohmann transfer and delta-v",tag:"changing orbits",body:"To move to a higher orbit you do two burns: one at the low point to stretch the orbit into an ellipse, one at the high point to circle it. The total velocity change is called delta-v. Going from low Earth orbit to GEO costs about 3.9 km/s. The rocket equation, Δv = ve · ln(m0 / mf), shows why fuel dominates the mass of a rocket.",cap:"Burning forward raises the opposite side of the orbit."},
 ar:{title:"انتقال هومان والـdelta-v",tag:"تغيير المدار",body:"للانتقال إلى مدار أعلى تُجري حرقتين: واحدة عند أدنى نقطة تمدّ المدار إلى قطع ناقص، وواحدة عند أعلى نقطة تجعله دائريًا. ويسمى إجمالي تغيير السرعة delta-v. والانتقال من مدار أرضي منخفض إلى GEO يكلّف نحو 3.9 كم/ث. وتوضح معادلة الصاروخ <bdi dir='ltr'>Δv = ve · ln(m0 / mf)</bdi> لماذا يشكّل الوقود أغلب وزن الصاروخ.",cap:"الحرق إلى الأمام يرفع الجهة المقابلة من المدار."}},
{en:{title:"Ground stations and Doppler",tag:"talking to a satellite",body:"A LEO satellite is above your horizon for only about 5 to 15 minutes per pass, so ground stations plan contact windows. Because the satellite moves fast, the radio frequency shifts (Doppler effect): higher while approaching, lower while leaving, by tens of kilohertz at UHF. Receivers track and correct it. Frequencies and power are limited by a link budget: transmit power + antenna gains − distance loss − noise.",cap:"Python + SDR radios are a popular way to receive CubeSats."},
 ar:{title:"محطات الأرض والدوبلر",tag:"الكلام مع قمر",body:"يبقى قمر LEO فوق أفقك نحو 5 إلى 15 دقيقة فقط في كل عبور، فتخطط محطات الأرض لنوافذ الاتصال. ولأن القمر سريع يتغير تردد الراديو (تأثير دوبلر): أعلى عند الاقتراب وأقل عند الابتعاد، بعشرات الكيلوهرتز في UHF. وتتتبعه المستقبِلات وتصحّحه. وتحدد ميزانية الوصلة الترددات والقدرة: قدرة الإرسال + كسب الهوائيات − فقد المسافة − الضوضاء.",cap:"بايثون مع راديوهات SDR طريقة مشهورة لاستقبال الكيوبسات."}},
{en:{title:"GNSS constellations and accuracy",tag:"GPS, Galileo, GLONASS, BeiDou",body:"GNSS is the family name: GPS (USA), GLONASS (Russia), Galileo (EU), BeiDou (China), plus regional systems such as NavIC (India) and QZSS (Japan). A phone gets 3 to 5 m in open sky. Error sources: ionosphere delay, troposphere delay, multipath (signal bouncing off buildings), satellite clock and orbit errors, and poor geometry (DOP). Fixes: dual-frequency receivers, SBAS, DGPS and RTK (centimetre level using a nearby base station).",cap:"Multi-constellation receivers see more satellites, so they are more reliable."},
 ar:{title:"كوكبات GNSS والدقة",tag:"GPS وGalileo وGLONASS وBeiDou",body:"GNSS اسم العائلة: GPS (أمريكا) وGLONASS (روسيا) وGalileo (أوروبا) وBeiDou (الصين)، وأنظمة إقليمية مثل NavIC (الهند) وQZSS (اليابان). يحصل الهاتف على دقة 3 إلى 5 أمتار في السماء المفتوحة. مصادر الخطأ: تأخير الأيونوسفير والتروبوسفير، والانعكاس (ترتد الإشارة عن المباني)، وأخطاء ساعة القمر ومداره، وسوء الهندسة (DOP). الحلول: مستقبِلات بترددين، وSBAS وDGPS وRTK (دقة سنتيمترات بمحطة قاعدة قريبة).",cap:"المستقبِلات متعددة الأنظمة ترى أقمارًا أكثر فتكون أوثق."}},
{en:{title:"Relativity inside your phone",tag:"why GPS clocks are adjusted",body:"GPS satellite clocks run fast by about 45 microseconds per day because gravity is weaker up there (general relativity) and slow by about 7 because of their speed (special relativity). Net: about +38 µs per day. Uncorrected, that would add roughly 11 km of position error every day, so the clocks are deliberately tuned before launch.",cap:"A great example of theory solving an engineering problem."},
 ar:{title:"النسبية داخل هاتفك",tag:"لماذا تُضبط ساعات GPS",body:"تجري ساعات أقمار GPS أسرع بنحو 45 ميكروثانية في اليوم لأن الجاذبية أضعف هناك (النسبية العامة)، وتتأخر نحو 7 بسبب سرعتها (النسبية الخاصة). الصافي نحو +38 ميكروثانية في اليوم. ومن دون تصحيح يضيف هذا نحو 11 كم خطأ في الموقع كل يوم، فتُضبط الساعات عمدًا قبل الإطلاق.",cap:"مثال رائع على نظرية تحل مشكلة هندسية."}},
{en:{title:"Navigation for robots and spacecraft",tag:"dead reckoning, Kalman, SLAM",body:"No single sensor is enough. Inertial sensors (IMU) are fast but drift; GNSS is absolute but slow and can be blocked; cameras and lidar see the surroundings. A Kalman filter fuses them. On Mars or the Moon there is no GNSS, so rovers use visual odometry, star trackers, and SLAM (building a map while locating yourself). This is the bridge between your robotics teaching and space navigation.",cap:"Same maths on a Raspberry Pi robot and on a rover."},
 ar:{title:"الملاحة للروبوتات والمركبات الفضائية",tag:"Dead reckoning وكالمان وSLAM",body:"لا يكفي حساس واحد. حساسات القصور (IMU) سريعة لكنها تنحرف مع الوقت؛ والـGNSS مطلق لكنه بطيء وقد يُحجب؛ والكاميرات والليدار ترى المحيط. ويدمجها مرشح كالمان. وعلى المريخ أو القمر لا يوجد GNSS، فتستخدم المركبات الـvisual odometry ومتتبعات النجوم والـSLAM (بناء خريطة وتحديد مكانك فيها في الوقت نفسه). وهذا هو الجسر بين ما تدرسه في الروبوتكس وملاحة الفضاء.",cap:"نفس الرياضيات على روبوت راسبيري باي وعلى مركبة."}},
{en:{title:"Space debris and safety",tag:"Kessler syndrome",body:"Thousands of dead satellites and fragments circle Earth at 7 to 8 km/s, so even a small piece hits with huge energy. Operators track objects, plan collision-avoidance manoeuvres, and must de-orbit satellites at end of life (the older international guideline says within 25 years; the US FCC now requires 5 years for low Earth orbit satellites launched after September 2024). Kessler syndrome is the fear of a chain reaction of collisions that makes an orbit unusable.",cap:"Space sustainability is a hot topic for every operator."},
 ar:{title:"حطام الفضاء والأمان",tag:"متلازمة كيسلر",body:"آلاف الأقمار الميتة والشظايا تدور حول الأرض بسرعة 7 إلى 8 كم/ث، فحتى قطعة صغيرة تصطدم بطاقة هائلة. يتتبع المشغّلون الأجسام ويخططون لمناورات تجنب التصادم، ويجب أن يُنزلوا الأقمار من المدار في نهاية العمر (الإرشاد الدولي القديم يطلب ذلك خلال 25 سنة، وتشترط هيئة الاتصالات الفيدرالية الأمريكية الآن 5 سنوات لأقمار المدار الأرضي المنخفض التي تُطلق بعد سبتمبر 2024). ومتلازمة كيسلر هي الخوف من تفاعل متسلسل من التصادمات يجعل المدار غير صالح.",cap:"استدامة الفضاء موضوع ساخن لكل مشغّل."}},
{en:{title:"The UAE in space",tag:"background",body:"The UAE Space Agency was founded in 2014. The Mohammed Bin Rashid Space Centre (MBRSC) in Dubai built satellites such as Nayif-1 (2017, a CubeSat) and KhalifaSat (2018), and the Emirates Mars Mission Hope probe, which entered Mars orbit in February 2021. For details, read the agency's own website and latest news: this card is general background, not facts about them.",cap:"Check the company's current missions yourself."},
 ar:{title:"الإمارات في الفضاء",tag:"خلفية",body:"تأسست وكالة الإمارات للفضاء سنة 2014. وبنى مركز محمد بن راشد للفضاء (MBRSC) في دبي أقمارًا مثل نايف-1 (2017، كيوبسات) وخليفة سات (2018)، ومسبار الأمل ضمن مهمة الإمارات للمريخ، الذي دخل مدار المريخ في فبراير 2021. للتفاصيل، اقرأ موقع الجهة وآخر أخبارها: هذه البطاقة خلفية عامة وليست معلومات عنهم.",cap:"راجع مهام الشركة الحالية بنفسك."}}];

const SP_PRESETS={ISS:[410,420],Star:[550,550],GPS:[20180,20180],GEO:[35786,35786],Mol:[500,39700]};
const orb={rp:420,ra:420,M:0,tsim:0,last:0};
let orbCtx,gCtx,gRecv={x:330,y:250},gClockErr=0,gMode=3;
const OW=640,OH=440,GW=640,GH=360;
/* motion extras (skipped under prefers-reduced-motion) */
const SPM=matchMedia("(prefers-reduced-motion: reduce)");
const ORBSTARS=Array.from({length:46},(_,i)=>({x:(i*131+40)%OW,y:(i*89+26)%(OH-30)+10,r:.7+(i%3)*.55,p:.5+(i%5)*.4}));
orb.trail=[];let gPulseT=0,gLastRead="";

function orbitClass(rpAlt,raAlt){
  const rp=RE+rpAlt,ra=RE+raAlt,a=(rp+ra)/2,e=(ra-rp)/(ra+rp);
  if(e<0.02&&Math.abs(a-42164)<400)return "cGEO";
  if(e>0.35)return "cHEO";
  if(raAlt<=2000)return "cLEO";
  if(raAlt<=35000)return "cMEO";
  return "cOther";
}
function kepler(M,e){let E=M;for(let i=0;i<12;i++)E-= (E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E}
const pxR=r=>55+125*Math.min(1.45,Math.max(0,(r-RE)/35786)**0.4);


Object.assign(STR.en,{
 fleetTitle:"NASA's science fleet: who is watching what?",
 fleetIntro:"Dozens of NASA spacecraft are working right now, and many more are being built. This poster places each one near the thing it studies: Earth and its orbit, the Moon, the Sun, Mars, the outer planets and deep space. It was published in July 2024, so some missions have launched or changed since then.",
 fleetOpen:"Open and zoom",fleetZoomIn:"Zoom in",fleetZoomOut:"Zoom out",fleetClose:"Close",
 fleetAlt:"NASA poster of the operating and future science fleet, July 2024: spacecraft names placed around Earth, the Moon, the Sun, Mars, Jupiter and Saturn.",
 fleetReadTitle:"How to read it",
 fleetKeyEarth:"Earth science",fleetKeyHelio:"Heliophysics (the Sun and space weather)",fleetKeyPlan:"Planetary science",fleetKeyAstro:"Astrophysics (the universe)",fleetKeyBio:"Biological and physical science",
 fleetRules:"Bold names are future launches. A * means a partner leads the mission, ~ means a commercial partnership, and ° means under review.",
 fleetQTitle:"Self-check",
 fleetQ1:"A mission is written in yellow. What does it study?",fleetA1:"The Sun and space weather (heliophysics).",
 fleetQ2:"How can you tell a spacecraft has not launched yet?",fleetA2:"Its name is in bold.",
 fleetQ3:"Why are Earth science missions drawn around the Earth and along the ISS orbit?",fleetA3:"They circle Earth in low orbits, so they can watch the land, ocean and air.",
 fleetShow:"Show answer",
 fleetCredit:"Credit: NASA / Jenny Mottar. NASA content is generally not copyrighted in the US and may be used for education with NASA credited; this use does not imply NASA endorsement.",
 fleetLatest:"Latest version on NASA Science",fleetGuide:"NASA image usage guidelines"});
Object.assign(STR.ar,{
 fleetTitle:"أسطول ناسا العلمي: من يراقب ماذا؟",
 fleetIntro:"عشرات المركبات الفضائية التابعة لناسا تعمل الآن، والمزيد قيد البناء. تضع هذه اللوحة كل مهمة قرب ما تدرسه: الأرض ومدارها، والقمر، والشمس، والمريخ، والكواكب الخارجية، والفضاء العميق. نُشرت اللوحة في يوليو 2024، لذا قد تكون بعض المهمات قد أُطلقت أو تغيّرت منذ ذلك الوقت.",
 fleetOpen:"افتح وكبّر",fleetZoomIn:"تكبير",fleetZoomOut:"تصغير",fleetClose:"إغلاق",
 fleetAlt:"لوحة ناسا لأسطول المهمات العلمية العاملة والمستقبلية، يوليو 2024: أسماء المركبات موزعة حول الأرض والقمر والشمس والمريخ والمشتري وزحل.",
 fleetReadTitle:"كيف تقرأ اللوحة",
 fleetKeyEarth:"علوم الأرض",fleetKeyHelio:"فيزياء الشمس (الشمس وطقس الفضاء)",fleetKeyPlan:"علوم الكواكب",fleetKeyAstro:"الفيزياء الفلكية (الكون)",fleetKeyBio:"العلوم الحيوية والفيزيائية",
 fleetRules:"الأسماء بالخط العريض هي مهمات ستُطلق مستقبلًا. علامة * تعني أن شريكًا يقود المهمة، و~ تعني شراكة تجارية، و° تعني قيد المراجعة.",
 fleetQTitle:"اختبر نفسك",
 fleetQ1:"كُتبت مهمة باللون الأصفر. ماذا تدرس؟",fleetA1:"الشمس وطقس الفضاء (فيزياء الشمس).",
 fleetQ2:"كيف تعرف أن مركبة لم تُطلق بعد؟",fleetA2:"اسمها مكتوب بالخط العريض.",
 fleetQ3:"لماذا رُسمت مهمات علوم الأرض حول الأرض وعلى طول مدار محطة الفضاء الدولية؟",fleetA3:"لأنها تدور حول الأرض في مدارات منخفضة، فتراقب اليابسة والمحيطات والهواء.",
 fleetShow:"أظهر الإجابة",
 fleetCredit:"المصدر: NASA / Jenny Mottar. محتوى ناسا لا يخضع عمومًا لحقوق النشر في الولايات المتحدة ويجوز استخدامه للتعليم مع ذكر ناسا، ولا يعني هذا الاستخدام تأييد ناسا.",
 fleetLatest:"أحدث نسخة على موقع NASA Science",fleetGuide:"إرشادات استخدام صور ناسا"});
const FLEET_SRC="https://science.nasa.gov/resource/science-mission-fleet/",FLEET_GUIDE="https://www.nasa.gov/nasa-brand-center/images-and-media/",FLEET_IMG="assets/img/nasa-science-fleet-2024-07.jpg";
function renderFleet(){
  const el=document.getElementById("fleetBody");if(!el)return;
  const key=[["#3ddc84","fleetKeyEarth"],["#ffd54a","fleetKeyHelio"],["#b39ddb","fleetKeyPlan"],["#4fc3f7","fleetKeyAstro"],["#ff9a4d","fleetKeyBio"]];
  el.innerHTML=`<button type="button" class="fleet-img" id="fleetOpen" aria-label="${t("fleetOpen")}"><img src="${FLEET_IMG}" alt="${t("fleetAlt")}" loading="lazy" width="1280" height="720"><span class="fleet-zoom">🔍 ${t("fleetOpen")}</span></button>
  <h3>${t("fleetReadTitle")}</h3>
  <ul class="fleet-key">${key.map(([c,s])=>`<li><i style="background:${c}"></i>${t(s)}</li>`).join("")}</ul>
  <p>${t("fleetRules")}</p>
  <h3>${t("fleetQTitle")}</h3>
  ${[1,2,3].map(n=>`<details class="fleet-q"><summary>${t("fleetQ"+n)} <small>${t("fleetShow")}</small></summary><p>${t("fleetA"+n)}</p></details>`).join("")}
  <p class="note">${t("fleetCredit")}<br><a href="${FLEET_SRC}" target="_blank" rel="noopener">${t("fleetLatest")}</a> · <a href="${FLEET_GUIDE}" target="_blank" rel="noopener">${t("fleetGuide")}</a></p>`;
  document.getElementById("fleetOpen").addEventListener("click",openFleetZoom);
}
function openFleetZoom(){
  openModal(`<div class="fz"><div class="fz-bar"><button type="button" data-z="-1" aria-label="${t("fleetZoomOut")}">−</button><button type="button" data-z="1" aria-label="${t("fleetZoomIn")}">+</button></div><div class="fz-scroll" dir="ltr"><img src="${FLEET_IMG}" alt="${t("fleetAlt")}"></div><p class="fz-cap">NASA / Jenny Mottar · <a href="${FLEET_SRC}" target="_blank" rel="noopener">${t("fleetLatest")}</a></p></div>`,"wide");
  const im=document.querySelector(".fz-scroll img");let z=1;
  const set=n=>{z=Math.max(1,Math.min(3,n));im.style.width=(z*100)+"%";im.parentNode.style.cursor=z>1?"grab":"zoom-in"};
  document.querySelectorAll(".fz-bar button").forEach(b=>b.addEventListener("click",()=>set(z+ +b.dataset.z)));
  im.addEventListener("click",()=>set(z>=3?1:z+1));set(1);
}
function buildSpace(){
  const root=document.getElementById("spaceRoot");
  root.innerHTML=`
  <section class="panel" id="orbits">
    <h2 data-i18n="orbTitle"></h2><p class="hint" data-i18n="orbHint"></p>
    <div class="presets" id="orbPresets"></div>
    <div class="sim"><canvas id="orbCanvas" aria-label="orbit simulator"></canvas></div>
    <div class="sliders">
      <label><span><b data-i18n="perigee"></b> <output id="rpOut"></output></span><input type="range" id="rpIn" min="160" max="40000" step="10" value="420"></label>
      <label><span><b data-i18n="apogee"></b> <output id="raOut"></output></span><input type="range" id="raIn" min="160" max="50000" step="10" value="420"></label>
    </div>
    <div class="readouts" id="orbRead"></div>
    <p class="note" data-i18n="warp"></p>
  </section>
  <section class="panel"><h2 data-i18n="typesTitle"></h2><div class="lessons" id="orbTypes"></div></section>
  <section class="panel" id="gnss">
    <h2 data-i18n="gnssTitle"></h2><p class="hint" data-i18n="gnssHint"></p>
    <div class="presets" id="gMode"></div>
    <div class="sim"><canvas id="gCanvas" aria-label="GNSS trilateration demo"></canvas></div>
    <div class="sliders"><label><span><b data-i18n="gClock"></b> <output id="gcOut"></output></span><input type="range" id="gcIn" min="-60" max="60" step="1" value="0"></label></div>
    <div class="readouts" id="gRead"></div>
    <p class="note" data-i18n="gNote"></p>
  </section>
  <section class="panel"><h2 data-i18n="conceptsTitle"></h2><div class="lessons" id="spConcepts"></div></section>
  <section class="panel" id="fleet"><h2 data-i18n="fleetTitle"></h2><p class="hint" data-i18n="fleetIntro"></p><div id="fleetBody"></div></section>`;
  orbCtx=fitCanvas(document.getElementById("orbCanvas"),OW,OH);
  gCtx=fitCanvas(document.getElementById("gCanvas"),GW,GH);
  const rpIn=document.getElementById("rpIn"),raIn=document.getElementById("raIn");
  rpIn.addEventListener("input",()=>{orb.rp=+rpIn.value;if(orb.ra<orb.rp){orb.ra=orb.rp;raIn.value=orb.ra}orbReadout()});
  raIn.addEventListener("input",()=>{orb.ra=+raIn.value;if(orb.rp>orb.ra){orb.rp=orb.ra;rpIn.value=orb.rp}orbReadout()});
  document.getElementById("gcIn").addEventListener("input",e=>{gClockErr=+e.target.value;gDraw()});
  const gc=document.getElementById("gCanvas");
  const mv=e=>{const p=canvasPt(gc,e,GW,GH);gRecv={x:Math.max(20,Math.min(GW-20,p.x)),y:Math.max(150,Math.min(GH-20,p.y))};gDraw()};
  gc.addEventListener("click",mv);
  gc.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"&&e.buttons===1)mv(e)});
}
function renderSpace(){
  if(!document.getElementById("orbPresets"))return;
  const pr=[["ISS","pISS"],["Star","pStar"],["GPS","pGPS"],["GEO","pGEO"],["Mol","pMol"]];
  document.getElementById("orbPresets").innerHTML=pr.map(([k,s])=>`<button type="button" data-p="${k}">${t(s)}</button>`).join("");
  document.querySelectorAll("#orbPresets button").forEach(b=>b.addEventListener("click",()=>{
    const p=SP_PRESETS[b.dataset.p];orb.rp=p[0];orb.ra=p[1];document.getElementById("rpIn").value=p[0];document.getElementById("raIn").value=p[1];orb.tsim=0;orbReadout()}));
  document.getElementById("gMode").innerHTML=`<button type="button" data-m="2" class="${gMode===2?"on":""}">${t("gMode2")}</button><button type="button" data-m="3" class="${gMode===3?"on":""}">${t("gMode3")}</button>`;
  document.querySelectorAll("#gMode button").forEach(b=>b.addEventListener("click",()=>{gMode=+b.dataset.m;renderSpace();gDraw()}));
  mountAcc(document.getElementById("orbTypes"),ORBTYPES,-1);
  mountAcc(document.getElementById("spConcepts"),CONCEPTS,-1);
  renderFleet();orbReadout();gDraw();
}
function orbElems(){const rp=RE+orb.rp,ra=RE+orb.ra,a=(rp+ra)/2,e=(ra-rp)/(ra+rp),T=2*Math.PI*Math.sqrt(a**3/MU);return{rp,ra,a,e,T}}
function orbReadout(){
  const {a,e,T}=orbElems();
  document.getElementById("rpOut").textContent=orb.rp.toLocaleString("en")+" "+t("alt");
  document.getElementById("raOut").textContent=orb.ra.toLocaleString("en")+" "+t("alt");
  orbDrawFrame.v=null;orb.trail.length=0;
}
const orbDrawFrame={v:null};
function orbTick(ts){
  requestAnimationFrame(orbTick);
  if(!orbCtx||curArea!=="space")return;
  const dt=Math.min(0.05,(ts-(orb.last||ts))/1000);orb.last=ts;
  const {rp,ra,a,e,T}=orbElems();
  const vis=Math.min(24,6*Math.pow(T/5400,0.35));
  orb.tsim+=dt*T/vis;
  const M=(2*Math.PI*orb.tsim/T)%(2*Math.PI),E=kepler(M,e),r=a*(1-e*Math.cos(E));
  const nu=2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2));
  const v=Math.sqrt(MU*(2/r-1/a));
  const c=orbCtx,cx=OW/2,cy=OH/2;
  c.clearRect(0,0,OW,OH);
  c.fillStyle="#071026";c.fillRect(0,0,OW,OH);
  // twinkling starfield
  if(!SPM.matches){c.fillStyle="#fff";for(const st of ORBSTARS){c.globalAlpha=.18+.3*(1+Math.sin(ts/850*st.p+st.x))/2;c.beginPath();c.arc(st.x,st.y,st.r,0,7);c.fill()}c.globalAlpha=1}
  // reference rings GEO
  c.strokeStyle="#ffffff14";c.setLineDash([4,6]);c.beginPath();c.arc(cx,cy,pxR(42164),0,7);c.stroke();c.setLineDash([]);
  // orbit path
  c.strokeStyle="#56e4ff88";c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<=180;i++){const th=i/180*2*Math.PI,rr=a*(1-e*e)/(1+e*Math.cos(th)),p=pxR(rr);const x=cx+p*Math.cos(th),y=cy-p*Math.sin(th);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  // earth
  const g=c.createRadialGradient(cx-14,cy-14,6,cx,cy,55);g.addColorStop(0,"#4aa8ff");g.addColorStop(1,"#0b3b8c");
  c.fillStyle=g;c.beginPath();c.arc(cx,cy,55,0,7);c.fill();
  // rotating flag marker (sidereal day)
  const ang=2*Math.PI*orb.tsim/86164;
  const fx=cx+55*Math.cos(ang),fy=cy-55*Math.sin(ang);
  c.strokeStyle="#ffd479";c.lineWidth=2;c.beginPath();c.moveTo(fx,fy);c.lineTo(cx+66*Math.cos(ang),cy-66*Math.sin(ang));c.stroke();
  c.fillStyle="#ffd479";c.beginPath();c.arc(cx+66*Math.cos(ang),cy-66*Math.sin(ang),3.5,0,7);c.fill();
  // satellite (with fading trail)
  const p=pxR(r),sx=cx+p*Math.cos(nu),sy=cy-p*Math.sin(nu);
  if(!SPM.matches){
    orb.trail.push({x:sx,y:sy});if(orb.trail.length>52)orb.trail.shift();
    c.lineWidth=1.6;
    for(let i=1;i<orb.trail.length;i++){
      const a=i/orb.trail.length;
      c.strokeStyle=`rgba(94,240,184,${(a*.5).toFixed(3)})`;
      c.beginPath();c.moveTo(orb.trail[i-1].x,orb.trail[i-1].y);c.lineTo(orb.trail[i].x,orb.trail[i].y);c.stroke();
    }
  }else orb.trail.length=0;
  c.fillStyle="#5ef0b8";c.shadowColor="#5ef0b8";c.shadowBlur=12;c.beginPath();c.arc(sx,sy,6,0,7);c.fill();c.shadowBlur=0;
  c.strokeStyle="#5ef0b866";c.lineWidth=1;c.beginPath();c.moveTo(sx,sy);c.lineTo(cx,cy);c.stroke();
  document.getElementById("orbRead").innerHTML=
   `<div><i>${t("rPeriod")}</i><b>${hm(T/60)}</b></div><div><i>${t("rSpeed")}</i><b>${v.toFixed(2)} km/s</b></div><div><i>${t("rEcc")}</i><b>${e.toFixed(3)}</b></div><div><i>${t("rClass")}</i><b>${t(orbitClass(orb.rp,orb.ra))}</b></div>`;
}
/* ---- GNSS toy ---- */
const GSATS=[{x:110,y:48},{x:320,y:30},{x:530,y:60}];
function gSolve(rho,n,withB){
  let x=GW/2,y=200,b=0;
  for(let it=0;it<40;it++){
    let A=[],r=[];
    for(let i=0;i<n;i++){const dx=x-GSATS[i].x,dy=y-GSATS[i].y,d=Math.hypot(dx,dy)||1;A.push(withB?[dx/d,dy/d,1]:[dx/d,dy/d]);r.push(rho[i]-(d+(withB?b:0)))}
    const k=A[0].length;let N=Array.from({length:k},()=>Array(k).fill(0)),u=Array(k).fill(0);
    for(let i=0;i<n;i++)for(let p=0;p<k;p++){u[p]+=A[i][p]*r[i];for(let q=0;q<k;q++)N[p][q]+=A[i][p]*A[i][q]}
    for(let p=0;p<k;p++)N[p][p]+=1e-6;
    const s=solveLin(N,u);x+=s[0];y+=s[1];if(withB)b+=s[2];
    if(Math.hypot(...s)<1e-6)break;
  }
  return {x,y,b};
}
function solveLin(N,u){const k=u.length,M=N.map((r,i)=>[...r,u[i]]);
  for(let i=0;i<k;i++){let m=i;for(let j=i+1;j<k;j++)if(Math.abs(M[j][i])>Math.abs(M[m][i]))m=j;[M[i],M[m]]=[M[m],M[i]];
    for(let j=i+1;j<k;j++){const f=M[j][i]/M[i][i];for(let q=i;q<=k;q++)M[j][q]-=f*M[i][q]}}
  const x=Array(k).fill(0);for(let i=k-1;i>=0;i--){let s=M[i][k];for(let j=i+1;j<k;j++)s-=M[i][j]*x[j];x[i]=s/M[i][i]}return x}
function gDraw(){
  if(!gCtx)return;
  const c=gCtx;document.getElementById("gcOut").textContent=(gClockErr>0?"+":"")+gClockErr;
  c.clearRect(0,0,GW,GH);c.fillStyle="#071026";c.fillRect(0,0,GW,GH);
  c.fillStyle="#0b3b8c33";c.fillRect(0,GH-12,GW,12);
  const rho=GSATS.map(s=>Math.hypot(gRecv.x-s.x,gRecv.y-s.y)+gClockErr);
  const cols=["#56e4ff","#ac8bff","#5ef0b8"];
  const used=gMode===2?2:3;
  GSATS.forEach((s,i)=>{
    c.strokeStyle=cols[i]+(i<used?"cc":"33");c.lineWidth=1.5;c.beginPath();c.arc(s.x,s.y,Math.max(1,rho[i]),0,7);c.stroke();
    // expanding signal pulse from each satellite in use
    if(i<used&&!SPM.matches){const ph=(gPulseT*.45+i*.33)%1;
      c.strokeStyle=cols[i]+Math.round((1-ph)*170).toString(16).padStart(2,"0");c.setLineDash([3,6]);c.lineWidth=1.2;
      c.beginPath();c.arc(s.x,s.y,Math.max(1,rho[i]*ph),0,7);c.stroke();c.setLineDash([])}
    c.fillStyle=cols[i];c.fillRect(s.x-7,s.y-7,14,14);c.fillStyle="#050b1b";c.font="700 11px sans-serif";c.textAlign="center";c.fillText(i+1,s.x,s.y+4);
  });
  const est=gMode===2?gSolve(rho,2,false):gSolve(rho,3,true);
  const err=Math.hypot(est.x-gRecv.x,est.y-gRecv.y);
  // true receiver
  c.fillStyle="#ffd479";c.beginPath();c.arc(gRecv.x,gRecv.y,7,0,7);c.fill();
  c.strokeStyle="#ff6b8a";c.lineWidth=2;c.beginPath();c.moveTo(est.x-7,est.y-7);c.lineTo(est.x+7,est.y+7);c.moveTo(est.x+7,est.y-7);c.lineTo(est.x-7,est.y+7);c.stroke();
  if(err>1.5){c.setLineDash([3,4]);c.beginPath();c.moveTo(gRecv.x,gRecv.y);c.lineTo(est.x,est.y);c.stroke();c.setLineDash([])}
  const readHTML=`<div><i>${t("gErr")}</i><b dir="ltr">${err<1.5?t("gErr0"):err.toFixed(0)+" px"}</b></div>`;
  if(readHTML!==gLastRead){gLastRead=readHTML;document.getElementById("gRead").innerHTML=readHTML}
}
/* GNSS pulse driver: redraws the scene so the signal rings expand; cheap because
   the DOM readout only updates when its text actually changes */
let gLastTs=0;
function gTick(ts){
  requestAnimationFrame(gTick);
  if(!gCtx||curArea!=="space"||SPM.matches)return;
  if(ts-(gLastTs||0)<50)return; /* ~20fps is plenty for the pulses */
  gLastTs=ts;gPulseT+=.05;gDraw();
}
requestAnimationFrame(gTick);
buildSpace();
EXT_RENDER.push(renderSpace);
requestAnimationFrame(orbTick);
window.addEventListener("areachange",()=>{if(curArea==="space"){orb.last=0;gDraw()}});

/* ---- NOVA offline knowledge: space ---- */
KB.push(
{keys:["what is an orbit","what is orbit","orbit means","مدار","ما هو المدار","يعني ايه مدار","ايه هو المدار"],boost:1,
 en:"An orbit is falling that keeps missing the ground. A satellite moves sideways so fast, about 7.7 km/s in low Earth orbit, that as gravity pulls it down the Earth's surface curves away beneath it. So it never lands. Open the Orbit simulator in the Orbits & Space tab and change the heights to see it.",
 ar:"المدار سقوط دائم يخطئ الأرض. يتحرك القمر جانبيًا بسرعة كبيرة، نحو 7.7 كم/ث في المدار المنخفض، فكلما شدّته الجاذبية إلى الأسفل انحنى سطح الأرض من تحته، فلا يقع أبدًا. افتح محاكي المدار في تبويب المدارات والفضاء وغيّر الارتفاعات وشاهد."},
{keys:["orbital speed","orbital velocity","how fast do satellites","orbital period","speed of satellite","سرعة القمر","سرعة الاقمار","زمن الدورة","السرعة المدارية"],boost:2,
 en:"Circular orbit speed is v = √(μ / r), with μ = 398,600 km³/s² and r measured from Earth's centre. At 420 km (the ISS) that is about 7.66 km/s and one lap takes about 93 minutes. Farther out the speed drops and the period grows: T = 2π √(a³ / μ). GEO takes 23 h 56 min.",
 ar:"سرعة المدار الدائري v = √(μ / r)، وμ = 398,600 كم³/ث² وr من مركز الأرض. على ارتفاع 420 كم (محطة الفضاء) تكون السرعة نحو 7.66 كم/ث والدورة نحو 93 دقيقة. وكلما ابتعدت قلّت السرعة وزاد الزمن: T = 2π √(a³ / μ). ويستغرق الـGEO 23 ساعة و56 دقيقة."},
{keys:["kepler","كبلر","كيبلر","قوانين كبلر"],boost:3,
 en:"Kepler's laws: 1) orbits are ellipses with Earth at one focus. 2) A satellite sweeps equal areas in equal times, so it is faster near Earth and slower far away. 3) T² is proportional to a³, so higher orbits take longer. They are all in the simulator.",
 ar:"قوانين كبلر: 1) المدارات قطع ناقص والأرض في بؤرة. 2) يمسح القمر مساحات متساوية في أزمنة متساوية، فهو أسرع قرب الأرض وأبطأ بعيدًا عنها. 3) T² يتناسب مع a³، فالمدارات الأعلى أطول زمنًا. وكلها في المحاكي."},
{keys:["low earth orbit","leo orbit","what is leo","ما هو leo","مدار منخفض","المدار الارضي المنخفض","ليو"],boost:2,
 en:"LEO is Low Earth Orbit, about 160 to 2,000 km up. A lap takes roughly 90 to 127 minutes. It is used for Earth imaging, the ISS, CubeSats and Starlink. Advantages: low signal delay and cheaper launch. Drawback: each satellite sees a small area, so you need many.",
 ar:"LEO هو المدار الأرضي المنخفض، من 160 إلى 2,000 كم تقريبًا. تستغرق الدورة نحو 90 إلى 127 دقيقة. يُستخدم لتصوير الأرض ومحطة الفضاء والكيوبسات وستارلينك. المميزات: تأخير إشارة قليل وإطلاق أرخص. العيب: كل قمر يرى مساحة صغيرة فنحتاج أقمارًا كثيرة."},
{keys:["medium earth orbit","meo","مدار متوسط","المدار المتوسط"],boost:2,
 en:"MEO is Medium Earth Orbit, 2,000 to 35,000 km. GPS flies at about 20,200 km with a period near 12 hours, Galileo at about 23,200 km. About 24 satellites are enough to cover the world.",
 ar:"MEO هو المدار الأرضي المتوسط، من 2,000 لـ 35,000 كم. الـGPS على حوالي 20,200 كم وزمن دورة قرب 12 ساعة، وGalileo على حوالي 23,200 كم. حوالي 24 قمر كفاية لتغطية العالم."},
{keys:["geostationary","geosynchronous","geo orbit","35786","35,786","why geo","ثابت بالنسبة للأرض","مدار جيو","المدار الثابت"],boost:3,
 en:"GEO is at 35,786 km above the equator. At that height one lap takes exactly one sidereal day (23 h 56 min), the same as Earth's spin, so the satellite stays over one spot. That is why TV dishes can point at a fixed place in the sky. Trade-off: about a quarter second round-trip delay and weak coverage near the poles.",
 ar:"الـGEO على ارتفاع 35,786 كم فوق خط الاستواء. على هذا الارتفاع تستغرق الدورة يومًا نجميًا بالضبط (23 ساعة و56 دقيقة) مثل دوران الأرض، فيبقى القمر فوق نقطة واحدة. ولهذا تتجه أطباق التلفزيون إلى مكان ثابت في السماء. المقابل: تأخير نحو ربع ثانية ذهابًا وإيابًا وتغطية ضعيفة قرب القطبين."},
{keys:["sun-synchronous","sun synchronous","sso orbit","sso","متزامن مع الشمس"],boost:3,
 en:"A sun-synchronous orbit is a nearly polar LEO (inclination about 98°) whose plane turns about one degree per day, following the Sun. The satellite passes over each place at the same local time, so imaging has consistent lighting.",
 ar:"المدار المتزامن مع الشمس هو LEO شبه قطبي (ميل نحو 98 درجة) ويدور مستواه نحو درجة في اليوم خلف الشمس. يمر القمر فوق كل مكان في الوقت المحلي نفسه فيكون التصوير بإضاءة ثابتة."},
{keys:["molniya","highly elliptical","heo","elliptical orbit","مولنيا","مدار اهليلجي","مدار إهليلجي"],boost:3,
 en:"Molniya is a highly elliptical orbit: 12-hour period, inclination 63.4°, low perigee and very high apogee. The satellite moves slowly near apogee, so it hangs over high latitudes for hours, which GEO cannot cover well. Try the Molniya preset in the simulator.",
 ar:"مولنيا مدار إهليلجي عالٍ: زمن دورة 12 ساعة وميل 63.4 درجة وحضيض منخفض وأوج مرتفع جدًا. يتحرك القمر ببطء قرب الأوج فيبقى فوق خطوط العرض العالية ساعات، وهذا ما لا يغطيه الـGEO جيدًا. جرّب إعداد Molniya في المحاكي."},
{keys:["what is a satellite","satellite parts","satellite subsystems","satellite bus","payload","ما هو القمر الصناعي","اجزاء القمر","القمر الصناعي"],boost:2,
 en:"A satellite has a payload (the mission: camera, radio, navigation signal) and a bus that keeps it alive: solar power and battery, on-board computer, radio, attitude control, thermal control, structure and sometimes propulsion. Each subsystem trades mass, power and cost.",
 ar:"للقمر الصناعي حمولة (المهمة: كاميرا أو راديو أو إشارة ملاحة) وbus يُبقيه عاملًا: طاقة شمسية وبطارية، وحاسوب على المتن، وراديو، وتحكم في الاتجاه، وتحكم حراري، وهيكل، وأحيانًا دفع. كل نظام فرعي يوازن بين الوزن والطاقة والتكلفة."},
{keys:["cubesat","cube sat","كيوبسات","كيوب سات"],boost:3,
 en:"A CubeSat is a small standard satellite built from 10 cm cubes called units: 1U, 3U, 6U and so on. They are cheap to launch as rideshare payloads, so universities and startups use them to test technology. UAE example: Nayif-1 launched in 2017.",
 ar:"الكيوبسات قمر صغير قياسي مبني من مكعبات طول ضلعها 10 سم تسمى وحدات: 1U و3U و6U وهكذا. إطلاقها رخيص كحمولة مشتركة، فتستخدمها الجامعات والشركات الناشئة لاختبار التقنيات. مثال إماراتي: أُطلق نايف-1 سنة 2017."},
{keys:["attitude","adcs","reaction wheel","star tracker","magnetorquer","التحكم في الاتجاه","عجلات رد الفعل","متتبع النجوم"],boost:2,
 en:"ADCS is attitude determination and control: working out which way the satellite faces and turning it. Sensors: sun sensors, gyros, magnetometers and star trackers. Actuators: reaction wheels (spin a wheel, the satellite turns the other way), magnetorquers and thrusters. A Kalman filter fuses the noisy sensors.",
 ar:"الـADCS هو تحديد الاتجاه والتحكم فيه: أن تعرف نحو أين يتجه وجه القمر وأن تديره. الحساسات: حساسات الشمس والجيروسكوب والمغناطيسية ومتتبعات النجوم. المنفّذات: عجلات رد الفعل (تدير عجلة فيدور القمر عكسها) ومغناطيسات التحكم والدافعات. ويدمج مرشح كالمان الحساسات المليئة بالتشويش."},
{keys:["hohmann","delta-v","delta v","rocket equation","transfer orbit","change orbit","انتقال هومان","دلتا في","معادلة الصاروخ"],boost:3,
 en:"A Hohmann transfer moves a satellite between circular orbits with two burns: one at the low point to stretch the orbit, one at the high point to circularise. The velocity change needed is delta-v. LEO to GEO costs about 3.9 km/s. The rocket equation Δv = ve ln(m0/mf) shows that fuel is most of a rocket's mass.",
 ar:"ينقل انتقال هومان القمر بين مدارين دائريين بحرقتين: واحدة عند أدنى نقطة تمدّ المدار، وواحدة عند أعلى نقطة تجعله دائريًا. ويسمى تغيير السرعة المطلوب delta-v. من LEO إلى GEO يكلّف نحو 3.9 كم/ث. وتوضح معادلة الصاروخ Δv = ve ln(m0/mf) أن الوقود أغلب وزن الصاروخ."},
{keys:["doppler","ground station","link budget","pass over","محطة ارضية","محطات الارض","دوبلر"],boost:2,
 en:"A LEO satellite is visible from one ground station for only about 5 to 15 minutes per pass. Its speed shifts the radio frequency (Doppler effect), higher when approaching and lower when leaving, so receivers must track it. A link budget adds transmit power and antenna gains, then subtracts distance loss and noise to check that the signal is strong enough.",
 ar:"يظهر قمر LEO من محطة أرضية واحدة نحو 5 إلى 15 دقيقة فقط في كل عبور. وتغيّر سرعته تردد الراديو (دوبلر)، أعلى عند الاقتراب وأقل عند الابتعاد، فيجب أن تتتبعه المستقبِلات. وتجمع ميزانية الوصلة قدرة الإرسال وكسب الهوائيات وتطرح فقد المسافة والضوضاء لتتأكد أن الإشارة قوية بما يكفي."},
{keys:["gps","how does gps work","how gps works","what is gps","what is gnss","gnss","gps work","trilateration","trilateration","الجي بي اس","كيف يعمل gps","بيشتغل gps","ما هو gnss","تحديد المواقع","تحديد الموقع"],boost:3,
 en:"GNSS (GPS and similar systems) works by timing signals. Each satellite broadcasts its position and the exact time. Your receiver measures how long each signal took, multiplies by the speed of light to get a distance, and the intersection of those spheres is you. You need 4 satellites: three for x, y, z and one to fix your receiver's cheap clock. Try the GNSS demo in the Orbits & Space tab.",
 ar:"يعمل الـGNSS (الـGPS والأنظمة الشبيهة) بقياس زمن الإشارات. يبث كل قمر مكانه والوقت بدقة. ويقيس المستقبِل كم استغرقت كل إشارة، ويضرب في سرعة الضوء فيحصل على المسافة، وتقاطع هذه الكرات هو مكانك. تحتاج إلى 4 أقمار: ثلاثة لـx وy وz وواحد لتصحيح ساعة المستقبِل الرخيصة. جرّب عرض الـGNSS في تبويب المدارات والفضاء."},
{keys:["why 4 satellites","لماذا نحتاج إلى 4 أقمار","لماذا 4 أقمار","four satellites","4 satellites","clock error","why four","ليه 4 اقمار","اربع اقمار","خطأ الساعة","ليه اربعة اقمار"],boost:4,
 en:"Four satellites because there are four unknowns: x, y, z and your receiver's clock error. Satellites carry atomic clocks, but your phone has a cheap one. A 1 microsecond error is about 300 m, so the receiver solves for time together with position. In the 2D demo you need 3 satellites for the same reason.",
 ar:"أربعة أقمار لأن هناك أربعة مجاهيل: x وy وz وخطأ ساعة المستقبِل. في الأقمار ساعات ذرية، أما ساعة هاتفك فرخيصة. خطأ ميكروثانية واحدة يساوي نحو 300 متر، فيحل المستقبِل الوقت مع الموقع. وفي العرض ثنائي الأبعاد تحتاج إلى 3 أقمار للسبب نفسه."},
{keys:["gps accuracy","gnss error","multipath","ionosphere","rtk","dgps","sbas","دقة gps","دقة الجي بي اس","rtk"],boost:3,
 en:"A phone gets about 3 to 5 m in open sky. Errors come from ionosphere and troposphere delay, multipath (signals bouncing off buildings), satellite clock and orbit errors, and bad geometry (DOP). Fixes: dual-frequency receivers, SBAS, DGPS, and RTK, which uses a nearby base station to reach centimetre accuracy.",
 ar:"يحصل الهاتف على نحو 3 إلى 5 أمتار في السماء المفتوحة. تأتي الأخطاء من تأخير الأيونوسفير والتروبوسفير، والانعكاس (ترتد الإشارات عن المباني)، وأخطاء ساعة القمر ومداره، وسوء الهندسة (DOP). الحلول: مستقبِلات بترددين، وSBAS وDGPS وRTK الذي يستخدم محطة قاعدة قريبة للوصول إلى دقة سنتيمترات."},
{keys:["galileo","glonass","beidou","navic","qzss","constellation","gps vs","كوكبة","جاليليو","بيدو"],boost:2,
 en:"GNSS constellations: GPS (USA, about 20,200 km, 55° inclination), GLONASS (Russia, about 19,100 km), Galileo (EU, about 23,200 km), BeiDou (China, a mix of MEO, GEO and inclined GEO), plus regional NavIC (India) and QZSS (Japan). Receivers that use several see more satellites and are more reliable.",
 ar:"كوكبات GNSS: GPS (أمريكا، نحو 20,200 كم وميل 55 درجة)، وGLONASS (روسيا، نحو 19,100 كم)، وGalileo (أوروبا، نحو 23,200 كم)، وBeiDou (الصين، خليط من MEO وGEO وGEO مائل)، وأنظمة إقليمية NavIC (الهند) وQZSS (اليابان). والمستقبِلات التي تستخدم أكثر من نظام ترى أقمارًا أكثر وتكون أوثق."},
{keys:["relativity","relativistic","time dilation","نسبية","النسبية"],boost:3,
 en:"GPS clocks run fast by about 45 microseconds per day because gravity is weaker at altitude, and slow by about 7 because of speed. The net is about +38 µs per day. Uncorrected, that would be about 11 km of error per day, so the clocks are tuned before launch.",
 ar:"تجري ساعات GPS أسرع بنحو 45 ميكروثانية في اليوم لأن الجاذبية أضعف في الارتفاع، وتتأخر نحو 7 بسبب السرعة. الصافي نحو +38 ميكروثانية في اليوم. ومن دون تصحيح يكون هذا نحو 11 كم خطأ في اليوم، فتُضبط الساعات قبل الإطلاق."},
{keys:["kalman","sensor fusion","slam","dead reckoning","imu","visual odometry","فلتر كالمان","كالمان","دمج الحساسات"],boost:3,
 en:"No single sensor is enough. An IMU is fast but drifts, GNSS is absolute but slow and can be blocked, cameras see the surroundings. A Kalman filter blends them using each one's uncertainty. SLAM builds a map while locating you in it, which is what rovers use where there is no GNSS.",
 ar:"لا يكفي حساس واحد. الـIMU سريع لكنه ينحرف، والـGNSS مطلق لكنه بطيء وقد يُحجب، والكاميرات ترى المحيط. ويدمجها مرشح كالمان باستخدام عدم يقين كل منها. ويبني الـSLAM خريطة ويحدد مكانك فيها، وهذا ما تستخدمه المركبات عندما لا يتوفر GNSS."},
{keys:["space debris","debris","kessler","حطام","كيسلر","حطام الفضاء"],boost:3,
 en:"Dead satellites and fragments circle Earth at 7 to 8 km/s, so even a small piece hits with huge energy. Operators track objects, plan avoidance manoeuvres and de-orbit satellites at end of life. Kessler syndrome is the fear of a collision chain reaction that makes an orbit unusable.",
 ar:"الأقمار الميتة والشظايا تدور بسرعة 7 إلى 8 كم/ث، فحتى قطعة صغيرة تصطدم بطاقة هائلة. يتتبع المشغّلون الأجسام ويخططون لمناورات تجنب ويُنزلون الأقمار من المدار في نهاية العمر. ومتلازمة كيسلر هي الخوف من تفاعل متسلسل من التصادمات يجعل المدار غير صالح."},
{keys:["uae space","emirates space","mbrsc","hope probe","khalifasat","nayif","الامارات الفضاء","مسبار الامل","خليفة سات","مركز محمد بن راشد","الامارات في الفضاء"],boost:3,
 en:"UAE space background: the UAE Space Agency was founded in 2014. MBRSC in Dubai built Nayif-1 (2017, CubeSat) and KhalifaSat (2018), and the Hope probe entered Mars orbit in February 2021. For details, also read the agency's own site and latest news, since this is only general background.",
 ar:"خلفية عن الإمارات في الفضاء: تأسست وكالة الإمارات للفضاء سنة 2014. وبنى مركز محمد بن راشد للفضاء في دبي نايف-1 (2017، كيوبسات) وخليفة سات (2018)، ودخل مسبار الأمل مدار المريخ في فبراير 2021. للتفاصيل اقرأ موقع الجهة وآخر أخبارها أيضًا لأن هذه خلفية عامة فقط."},
{keys:["why satellites don't fall","why dont satellites fall","free fall","weightless","ليه القمر مبيقعش","ليه الاقمار مبتقعش","انعدام الوزن"],boost:4,
 en:"Satellites do fall, they just keep missing the ground. Sideways speed makes the Earth curve away as fast as they drop. Astronauts float because they and the station fall together, not because gravity is gone. At 400 km gravity is still about 90 percent of its value at the surface.",
 ar:"تسقط الأقمار فعلًا، لكنها تخطئ الأرض. السرعة الجانبية تجعل الأرض تنحني بالسرعة نفسها التي ينزل بها القمر. ويطفو رواد الفضاء لأنهم والمحطة يسقطون معًا، لا لأن الجاذبية اختفت. وعلى ارتفاع 400 كم تبقى الجاذبية نحو 90 في المئة من قيمتها على السطح."}
);
CHIPSX.space={
 en:["What is an orbit?","Why is GEO 35,786 km?","How does GPS work?","Why 4 satellites?","Explain Kepler's laws","What is a CubeSat?","How is orbital speed calculated?"],
 ar:["ما هو المدار؟","لماذا الـGEO على ارتفاع 35,786 كم؟","كيف يعمل الـGPS؟","لماذا نحتاج إلى 4 أقمار؟","اشرحلي قوانين كبلر","ما هو الكيوبسات؟","كيف نحسب السرعة المدارية؟"]};
