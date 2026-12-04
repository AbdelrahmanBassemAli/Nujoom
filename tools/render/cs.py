from gen import build
C={
'c02':("You know what it is. Now, how is it built?","عرفنا ما هو. والآن، كيف يُبنى؟",{
 4:("The frame is usually aluminum with four rails that slide into the deployer, the launch tube that pushes the satellite out.","الهيكل عادةً من الألومنيوم بأربع سكك تنزلق داخل جهاز الإطلاق، وهو الأنبوب الذي يدفع القمر إلى الخارج، والسكك هي الجزء الوحيد الذي يلامسه.")}),
'c05':("It is built. Where does it fly, and for how long?","بعد أن بنيناه، أين يطير، ولكم من الوقت؟",{
 2:("It flies in low Earth orbit, LEO, from about 300 to 800 kilometers.","يطير في المدار الأرضي المنخفض، من نحو 300 إلى 800 كيلومتر."),
 6:("A sun-synchronous orbit, where the Sun is at the same angle on every pass, gives the same lighting, which cameras love.","المدار المتزامن مع الشمس، حيث تكون الشمس بالزاوية نفسها في كل مرور، يعطي الإضاءة نفسها، وهذا ما تحبه الكاميرات."),
 7:("And today's rules ask operators to deorbit, to bring the satellite down so it burns up, within about five years after the mission.","واليوم تطلب القواعد من المشغّلين إنزال القمر من المدار ليحترق خلال خمس سنوات تقريبًا بعد المهمة.")}),
'c03':("Now, what is inside? Meet the organs.","والآن، ماذا في الداخل؟ تعرّف على الأعضاء.",{
 5:("An attitude system points the satellite where it needs to face.","نظام توجيه يحدد اتجاه القمر، أي إلى أين يواجه.")}),
'c04':("Let's start with what keeps everything alive: power.","نبدأ بما يُبقي كل شيء حيًّا: الطاقة.",{
 3:("Every orbit has an eclipse, when Earth blocks the Sun, and then the battery carries the whole satellite.","في كل مدار يوجد كسوف، حين تحجب الأرض الشمس، وعندها تحمل البطارية القمر كله."),
 6:("The battery must not be drained too deep on each orbit, its depth of discharge, so that it lasts thousands of cycles.","ويجب ألا تُستنزف البطارية بعمق كبير في كل دورة، أي عمق التفريغ، حتى تعيش آلاف الدورات.")}),
'c07':("The radio listens. Who decides what to do? The computer.","الراديو يستمع. فمن يقرّر ماذا يفعل؟ الحاسوب.",{
 2:("The onboard computer runs flight software organized in states: safe, idle, mission, and downlink, which means sending data to Earth.","الحاسوب على متنه يشغّل برنامج طيران منظمًا في حالات: آمنة، وخاملة، ومهمة، وإرسال، أي بثّ البيانات إلى الأرض.")}),
'c09':("You know all the parts. Now, how do we turn them into a mission?","عرفت كل الأجزاء. فكيف نحوّلها إلى مهمة؟",{
 7:("Nayif-1, built by students in the UAE, flew this exact path in 2017.","نايف-1، الذي بناه طلاب في الإمارات، سلك هذا الطريق نفسه عام 2017.")}),
}
build('cubesat',C,'/tmp/fx/cs')
A={
'a02':("Machine learning runs on numbers. First, how to handle them.","تعلّم الآلة يعمل بالأرقام. فلنتعلّم أولًا كيف نتعامل معها.",{
 6:("It also comes with ready functions for the mean, the average, the standard deviation, how spread out the numbers are, the biggest value, and the smallest.","وتأتي معها دوال جاهزة للمتوسط، والانحراف المعياري، أي مدى تبعثر الأرقام، وأكبر قيمة وأصغر قيمة.")}),
'a03':("Numbers are ready. Now, a first model.","جهّزنا الأرقام. والآن، أول نموذج.",{
 1:("This is your first model, linear regression, supervised learning where the answer is a number.","هذا نموذجك الأول، الانحدار الخطي، وهو تعلّم مُشرَف عليه، والجواب فيه رقم."),
 3:("In the scikit-learn library, the function fit finds the line and the function predict reads a forecast from it for a new value.","في مكتبة سكيت ليرن، تجد الدالة fit الخط، وتقرأ الدالة predict منه توقعًا لقيمة جديدة.")}),
'a04':("That model predicted a number. Now, one that picks a category.","ذلك النموذج توقّع رقمًا. والآن، نموذج يختار فئة.",{
 1:("How do we classify, which means pick a category, for something new?","كيف نصنّف، أي نختار فئة، لشيء جديد؟"),
 8:("If K is too small, outliers, odd dots far from the rest, fool you.","إذا كان K صغيرًا جدًا خدعتك القيم الشاذة، أي النقاط الغريبة البعيدة عن البقية.")}),
'a08':("Now, using the mean and the neighbors again, how do we spot what does not fit?","والآن، باستخدام المتوسط والجيران مرة أخرى، كيف نكتشف ما لا ينسجم؟",{
 3:("Then we look for what is far from it, with no labels needed, which is unsupervised learning.","ثم نبحث عمّا هو بعيد عنه، دون حاجة إلى تسميات، وهذا تعلّم غير مُشرَف عليه.")}),
'a07':("Computers can look at pictures too. Pictures are arrays.","الحاسوب يستطيع أن ينظر إلى الصور أيضًا. والصور مصفوفات.",{
 2:("To it, an image is an array of numbers, and each number is the brightness of a pixel, one tiny dot.","الصورة عنده مصفوفة أرقام، وكل رقم هو سطوع بكسل، أي نقطة صغيرة.")}),
'a06':("Last, the idea behind modern AI: the neural network.","وأخيرًا، الفكرة وراء الذكاء الاصطناعي الحديث: الشبكة العصبية.",{
 3:("It takes inputs, multiplies each by a weight, adds them with a bias, a small starting nudge, and passes the result through an activation function, a rule that decides how strongly the neuron fires.","تأخذ مدخلات، وتضرب كل مدخل في وزن، وتجمعها مع انحياز، وهو دفعة صغيرة في البداية، ثم تمرر الناتج عبر دالة تفعيل، وهي قاعدة تقرر مدى قوة إطلاق الخلية."),
 6:("Early layers pick up simple things like edges, and later layers combine them into shapes.","الطبقات الأولى تلتقط أشياء بسيطة كالحواف، والطبقات التالية تجمعها في أشكال.")}),
}
build('ai',A,'/tmp/fx/ai')
