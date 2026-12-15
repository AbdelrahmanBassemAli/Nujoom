"use strict";
/* Levels: every lesson gets a difficulty chip (beginner/intermediate/advanced),
   a per-track level picker filters the lesson lists, and quizzes tag each
   question and prefer the picked level. Adds advanced lessons per track.
   Additive, offline, persisted in localStorage lab-level. */
(function(){
if(typeof document==="undefined")return;
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const t=k=>(typeof STR!=="undefined"&&STR[LANG]&&STR[LANG][k])||k;

Object.assign(STR.en,{lvAll:"All levels",lvB:"Beginner",lvI:"Intermediate",lvA:"Advanced",lvPick:"Level:",lvNote:"Levels reflect each lesson's actual difficulty. Picking one dims the others — lessons stay in course order."});
Object.assign(STR.ar,{lvAll:"كل المستويات",lvB:"مبتدئ",lvI:"متوسط",lvA:"متقدم",lvPick:"المستوى:",lvNote:"المستويات تعكس صعوبة كل درس الفعلية. اختيار مستوى يُخفت الباقي — وتبقى الدروس بترتيب الكورس."});

/* ---------- advanced lessons, appended to each track's source array ---------- */
const ADV={
robotics:[
{en:{title:"PID control: making motors behave",tag:"control theory",body:"A PID controller decides how hard to push a motor from the error, the gap between where you are and where you want to be. P (proportional) pushes in proportion to the error: simple, but it overshoots and rings, and a steady load such as gravity leaves a constant gap. D (derivative) looks at how fast the error is changing and brakes early, which calms the ringing. I (integral) adds up the error over time, so a small gap that lasts keeps growing the push until it disappears. The formula is power = kP x error + kI x (sum of error x dt) + kD x (change in error / dt). Tune in this order: raise kP until the response is fast but starts to ring, add kD until it calms, then add a little kI to remove the leftover gap. Too much kI makes it overshoot and wind up. The simulation below is a robot arm with inertia and gravity, so you can see all three terms at work before you touch real hardware; run it, then change the three gains.",cap:"Raise P until it rings, add D to calm it, add a little I to close the gap."},
 ar:{title:"التحكم PID: اجعل المحرك يعمل بدقة",tag:"نظرية التحكم",body:"متحكم PID يقرر مقدار دفع المحرك اعتمادًا على الخطأ، أي الفرق بين مكانك والمكان الذي تريده. الحد P (التناسبي) يدفع بما يتناسب مع الخطأ: بسيط، لكنه يتجاوز الهدف ويهتز، وأي حمل ثابت مثل الجاذبية يترك فرقًا ثابتًا. الحد D (التفاضلي) ينظر إلى سرعة تغيّر الخطأ ويكبح مبكرًا، فيهدّئ الاهتزاز. والحد I (التكاملي) يجمع الخطأ عبر الزمن، فالفرق الصغير الذي يدوم يزيد الدفع حتى يختفي. المعادلة: القدرة = kP × الخطأ + kI × (مجموع الخطأ × dt) + kD × (تغيّر الخطأ ÷ dt). اضبط بهذا الترتيب: ارفع kP حتى تصبح الاستجابة سريعة لكنها تبدأ بالاهتزاز، ثم زد kD حتى تهدأ، ثم أضف قليلًا من kI لإزالة الفرق الباقي. وكثرة kI تسبب التجاوز والتراكم الزائد. المحاكاة في الأسفل ذراع روبوت له قصور ذاتي وجاذبية، فترى الحدود الثلاثة وهي تعمل قبل أن تلمس أي عتاد؛ شغّلها ثم غيّر المعاملات الثلاثة.",cap:"ارفع P حتى يهتز، وأضف D ليهدّئه، وقليلًا من I لسد الفرق."},
 code:`# A simulated robot arm that should move to 100 degrees. Change kp, ki, kd and watch.
def simulate(kp, ki, kd, steps=1500, dt=0.02):
    target, angle, speed = 100.0, 0.0, 0.0
    integral, prev_error = 0.0, target
    peak = 0.0
    for _ in range(steps):
        error = target - angle
        integral += error * dt
        derivative = (error - prev_error) / dt
        prev_error = error
        power = kp * error + ki * integral + kd * derivative    # the PID formula
        power = max(-500, min(500, power))                       # a motor has limits
        speed += (power - 0.5 * speed - 30) * dt              # inertia, plus gravity pulling down
        angle += speed * dt
        peak = max(peak, angle)
    return round(angle, 1), round(peak, 1)

print("P only :", simulate(1.0, 0.0, 0.0))   # gravity wins: it ends 30 degrees short
print("PD     :", simulate(1.0, 0.0, 1.5))   # calm, but still 30 short
print("PID    :", simulate(1.0, 0.2, 1.5))   # the I term reaches 100`},
{en:{title:"Interrupts and timers",tag:"real-time basics",body:"Polling, checking a pin again and again in loop(), wastes time and can miss a fast event. An interrupt lets a pin or a timer stop the main code for a moment the instant something happens, run a tiny function, and then hand control back. Wheel encoders are the classic case: each tick of the wheel must be counted, however busy the loop is. Four rules keep interrupts safe: keep the function very short, never call delay() or print inside it, mark any variable shared with it as volatile, and copy such a variable while interrupts are switched off if it is bigger than one byte. For timing without delay(), compare millis() with the time of the last action, as in the sketch below. This is how a robot can read encoders, blink a light and read a sensor all at once. On an Uno, only pins 2 and 3 can trigger interrupts.",cap:"Short interrupt function, long main loop. Never delay() inside an interrupt."},
 ar:{title:"المقاطعات والمؤقتات",tag:"أساسيات الوقت الحقيقي",body:"الفحص المتكرر، أي سؤال الطرف مرارًا داخل loop()، يضيّع الوقت وقد تفوته حادثة سريعة. أما المقاطعة (interrupt) فتسمح لطرف أو لمؤقت أن يوقف الكود الرئيسي لحظة وقوع الحدث، فينفّذ دالة صغيرة ثم يعيد التحكم. ومثالها الكلاسيكي مشفّرات العجلات (encoders): يجب عدّ كل نبضة مهما كانت الحلقة مشغولة. أربع قواعد تجعل المقاطعات آمنة: اجعل الدالة قصيرة جدًا، ولا تستدعِ delay() ولا الطباعة بداخلها، وعلّم أي متغير تشاركه معها بـ volatile ، وانسخ المتغير الذي يزيد حجمه على بايت واحد بينما المقاطعات متوقفة. وللتوقيت دون delay() قارن millis() بوقت آخر إجراء، كما في السكتش في الأسفل. وهكذا يقرأ الروبوت المشفّرات ويومض ضوءًا ويقرأ حساسًا في الوقت نفسه. وفي أونو لا يطلق المقاطعات إلا الطرفان 2 و3.",cap:"دالة مقاطعة قصيرة وحلقة رئيسية طويلة. لا تستعمل delay() داخل المقاطعة."},
 code:`// Count wheel-encoder ticks with an interrupt, print speed twice a second
const int ENCODER_PIN = 2;             // on an Uno, pins 2 and 3 support interrupts
volatile unsigned long ticks = 0;      // volatile: it changes inside an interrupt

void onTick() {                        // keep it tiny: no delay(), no Serial
  ticks++;
}

void setup() {
  Serial.begin(9600);
  pinMode(ENCODER_PIN, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(ENCODER_PIN), onTick, RISING);
}

void loop() {
  static unsigned long last = 0;
  if (millis() - last >= 500) {        // a timer made from millis(), no delay() needed
    last = millis();
    noInterrupts();                    // copy safely while no tick can change it
    unsigned long n = ticks;
    ticks = 0;
    interrupts();
    Serial.print("ticks per second: ");
    Serial.println(n * 2);
  }
}`},
{en:{title:"Sensor fusion with a Kalman filter",tag:"estimation",body:"Every sensor is a little wrong: an IMU drifts, GPS jumps. A Kalman filter keeps two things: its best estimate, and how unsure it is about it. It works in two repeating steps. Predict: use a motion model to move the estimate forward, which makes the uncertainty grow. Update: compare the new measurement with the prediction, and correct the estimate by the Kalman gain times the difference. The gain, K = P / (P + R), is the trust dial: P is how unsure we are of the estimate, R is how noisy the sensor is. If the sensor is noisy, K is small and the estimate barely moves; if we are very unsure, K is large and the new reading wins. Each update lowers P, so K shrinks as the filter learns. The one-dimensional example below estimates a steady temperature from noisy readings: the gain falls from about 0.86 on step 1 to 0.10 on step 10, and the estimate settles near the true 25 degrees. A real robot does the same with several numbers at once, such as position and velocity, using matrices instead of single values.",cap:"Trust each source in proportion to how sure it is."},
 ar:{title:"دمج الحساسات بفلتر كالمان",tag:"التقدير",body:"كل حساس يخطئ قليلًا: وحدة IMU تنجرف، والـ GPS يقفز. ويحتفظ فلتر كالمان بشيئين: أفضل تقدير لديه، ومقدار شكّه فيه. ويعمل بخطوتين متكررتين. التنبؤ: يستخدم نموذج حركة ليتقدم بالتقدير، فيزداد الشك. والتحديث: يقارن القياس الجديد بالتنبؤ، ويصحّح التقدير بمقدار (كسب كالمان × الفرق). وكسب كالمان K = P / (P + R) هو مؤشر الثقة: P هو شكّنا في التقدير، وR هو ضجيج الحساس. فإذا كان الحساس مضطربًا يصغر K ويكاد التقدير لا يتحرك؛ وإذا كان شكّنا كبيرًا يكبر K وتفوز القراءة الجديدة. وكل تحديث يخفض P، فيصغر K كلما تعلّم الفلتر. المثال أحادي البعد في الأسفل يقدّر درجة حرارة ثابتة من قراءات مضطربة: ينخفض الكسب من نحو 0.86 في الخطوة 1 إلى 0.10 في الخطوة 10، ويستقر التقدير قرب 25 درجة الحقيقية. والروبوت الحقيقي يفعل الشيء نفسه بعدة أرقام معًا، مثل الموضع والسرعة، باستخدام مصفوفات بدل القيم المفردة.",cap:"ثق بكل مصدر بقدر يقينه."},
 code:`# A 1-D Kalman filter: estimate a steady temperature from noisy readings
import random
random.seed(1)
truth = 25.0
estimate, var = 20.0, 25.0        # first guess and how unsure we are (variance)
sensor_var = 4.0                  # the sensor noise: standard deviation 2 degrees

for step in range(1, 11):
    reading = truth + random.gauss(0, 2)
    gain = var / (var + sensor_var)            # how much to trust the new reading
    estimate = estimate + gain * (reading - estimate)
    var = (1 - gain) * var                      # we are now less unsure
    print(step, round(reading, 1), round(estimate, 2), round(gain, 2))`}],
space:[
{en:{title:"Orbital mechanics math: vis-viva and delta-v",tag:"the real equations",body:"Vis-viva, v² = GM(2/r − 1/a), gives the speed at any radius r for an orbit with semi-major axis a. Delta-v is the difference between speeds before and after a burn, so vis-viva is the tool for every manoeuvre. The next lesson uses it on a full Hohmann transfer, and the rocket equation lesson turns delta-v into fuel."},
 ar:{title:"حساب الميكانيكا المدارية: vis-viva ودلتا-v",tag:"المعادلات الحقيقية",body:"معادلة vis-viva ، v² = GM(2/r − 1/a)، تعطيك السرعة عند أي نصف قطر r لمدار نصف محوره a. ودلتا-v هي الفرق بين السرعة قبل الحرق وبعده، فـ vis-viva هي الأداة لكل مناورة. الدرس التالي يطبقها على انتقال هومان كامل، ودرس معادلة الصاروخ يحوّل دلتا-v إلى وقود."}},
{en:{title:"Hohmann transfers, step by step",tag:"orbital manoeuvres",body:"The cheapest way between two circular orbits is an ellipse that kisses both: burn prograde at the low orbit to raise the apogee to the high orbit, coast half an ellipse, then burn again to circularise. It trades time for fuel. Worked example, LEO at r = 6,678 km to GEO at r = 42,164 km (GM = 398,600): the transfer ellipse has a = 24,421 km. Speed at the low point goes from 7.73 to 10.15 km/s (burn 2.43 km/s). Speed at the high point goes from 1.61 to 3.07 km/s (burn 1.47 km/s). Total delta-v is about 3.89 km/s. Low-thrust electric engines cannot do impulsive burns, so they spiral instead, which is efficient but slow."},
 ar:{title:"انتقالات هومان خطوة خطوة",tag:"مناورات مدارية",body:"أرخص طريق بين مدارين دائريين هو قطع ناقص يلامس الاثنين: حرق مع الاتجاه في المدار المنخفض يرفع الأوج إلى المدار العالي، ثم تسير نصف قطع ناقص، ثم حرق ثانٍ للتدوير. وهذا يصرف وقتًا ليوفر وقودًا. مثال محلول: من LEO عند r = 6,678 كم إلى GEO عند r = 42,164 كم (GM = 398,600) يكون نصف المحور الأكبر لقطع الانتقال a = 24,421 كم. تزيد السرعة عند النقطة المنخفضة من 7.73 إلى 10.15 كم/ث (حرق 2.43 كم/ث)، وعند النقطة العالية من 1.61 إلى 3.07 كم/ث (حرق 1.47 كم/ث). المجموع نحو 3.89 كم/ث. أما المحركات الكهربائية ضعيفة الدفع فلا تستطيع حرقًا لحظيًا، فتدور حلزونيًا: كفؤة لكنها بطيئة."}},
{en:{title:"Link budgets: will your signal arrive?",tag:"communications math",body:"A link budget adds gains and subtracts losses in decibels: transmit power plus antenna gains, minus free-space path loss, which grows with distance squared and frequency squared, minus atmospheric and pointing losses, equals received power. If that beats the receiver sensitivity by a margin of about 3 dB or more, the link closes and data flows."},
 ar:{title:"ميزانية الوصلة: هل ستصل إشارتك؟",tag:"حساب الاتصالات",body:"ميزانية الوصلة تجمع المكاسب وتطرح الفقد بالديسيبل: قدرة الإرسال زائد كسب الهوائيات، ناقص فقد المسار الحر الذي يكبر مع مربع المسافة ومربع التردد، ناقص فقد الجو والتوجيه، يساوي القدرة المستقبَلة. فإن تجاوز هذا حساسية المستقبِل بهامش نحو 3 ديسيبل أو أكثر، تُغلق الوصلة وتمر البيانات."}}],
ai:[
{en:{title:"Gradient descent, the math",tag:"how models learn",body:"The loss measures how wrong the model is; its gradient points uphill, so we step the other way: w = w − lr × dL/dw. The learning rate is the step size: too large and the loss diverges or oscillates, too small and training crawls. Worked example: with loss L = (w − 3)², the gradient is 2(w − 3). Start at w = 0 with lr = 0.1: the gradient is −6, so w becomes 0 + 0.6 = 0.6; next the gradient is −4.8, so w becomes 1.08. Each step moves w closer to the best value, 3. Every neural network, however deep, learns by this same loop of forward pass, loss, backward gradients, update."},
 ar:{title:"الانحدار التدريجي، الرياضيات",tag:"كيف تتعلم النماذج",body:"الخسارة تقيس مقدار خطأ النموذج؛ وتدرجها يشير إلى الأعلى، فنحن نسير في العكس: w = w − lr × dL/dw. ومعدل التعلم هو حجم الخطوة: إن كان كبيرًا جدًا تنفجر الخسارة أو تهتز، وإن كان صغيرًا جدًا يزحف التدريب. مثال محلول: إن كانت الخسارة L = (w − 3)² فالتدرج 2(w − 3). نبدأ من w = 0 ومعدل تعلم 0.1: التدرج −6 فتصبح w = 0.6؛ ثم التدرج −4.8 فتصبح w = 1.08. كل خطوة تقرّب w من القيمة المثلى 3. وكل شبكة عصبية مهما كبرت تتعلم بالحلقة نفسها: تمرير إلى الأمام، وخسارة، وتدرجات إلى الخلف، وتحديث."}},
{en:{title:"ML on satellites: edge deployment",tag:"applied",body:"Running models in orbit means tiny compute, hard power limits and radiation. So models are quantised to int8, pruned, and run on frameworks like TensorFlow Lite; only results, not raw data, go down the precious link. Onboard screening is the killer app: discard cloudy images before downlink, or flag anomalies in telemetry without waiting for the ground."},
 ar:{title:"الذكاء الاصطناعي على الأقمار: التشغيل على الحافة",tag:"تطبيقي",body:"تشغيل النماذج في المدار يعني حسابات صغيرة وحدود طاقة صارمة وإشعاعًا. فتُكمَّم النماذج إلى int8 وتُقلَّم وتعمل على أطر مثل TensorFlow Lite ؛ ولا تنزل في الوصلة الغالية إلا النتائج، لا البيانات الخام. والفرز على القمر هو التطبيق الأهم: ارمِ الصور الغائمة قبل الإرسال، أو علّم الشذوذ في القياس عن بُعد دون انتظار الأرض."}}],
cubesat:[
{en:{title:"Designing the ADCS control loop",tag:"advanced design",body:"A pointing loop senses attitude, estimates the error, and commands actuators, typically at a few hertz. Magnetorquers can only produce torque perpendicular to the local magnetic field, so some axes are uncontrollable at times and the design must wait for the field to rotate along the orbit. Wheels desaturate as they absorb momentum, so the budget includes momentum dumps through the magnetorquers."},
 ar:{title:"تصميم لوب التحكم في الاتجاه ADCS",tag:"تصميم متقدم",body:"حلقة التوجيه تحس بالاتجاه وتقدّر الخطأ وتعطي أوامر للمشغّلات، عادة بضعة هرتز. والـ magnetorquers تستطيع صنع عزم عمودي فقط على المجال المغناطيسي المحلي، فبعض المحاور غير قابلة للتحكم في أوقات معينة والتصميم ينتظر أن يدور المجال مع المدار. والعجلات تتشبع وهي تمتص العزم الزاوي، فتشمل الميزانية تفريغ العزم بواسطة الـ magnetorquers."}},
{en:{title:"CubeSat link budget by the numbers",tag:"advanced design",body:"A 1 W UHF transmitter with a simple monopole, 400 km up, delivers a signal tens of decibels above noise at a good ground station, enough for a few kilobits per second. Moving to S-band raises data rate a hundredfold but demands pointing and eats power. The exercise: write every gain and loss in dB, find the weakest term, and fix that one first."},
 ar:{title:"ميزانية وصلة الكيوبسات بالأرقام",tag:"تصميم متقدم",body:"مرسل UHF بقدرة 1 واط بهوائي بسيط، على ارتفاع 400 كم، يوصل إشارة أعلى من الضوضاء بعشرات الديسيبل إلى محطة أرضية جيدة، وهذا يكفي بضعة كيلوبت في الثانية. والانتقال إلى S-band يزيد معدل البيانات مئة ضعف لكنه يتطلب توجيهًا دقيقًا ويستهلك طاقة. والتمرين: اكتب كل كسب وفقد بالديسيبل، وابحث عن أضعف حلقة، وابدأ بها."}}
],
rover:[
{en:{title:"Visual odometry, under the hood",tag:"estimation on Mars",body:"Visual odometry picks strong features in a stereo pair, corners and rock edges, matches them to the next pair, and solves for the camera motion that explains how every feature moved. Scale comes from the known stereo baseline, so drift drops to about one percent of distance. Feature-poor ground, dunes or shadow, starves the matcher, which is why it always runs fused with wheel odometry and the IMU."},
 ar:{title:"الملاحة البصرية من الداخل",tag:"التقدير على المريخ",body:"الملاحة البصرية تختار معالم قوية في صورتي الستيريو، حوافّ وزوايا صخور، وتطابقها مع الصورة التالية، وتحل لحركة الكاميرا التي تفسّر كيف تحرك كل معلم. والمقياس يأتي من قاعدة الستيريو المعروفة، فينزل الانحراف إلى نحو واحد في المئة من المسافة. والأرض الفقيرة بالمعالم، كثبانًا أو ظلًا، تجوّع المطابقة، ولهذا تعمل دائمًا مدمجة مع عدّاد العجلات والـ IMU."}},
{en:{title:"Path planning with cost maps",tag:"autonomy internals",body:"AutoNav turns stereo images into a cost map: every cell gets a price from slope, roughness and step height, and some cells are simply forbidden. A search like A* then finds the cheapest path to the goal, trading distance against danger. Because the rover reimages as it drives, the map and the plan are rebuilt on board, so it reacts to rocks Earth never saw."},
 ar:{title:"تخطيط المسار بخرايط التكلفة",tag:"مكونات القيادة الذاتية",body:"AutoNav يحوّل صور الستيريو إلى خريطة تكلفة: كل خلية لها سعر من الميل والخشونة وارتفاع الدرجة، وبعض الخلايا ممنوعة تمامًا. وبحث مثل A* يجد أرخص طريق إلى الهدف، موازنًا المسافة مقابل الخطر. ولأن الروفر يعيد التصوير وهو يسير، تُبنى الخريطة والخطة من جديد على المركبة، فيتفاعل مع صخور لم يخططها أحد."}}
]};
try{Object.values(ADV).flat().forEach(l=>{const k=window.KID3&&window.KID3[l.en.title];if(k&&!l.kid)l.kid=k})}catch(e){}
try{if(typeof LESSONS!=="undefined")ADV.robotics.forEach(l=>LESSONS.push(l))}catch(e){}
try{if(typeof CONCEPTS!=="undefined")ADV.space.forEach(l=>CONCEPTS.push(l))}catch(e){}
/* teach orbital elements right after Kepler, not at the end of the list */
try{if(typeof CONCEPTS!=="undefined"){
  const names=["The six orbital elements","Eccentricity: how stretched an orbit is","The four types of orbit by eccentricity"];
  const mv=names.map(n=>CONCEPTS.find(x=>x.en.title===n)).filter(Boolean);
  const ki=CONCEPTS.findIndex(x=>/^Kepler/.test(x.en.title));
  if(ki>=0&&mv.length===3){mv.forEach(x=>CONCEPTS.splice(CONCEPTS.indexOf(x),1));CONCEPTS.splice(ki+1,0,...mv)}
  /* one logical path through Space: orbits, orbit maths, the satellite, radio, navigation, then applications and the wider world */
  {const order=["What is an orbit?","Kepler's three laws","The six orbital elements","Eccentricity: how stretched an orbit is","The four types of orbit by eccentricity","Orbital mechanics math: vis-viva and delta-v","Hohmann transfer and delta-v","Hohmann transfers, step by step","Rockets and the rocket equation","Anatomy of a satellite","Attitude control (ADCS)","Radio links and frequency bands","Ground stations and Doppler","Link budgets: will your signal arrive?","GNSS constellations and accuracy","Relativity inside your phone","Navigation for robots and spacecraft","Earth observation and remote sensing","Space weather and radiation","Space debris and safety","The UAE in space"];
   const pick=order.map(t=>CONCEPTS.find(y=>y.en.title===t)).filter(Boolean);
   const rest=CONCEPTS.filter(y=>pick.indexOf(y)<0);
   CONCEPTS.length=0;pick.concat(rest).forEach(y=>CONCEPTS.push(y))}
  {const mp=CONCEPTS.findIndex(x=>/^Mini-project/.test(x.en.title));if(mp>=0)CONCEPTS.push(CONCEPTS.splice(mp,1)[0])}
  CONCEPTS.forEach(l=>{const k=window.KID3&&window.KID3[l.en.title];if(k&&!l.kid)l.kid=k});
}}catch(e){}
/* course order: tools and method first, applications last */
try{[["RSL",["What is remote sensing?","Sensors and platforms","The four resolutions","Bands and false-colour images","NDVI and other indices","Reading a satellite image","Getting real satellite data","What remote sensing is used for"]],["ASTL",["Mapping the night sky","Telescopes: how we see farther","The Sun, our star","The Moon and eclipses","The planets of the solar system","The lives of stars","Galaxies and the Milky Way","The expanding universe"]]].forEach(([n,o])=>{const A=(n==="RSL"&&typeof RSL!=="undefined")?RSL:(n==="ASTL"&&typeof ASTL!=="undefined")?ASTL:null;if(!A)return;const pk=o.map(t=>A.find(y=>y.en&&y.en.title===t)).filter(Boolean);const rest=A.filter(y=>pk.indexOf(y)<0);A.length=0;pk.concat(rest).forEach(y=>A.push(y))})}catch(e){}
try{if(typeof AILESS!=="undefined")ADV.ai.forEach(l=>AILESS.push(l))}catch(e){}
try{if(typeof CSL!=="undefined")ADV.cubesat.forEach(l=>CSL.push(l))}catch(e){}
try{if(typeof RVL!=="undefined")ADV.rover.forEach(l=>RVL.push(l))}catch(e){}
/* Robotics display order (ids/completion keys are the lesson titles, unchanged):
   safety + electronics theory first (panel order in hub.js), board setup before
   GPIO/button wiring, Arduino C++ before the advanced Python-hardware lesson,
   projects by their stated difficulty. Kids use the same lists. */
try{
  const reorder=(A,order)=>{if(!A)return;const pk=order.map(t=>A.find(y=>y.en&&y.en.title===t)).filter(Boolean);const rest=A.filter(y=>pk.indexOf(y)<0);A.length=0;pk.concat(rest).forEach(y=>A.push(y))};
  reorder(typeof ELEC!=="undefined"?ELEC:null,["Power and safety rules","Breadboard basics","Ohm's law and resistors","Digital vs analog signals","Buttons: pull-ups and debouncing","PWM: faking analog with a digital pin","Sensors: from voltage to real units","Motors and drivers","Talking to chips: UART, I2C and SPI"]);
  reorder(typeof LESSONS!=="undefined"?LESSONS:null,["Hello, Space! — your first program","Variables — naming things","Loops — do it again","Functions — your own commands","Raspberry Pi setup: first boot, libraries and the camera","GPIO — Python meets hardware","Button input — reading the world","Arduino in 15 minutes: setup(), loop() and pins","Python for hardware projects: files, imports and try/except","PID control: making motors behave","Interrupts and timers","Sensor fusion with a Kalman filter"]);
  reorder(typeof PROJECTS!=="undefined"?PROJECTS:null,["Night light with a light sensor","Pi temperature and humidity logger","Parking sensor with ultrasonic distance","Line-following robot","Pi camera motion alarm","Mini-project: obstacle-avoiding car","CanSat-style telemetry probe"]);
}catch(e){}
const ADV_KEYS={};Object.values(ADV).flat().forEach(l=>ADV_KEYS[l.en.title]=1);
/* university-level lessons that sit early in their track: label honestly */
["From signal to position: the pseudorange solution","Centimetre GNSS: differential, RTK and PPP","Orbit determination: tracking a satellite from the ground","GNSS + inertial fusion and the Kalman filter at work"].forEach(k=>ADV_KEYS[k]=1);

/* ---------- quiz: tag levels, add advanced questions ---------- */
if(typeof QUIZ!=="undefined"){
  /* quiz difficulty from the question's content, not its position in the list */
  const QH=/kalman|pseudorange|\bRTK\b|vis-viva|hohmann|link budget|gradient|convolution|eigen|lagrange|patched|observability|LQR|state feedback|stability margin|interrupts?\b|PID\b/i;
  const QM=/overfitting|precision|recall|regression|neural|pandas|numpy|opencv|PWM|UART|I2C|SPI|ohm|doppler|NDVI|resolutions?|vectors?|calculus|probability|statistics|torque|momentum|radiation|magnetosphere|van allen|geomagnetic|SLAM|odometry|thermal|propulsion|delta-v|eccentricity|inclination|apogee|perigee/i;
  ["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech"].forEach(a=>{(QUIZ[a]||[]).forEach(q=>{if(!q.l){const txt=(q.en&&q.en.q)||"";q.l=(a==="orbmech"||a==="ctrlest"||a==="satml"||QH.test(txt))?"a":QM.test(txt)?"i":"b"}})});

  const AQ={
  robotics:[
  {l:"a",en:{q:"Why keep interrupt service routines short?",o:["To avoid missing the next event","To save battery only","Shorter code compiles","No reason"]},ar:{q:"لماذا يجب أن تكون شيفرة المقاطعة (ISR) قصيرة؟",o:["لئلا نفوّت الحدث التالي","لنوفر البطارية فقط","الشيفرة القصيرة تُترجم أسرع","لا سبب"]},a:0},
  {l:"a",en:{q:"In a PID loop, what does the derivative term mainly do?",o:["Damps oscillation","Removes steady error","Speeds the clock","Filters noise"]},ar:{q:"في حلقة PID ، ماذا يفعل الجزء التفاضلي (D) أساسًا؟",o:["يهدّئ الاهتزاز","يزيل الخطأ الثابت","يسرّع الساعة","يرشّح الضوضاء"]},a:0},
  {l:"a",en:{q:"A Kalman filter weighs each measurement by…",o:["Its age","Its uncertainty","Its size","Its voltage"]},ar:{q:"يزن مرشح كالمان كل قراءة على أساس…",o:["عمرها","عدم يقينها","حجمها","فولتها"]},a:1}],
  space:[
  {l:"a",en:{q:"In the rocket equation, doubling delta-v…",o:["Doubles the fuel","Costs far more than double the fuel","Halves the fuel","Changes nothing"]},ar:{q:"في معادلة الصاروخ، مضاعفة دلتا-v…",o:["تضاعف الوقود","تكلف أكثر بكثير من ضعف الوقود","تنصّف الوقود","لا تغيّر شيئًا"]},a:1},
  {l:"a",en:{q:"By vis-viva, an elliptical orbit moves fastest at…",o:["Apogee","Perigee","Semi-major axis","Node"]},ar:{q:"حسب vis-viva ، يكون المدار الإهليلجي في أقصى سرعته عند…",o:["الأوج","الحضيض","نصف المحور الأكبر","العقدة"]},a:1},
  {l:"a",en:{q:"A Hohmann transfer between circular orbits needs…",o:["One burn","Two burns","Continuous thrust","No fuel"]},ar:{q:"انتقال هومان بين مدارين دائريين يحتاج…",o:["حرق واحد","حرقين","دفع مستمر","لا وقود"]},a:1}],
  ai:[
  {l:"a",en:{q:"Precision asks which question?",o:["Of everything real, what did I catch?","Of everything I flagged, how much was real?","How fast is training?","How big is the model?"]},ar:{q:"أي سؤال يطرحه الـ precision ؟",o:["من كل الحقيقي، كم التقطت؟","من كل ما وسمته، كم كان حقيقيًا؟","ما سرعة التدريب؟","ما حجم النموذج؟"]},a:1},
  {l:"a",en:{q:"A learning rate that is too large makes the loss…",o:["Converge faster always","Diverge or oscillate","Reach zero","Stay constant"]},ar:{q:"معدل التعلم الكبير جدًا يجعل الخسارة…",o:["تتقارب أسرع دائمًا","تتباعد أو تهتز","تصل إلى الصفر","تظل ثابتة"]},a:1},
  {l:"a",en:{q:"High recall means…",o:["Few false alarms","Few real cases missed","Perfect accuracy","Fast training"]},ar:{q:"recall عالي معناه…",o:["إنذارات كاذبة قليلة","حالات حقيقية مفوّتة قليلة","دقة مثالية","تدريب سريع"]},a:1}],
  cubesat:[
  {l:"a",en:{q:"Reaction wheels desaturate over time, so CubeSats…",o:["Replace them in orbit","Dump momentum through magnetorquers","Spin the payload","Turn off pointing"]},ar:{q:"تتشبع عجلات رد الفعل مع الوقت، فالكيوبسات…",o:["يغيّرها في المدار","يفرّغ العزم بواسطة الـ magnetorquers","يدير الحمولة","يوقف التوجيه"]},a:1},
  {l:"a",en:{q:"B-dot detumbling needs which measurement?",o:["Sun angle","Magnetic field change rate","Star positions","Temperature"]},ar:{q:"يحتاج إيقاف الدوران بـB-dot إلى أي قياس؟",o:["زاوية الشمس","معدل تغير المجال المغناطيسي","مواقع النجوم","الحرارة"]},a:1},
  {l:"a",en:{q:"Free-space path loss grows with…",o:["Distance only","Distance squared","The square root of distance","Nothing"]},ar:{q:"يكبر فقد المسار الحر مع…",o:["المسافة فقط","مربع المسافة","جذر المسافة","لا شيء"]},a:1}],
  rover:[
  {l:"a",en:{q:"Why fuse wheel odometry, IMU and visual odometry?",o:["Redundancy looks cool","Each drifts or fails alone; fusion corrects them","It saves power","NASA requires three sensors"]},ar:{q:"لماذا ندمج عدّاد العجلات والـ IMU والملاحة البصرية؟",o:["التكرار يبدو جيدًا","كل واحد ينحرف أو يفشل وحده؛ والدمج يصححها","يوفر طاقة","ناسا تشترط 3 حساسات"]},a:1},
  {l:"a",en:{q:"In a cost map, a steep rocky cell gets…",o:["A low cost","A high or forbidden cost","Deleted","A bonus"]},ar:{q:"في خريطة التكلفة، الخلية المائلة المليئة بالصخور تأخذ…",o:["تكلفة قليلة","تكلفة عالية أو ممنوعة","تُمسح","مكافأة"]},a:1},
  {l:"a",en:{q:"An RTG's main advantage over solar is…",o:["It is lighter","Steady power day and night, immune to dust","It is cheaper","It needs no shielding"]},ar:{q:"ميزة الـ RTG الأساسية عن الشمسي هي…",o:["أخف","طاقة ثابتة ليلًا ونهارًا ولا يؤثر فيها الغبار","أرخص","لا يحتاج إلى تدريع"]},a:1}]};
  Object.keys(AQ).forEach(a=>{if(QUIZ[a])AQ[a].forEach(q=>QUIZ[a].push(q))});
  /* Answer index lives on q.a. Some tracks (gnav and the adult tracks) wrote it inside en/ar, so normalise it first. */
  Object.keys(QUIZ).forEach(a=>{(QUIZ[a]||[]).forEach(q=>{if(q&&q.a===undefined&&q.en&&q.en.a!==undefined)q.a=q.en.a})});
  /* Deterministic option shuffle: many older questions list the right answer first. Rotates options by a fixed amount per question, EN and AR together, skipping options like "all of the above" that depend on position. */
  Object.keys(QUIZ).forEach(a=>{(QUIZ[a]||[]).forEach((q,i)=>{
    if(!q||q._sh||!q.en||!q.ar||!q.en.o||!q.ar.o||q.en.o.length!==q.ar.o.length)return;q._sh=1;
    const n=q.en.o.length;if(n<2||typeof q.a!=="number")return;
    if(q.en.o.concat(q.ar.o).some(x=>/all of the above|none of the above|both|كل ما سبق|جميع ما|كلاهما|الاثنان/i.test(x)))return;
    const r=(i*3+a.length)%n;if(!r)return;
    const rot=o=>o.map((_,k)=>o[(k-r+n)%n]);
    q.en.o=rot(q.en.o);q.ar.o=rot(q.ar.o);q.a=(q.a+r)%n;
  })});
}

/* ---------- level picking ---------- */
const TRACKS=["robotics","space","ai","cubesat","rover","rsense","astro","speng","uae","mphys","wx","sdata","gnav","satml","ctrlest","orbmech"];

const current=()=>{try{return localStorage.getItem("lab-level")||"all"}catch(e){return "all"}};
window.LEVELS={
  current,
  pool(a){
    const f=current();if(f==="all"||typeof QUIZ==="undefined"||!QUIZ[a])return QUIZ?QUIZ[a]:[];
    const m=QUIZ[a].filter(q=>(q.l||"b")===f);
    return m.length>=3?m:QUIZ[a];
  }
};
/* Difficulty from content, not position: lab tier + title keywords + body length,
   with explicit overrides where length/keywords would mislead (setup and safety
   lessons are long but beginner; project tags state their own difficulty).
   The completion key (English title) is language-proof, so Arabic/kid titles
   classify the same. */
const LAB_BASE={orbmech:"a",ctrlest:"a",satml:"a",gnav:"i",mphys:"i",sdata:"i"};
const LV_HARD=/kalman|\bEKF\b|\bLQR\b|state feedback|pole placement|poles, stability|frequency response|stability margins|observability|pseudorange|\bRTK\b|orbit determination|patched conics|lagrange|relative motion|rendezvous|perturbations|kepler's equation|convolution|U-Net|segmentation|tensors|gradient descent|vis-viva|link budget|hohmann|sensor fusion|\bPID\b|interrupts|visual odometry|cost maps|ADCS control loop/i;
const LV_MID=/neural network|overfitting|regression|k-NN|numpy|pandas|opencv|precision, recall|neuron|PWM|UART|motors and drivers|sensors: from voltage|buttons: pull-ups|vectors|calculus|rotation and torque|probability|matrices|bayes|NDVI|resolutions|false-colour|doppler|attitude|thermal|power: panels|power systems|orbits and lifetime|rocket equation|propulsion|relativity|navigation for robots|GNSS constellations|SLAM|odometry|autonomy|inertial navigation|star trackers|geotiff|rasterio|FITS|netCDF|TLEs|change detection|getting real satellite data|communications|designing a mission|magnetosphere|van allen|geomagnetic|mini-project|anomaly|bad sensor|orbital elements|eccentricity/i;
const LV_OVER={"Power and safety rules":"b","Raspberry Pi setup: first boot, libraries and the camera":"b","What is machine learning?":"b","Night light with a light sensor":"b","Pi temperature and humidity logger":"b","Parking sensor with ultrasonic distance":"b","Arduino in 15 minutes: setup(), loop() and pins":"i","Python for hardware projects: files, imports and try/except":"i","Line-following robot":"i","Pi camera motion alarm":"i","Mini-project: obstacle-avoiding car":"i","CanSat-style telemetry probe":"a"};
function levelOf(a,el){
  const done=el.querySelector(".l-done");
  const k=done&&done.dataset?done.dataset.k:"";
  if(ADV_KEYS[k])return "a";
  if(LV_OVER[k])return LV_OVER[k];
  if(LAB_BASE[a]==="a")return "a";
  if(LV_HARD.test(k))return "a";
  if(LV_MID.test(k))return "i";
  const body=el.querySelector(".l-body > p");
  const words=body?body.textContent.trim().split(/\s+/).length:0;
  if(LAB_BASE[a]==="i")return words>185?"a":"i";
  if(words>200)return "i";
  return "b";
}
function apply(){
  const f=current();
  TRACKS.forEach(a=>{
    const area=$("#area-"+a);if(!area)return;
    const ls=$$(".lesson",area);if(!ls.length)return;
    /* picker bar */
    let bar=$("#lvbar-"+a);
    if(!bar){
      const panel=area.querySelector(".lessons")&&area.querySelector(".lessons").closest(".panel");
      bar=document.createElement("div");bar.className="presets lv-bar";bar.id="lvbar-"+a;
      bar.innerHTML=`<span class="lv-lab">${t("lvPick")}</span>`+["all","b","i","a"].map(v=>`<button type="button" data-v="${v}">${t(v==="all"?"lvAll":"lv"+v.toUpperCase())}</button>`).join("")+`<span class="lv-note" style="flex-basis:100%;font-size:.85em;opacity:.75"></span>`;
      if(panel)panel.insertBefore(bar,panel.children[1]||null);else area.insertBefore(bar,area.firstChild);
      $$("button",bar).forEach(b=>b.addEventListener("click",()=>{
        try{localStorage.setItem("lab-level",b.dataset.v)}catch(e){}
        if(typeof QS!=="undefined")TRACKS.forEach(x=>{QS[x]=null});
        apply();if(typeof renderQuizzes==="function")renderQuizzes();
      }));
    }
    $(".lv-lab",bar).textContent=t("lvPick");
    const note=$(".lv-note",bar);if(note)note.textContent=t("lvNote");
    $$("button",bar).forEach(b=>{b.classList.toggle("on",b.dataset.v===f);b.textContent=t(b.dataset.v==="all"?"lvAll":"lv"+b.dataset.v.toUpperCase())});
    ls.forEach(el=>{
      const lv=levelOf(a,el);
      el.dataset.level=lv;
      const holder=el.querySelector(".l-tag");
      if(holder&&!el.querySelector(".lv"))holder.insertAdjacentHTML("afterend",` <em class="lv lv-${lv}">${t("lv"+lv.toUpperCase())}</em>`);
      const chip=el.querySelector(".lv");if(chip){chip.className="lv lv-"+lv;chip.textContent=t("lv"+lv.toUpperCase())}
      /* dim non-matching levels instead of hiding them, so the course sequence stays visible */
      el.style.display="";
      el.style.opacity=(f==="all"||lv===f)?"":"0.45";
    });
  });
}
EXT_RENDER.push(apply);
document.addEventListener("DOMContentLoaded",()=>setTimeout(apply,50));
})();
