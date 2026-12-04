from gen import build
F={
's08':("Now, the rules every orbit follows.","والآن، القواعد التي يتبعها كل مدار.",{
 2:("First, orbits are ellipses, stretched circles, with Earth at one focus, not in the middle.","أولًا، المدارات قطوع ناقصة، أي دوائر ممدودة، والأرض في إحدى بؤرتيها، وليست في المنتصف."),
 4:("Third, the period squared is proportional to the semi-major axis cubed, that is half the ellipse's long width, so higher orbits take much longer.","ثالثًا، مربع زمن الدورة يتناسب مع مكعب نصف المحور الأكبر، أي نصف أطول عرض للقطع الناقص، فالمدارات الأعلى تستغرق وقتًا أطول بكثير.")}),
's06':("Kepler gave us the rules. Now, how to describe any orbit.","أعطانا كبلر القواعد. والآن، كيف نصف أي مدار.",{
 2:("First, eccentricity, the shape, from zero for a circle to nearly one for a very stretched ellipse.","أولًا، الانحراف المركزي، وهو الشكل، من صفر للدائرة إلى قريب من واحد للقطع الناقص الممدود جدًا."),
 4:("Third, the right ascension of the ascending node, the point where the orbit crosses the equator going north, which turns the plane around Earth's axis.","ثالثًا، الصعود المستقيم للعقدة الصاعدة، وهي النقطة التي يعبر عندها المدار خط الاستواء نحو الشمال، وهو يدير المستوى حول محور الأرض."),
 5:("Fourth, the argument of perigee, which turns the ellipse inside its plane and moves its closest point, the perigee.","رابعًا، وسيط الحضيض، وهو يدير القطع الناقص داخل مستواه فيتحرك أقرب نقطة، أي الحضيض."),
 7:("The sixth sets the size, the semi-major axis.","والسادس يحدد الحجم، وهو نصف المحور الأكبر.")}),
's02':("LEO is the low shelf. Now, higher up.","المدار المنخفض هو الرف الأدنى. والآن نصعد أعلى.",{
 3:("GPS flies at about 20,200 kilometers with a period, the time for one lap, near 12 hours, which is half a sidereal day, Earth's true spin time of 23 hours 56 minutes.","يطير نظام جي بي إس على ارتفاع نحو 20200 كيلومتر وبزمن دورة، أي مدة اللفة الواحدة، قرابة 12 ساعة، أي نصف يوم نجمي، وهو زمن دوران الأرض الحقيقي: 23 ساعة و56 دقيقة.")}),
's04':("Back down low, for a special orbit that photographers love.","نعود إلى الأسفل، إلى مدار خاص يحبه المصوّرون.",{
 2:("It's a nearly polar low Earth orbit, about 600 to 800 kilometers up, with an inclination near 98 degrees, so it is slightly retrograde, moving against Earth's spin.","هو مدار أرضي منخفض شبه قطبي، على ارتفاع نحو 600 إلى 800 كيلومتر، بميل قريب من 98 درجة، أي أنه تراجعي قليلًا، يتحرك عكس دوران الأرض."),
 3:("Earth's bulge makes the orbit plane turn about 1 degree per day, matching the Sun, so the satellite passes over each place at the same local solar time, with the Sun at the same height in the sky.","انتفاخ الأرض يدير مستوى المدار نحو درجة واحدة كل يوم، بما يطابق حركة الشمس، فيمر القمر فوق كل مكان في التوقيت الشمسي المحلي نفسه، والشمس في الارتفاع نفسه من السماء.")}),
's05':("One more orbit, a very stretched one.","ومدار أخير، ممدود جدًا.",{
 2:("It's a very stretched ellipse, a low perigee, the closest point, and a very high apogee, the farthest point, with a period of about 12 hours and an inclination of 63.4 degrees.","هو قطع ناقص ممدود جدًا، بحضيض منخفض، وهو أقرب نقطة، وأوج مرتفع جدًا، وهو أبعد نقطة، وزمن دورة نحو 12 ساعة وميل 63.4 درجة."),
 6:("It is where the ellipse does not turn inside its plane.","عند هذا الميل لا يدور القطع الناقص داخل مستواه.")}),
's09':("We know where satellites fly. Now, the machine itself.","عرفنا أين تطير الأقمار. والآن، الآلة نفسها.",{
 6:("CubeSats, tiny satellites with a standard design, are like space LEGO, which is why universities love them.","وأقمار كيوبسات، وهي أقمار صغيرة بتصميم قياسي، تشبه ليغو الفضاء، ولهذا تحبها الجامعات.")}),
's10':("One of those parts keeps the satellite pointing the right way.","أحد هذه الأجزاء يُبقي القمر موجّهًا في الاتجاه الصحيح.",{
 7:("Every sensor is noisy, so a filter called a Kalman filter blends them into one best estimate.","كل حساس فيه ضجيج، ولذلك يمزجها مرشّح اسمه مرشّح كالمان في أفضل تقدير واحد.")}),
's13':("Radio also tells us where we are. Meet satellite navigation.","الراديو يخبرنا أيضًا بمكاننا. تعرّف على الملاحة بالأقمار.",{
 4:("It needs four satellites, three for position and the fourth to fix the phone's cheap clock, because one microsecond of clock error is about 300 meters.","يحتاج إلى أربعة أقمار، ثلاثة للموقع، والرابع لتصحيح ساعة الهاتف الرخيصة، لأن خطأ ميكروثانية واحدة في الساعة يساوي نحو 300 متر."),
 7:("The ionosphere and the troposphere, layers of air that slow the signal, and tall buildings that bounce it.","الأيونوسفير والتروبوسفير، وهما طبقتان من الجو تبطئان الإشارة، والمباني العالية التي تعكسها.")}),
's15':("Satellites are not the only way to find your place. Here is the full picture.","الأقمار ليست الطريقة الوحيدة لمعرفة المكان. وهذه هي الصورة الكاملة.",{
 2:("Inertial sensors, which feel motion, are fast, but they drift.","الحساسات القصورية، التي تشعر بالحركة، سريعة، لكنها تنحرف مع الوقت."),
 7:("On Mars, there is no GPS, so rovers use visual odometry, which measures motion from camera images.","على المريخ لا يوجد جي بي إس، فتستخدم المركبات القياس البصري للمسافة، وهو قياس الحركة من صور الكاميرا."),
 8:("And SLAM, simultaneous localization and mapping, draws the map while finding your place on it.","وتقنية SLAM، أي التحديد والرسم المتزامنان، ترسم الخريطة وهي تجد مكانك عليها.")}),
}
print(len(build('space',F)))
