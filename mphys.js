/* Space Math & Physics (adult area, id "mphys"): 10 lessons (incl. linear-algebra and Bayes primers for the advanced labs), the Launch and Fall lab, quiz. Adults only; Kids have their own lab (kphys.js). */
(function(){
"use strict";
Object.assign(STR.en,{areaMphys:"Space Math & Physics",areaDescMphys:"The maths and physics behind every mission",
mpLabTitle:"Try it: Launch and Fall",mpLabHint:"Launch from 300 km up. Set the speed and the direction, then watch gravity bend the path. The energy bars show kinetic energy trading with potential energy while the total stays put.",
mpSpeed:"Launch speed",mpAngle:"Angle above horizontal",mpGo:"Launch",mpReset:"Reset",
mpAlt:"Altitude",mpVel:"Speed",mpEn:"Total energy",mpCirc:"Circular speed here",mpEsc:"Escape speed here",
mpKE:"Kinetic",mpPE:"Potential",mpTot:"Total",
mpR0:"Falls back to Earth",mpR1:"Stays in orbit",mpR2:"Escapes Earth",
mpNote:"Per unit mass: kinetic energy is v squared over 2, potential energy is minus mu over r, with mu = 398,600 km³/s². Their sum is fixed by the launch. Below zero the path is bound; at zero or above it escapes. The path is a flat two-body model with no air drag and no Earth rotation.",
mpLessonsTitle:"Lessons",subLabM:"Lab"});
Object.assign(STR.ar,{areaMphys:"رياضيات وفيزياء الفضاء",areaDescMphys:"الرياضيات والفيزياء خلف كل مهمة",
mpLabTitle:"جرّب: أطلق واسقط",mpLabHint:"أطلق من ارتفاع 300 كم. اضبط السرعة والاتجاه ثم راقب الجاذبية وهي تحني المسار. تُظهر أعمدة الطاقة تبادل طاقة الحركة مع طاقة الوضع بينما يبقى المجموع ثابتًا.",
mpSpeed:"سرعة الإطلاق",mpAngle:"الزاوية فوق الأفق",mpGo:"أطلق",mpReset:"إعادة",
mpAlt:"الارتفاع",mpVel:"السرعة",mpEn:"الطاقة الكلية",mpCirc:"السرعة الدائرية هنا",mpEsc:"سرعة الإفلات هنا",
mpKE:"الحركية",mpPE:"الوضع",mpTot:"الكلية",
mpR0:"يسقط عائدًا إلى الأرض",mpR1:"يبقى في المدار",mpR2:"يفلت من الأرض",
mpNote:"لكل وحدة كتلة: طاقة الحركة تساوي مربع السرعة على 2، وطاقة الوضع تساوي سالب ميو على نصف القطر، حيث ميو = 398,600 كم³/ث². ومجموعهما تحدده لحظة الإطلاق. إذا كان المجموع أقل من الصفر فالمسار مقيَّد، وإذا كان صفرًا أو أكثر فالجسم يفلت. النموذج ثنائي الأجسام ومسطّح، بلا مقاومة هواء ولا دوران للأرض.",
mpLessonsTitle:"الدروس",subLabM:"المعمل"});

const MPL=[
{en:{title:"Vectors and coordinate frames",tag:"size, direction, and where you stand",body:"A vector has a size and a direction. Position, velocity, acceleration and force are all vectors, so you add them tip to tail or component by component. The dot product tells you how much one vector points along another: work is force dotted with displacement. The cross product gives a new vector at right angles to both: torque is r crossed with F. Engineers also choose a frame of axes. An inertial frame fixed to the stars suits orbit maths, an orbit frame follows the spacecraft around, and a body frame is bolted to the craft. A rotation matrix turns components from one frame to another, and every star tracker, GPS fix and thruster command depends on getting that conversion right.",cap:"The arrow does not change when you change frame, only its numbers do."},
 ar:{title:"المتجهات وأُطر الإحداثيات",tag:"المقدار والاتجاه وموقع المراقب",body:"للمتجه مقدار واتجاه. والموضع والسرعة والتسارع والقوة كلها متجهات، فنجمعها رأسًا بذيل أو مركّبةً بمركّبة. ويخبرنا الجداء النقطي بمقدار ما يتجه به متجه نحو آخر: الشغل هو القوة ضرب الإزاحة نقطيًا. أما الجداء الاتجاهي فيعطي متجهًا جديدًا عموديًا على الاثنين: العزم هو r اتجاهيًا مع F. ويختار المهندسون كذلك إطارًا للمحاور. الإطار العطالي المثبّت على النجوم يناسب حسابات المدار، وإطار المدار يتبع المركبة حول الأرض، وإطار الجسم مثبّت عليها. وتحوّل مصفوفة الدوران المركّبات من إطار إلى آخر، وكل متتبع نجوم وكل تحديد موقع GPS وكل أمر دافع يعتمد على صحة هذا التحويل.",cap:"السهم لا يتغير حين تغيّر الإطار، وإنما تتغير أرقامه فقط."}},
{en:{title:"Primer: matrices and eigenvalues",tag:"bridge to control, estimation and deep learning",body:"A matrix is a table of numbers that transforms a vector: rotate it, stretch it, or mix its components. Multiplying a matrix by a vector means each row of the matrix takes a dot product with the vector, so a 2x2 matrix turns (x, y) into a new pair. Worked example: A = [[2, 1], [1, 2]] sends (1, 0) to (2, 1) and (0, 1) to (1, 2): most directions both stretch and turn. But a few special directions only stretch, never turn. Those are eigenvectors, and the stretch factor is the eigenvalue. For this A, (1, 1) is an eigenvector with eigenvalue 3, because A times (1, 1) is (3, 3); and (1, -1) has eigenvalue 1. This one idea runs the advanced labs: a rotation matrix moves vectors between frames, the state matrix in Control & Estimation says how a spacecraft state evolves, its eigenvalues (poles) decide stability, a covariance matrix in the Kalman filter describes uncertainty in every direction, and a neural network layer in Deep Learning for Satellites is a matrix multiply plus a bend. Honest limit: this primer gives the intuition only. Full linear algebra (inverses, rank, solving linear systems, diagonalisation) is a university course and is not taught here; bring it from outside if an advanced lab starts to feel like symbol-pushing.",cap:"An eigenvector keeps its direction; its eigenvalue says how much it stretches."},
 ar:{title:"تمهيد: المصفوفات والقيم الذاتية",tag:"جسر إلى التحكم والتقدير والتعلم العميق",body:"المصفوفة (matrix) جدول أعداد يحوّل متجهًا: يديره أو يمدّه أو يخلط مركّباته. وضرب مصفوفة في متجه يعني أن كل صف في المصفوفة يأخذ جداءً نقطيًا مع المتجه، فالمصفوفة 2×2 تحوّل (x, y) إلى زوج جديد. مثال بالأرقام: المصفوفة A = [[2, 1], [1, 2]] ترسل (1, 0) إلى (2, 1) و(0, 1) إلى (1, 2)، فأغلب الاتجاهات تتمدد وتدور معًا. لكن اتجاهات خاصة قليلة تتمدد فقط ولا تدور أبدًا. هذه هي المتجهات الذاتية (eigenvectors)، وعامل التمدد هو القيمة الذاتية (eigenvalue). في هذه المصفوفة، (1, 1) متجه ذاتي قيمته الذاتية 3 لأن A ضرب (1, 1) يساوي (3, 3)، و(1, -1) قيمته الذاتية 1. وهذه الفكرة الواحدة تشغّل المعامل المتقدمة: مصفوفة الدوران تنقل المتجهات بين الأُطر، ومصفوفة الحالة في التحكم والتقدير تصف كيف تتطور حالة المركبة وقيمها الذاتية (الأقطاب) تقرر الاستقرار، ومصفوفة التغاير في مرشح كالمان تصف عدم اليقين في كل اتجاه، وطبقة الشبكة العصبية في التعلم العميق للأقمار ضرب مصفوفات ثم انحناءة. حدّ صريح: هذا التمهيد يعطي الحدس فقط. الجبر الخطي الكامل (المعكوسات والرتبة وحل الأنظمة الخطية والقطرنة) مقرر جامعي لا يُدرَّس هنا؛ أحضره من الخارج إذا بدأ معمل متقدم يبدو دفع رموز.",cap:"المتجه الذاتي يحافظ على اتجاهه، وقيمته الذاتية تقول كم يتمدد."},
 code:`# A matrix transforms a vector. Eigenvectors only stretch, never turn.
A = [[2, 1], [1, 2]]
def apply(A, v):
    return [A[0][0]*v[0] + A[0][1]*v[1],
            A[1][0]*v[0] + A[1][1]*v[1]]
print(apply(A, [1, 0]))    # [2, 1]  stretched and turned
print(apply(A, [1, 1]))    # [3, 3]  eigenvector, eigenvalue 3
print(apply(A, [1, -1]))   # [1, -1] eigenvector, eigenvalue 1`},
{en:{title:"Calculus intuition for motion",tag:"rates and totals",body:"Velocity is the rate of change of position, and acceleration is the rate of change of velocity: those rates are derivatives. Worked example: a car covers 20 m in 2 s, so its average speed is 20 / 2 = 10 m/s; if its speed rises from 10 to 16 m/s in 3 s, its acceleration is (16 - 10) / 3 = 2 m/s². Going the other way, adding up many tiny pieces is integration. Add acceleration over time and you get velocity; add thrust over time and you get delta-v. Computers do this in small steps. Update velocity with v = v + a dt, then position with x = x + v dt, and repeat. This is Euler's method, the seed of every orbit and flight simulator. Smaller steps give a better answer, and better schemes such as Verlet keep energy from drifting during long runs.",cap:"A derivative asks how fast, an integral asks how much in total."},
 ar:{title:"حدس التفاضل والتكامل للحركة",tag:"المعدلات والمجاميع",body:"السرعة هي معدل تغير الموضع، والتسارع هو معدل تغير السرعة، وهذه المعدلات هي المشتقات. مثال بالأرقام: سيارة تقطع 20 مترًا في ثانيتين، فسرعتها المتوسطة 20 ÷ 2 = 10 م/ث. وإذا زادت سرعتها من 10 إلى 16 م/ث في 3 ثوانٍ فتسارعها (16 − 10) ÷ 3 = 2 م/ث². وفي الاتجاه المعاكس يكون جمع قطع صغيرة كثيرة هو التكامل. فإذا جمعت التسارع عبر الزمن حصلت على السرعة، وإذا جمعت الدفع عبر الزمن حصلت على دلتا-في. وتفعل الحواسيب ذلك بخطوات صغيرة: تحدّث السرعة بالعلاقة v = v + a dt ثم الموضع بالعلاقة x = x + v dt وتكرر. هذه طريقة أويلر، وهي بذرة كل محاكي للمدارات والطيران. وكلما صغرت الخطوة تحسنت النتيجة، وتمنع طرق أفضل مثل فيرليه انجراف الطاقة في التشغيلات الطويلة.",cap:"المشتقة تسأل: بأي سرعة؟ والتكامل يسأل: كم المجموع؟"}},
{en:{title:"Newton's laws and gravity",tag:"force, mass, and the pull of Earth",body:"Newton's first law says a body keeps its velocity unless a force acts. The second says force equals mass times acceleration. The third says every force has an equal and opposite partner. Gravity pulls with a force of G M m over r squared, so it weakens with the square of distance. At 400 km up, where the International Space Station flies, gravity is still about 89 percent of its value at the surface. Astronauts float because they and the station are in free fall together, not because gravity is gone. Balance gravity against the speed needed to keep missing the ground and you get the circular orbit speed, the square root of mu over r, about 7.7 km/s there, for a period near 92 minutes. Kepler's laws and the orbit types are in Orbits & Space.",cap:"Orbiting is falling sideways fast enough to keep missing the ground."},
 ar:{title:"قوانين نيوتن والجاذبية",tag:"القوة والكتلة وجذب الأرض",body:"ينص قانون نيوتن الأول على أن الجسم يحافظ على سرعته ما لم تؤثر فيه قوة. وينص الثاني على أن القوة تساوي الكتلة ضرب التسارع. وينص الثالث على أن لكل قوة شريكة مساوية لها ومعاكسة. وتجذب الجاذبية بقوة G M m على r تربيع، فتضعف بتربيع المسافة. وعلى ارتفاع 400 كم حيث تحلّق محطة الفضاء الدولية تظل الجاذبية نحو 89 بالمئة من قيمتها على السطح. ويطفو رواد الفضاء لأنهم والمحطة في سقوط حر معًا، لا لأن الجاذبية اختفت. وإذا وازنت الجاذبية مع السرعة اللازمة لتظل تخطئ الأرض حصلت على سرعة المدار الدائري، وهي الجذر التربيعي لـ ميو على r، أي نحو 7.7 كم/ث هناك، بزمن دوري قرب 92 دقيقة. أما قوانين كبلر وأنواع المدارات ففي قسم المدارات والفضاء.",cap:"الدوران حول الأرض سقوط جانبي سريع يكفي لتظل تخطئ الأرض."}},
{en:{title:"Energy and momentum",tag:"two things that stay constant",body:"Kinetic energy is one half m v squared, and gravitational potential energy is minus G M m over r, which is negative because you must add energy to leave. With no thrust, the total of the two is constant, so a craft speeds up as it falls and slows as it climbs. If the total is below zero the orbit is bound; at zero you just escape, which takes about 11.2 km/s from the surface. Momentum, mass times velocity, is also conserved. A rocket gains momentum by throwing mass the other way, and a gravity assist swaps momentum with a planet, which is so heavy that it barely notices. This is the idea behind the vis-viva equation, derived in the Orbits & Space lessons.",cap:"Without thrust, energy only changes form; it is never lost or made."},
 ar:{title:"الطاقة والزخم",tag:"كميتان تبقيان ثابتتين",body:"طاقة الحركة تساوي نصف m v تربيع، وطاقة الوضع الجذبية تساوي سالب G M m على r، وهي سالبة لأنك يجب أن تضيف طاقة لتغادر. وبلا دفع يبقى مجموعهما ثابتًا، فتتسارع المركبة وهي تسقط وتتباطأ وهي تصعد. وإذا كان المجموع أقل من الصفر كان المدار مقيَّدًا، وعند الصفر تفلت بالكاد، وهذا يحتاج نحو 11.2 كم/ث من السطح. والزخم، أي الكتلة ضرب السرعة، محفوظ أيضًا. يكتسب الصاروخ زخمًا بقذف الكتلة في الاتجاه المعاكس، وتتبادل مناورة المساعدة الجذبية الزخم مع كوكب ثقيل جدًا بحيث لا يكاد يشعر به. وهذه هي الفكرة وراء معادلة فيس-فيفا المشتقة في دروس المدارات والفضاء.",cap:"بلا دفع تغيّر الطاقة شكلها فقط، فلا تضيع ولا تُصنع."}},
{en:{title:"Rotation and torque",tag:"turning without a push from outside",body:"Rotation has its own versions of mass, force and momentum. Worked example: a 20 N push at 0.5 m from the pivot gives a torque of 20 x 0.5 = 10 N·m; a 2 kg point mass at 0.5 m has moment of inertia 2 x 0.5² = 0.5 kg·m², so the angular acceleration is 10 / 0.5 = 20 rad/s². Moment of inertia I is the sum of m r squared, so mass far from the axis is hard to turn. Torque is r crossed with F, and torque equals I times angular acceleration. Angular momentum L equals I times omega, and it stays constant unless an outside torque acts. That is why a spacecraft can turn itself: spin a reaction wheel one way and the body turns the other, trading angular momentum without any propellant. A spinning craft also resists tipping, like a top. Explorer 1 in 1958 showed the catch: energy loss in its flexible antennas moved its spin from the long axis to the flat one, so it ended up tumbling.",cap:"Spin one way inside, and the whole craft turns the other way."},
 ar:{title:"الدوران والعزم",tag:"أن تدور دون دفعة من الخارج",body:"للدوران نسخه الخاصة من الكتلة والقوة والزخم. مثال بالأرقام: دفعة 20 نيوتن على بعد 0.5 م من المحور تعطي عزمًا 20 × 0.5 = 10 نيوتن·م. وكتلة نقطية 2 كغ على بعد 0.5 م عزم قصورها 2 × 0.5² = 0.5 كغ·م²، فالتسارع الزاوي = 10 ÷ 0.5 = 20 راد/ث². عزم القصور I هو مجموع m r تربيع، فالكتلة البعيدة عن المحور يصعب إدارتها. والعزم هو r اتجاهيًا مع F، وهو يساوي I ضرب التسارع الزاوي. والزخم الزاوي L يساوي I ضرب أوميغا، ويبقى ثابتًا ما لم يؤثر عزم خارجي. ولهذا تستطيع المركبة أن تدير نفسها: تدير عجلة رد الفعل في اتجاه فيدور الجسم في الاتجاه المعاكس، فيتبادلان الزخم الزاوي بلا وقود. والمركبة الدوارة تقاوم الانقلاب كالنحلة. وأظهر إكسبلورر 1 عام 1958 المشكلة: فقد أدى ضياع الطاقة في هوائياته المرنة إلى انتقال دورانه من المحور الطويل إلى المحور المسطح، فانتهى متقلبًا.",cap:"أدِر شيئًا في الداخل باتجاه، فتدور المركبة كلها بالاتجاه الآخر."}},
{en:{title:"Waves and light",tag:"frequency, wavelength, and the Doppler shift",body:"A wave obeys c equals frequency times wavelength, and light and radio waves travel at c, 299,792,458 m/s, in vacuum. A moving source shifts the frequency by about v over c. A satellite in low orbit moves at roughly 7.5 km/s, so a 437 MHz signal swings by about 10 kHz as it passes, and a ground radio has to follow it. Waves also spread out when they pass an opening, which limits the sharpness of any telescope: the smallest angle it can separate is about 1.22 times the wavelength over the aperture. For the 2.4 m Hubble at visible light that is about 0.05 arcseconds. Spectra, the colours split by wavelength, reveal what a star is made of and how fast it moves.",cap:"A bigger mirror sees finer detail; a shorter wavelength does too."},
 ar:{title:"الأمواج والضوء",tag:"التردد والطول الموجي وانزياح دوبلر",body:"تخضع الموجة للعلاقة c تساوي التردد ضرب الطول الموجي، ويسير الضوء والموجات الراديوية بالسرعة c أي 299,792,458 م/ث في الفراغ. ويزيح المصدر المتحرك التردد بنحو v على c. ويتحرك قمر في مدار منخفض بنحو 7.5 كم/ث، فتتأرجح إشارة بتردد 437 ميغاهرتز بنحو 10 كيلوهرتز أثناء مروره، وعلى الراديو الأرضي أن يتتبعها. وتنتشر الأمواج أيضًا عند مرورها في فتحة، وهذا يحدّ من حدّة أي تلسكوب: أصغر زاوية يفرّق بينها نحو 1.22 ضرب الطول الموجي على فتحة المرآة. وللتلسكوب هابل بقطر 2.4 م في الضوء المرئي تبلغ نحو 0.05 ثانية قوسية. وتكشف الأطياف، أي الألوان المفرّقة بحسب الطول الموجي، مما يتكون النجم وبأي سرعة يتحرك.",cap:"المرآة الأكبر ترى تفاصيل أدق، والطول الموجي الأقصر كذلك."}},
{en:{title:"Heat and radiation",tag:"how a spacecraft finds its temperature",body:"In vacuum there is no air to carry heat away, so a spacecraft trades heat with its surroundings by radiation. A surface at temperature T radiates epsilon times sigma times T to the fourth power per square metre, with sigma equal to 5.67 times ten to the minus eight. Sunlight near Earth delivers about 1,361 W/m². Set the power absorbed equal to the power radiated and you find the equilibrium temperature. A bare black sphere comes out near 278 K, about 5 degrees Celsius. Change the ratio of how much sunlight a surface absorbs to how well it radiates, and the temperature moves a lot: that is why spacecraft are wrapped in white paint, gold foil or shiny blankets. The design side of this is in Space Engineering, Thermal control.",cap:"Doubling the temperature makes a surface radiate sixteen times more."},
 ar:{title:"الحرارة والإشعاع",tag:"كيف تجد المركبة درجة حرارتها",body:"في الفراغ لا يوجد هواء يحمل الحرارة بعيدًا، فتتبادل المركبة الحرارة مع محيطها بالإشعاع. يشع سطح درجة حرارته T بمقدار الانبعاثية ضرب سيغما ضرب T أس أربعة لكل متر مربع، حيث سيغما تساوي 5.67 ضرب عشرة أس سالب ثمانية. ويوفر ضوء الشمس قرب الأرض نحو 1,361 واط/م². وإذا ساويت القدرة الممتصة بالقدرة المشعّة وجدت درجة حرارة الاتزان. وتخرج الكرة السوداء العارية قرب 278 كلفن، أي نحو 5 درجات مئوية. وإذا غيّرت النسبة بين ما يمتصه السطح من ضوء الشمس وجودة إشعاعه تحركت الحرارة كثيرًا، ولهذا تُلفّ المركبات بدهان أبيض أو رقائق ذهبية أو أغطية لامعة. أما جانب التصميم فهو في هندسة الفضاء، التحكم الحراري.",cap:"مضاعفة درجة الحرارة تجعل السطح يشع ستة عشر ضعفًا."}},
{en:{title:"Probability, statistics and error",tag:"every measurement is a little wrong",body:"No sensor is exact. Repeat a measurement and you get a spread of values, summarised by a mean and a standard deviation sigma. For many random errors the normal curve applies: about 68 percent of values fall within one sigma, 95 percent within two and 99.7 percent within three. Independent errors add in quadrature, as the square root of the sum of their squares. Averaging N readings cuts random error by the square root of N, but it cannot remove a bias that is the same every time. This is why a phone GPS is typically good to about 5 metres under open sky and not to the centimetre. Combining several noisy sensors by their uncertainties is the idea behind the Kalman filter, covered in the Robotics lessons.",cap:"Report a number with its uncertainty, or it is only half an answer."},
 ar:{title:"الاحتمال والإحصاء والخطأ",tag:"كل قياس فيه شيء من الخطأ",body:"لا يوجد حساس دقيق تمامًا. كرّر القياس تحصل على مجموعة قيم متفرقة، تُلخَّص بمتوسط وانحراف معياري سيغما. وفي كثير من الأخطاء العشوائية ينطبق المنحنى الطبيعي: نحو 68 بالمئة من القيم ضمن سيغما واحدة، و95 بالمئة ضمن اثنتين، و99.7 بالمئة ضمن ثلاث. وتُجمع الأخطاء المستقلة تربيعيًا، أي بالجذر التربيعي لمجموع مربعاتها. ويقلّل متوسط N قراءة الخطأ العشوائي بمقدار الجذر التربيعي لـ N، لكنه لا يزيل انحيازًا يتكرر بالمقدار نفسه. ولهذا يكون GPS الهاتف جيدًا عادة لنحو 5 أمتار تحت سماء مفتوحة، لا إلى السنتيمتر. ودمج حساسات كثيرة مشوشة بحسب عدم يقينها هو فكرة مرشح كالمان في دروس الروبوتات.",cap:"اذكر الرقم مع عدم يقينه، وإلا فهو نصف جواب."}},
{en:{title:"Primer: probability and Bayes' rule",tag:"bridge to estimation and machine learning",body:"Probability is a number from 0 to 1 for how often something happens in the long run. The conditional probability P(A|B) reads: the probability of A given that B already happened. Bayes' rule flips the condition: P(A|B) = P(B|A) x P(A) / P(B). Worked example: 1 percent of satellite sensors are faulty, a test catches 90 percent of faults, but it also false-alarms on 5 percent of healthy sensors. Your sensor just alarmed: is it faulty? P(faulty|alarm) = 0.90 x 0.01 / (0.90 x 0.01 + 0.05 x 0.99) = 0.009 / 0.0585, about 15 percent. The rare base rate wins: most alarms are false. Two more tools: the expectation is the long-run average, and the variance (sigma squared) measures spread around it; independent errors add their variances, which the Probability and error lesson uses. The Gaussian (normal) curve is the default shape for measurement noise. This is the engine under the advanced labs: the Kalman filter is Bayes' rule repeated every step (predict, then update with the measurement), and a classifier in Deep Learning for Satellites estimates P(class|image). Honest limit: this primer covers intuition and one formula. Full probability (distributions, joint and marginal densities, maximum likelihood) is external university material, not taught here.",cap:"A rare fault plus a noisy test means most alarms are false. Base rates matter."},
 ar:{title:"تمهيد: الاحتمالات وقاعدة بايز",tag:"جسر إلى التقدير وتعلم الآلة",body:"الاحتمال (probability) رقم من 0 إلى 1 يعبّر عن مدى تكرار حدث على المدى الطويل. والاحتمال الشرطي P(A|B) يُقرأ: احتمال A بشرط أن B حدث فعلًا. وقاعدة بايز (Bayes' rule) تقلب الشرط: P(A|B) = P(B|A) × P(A) ÷ P(B). مثال بالأرقام: 1 بالمئة من حساسات الأقمار معيبة، واختبار يكشف 90 بالمئة من الأعطال لكنه ينذر خطأً في 5 بالمئة من الحساسات السليمة. حساسك أنذر للتو: هل هو معيب؟ P(معيب|إنذار) = 0.90 × 0.01 ÷ (0.90 × 0.01 + 0.05 × 0.99) = 0.009 ÷ 0.0585، أي نحو 15 بالمئة. المعدل الأساسي النادر يفوز: أغلب الإنذارات كاذبة. أداتان أخريان: التوقع (expectation) هو المتوسط على المدى الطويل، والتباين (variance) أي سيغما تربيع يقيس الانتشار حوله؛ والأخطاء المستقلة تجمع تبايناتها كما في درس الاحتمال والخطأ. والمنحنى الغاوسي (Gaussian) هو الشكل الافتراضي لضجيج القياس. هذا هو المحرك تحت المعامل المتقدمة: مرشح كالمان هو قاعدة بايز مكررة كل خطوة (تنبؤ ثم تحديث بالقياس)، والمصنّف في التعلم العميق للأقمار يقدّر P(الفئة|الصورة). حدّ صريح: هذا التمهيد يغطي الحدس ومعادلة واحدة. الاحتمالات الكاملة (التوزيعات والكثافات المشتركة والهامشية والإمكان الأقصى) مادة جامعية خارجية لا تُدرَّس هنا.",cap:"عطل نادر واختبار مشوش يعني أن أغلب الإنذارات كاذبة. المعدلات الأساسية مهمة."},
 code:`# Bayes' rule: a rare fault, a noisy alarm
p_fault = 0.01          # 1% of sensors are faulty (the base rate)
p_alarm_fault = 0.90    # the test catches 90% of faults
p_alarm_ok = 0.05       # but false-alarms on 5% of healthy sensors
p_alarm = p_alarm_fault * p_fault + p_alarm_ok * (1 - p_fault)
print(round(p_alarm_fault * p_fault / p_alarm, 3))   # 0.154, about 15%`}

];
window.MPL=MPL;

const MPQ=[
{en:{q:"A vector differs from a plain number because it also has…",o:["a direction","a unit","a sign only","a colour"],a:0},
 ar:{q:"يختلف المتجه عن العدد العادي لأن له أيضًا…",o:["اتجاهًا","وحدة","إشارة فقط","لونًا"],a:0}},
{en:{q:"Integrating thrust over time gives…",o:["delta-v (change of speed, per unit mass)","the orbit's colour","temperature","wavelength"],a:0},
 ar:{q:"تكامل الدفع عبر الزمن يعطي…",o:["دلتا-في (تغير السرعة لكل وحدة كتلة)","لون المدار","درجة الحرارة","الطول الموجي"],a:0}},
{en:{q:"Astronauts float inside the ISS mainly because…",o:["they and the station are in free fall together","there is no gravity at 400 km","the station spins very fast","the air pushes them up"],a:0},
 ar:{q:"يطفو رواد الفضاء داخل المحطة أساسًا لأن…",o:["هم والمحطة في سقوط حر معًا","لا توجد جاذبية على 400 كم","المحطة تدور بسرعة كبيرة","الهواء يدفعهم للأعلى"],a:0}},
{en:{q:"If you double the distance from Earth's centre, gravity becomes…",o:["one quarter","one half","double","the same"],a:0},
 ar:{q:"إذا ضاعفت المسافة عن مركز الأرض فإن الجاذبية تصبح…",o:["ربعًا","نصفًا","ضعفين","كما هي"],a:0}},
{en:{q:"With no thrust and no drag, a falling spacecraft's kinetic energy rises because…",o:["potential energy is turning into kinetic energy","the engine restarts","mass increases","gravity switches off"],a:0},
 ar:{q:"بلا دفع ولا مقاومة، تزداد طاقة حركة مركبة تسقط لأن…",o:["طاقة الوضع تتحول إلى طاقة حركة","المحرك يعمل من جديد","الكتلة تزداد","الجاذبية تنطفئ"],a:0}},
{en:{q:"A total orbital energy of zero or more means the path…",o:["escapes Earth","is a circle","falls straight down","never moves"],a:0},
 ar:{q:"إذا كانت الطاقة المدارية الكلية صفرًا أو أكثر فإن المسار…",o:["يفلت من الأرض","دائرة","يسقط رأسيًا","لا يتحرك أبدًا"],a:0}},
{en:{q:"Angular momentum L equals…",o:["moment of inertia times angular velocity","mass times height","force times time only","speed squared"],a:0},
 ar:{q:"الزخم الزاوي L يساوي…",o:["عزم القصور ضرب السرعة الزاوية","الكتلة ضرب الارتفاع","القوة ضرب الزمن فقط","مربع السرعة"],a:0}},
{en:{q:"A reaction wheel turns a spacecraft by…",o:["trading angular momentum with the body","burning fuel","pushing on the air","using Earth's gravity only"],a:0},
 ar:{q:"تدير عجلة رد الفعل المركبة عن طريق…",o:["تبادل الزخم الزاوي مع الجسم","حرق الوقود","الدفع على الهواء","جاذبية الأرض وحدها"],a:0}},
{en:{q:"For any wave, speed equals…",o:["frequency times wavelength","frequency plus wavelength","mass times charge","amplitude squared"],a:0},
 ar:{q:"سرعة أي موجة تساوي…",o:["التردد ضرب الطول الموجي","التردد زائد الطول الموجي","الكتلة ضرب الشحنة","مربع السعة"],a:0}},
{en:{q:"In vacuum, a spacecraft loses heat mainly by…",o:["radiation","convection","wind","evaporation of air"],a:0},
 ar:{q:"في الفراغ تفقد المركبة الحرارة أساسًا بـ…",o:["الإشعاع","الحمل","الرياح","تبخر الهواء"],a:0}},
{en:{q:"If a surface's absolute temperature doubles, the power it radiates per square metre becomes…",o:["16 times","2 times","4 times","8 times"],a:0},
 ar:{q:"إذا تضاعفت درجة الحرارة المطلقة لسطح فإن القدرة التي يشعها لكل متر مربع تصبح…",o:["16 ضعفًا","ضعفين","4 أضعاف","8 أضعاف"],a:0}},
{en:{q:"Averaging many readings reduces…",o:["random error, not a constant bias","every kind of error","only the bias","nothing"],a:0},
 ar:{q:"يقلّل متوسط قراءات كثيرة…",o:["الخطأ العشوائي لا الانحياز الثابت","كل أنواع الخطأ","الانحياز فقط","لا شيء"],a:0}}
];
if(typeof QUIZ!=="undefined")QUIZ.mphys=MPQ;

const SRC={
"Vectors and coordinate frames":[["OpenStax University Physics Vol. 1: vectors","https://openstax.org/books/university-physics-volume-1/pages/2-introduction"],["Khan Academy: vectors and spaces","https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces"]],
"Calculus intuition for motion":[["OpenStax Calculus Vol. 1","https://openstax.org/books/calculus-volume-1/pages/1-introduction"],["3Blue1Brown: Essence of calculus","https://www.3blue1brown.com/topics/calculus"]],
"Newton's laws and gravity":[["NASA Glenn: Newton's laws of motion","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/"],["NASA: Basics of Space Flight","https://science.nasa.gov/learn/basics-of-space-flight/"]],
"Energy and momentum":[["OpenStax University Physics Vol. 1: gravitational potential energy and total energy","https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy"],["Rocket & Space Technology: orbital mechanics","http://www.braeunig.us/space/orbmech.htm"]],
"Rotation and torque":[["OpenStax University Physics Vol. 1: fixed-axis rotation","https://openstax.org/books/university-physics-volume-1/pages/10-introduction"],["NASA: Explorer 1","https://www.nasa.gov/mission/explorer-1/"]],
"Waves and light":[["NASA Science: the electromagnetic spectrum","https://science.nasa.gov/ems/"],["OpenStax University Physics Vol. 3: waves and optics","https://openstax.org/books/university-physics-volume-3/pages/1-introduction"]],
"Heat and radiation":[["OpenStax University Physics Vol. 2: heat transfer methods","https://openstax.org/books/university-physics-volume-2/pages/1-6-mechanisms-of-heat-transfer"],["NASA SmallSat Institute: thermal control","https://www.nasa.gov/smallsat-institute/sst-soa/thermal-control/"]],
"Primer: matrices and eigenvalues":[["3Blue1Brown: Essence of linear algebra","https://www.3blue1brown.com/topics/linear-algebra"],["MIT OCW 18.06 Linear Algebra","https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"]],
"Primer: probability and Bayes' rule":[["Khan Academy: Bayes' theorem","https://www.khanacademy.org/math/statistics-probability/probability-library/bayes-theorem"]],
"Probability, statistics and error":[["NIST/SEMATECH e-Handbook of Statistical Methods","https://www.itl.nist.gov/div898/handbook/"],["GPS.gov: GPS accuracy (smartphones about 4.9 m, open sky)","https://www.gps.gov/gps-accuracy"]]
};
if(typeof LESSON_SOURCES!=="undefined")Object.assign(LESSON_SOURCES,SRC);

/* ---------- Launch and Fall lab ---------- */
const MU=398600.4418,RE=6371,ALT=300,R0=RE+ALT;
const S={v:7.7,a:0,path:null,k:0,timer:null};
function simulate(v0,angDeg){
  const a=angDeg*Math.PI/180;
  let x=0,y=R0,vx=v0*Math.cos(a),vy=v0*Math.sin(a);
  const E=v0*v0/2-MU/R0,pts=[{x,y,vx,vy,t:0}];
  const T=E<0?2*Math.PI*Math.sqrt(Math.pow(-MU/(2*E),3)/MU):0;
  const tmax=E<0?Math.min(3*T,40000):12000,dt=4;
  let r=R0,ar=-MU/(r*r*r),ax=ar*x,ay=ar*y,res=1,minr=R0;
  for(let t=dt;t<=tmax;t+=dt){
    x+=vx*dt+0.5*ax*dt*dt;y+=vy*dt+0.5*ay*dt*dt;
    r=Math.hypot(x,y);
    const k=-MU/(r*r*r),nax=k*x,nay=k*y;
    vx+=0.5*(ax+nax)*dt;vy+=0.5*(ay+nay)*dt;ax=nax;ay=nay;
    pts.push({x,y,vx,vy,t});
    if(r<minr)minr=r;
    if(r<=RE){res=0;break}
    if(r>14*RE)break;
  }
  if(res&&E>=0)res=2;
  return {pts,res,E};
}
function drawLab(){
  const cv=document.getElementById("mpCv");if(!cv)return;
  const W=640,H=400,g=fitCanvas(cv,W,H),P=S.path,pts=P.pts;
  let ext=R0*1.25;for(const p of pts){const m=Math.max(Math.abs(p.x),Math.abs(p.y));if(m>ext)ext=m}
  ext=Math.min(ext*1.1,9*RE);
  const sc=Math.min(W,H)/2/ext,cx=W/2,cy=H/2;
  const X=x=>cx+x*sc,Y=y=>cy-y*sc;
  g.fillStyle="#050a1e";g.fillRect(0,0,W,H);
  for(let i=0;i<60;i++){g.fillStyle="rgba(255,255,255,"+(0.25+((i*37)%10)/20)+")";g.fillRect((i*97)%W,(i*53)%H,1.4,1.4)}
  g.fillStyle="#1c4d8f";g.beginPath();g.arc(cx,cy,RE*sc,0,7);g.fill();
  g.fillStyle="#3f9e5f";g.beginPath();g.arc(cx-RE*sc*0.25,cy-RE*sc*0.3,RE*sc*0.22,0,7);g.fill();
  g.beginPath();g.arc(cx+RE*sc*0.35,cy+RE*sc*0.2,RE*sc*0.15,0,7);g.fill();
  g.strokeStyle="rgba(86,228,255,.25)";g.lineWidth=1.5;g.beginPath();pts.forEach((p,i)=>{i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y))});g.stroke();
  const k=Math.min(S.k,pts.length-1),c=pts[k];
  g.strokeStyle="#5cf2a0";g.lineWidth=2.5;g.beginPath();for(let i=0;i<=k;i++){const p=pts[i];i?g.lineTo(X(p.x),Y(p.y)):g.moveTo(X(p.x),Y(p.y))}g.stroke();
  g.fillStyle="#ffd479";g.beginPath();g.arc(X(c.x),Y(c.y),5,0,7);g.fill();
  const r=Math.hypot(c.x,c.y),sp=Math.hypot(c.vx,c.vy);
  const arrow=(dx,dy,col)=>{const px=X(c.x),py=Y(c.y),ex=px+dx,ey=py+dy;g.strokeStyle=col;g.fillStyle=col;g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(ex,ey);g.stroke();const an=Math.atan2(ey-py,ex-px);g.beginPath();g.moveTo(ex,ey);g.lineTo(ex-8*Math.cos(an-.4),ey-8*Math.sin(an-.4));g.lineTo(ex-8*Math.cos(an+.4),ey-8*Math.sin(an+.4));g.closePath();g.fill()};
  if(sp>0)arrow(c.vx/sp*34,-c.vy/sp*34,"#ffd479");
  arrow(-c.x/r*26,c.y/r*26,"#ff9d5c");
  /* energy bars (km2/s2 per unit mass), scale +-72 */
  const ke=sp*sp/2,pe=-MU/r,tot=ke+pe,bx=W-170,bw=150,mid=bx+bw/2,sc2=bw/2/72;
  g.fillStyle="rgba(5,10,30,.75)";g.fillRect(bx-10,10,bw+20,92);
  g.strokeStyle="#4a5a8a";g.beginPath();g.moveTo(mid,14);g.lineTo(mid,98);g.stroke();
  const bar=(row,val,col,lab)=>{const y=18+row*28;g.fillStyle=col;const w=Math.max(-bw/2,Math.min(bw/2,val*sc2));g.fillRect(w>=0?mid:mid+w,y,Math.abs(w),12);g.fillStyle="#cfe";g.font="11px system-ui,sans-serif";g.textAlign="left";g.fillText(lab,bx-6,y+23)};
  bar(0,ke,"#5cf2a0",t("mpKE"));bar(1,pe,"#ff9d5c",t("mpPE"));bar(2,tot,"#56e4ff",t("mpTot"));
  const rd=document.getElementById("mpRead");
  const alt=Math.max(0,r-RE);
  const row=(a,b)=>`<div><i>${a}</i><b>${b}</b></div>`;
  rd.innerHTML=row(t("mpAlt"),Math.round(alt).toLocaleString()+" km")+row(t("mpVel"),sp.toFixed(2)+" km/s")+row(t("mpCirc"),Math.sqrt(MU/r).toFixed(2)+" km/s")+row(t("mpEsc"),Math.sqrt(2*MU/r).toFixed(2)+" km/s")+row(t("mpEn"),(S.path.E).toFixed(1)+" km²/s²");
  const done=k>=pts.length-1,v=document.getElementById("mpVerdict");
  v.textContent=done?t("mpR"+P.res):"";v.className="mp-verdict r"+P.res;
}
function setup(){
  S.path=simulate(S.v,S.a);S.k=0;stop();drawLab();
}
function stop(){if(S.timer){clearInterval(S.timer);S.timer=null}}
function play(){
  stop();S.path=simulate(S.v,S.a);S.k=0;
  const n=S.path.pts.length,step=Math.max(1,Math.round(n/260));
  S.timer=setInterval(()=>{
    if(!document.getElementById("mpCv")){stop();return}
    S.k=Math.min(S.k+step,n-1);drawLab();if(S.k>=n-1)stop();
  },33);
}
function renderMphys(){
  const root=document.getElementById("mphysRoot");if(!root)return;
  stop();
  root.innerHTML=`
  <section class="panel" id="mpLab">
    <h2>${t("mpLabTitle")}</h2><p class="hint">${t("mpLabHint")}</p>
    <div class="sliders">
      <label><span><b>${t("mpSpeed")}</b> <output id="mpVOut"></output></span><input type="range" id="mpV" min="0" max="12" step="0.05" value="${S.v}"></label>
      <label><span><b>${t("mpAngle")}</b> <output id="mpAOut"></output></span><input type="range" id="mpA" min="0" max="80" step="1" value="${S.a}"></label>
    </div>
    <canvas id="mpCv" style="width:100%;max-width:640px;aspect-ratio:8/5;display:block;margin:8px auto;border-radius:12px" role="img" aria-label="${t("mpLabTitle")}"></canvas>
    <div class="mp-verdict" id="mpVerdict" aria-live="polite"></div>
    <div class="readouts" id="mpRead"></div>
    <div style="display:flex;gap:8px;justify-content:center;margin:8px 0"><button type="button" class="primary" id="mpGo">${t("mpGo")}</button><button type="button" id="mpReset">${t("mpReset")}</button></div>
    <p class="note">${t("mpNote")}</p>
  </section>
  <section class="panel"><h2>${t("mpLessonsTitle")}</h2><div class="lessons" id="mpLessons"></div></section>
  <section class="panel quiz-panel" id="quiz-mphys"><h2 data-i18n="quizTitle"></h2><p class="hint" data-i18n="quizHint"></p><div class="quiz" data-area="mphys"></div></section>`;
  mountAcc(document.getElementById("mpLessons"),MPL,-1);
  const iv=document.getElementById("mpV"),ia=document.getElementById("mpA");
  const lab=()=>{document.getElementById("mpVOut").textContent=S.v.toFixed(2)+" km/s";document.getElementById("mpAOut").textContent=S.a+"°"};
  lab();
  iv.addEventListener("input",()=>{S.v=+iv.value;lab();setup()});
  ia.addEventListener("input",()=>{S.a=+ia.value;lab();setup()});
  document.getElementById("mpGo").addEventListener("click",play);
  document.getElementById("mpReset").addEventListener("click",()=>{S.v=7.7;S.a=0;iv.value=7.7;ia.value=0;lab();setup()});
  setup();
  root.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(STR[LANG][k])el.textContent=STR[LANG][k]});
  if(typeof renderQuizzes==="function")renderQuizzes();
  if(typeof refreshDone==="function")refreshDone();
}
EXT_RENDER.push(renderMphys);
renderMphys();
})();
