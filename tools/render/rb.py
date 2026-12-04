from gen import build
import re
def src(lab): pass
R={
'ohm':None,
'brd':("Ohm's law gives us the numbers. Now, where do we build the circuit?","قانون أوم يعطينا الأرقام. فأين نبني الدائرة؟",{}),
'pwr':("Before we build more, the safety rules.","قبل أن نبني أكثر، قواعد السلامة.",{
 2:("First, Arduino logic is 5 volts, but Raspberry Pi pins are 3.3 volts and cannot take 5, so use a level shifter, or a voltage divider, two resistors that split the voltage.","أولًا، منطق أردوينو خمسة فولت، لكن أطراف راسبيري باي ثلاثة فاصلة ثلاثة فولت ولا تتحمل خمسة، فاستخدم محوّل مستوى، أو مقسّم جهد، وهو مقاومتان تقسمان الجهد."),
 3:("Second, check polarity before you power on, which wire is plus and which is minus.","ثانيًا، افحص القطبية قبل التشغيل، أي أي سلك موجب وأي سلك سالب."),
 4:("Third, never connect 5 volts straight to ground, the zero-volt return wire, that is a short circuit.","ثالثًا، لا تصل خمسة فولت بالأرضي مباشرة، وهو سلك العودة بصفر فولت، فهذا قصر كهربائي.")}),
'sig':("Now, the two kinds of signals your board will meet.","والآن، نوعا الإشارات اللذان ستقابلهما لوحتك.",{
 3:("Arduino, a small board that reads sensors, reads analog inputs on pins A0 to A5 and turns them into a number from 0 to 1023.","أردوينو لوحة صغيرة تقرأ الحساسات، وهي تقرأ المداخل التناظرية على الأطراف من A0 إلى A5، وتحوّلها إلى رقم من صفر إلى 1023.")}),
'pwm':("Digital is on or off. How do we get something in between?","الرقمي إما تشغيل أو إيقاف. فكيف نحصل على ما بينهما؟",{}),
'bus':("Now, how do chips talk to each other?","والآن، كيف تتحدث الشرائح مع بعضها؟",{}),
'mot':("Chips can talk. Now, how do we make things move?","الشرائح تستطيع التحدث. فكيف نحرّك الأشياء؟",{
 1:("An Arduino pin gives about 20 milliamps, a small amount of current, and a small motor needs hundreds.","يعطي طرف أردوينو نحو عشرين ميلي أمبير، وهو تيار صغير، والمحرك الصغير يحتاج مئات."),
 4:("A transistor, an electronic switch, handles one direction, and an H-bridge like the L298N reverses direction and sets speed with PWM.","الترانزستور، وهو مفتاح إلكتروني، يتولى اتجاهًا واحدًا، وقنطرة H مثل L298N تعكس الاتجاه وتضبط السرعة بتعديل عرض النبضة."),
 5:("Give the motor its own supply, and join its ground to the board's ground, the common ground.","أعطِ المحرك مصدر طاقة خاصًا به، ووصّل أرضيته بأرضية اللوحة، وهذه هي الأرضية المشتركة.")}),
'btn':("We can send power out. Now, how do we read the world in?","نستطيع إرسال الطاقة. فكيف نقرأ العالم؟",{
 2:("First, an unconnected input floats, which means it reads random values.","أولًا، المدخل غير الموصول يتذبذب، أي يقرأ قيمًا عشوائية.")}),
'nlt':("Time to combine a sensor, an LED, and PWM.","حان وقت الجمع بين حساس وصمام ضوئي والتعديل النبضي.",{
 3:("The sensor's resistance changes with brightness, so with a resistor it forms a voltage divider, two resistors that split the voltage, and pin A0 reads the middle point.","تتغير مقاومة الحساس مع السطوع، فيشكّل مع مقاومة مقسّم جهد، أي مقاومتين تقسمان الجهد، ويقرأ الطرف A0 النقطة الوسطى.")}),
'prn':("So far we wired circuits. Now, the language that makes them smart: Python.","حتى الآن وصلنا الدوائر. والآن، اللغة التي تجعلها ذكية: بايثون.",{}),
'var':("Your program can print. Now, how does it remember things?","برنامجك يستطيع الطباعة. فكيف يتذكّر الأشياء؟",{}),
'loo':("Now, how do we repeat things without writing them again?","والآن، كيف نكرر الأشياء دون كتابتها من جديد؟",{}),
'fun':("Loops repeat lines. Functions give those lines a name.","الحلقات تكرر الأسطر. والدوال تعطي الأسطر اسمًا.",{}),
'gio':("You know enough Python. Time to touch the real world.","عرفت من بايثون ما يكفي. حان وقت لمس العالم الحقيقي.",{
 1:("GPIO pins, general purpose input output, connect the Raspberry Pi, a small computer, to the real world.","أطراف GPIO، أي المداخل والمخارج العامة، تربط راسبيري باي، وهو حاسوب صغير، بالعالم الحقيقي.")}),
'inp':None,
'prk':("Now, projects. We start with one sensor and a buzzer.","والآن، المشاريع. نبدأ بحساس واحد وصافرة.",{}),
'lnf':("One sensor was easy. Now, sensors and motors together.","الحساس الواحد كان سهلًا. والآن، حساسات ومحركات معًا.",{}),
'tpl':("Now, a project that remembers: a data logger.","والآن، مشروع يتذكّر: مسجّل بيانات.",{
 6:("Your small project is a telemetry system, data sent from far away.","مشروعك الصغير نظام قياس عن بُعد، أي بيانات تصل من مكان بعيد.")}),
'cam':("Next, a sensor that sees: the camera.","ثم حساس يرى: الكاميرا.",{}),
'can':("Now, put it all together in a tiny satellite.","والآن، نجمع كل شيء في قمر صغير.",{
 3:("We build the idea: an Arduino reads pressure, temperature and acceleration, how fast it speeds up, and sends a line of data by radio every second.","نحن نبني الفكرة: يقرأ أردوينو الضغط والحرارة والتسارع، أي سرعة ازدياد السرعة، ويرسل سطرًا من البيانات بالراديو كل ثانية.")}),
'pid':("Now, the advanced track: control.","والآن، المسار المتقدم: التحكم.",{}),
'irq':("Control needs timing. How does a robot never miss an event?","التحكم يحتاج إلى توقيت. فكيف لا يفوّت الروبوت حدثًا؟",{}),
'kal':("The last lesson: what do we do when sensors lie?","الدرس الأخير: ماذا نفعل حين تكذب الحساسات؟",{}),
}
R['ohm']=("","",{5:("With 5 volts, an LED that drops 2 volts and 20 milliamps, thousandths of an amp, subtract and divide: about 150 ohms.","مع خمسة فولت، وصمام يستهلك فولتين وعشرين ميلي أمبير، أي عشرين جزءًا من ألف من الأمبير، اطرح واقسم: نحو مئة وخمسين أومًا.")})
R['inp']=("","",{})
# ohm and inp: no bridge; only ohm has a fix. inp skipped.
R.pop('inp')
import gen
orig=gen.build
def b2(lab,fixes,out):
    # handle empty bridge
    import os
    en=gen.load(f'/downloads/adult-{lab}-en.md')
build('robotics',{k:v for k,v in R.items()},'/tmp/fx/rb')
