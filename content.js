"use strict";
/* Mission Lab content pack: photo credits, electronics, projects, extra space + AI cards, quizzes, facts. */

/* ---------- photos (all from Wikimedia Commons; licences listed on the credits sheet) ---------- */
const PHOTOS={
 uno:{src:"assets/img/uno.jpg",page:"https://commons.wikimedia.org/wiki/File:Arduino_Uno_006.jpg",by:"oomlout",lic:"CC BY-SA 2.0",licUrl:"https://creativecommons.org/licenses/by-sa/2.0/",
  cap:{en:"Arduino Uno R3 board, top view",ar:"لوحة Arduino Uno R3 من فوق"}},
 rpi4:{src:"assets/img/rpi4.jpg",page:"https://commons.wikimedia.org/wiki/File:Raspberry_Pi_4_Model_B_-_Top.jpg",by:"Laserlicht",lic:"CC BY-SA 4.0",licUrl:"https://creativecommons.org/licenses/by-sa/4.0/",
  cap:{en:"Raspberry Pi 4 Model B, top view",ar:"راسبيري باي 4 موديل B من فوق"}},
 iss:{src:"assets/img/iss.jpg",page:"https://commons.wikimedia.org/wiki/File:ISS-56_International_Space_Station_fly-around_(05).jpg",by:"NASA / Roscosmos",lic:"Public domain",licUrl:"",
  cap:{en:"The International Space Station in low Earth orbit",ar:"محطة الفضاء الدولية في مدار أرضي منخفض"}},
 hubble:{src:"assets/img/hubble.jpg",page:"https://commons.wikimedia.org/wiki/File:Hubble_2009_close-up.jpg",by:"NASA",lic:"Public domain",licUrl:"",
  cap:{en:"Hubble Space Telescope after its last servicing mission, 2009",ar:"تلسكوب هابل بعد آخر مهمة صيانة سنة 2009"}},
 sputnik:{src:"assets/img/sputnik.jpg",page:"https://commons.wikimedia.org/wiki/File:Sputnik_1.jpg",by:"U.S. Air Force photo",lic:"Public domain",licUrl:"",
  cap:{en:"A replica of Sputnik 1, the first artificial satellite (1957)",ar:"نسخة طبق الأصل من سبوتنيك 1، أول قمر صناعي (1957)"}},
 galileo:{src:"assets/img/galileo.jpg",page:"https://commons.wikimedia.org/wiki/File:Galileo_satellite_in_LEAF_for_acoustic_testing_ESA295941.jpg",by:"European Space Agency",lic:"CC BY-SA 3.0 IGO",licUrl:"https://creativecommons.org/licenses/by-sa/3.0/igo/",
  cap:{en:"A Galileo navigation satellite during acoustic testing",ar:"قمر الملاحة Galileo أثناء اختبار الاهتزاز الصوتي"}},
 hope:{src:"assets/img/hope-mars.jpg",page:"https://commons.wikimedia.org/wiki/File:Mars_-_Valles_Marineris_-_Hope_Mission,_Orbit_25_(52117822101).png",by:"Emirates Mars Mission (processed by Andrea Luck)",lic:"CC BY 2.0",licUrl:"https://creativecommons.org/licenses/by/2.0/",
  cap:{en:"Mars and Valles Marineris, seen by the UAE Hope probe",ar:"المريخ ووادي مارينر كما يراه مسبار الأمل الإماراتي"}},
 hopemodel:{src:"assets/img/hope-model.jpg",page:"https://commons.wikimedia.org/wiki/File:Emirates_Mars_Mission_mockup_at_IAC_2021_01_(cropped).jpg",by:"BugWarp",lic:"CC BY-SA 4.0",licUrl:"https://creativecommons.org/licenses/by-sa/4.0/",
  cap:{en:"Full-size model of the Hope probe (Emirates Mars Mission)",ar:"نموذج بالحجم الحقيقي لمسبار الأمل (مهمة الإمارات للمريخ)"}},
 gps:{src:"assets/img/gps-launch.jpg",page:"https://commons.wikimedia.org/wiki/File:GPS-IIF-11.jpg",by:"Michael Howard / Spaceflight Insider",lic:"Public domain",licUrl:"",
  cap:{en:"An Atlas V launching a GPS IIF navigation satellite",ar:"صاروخ Atlas V يطلق قمر الملاحة GPS IIF"}},
 cubesat:{src:"assets/img/cubesat.jpg",page:"https://commons.wikimedia.org/wiki/File:ISS-45_Cubesats_deployed_from_the_ISS.jpg",by:"NASA",lic:"Public domain",licUrl:"",
  cap:{en:"CubeSats released from the International Space Station",ar:"كيوبسات يتم إطلاقها من محطة الفضاء الدولية"}},
 starlink:{src:"assets/img/starlink.jpg",page:"https://commons.wikimedia.org/wiki/File:Starlink_Mission_(47926144123).jpg",by:"Official SpaceX Photos",lic:"CC0",licUrl:"https://creativecommons.org/publicdomain/zero/1.0/",
  cap:{en:"A stack of Starlink satellites just after launch",ar:"مجموعة أقمار Starlink مرصوصة بعد الإطلاق مباشرة"}},
 ground:{src:"assets/img/ground-station.jpg",page:"https://commons.wikimedia.org/wiki/File:Erdfunkstelle_Raisting_2.jpg",by:"Richard Bartz (Makro Freak)",lic:"CC BY-SA 2.5",licUrl:"https://creativecommons.org/licenses/by-sa/2.5/",
  cap:{en:"A satellite ground-station dish (Raisting, Germany)",ar:"طبق محطة أرضية للأقمار الصناعية (رايستينغ، ألمانيا)"}}
};

/* ---------- Robotics: electronics essentials ---------- */
const ELEC=[
{en:{title:"Power and safety rules",tag:"protect your boards",body:"1) The Arduino Uno runs at 5 V, but the Raspberry Pi GPIO runs at 3.3 V and is NOT 5 V tolerant: a 5 V signal into a Pi pin can destroy it, so use a level shifter or a voltage divider. 2) Check polarity before you power anything on. 3) Never short 5 V to GND, even for a moment. 4) Disconnect power before you move wires. 5) Feed the Pi a proper 5 V / 3 A USB-C supply; weak supplies cause random reboots and the lightning-bolt warning.",cap:"Most dead boards come from wrong voltage or a short, not from code."},
 ar:{title:"قواعد الكهرباء والأمان",tag:"احمي لوحاتك",body:"1) يعمل الأردوينو أونو على 5 فولت، أما أطراف الراسبيري باي فتعمل على 3.3 فولت ولا تتحمل 5 فولت: إشارة 5 فولت في طرف باي قد تحرقه، فاستخدم محوّل مستوى أو مقسّم جهد. 2) تأكد من القطبية قبل تشغيل أي شيء. 3) لا توصّل 5 فولت بالأرضي أبدًا، ولو للحظة. 4) افصل الكهرباء قبل تحريك الأسلاك. 5) شغّل الباي على شاحن USB-C حقيقي 5 فولت / 3 أمبير؛ فالشواحن الضعيفة تسبب إعادة تشغيل عشوائية وعلامة البرق.",cap:"معظم اللوحات التي تتلف سببها جهد خاطئ أو ماس كهربائي، لا الشيفرة."}},
{en:{title:"Ohm's law and resistors",tag:"V = I × R",body:"Voltage (V) is the push, current (I) is the flow, and resistance (R) resists the flow; Ohm's law ties them together: <bdi dir='ltr'>V = I × R</bdi>. An LED shows why this matters: once it lights, its resistance drops sharply, so without a resistor it draws too much current and burns out. Worked example: a 5 V pin, an LED that drops about 2 V and is happy at about 15 mA. The resistor must drop the remaining 3 V, so <bdi dir='ltr'>R = (5 − 2) / 0.015 = 200</bdi> Ω, and you pick the next standard value up: 220 Ω.",cap:"Higher resistor value = dimmer LED, safer circuit. When unsure, start with 330 Ω."},
 ar:{title:"قانون أوم والمقاومات",tag:"V = I × R",body:"الجهد (V) هو الدفع، والتيار (I) هو التدفق، والمقاومة (R) تعيق التدفق؛ ويربط بينها قانون أوم: <bdi dir='ltr'>V = I × R</bdi>. ويوضح الـ LED أهمية هذا: فبعد أن يضيء تنخفض مقاومته بشدة، فيسحب من دون مقاومة تيارًا كبيرًا ويحترق. مثال محلول: طرف 5 فولت و LED يفقد نحو 2 فولت ويرتاح عند نحو 15 مللي أمبير. على المقاومة أن تخفض الـ3 فولت الباقية، إذن <bdi dir='ltr'>R = (5 − 2) / 0.015 = 200</bdi> أوم، فتختار القيمة القياسية الأعلى التالية: 220 أوم.",cap:"مقاومة أكبر = LED أخفت ودائرة أكثر أمانًا. وإن لم تكن متأكدًا فابدأ بـ 330 أوم."},
 code:`# Ohm's law as a tiny Python helper
def resistor_for_led(supply_v, led_v, current_a):
    return (supply_v - led_v) / current_a

print(resistor_for_led(5, 2.0, 0.015))   # 200.0 ohms -> pick 220
print(resistor_for_led(3.3, 2.0, 0.010)) # 130.0 ohms -> pick 150`},
{en:{title:"Breadboard basics",tag:"build without soldering",body:"A breadboard lets you build circuits without soldering, because its holes are secretly connected in strips. The two long rails on the sides carry power (+) and ground (−) along the whole board. In the middle, each column of five holes (a to e, and f to j) is connected together, and the gap down the centre separates the two halves, so a chip straddling the gap does not short its pins. Build in a safe order: power rails first, then components, then signal wires, and connect the power last.",cap:"Always connect GND of every board together (a common ground)."},
 ar:{title:"أساسيات البريدبورد",tag:"ابنِ من غير لحام",body:"لوحة التجارب تتيح لك بناء الدوائر دون لحام، لأن ثقوبها متصلة سرًا في شرائط. السكتان الطويلتان على الجانبين تحملان الكهرباء (+) والأرضي (−) على طول اللوحة. وفي الوسط كل عمود من خمسة ثقوب (من a إلى e، ومن f إلى j) متصل ببعضه، والفاصل في المنتصف يفصل النصفين، فالشريحة التي تقف على الفاصل لا تتلامس أطرافها. وابنِ بترتيب آمن: سكك الكهرباء أولًا، ثم القطع، ثم أسلاك الإشارة، ووصّل الكهرباء في الآخر.",cap:"وصّل الأرضي GND في كل اللوحات ببعضها (أرضي مشترك)."}},
{en:{title:"Digital vs analog signals",tag:"HIGH/LOW or a range",body:"A digital signal has only two states: HIGH (5 V on an Uno, 3.3 V on a Pi) and LOW (0 V). Buttons, switches and motion sensors speak digital. An analog signal can be any value in a range: a light sensor (LDR), a volume knob, a temperature sensor. To read analog, the Arduino Uno has a 10-bit ADC (analog-to-digital converter) on pins A0 to A5, which turns the voltage into a number from 0 to 1023. The Raspberry Pi has no analog inputs at all, so you add an ADC chip such as the MCP3008.",cap:"analogRead(A0) returns 0 to 1023. Map it to what you need: a percentage, a voltage, an angle."},
 ar:{title:"إشارات رقمية وتناظرية",tag:"HIGH/LOW أو مدى كامل",body:"للإشارة الرقمية حالتان فقط: HIGH (5 فولت في الأونو، و3.3 فولت في الباي) و LOW (صفر فولت). الأزرار والمفاتيح وحساسات الحركة تتكلم رقميًا. أما الإشارة التناظرية فأي قيمة في مدى: حساس ضوء (LDR) أو مفتاح صوت دوّار أو حساس حرارة. وليقرأ التناظري يملك الأردوينو أونو محوّلًا تناظريًا-رقميًا (ADC) بدقة 10 بت على الأطراف A0 إلى A5، يحوّل الجهد إلى رقم من 0 إلى 1023. أما الراسبيري باي فليس فيه مداخل تناظرية أصلًا، فتضيف شريحة ADC مثل MCP3008.",cap:"analogRead(A0) ترجع 0 إلى 1023. حوّلها إلى ما تحتاجه: نسبة أو فولت أو زاوية."},
 code:`# Arduino C++: read a light sensor and print it
int ldr = A0;
void setup() { Serial.begin(9600); }
void loop() {
  int value = analogRead(ldr);        // 0..1023
  float percent = value * 100.0 / 1023;
  Serial.println(percent);
  delay(500);
}`},
{en:{title:"PWM: faking analog with a digital pin",tag:"dim LEDs, drive servos",body:"A digital pin can only be fully ON or fully OFF, but PWM (pulse-width modulation) fakes the levels in between by switching very fast. The fraction of time spent ON is the duty cycle: 25 percent duty looks like a dim LED or a slow motor, 100 percent is full power, and your eye or the motor averages the blinking. On the Uno, the pins marked ~ (3, 5, 6, 9, 10, 11) do PWM with analogWrite(pin, 0 to 255). A hobby servo uses a different pulse scheme: one pulse every 20 ms whose width, about 1 to 2 ms, sets the angle.",cap:"analogWrite(9, 128) is about 50 percent duty."},
 ar:{title:"PWM: نعمل تناظري من طرف رقمي",tag:"تعتيم LED وتشغيل سيرفو",body:"الطرف الرقمي يشتغل كاملًا أو ينطفئ تمامًا فقط، لكن الـ PWM (تعديل عرض النبضة) يزيّف المستويات الوسطى بالتبديل بسرعة كبيرة. ونسبة الوقت التي يكون فيها مشتغلًا تسمى دورة التشغيل (duty cycle): 25% تبدو كـ LED خافت أو محرك بطيء، و100% قوة كاملة، وعينك أو المحرك يحسب متوسط الوميض. في الأونو، الأطراف التي عليها علامة ~ (3 و5 و6 و9 و10 و11) تعمل بـ PWM عبر analogWrite(pin, من 0 إلى 255). أما السيرفو فيستخدم نظام نبضات مختلفًا: نبضة كل 20 ملّي ثانية، وعرضها، نحو 1 إلى 2 ملّي ثانية، يحدد الزاوية.",cap:"analogWrite(9, 128) تعني تقريبًا 50 في المئة."},
 code:`from gpiozero import PWMLED, Servo
from time import sleep

led = PWMLED(17)
for level in (0.1, 0.5, 1.0):
    led.value = level          # duty cycle 0..1
    sleep(1)

servo = Servo(18)
servo.min(); sleep(1)
servo.max(); sleep(1)
servo.mid()`},
{en:{title:"Talking to chips: UART, I2C and SPI",tag:"serial buses",body:"Chips talk over three common serial buses, and picking the right one is a daily decision. UART is a two-wire conversation (TX, RX) between two devices: your Arduino and the PC over USB, or a GPS module. I2C uses two shared wires (SDA for data, SCL for the clock) and gives every chip an address, so dozens of sensors share one bus; it is the default for small sensors. SPI uses four wires and is much faster, which suits displays and SD cards. Rule of thumb: UART for modules, I2C for many slow sensors, SPI for speed.",cap:"On the Uno: I2C is A4 (SDA) and A5 (SCL). On the Pi: GPIO2 (SDA) and GPIO3 (SCL)."},
 ar:{title:"الكلام مع الشرائح: UART وI2C و SPI",tag:"ناقلات تسلسلية",body:"تتكلم الرقائق عبر ثلاثة ناقلات تسلسلية شائعة، واختيار المناسب منها قرار يومي. الـ UART حديث بسلكين (TX و RX) بين جهازين: الأردوينو والحاسوب عبر USB ، أو وحدة GPS. ويستخدم الـI2C سلكين مشتركين (SDA للبيانات و SCL للساعة) ويعطي كل رقاقة عنوانًا، فتشارك عشرات الحساسات ناقلًا واحدًا، وهو الافتراضي للحساسات الصغيرة. ويستخدم الـ SPI أربعة أسلاك وهو أسرع بكثير، فيناسب الشاشات وبطاقات SD. قاعدة سريعة: UART للوحدات، وI2C لحساسات كثيرة بطيئة، و SPI للسرعة.",cap:"في الأونو: I2C هو A4 (SDA) وA5 (SCL). وفي الباي: GPIO2 (SDA) و GPIO3 (SCL)."},
 code:`# Raspberry Pi: scan the I2C bus for sensors (after enabling I2C)
# in a terminal:  i2cdetect -y 1
from smbus2 import SMBus

with SMBus(1) as bus:
    # 0x76 is a common address for the BMP280 pressure sensor
    chip_id = bus.read_byte_data(0x76, 0xD0)
    print(hex(chip_id))`},
{en:{title:"Motors and drivers",tag:"never power a motor from a pin",body:"A GPIO pin can supply only about 20 mA, while even a small motor needs hundreds, so a pin must never drive a motor directly. The answer is a driver between them: a transistor for one direction, or an H-bridge chip (L298N, L293D, TB6612) to reverse direction and control speed with PWM. Give the motor its own power supply, connect the grounds together, and add a diode across the motor so the voltage spike it makes when switching off cannot hurt your board. Servos are the friendly exception: the driver is built in. Steppers use their own stepper drivers.",cap:"Servos have the driver built in. Steppers need a stepper driver."},
 ar:{title:"الموتورات والـ Drivers",tag:"لا تشغّل محركًا من طرف مباشرة",body:"يعطي الطرف الواحد نحو 20 مللي أمبير فقط، بينما يحتاج حتى المحرك الصغير إلى مئات، فلا يجوز أن يشغّل الطرف محركًا مباشرة أبدًا. والحل مشغّل (driver) بينهما: ترانزستور لاتجاه واحد، أو شريحة H-bridge (مثل L298N وL293D و TB6612) لعكس الاتجاه والتحكم في السرعة بالـ PWM. أعطِ المحرك مصدر كهرباء خاصًا به، ووحّد الأرضي بين الدائرتين، وضع دايودًا على المحرك لئلا تضر شرارة الجهد العكسية لوحتك عند إطفائه. والسيرفو استثناء لطيف: المشغّل مدمج فيه. والمحركات الخطوية لها مشغّلاتها الخاصة.",cap:"السيرفو فيه الـ Driver في داخله. والمحرك الخطوي يحتاج Stepper driver."}},
{en:{title:"Buttons: pull-ups and debouncing",tag:"stable inputs",body:"A button pin that is connected to nothing floats: it reads random noise, like a radio between stations. A pull-up resistor gently ties the pin to HIGH, and pressing the button connects it to GND (LOW). Both the Uno (INPUT_PULLUP) and the Pi (gpiozero does it for you) have built-in pull-ups, so you do not need the external resistor. Real buttons also bounce: the contacts flicker for a few milliseconds when pressed, so ignore changes for about 20 to 50 ms (debounce) or you will count one press as many.",cap:"With INPUT_PULLUP, pressed means LOW. It surprises everyone once."},
 ar:{title:"الأزرار: Pull-up و Debounce",tag:"مدخلات مستقرة",body:"طرف الزر غير الموصول بشيء يصبح عائمًا: يقرأ تشويشًا عشوائيًا كراديو بين المحطات. ومقاومة الرفع (pull-up) تمسك الطرف بلطف عند HIGH ، وعند الضغط على الزر يتصل بالأرضي (LOW). وفي الأونو (INPUT_PULLUP) والباي (مكتبة gpiozero تفعلها عنك) مقاومات رفع جاهزة، فلا تحتاج مقاومة خارجية. والأزرار الحقيقية ترتعش أيضًا: تلامساتها تومض بضعة ملّي ثوانٍ وقت الضغط، فتجاهل التغييرات نحو 20 إلى 50 ملّي ثانية (debounce) وإلا ستحسب الضغطة الواحدة كأنها كثيرة.",cap:"مع INPUT_PULLUP: المضغوط يعني LOW. يفاجئ الجميع مرة."},
 code:`// Arduino C++: button with the built-in pull-up and a simple debounce
const int BTN = 2;
bool last = HIGH;
unsigned long changed = 0;

void setup() { pinMode(BTN, INPUT_PULLUP); Serial.begin(9600); }
void loop() {
  bool now = digitalRead(BTN);
  if (now != last && millis() - changed > 30) {
    changed = millis();
    last = now;
    if (now == LOW) Serial.println("pressed");
  }
}`},
{en:{title:"Sensors: from voltage to real units",tag:"read, average, calibrate",body:"A sensor turns something in the world into a voltage or a number. Analog sensors, such as a light-dependent resistor in a voltage divider or a TMP36 temperature chip, give a voltage that analogRead turns into 0 to 1023 on a 5 V Uno, about 4.9 mV per step. Digital sensors, such as the DHT22 or the BMP280, do the conversion inside and send a finished number over a bus like I2C. An ultrasonic sensor such as the HC-SR04 sends a pulse, and its echo pin stays HIGH for the round-trip time; the distance in cm is about that time in microseconds divided by 58. Three habits make readings trustworthy. Average several readings, because every reading has noise. Calibrate: compare the sensor with a trusted reference and correct the offset. And convert to real units with the formula from the datasheet, which also tells you the voltage the sensor can safely take.",cap:"Average the noise, calibrate the offset, then convert to real units."},
 ar:{title:"المستشعرات: من الجهد إلى وحدات حقيقية",tag:"اقرأ وخذ المتوسط وعاير",body:"المستشعر يحوّل شيئًا في العالم إلى جهد أو رقم. المستشعرات التناظرية، مثل مقاومة حساسة للضوء داخل مقسّم جهد أو شريحة الحرارة TMP36، تعطي جهدًا يحوّله analogRead إلى رقم من 0 إلى 1023 على أونو 5 فولت، أي نحو 4.9 ملّي فولت للخطوة. والمستشعرات الرقمية، مثل DHT22 و BMP280، تُجري التحويل بداخلها وترسل رقمًا جاهزًا عبر ناقل مثل I2C. وحساس الموجات فوق الصوتية HC-SR04 يرسل نبضة، ويبقى طرف الصدى HIGH طوال زمن الذهاب والإياب؛ والمسافة بالسنتيمتر تساوي تقريبًا ذلك الزمن بالميكروثانية مقسومًا على 58. وثلاث عادات تجعل القراءات موثوقة. خذ متوسط عدة قراءات لأن كل قراءة فيها ضجيج. ومعايرة: قارن المستشعر بمرجع موثوق وصحّح الانحراف. وحوّل إلى وحدات حقيقية بمعادلة ورقة البيانات، وهي أيضًا تخبرك بالجهد الذي يتحمله المستشعر بأمان.",cap:"خذ متوسط الضجيج، وعاير الانحراف، ثم حوّل إلى وحدات حقيقية."},
 code:`// Read a TMP36 temperature sensor on A0, averaged, in degrees Celsius
const int SENSOR_PIN = A0;

float readCelsius() {
  long total = 0;
  for (int i = 0; i < 10; i++) {         // average 10 readings to cut noise
    total += analogRead(SENSOR_PIN);
    delay(5);
  }
  float raw = total / 10.0;
  float volts = raw * 5.0 / 1023.0;      // 0..1023 -> 0..5 V on an Uno
  return (volts - 0.5) * 100.0;          // TMP36: 10 mV per degree, 0.5 V at 0 C
}

void setup() { Serial.begin(9600); }

void loop() {
  Serial.println(readCelsius());
  delay(1000);
}`}
];

/* ---------- Robotics: project builds ---------- */
const PROJECTS=[
{en:{title:"Night light with a light sensor",tag:"Arduino · beginner · 30 min",body:"Build a lamp that turns itself on when the room gets dark. Parts: Arduino Uno, LDR (light-dependent resistor), 10 kΩ resistor, LED, 220 Ω resistor, breadboard, jumper wires. The LDR and the 10 kΩ resistor form a voltage divider whose middle voltage rises and falls with the light; read it on A0. The LED sits on pin 9 with its resistor, and PWM fades it in as the room darkens. Along the way you practise analog input, PWM and map(), the three skills behind most sensor projects.",cap:"Stretch goal: add a button that switches between auto and always-on."},
 ar:{title:"أباجورة بحساس ضوء",tag:"أردوينو · مبتدئ · 30 دقيقة",body:"ابنِ مصباحًا يشتغل وحده عندما تُظلم الغرفة. القطع: أردوينو أونو، حساس ضوء LDR ، مقاومة 10 كيلو أوم، LED ، مقاومة 220 أوم، لوحة تجارب، أسلاك. يشكّل الـ LDR والمقاومة 10 كيلو مقسّم جهد يعلو جهد وسطه وينخفض مع الضوء؛ اقرأه على الطرف A0. والـ LED على الطرف 9 مع مقاومته، والـ PWM يزيد سطوعه تدريجيًا كلما أظلمت الغرفة. وفي الطريق تتمرن على المدخل التناظري والـ PWM ودالة map()، وهي المهارات الثلاث وراء أغلب مشاريع الحساسات.",cap:"تحدٍّ: أضف زرًا يبدّل بين الوضع التلقائي والتشغيل الدائم."},
 code:`const int LDR = A0, LED = 9;
void setup() { pinMode(LED, OUTPUT); }
void loop() {
  int light = analogRead(LDR);              // 0 dark .. 1023 bright (depends on wiring)
  int glow = map(light, 0, 1023, 255, 0);   // darker room = brighter LED
  analogWrite(LED, constrain(glow, 0, 255));
  delay(20);
}`},
{en:{title:"Parking sensor with ultrasonic distance",tag:"Arduino · beginner · 45 min",body:"Build a car-parking beeper with sound. Parts: Arduino Uno, HC-SR04 ultrasonic sensor, buzzer, LED, resistor. The sensor sends a 40 kHz ping and times the echo; distance = time × speed of sound / 2 (about 343 m/s), divided by two because the sound goes there and back. The closer the object, the faster the buzzer beeps. This is the same time-of-flight idea behind radar altimeters and lidar, with sound instead of radio or light.",cap:"Sound travels about 29 microseconds per centimetre, and the ping goes there and back."},
 ar:{title:"حساس ركنة بالموجات فوق الصوتية",tag:"أردوينو · مبتدئ · 45 دقيقة",body:"ابنِ منبه ركنة بالصوت. القطع: أردوينو أونو، حساس موجات فوق صوتية HC-SR04، بازر، LED ، مقاومة. يرسل الحساس نبضة 40 كيلوهرتز ويقيس زمن صداها؛ والمسافة = الزمن × سرعة الصوت / 2 (نحو 343 م/ث)، والقسمة على اثنين لأن الصوت يذهب ويعود. وكلما اقترب الجسم أصدر البازر صفيرًا أسرع. وهي فكرة زمن الطيران نفسها في مقاييس الارتفاع الرادارية والليدار، لكن بالصوت بدل الراديو أو الضوء.",cap:"يقطع الصوت تقريبًا 29 ميكروثانية للسنتيمتر، والنبضة تذهب وتعود."},
 code:`const int TRIG = 7, ECHO = 8, BUZ = 5;
void setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); pinMode(BUZ, OUTPUT); }
long cm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;          // microseconds -> centimetres
}
void loop() {
  long d = cm();
  if (d > 0 && d < 100) { tone(BUZ, 2000, 40); }   // 0 = no echo, stay quiet
  delay(constrain(d * 4, 40, 400));         // closer = faster beeps
}`},
{en:{title:"Line-following robot",tag:"Arduino · intermediate · 2 hours",body:"Build a robot that steers itself along a black line. Parts: Arduino Uno, two IR line sensors, an L298N or TB6612 motor driver, two DC motors with wheels, a chassis, a battery pack. The logic is beautifully simple: if the left sensor sees the line, steer left; if the right one does, steer right; if both do, go straight. Start slow so the corrections stay gentle, then upgrade to proportional control, the P in PID, so the steering gets smoother. Power the motors from the battery pack, never from the Arduino's 5 V pin.",cap:"Tip: power the motors from the battery pack, not from the Arduino 5 V pin."},
 ar:{title:"روبوت يتتبع الخط",tag:"أردوينو · متوسط · ساعتين",body:"ابنِ روبوتًا يوجّه نفسه على خط أسود. القطع: أردوينو أونو، حساسا خط IR ، مشغّل محركات L298N أو TB6612، محركان بعجلتين، هيكل، بطارية. والمنطق بسيط جميل: إن رأى الحساس الأيسر الخط فانعطف يسارًا، وإن رآه الأيمن فانعطف يمينًا، وإن رآه كلاهما فسِر مستقيمًا. ابدأ ببطء لتبقى التصحيحات لطيفة، ثم طوّر إلى تحكم تناسبي، وهو حرف P في PID ، فيصير التوجيه أنعم. وشغّل المحركات من البطارية، لا من طرف الـ5 فولت في الأردوينو أبدًا.",cap:"نصيحة: شغّل المحركات من البطارية، لا من طرف الـ5 فولت في الأردوينو."},
 code:`const int L = A0, R = A1;             // IR sensors
const int ENA = 5, ENB = 6, IN1 = 7, IN2 = 8, IN3 = 9, IN4 = 10;
void drive(int left, int right) {      // -255..255
  digitalWrite(IN1, left > 0);  digitalWrite(IN2, left < 0);
  digitalWrite(IN3, right > 0); digitalWrite(IN4, right < 0);
  analogWrite(ENA, abs(left)); analogWrite(ENB, abs(right));
}
void setup() { for (int p = 5; p <= 10; p++) pinMode(p, OUTPUT); }
void loop() {
  bool l = analogRead(L) > 500, r = analogRead(R) > 500;   // true = on the line
  if (l && r) drive(150, 150);
  else if (l) drive(40, 150);          // line is on the left: steer left
  else if (r) drive(150, 40);
  else drive(0, 0);
}`},
{en:{title:"Pi temperature and humidity logger",tag:"Raspberry Pi · beginner · 1 hour",body:"Turn a Raspberry Pi into a weather logger. Parts: Raspberry Pi, DHT22 temperature and humidity sensor, 10 kΩ resistor. The program reads the sensor every minute and appends a line with the time to a CSV file, which you later plot with Python. Sense, timestamp, store, analyse: those four steps are the seed of every telemetry system, including the ones on satellites.",cap:"Next step: send the numbers to a small web page or a phone app."},
 ar:{title:"مسجّل حرارة ورطوبة بالراسبيري باي",tag:"راسبيري باي · مبتدئ · ساعة",body:"حوّل الراسبيري باي إلى مسجّل طقس. القطع: راسبيري باي، حساس حرارة ورطوبة DHT22، مقاومة 10 كيلو أوم. يقرأ البرنامج الحساس كل دقيقة ويضيف سطرًا بالوقت في ملف CSV ترسمه لاحقًا ببايثون. استشعار، وختم زمني، وتخزين، وتحليل: هذه الخطوات الأربع هي بذرة كل نظام قياس عن بُعد، بما فيها التي على الأقمار.",cap:"الخطوة التالية: أرسل الأرقام إلى صفحة ويب صغيرة أو تطبيق هاتف."},
 code:`import csv, time
from datetime import datetime
import adafruit_dht, board

sensor = adafruit_dht.DHT22(board.D4)      # data pin on GPIO4

with open("log.csv", "a", newline="") as f:
    w = csv.writer(f)
    while True:
        try:
            w.writerow([datetime.now().isoformat(), sensor.temperature, sensor.humidity])
            f.flush()
        except RuntimeError:
            pass                            # DHT sensors sometimes miss a read
        time.sleep(60)`},
{en:{title:"Pi camera motion alarm",tag:"Raspberry Pi · intermediate · 2 hours",body:"Build a motion alarm with a camera. Parts: Raspberry Pi, camera module or USB webcam. The program grabs frames with OpenCV, subtracts the previous frame, and counts how many pixels changed; if many changed, something moved, so it saves a photo and can switch on an LED or buzzer. This frame-difference trick is how many real security cameras spot motion, and it is a first step into computer vision on a robot.",cap:"Lighting changes also trigger it. Raise the threshold if it is too sensitive."},
 ar:{title:"إنذار حركة بكاميرا الباي",tag:"راسبيري باي · متوسط · ساعتين",body:"ابنِ منبه حركة بالكاميرا. القطع: راسبيري باي، كاميرا أو ويب كام USB. يلتقط البرنامج إطارات بـ OpenCV ، ويطرح الإطار السابق، ويعدّ كم بكسل تغيّر؛ فإن تغيّر الكثير فهناك شيء تحرك، فيحفظ صورة ويمكنه تشغيل LED أو بازر. وحيلة طرح الإطارات هذه هي طريقة كثير من كاميرات المراقبة الحقيقية في كشف الحركة، وهي أول خطوة في الرؤية الحاسوبية على روبوت.",cap:"تغيّر الإضاءة يشغّله أيضًا. ارفع الحد إن كان حساسًا أكثر من اللازم."},
 code:`import cv2

cam = cv2.VideoCapture(0)
_, prev = cam.read()
prev = cv2.GaussianBlur(cv2.cvtColor(prev, cv2.COLOR_BGR2GRAY), (21, 21), 0)

while True:
    ok, frame = cam.read()
    if not ok:
        break
    gray = cv2.GaussianBlur(cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY), (21, 21), 0)
    diff = cv2.threshold(cv2.absdiff(prev, gray), 25, 255, cv2.THRESH_BINARY)[1]
    if cv2.countNonZero(diff) > 5000:
        cv2.imwrite("motion.jpg", frame)
        print("Motion!")
    prev = gray`},
{en:{title:"CanSat-style telemetry probe",tag:"Arduino + Pi · advanced · weekend",body:"A CanSat is a mini satellite the size of a soda can, launched on a rocket or a drone, and you can build its core idea on your desk. An Arduino reads a pressure and temperature sensor (BMP280) and an accelerometer, and sends one line of data every second over a radio module (or Bluetooth for bench testing). A Raspberry Pi on the ground receives each line, checks it, logs it and plots it. Design your packet like the pros: time, pressure, temperature, acceleration, plus a checksum so the receiver can reject corrupted lines. You have now practised sensors, serial protocols, packet design and telemetry: the daily skills of a satellite team. The code below has both halves: the Arduino sender and the Raspberry Pi receiver.",cap:"Design a packet: time, pressure, temperature, acceleration, and a checksum so the receiver can reject corrupted lines."},
 ar:{title:"مجس قياس عن بعد على طريقة CanSat",tag:"أردوينو + باي · متقدم · أجازة",body:"الـ CanSat قمر صناعي صغير بحجم علبة مشروب غازي، يُطلق بصاروخ أو درون، ويمكنك بناء فكرته الأساسية على مكتبك. يقرأ الأردوينو حساس ضغط وحرارة (BMP280) ومقياس تسارع، ويرسل سطر بيانات واحدًا كل ثانية عبر وحدة راديو (أو بلوتوث للتجربة على المكتب). وراسبيري باي على الأرض تستقبل كل سطر وتتحقق منه وتسجله وترسمه. وصمّم حزمتك مثل المحترفين: الوقت والضغط والحرارة والتسارع، ومعها checksum لكي يرفض المستقبِل الأسطر التالفة. هكذا تدربت على الحساسات والبروتوكولات التسلسلية وتصميم الحزم والقياس عن بُعد: مهارات فريق الأقمار اليومية. الكود في الأسفل فيه النصفان: مرسل أردوينو ومستقبِل راسبيري باي.",cap:"صمّم الحزمة: الوقت والضغط والحرارة والتسارع و checksum لكي يرفض المستقبِل الأسطر التالفة."},
 code:`// ===== PART 1: Arduino sender (upload this to the Uno) =====
// Packet: seconds,pressure_hpa,temp_c,accel_g*CHECKSUM
#include <Wire.h>
#include <Adafruit_BMP280.h>            // Library Manager: "Adafruit BMP280 Library"

Adafruit_BMP280 bmp;                    // pressure + temperature over I2C
const int ACCEL_PIN = A0;               // one axis of an analog accelerometer
const float ZERO_G_COUNTS = 512.0;      // calibrate: the raw reading when it lies still
const float COUNTS_PER_G = 100.0;       // calibrate: counts per 1 g, from the datasheet

void setup() {
  Serial.begin(9600);                   // to the radio module (or Bluetooth for testing)
  if (!bmp.begin(0x76)) {               // some boards use address 0x77
    while (1) {}                        // stop if the sensor is not found
  }
}

void loop() {
  char tb[12], pb[12], cb[12], gb[12], body[56];
  float g = (analogRead(ACCEL_PIN) - ZERO_G_COUNTS) / COUNTS_PER_G;
  dtostrf(millis() / 1000.0, 1, 1, tb);
  dtostrf(bmp.readPressure() / 100.0, 1, 1, pb);
  dtostrf(bmp.readTemperature(), 1, 1, cb);
  dtostrf(g, 1, 2, gb);
  snprintf(body, sizeof(body), "%s,%s,%s,%s", tb, pb, cb, gb);

  byte checksum = 0;
  for (int i = 0; body[i] != 0; i++) checksum ^= body[i];   // XOR of every character

  Serial.print(body);
  Serial.print('*');
  if (checksum < 16) Serial.print('0');                     // always two hex digits
  Serial.println(checksum, HEX);
  delay(1000);                                              // one packet per second
}

# ===== PART 2: Raspberry Pi receiver (run with python3 receiver.py) =====
# pip install pyserial   (inside your virtual environment)
import serial

def checksum(text):
    c = 0
    for ch in text:
        c ^= ord(ch)
    return c

def parse(line):
    try:
        body, _, given = line.strip().partition("*")
        if int(given, 16) != checksum(body):
            return None                       # corrupted packet
        t, p, temp, g = body.split(",")
        return {"t": float(t), "hpa": float(p), "c": float(temp), "g": float(g)}
    except ValueError:
        return None                           # half a line, or not a number

# The radio's USB adapter usually appears as /dev/ttyUSB0 (check with: ls /dev/ttyUSB*)
port = serial.Serial("/dev/ttyUSB0", 9600, timeout=2)
while True:
    line = port.readline().decode(errors="ignore")
    packet = parse(line) if line else None
    if packet:
        print(packet)`},
{en:{title:"Mini-project: obstacle-avoiding car",tag:"end of course",body:"End-of-course mini-project. Build a small car that drives forward and avoids obstacles. It uses everything from this course: safe wiring, an ultrasonic sensor, PWM motors, if/else decisions and testing. Checklist: 1) Read the power and safety lesson and wire with the battery disconnected. 2) Run the Python test first and check that the output matches. 3) Upload the sketch with the wheels off the ground. 4) Hold your hand 40, 25 and 10 cm in front of the sensor and watch the wheels forward, turn and back up. 5) Put the car on the floor and tune the 15 and 30 cm limits. You can now: wire a sensor and a motor driver, turn a sensor reading into a decision, and test logic before you power the hardware.",cap:"Test the logic first, then the wheels."},
 ar:{title:"مشروع مصغّر: سيارة تتجنب العوائق",tag:"نهاية الكورس",body:"مشروع نهاية الكورس. ابنِ سيارة صغيرة تسير للأمام وتتجنب العوائق. يستعمل المشروع كل ما تعلمته: التوصيل الآمن، ومستشعر الموجات فوق الصوتية، ومحركات PWM ، وقرارات if/else ، والاختبار. قائمة الخطوات: 1) اقرأ درس الكهرباء والأمان ووصّل والبطارية مفصولة. 2) شغّل اختبار بايثون أولًا وتأكد أن الناتج يطابق المتوقع. 3) ارفع الكود والعجلات مرفوعة عن الأرض. 4) ضع يدك على بعد 40 و25 و10 سم أمام المستشعر وشاهد العجلات تتقدم ثم تدور ثم ترجع. 5) ضع السيارة على الأرض وعدّل حدّي 15 و30 سم. صرت الآن تستطيع: توصيل مستشعر ومشغّل محركات، وتحويل قراءة المستشعر إلى قرار، واختبار المنطق قبل تشغيل العتاد.",cap:"اختبر المنطق أولًا ثم العجلات."},
 code:`// ===== Mini-project: obstacle-avoiding car (Arduino Uno + HC-SR04 + motor driver) =====
const int TRIG = 9, ECHO = 10;
const int LEFT_FWD = 5, LEFT_BACK = 6, RIGHT_FWD = 3, RIGHT_BACK = 11;   // PWM pins to the motor driver

float readCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long us = pulseIn(ECHO, HIGH, 30000);           // give up after 30 ms
  if (us == 0) return 0;                          // 0 means "no echo"
  return us * 0.0343 / 2.0;                       // sound travels 0.0343 cm per microsecond, there and back
}

void drive(int lf, int lb, int rf, int rb) {
  analogWrite(LEFT_FWD, lf);  analogWrite(LEFT_BACK, lb);
  analogWrite(RIGHT_FWD, rf); analogWrite(RIGHT_BACK, rb);
}

void setup() {
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  pinMode(LEFT_FWD, OUTPUT); pinMode(LEFT_BACK, OUTPUT);
  pinMode(RIGHT_FWD, OUTPUT); pinMode(RIGHT_BACK, OUTPUT);
}

void loop() {
  float cm = readCm();
  if (cm == 0)      drive(0, 0, 0, 0);            // no echo: stop and check the wiring
  else if (cm < 15) drive(0, 150, 0, 150);        // too close: back up
  else if (cm < 30) drive(150, 0, 0, 150);        // close: spin to turn
  else              drive(180, 0, 180, 0);        // clear: drive forward
  delay(60);
}

# ===== Test the decision logic on your laptop first (python3 car_test.py) =====
def decide(cm):
    if cm <= 0:  return "stop"
    if cm < 15:  return "back"
    if cm < 30:  return "turn"
    return "forward"

readings = [80, 45, 28, 14, 60, 0]
print([decide(d) for d in readings])
# expected: ['forward', 'forward', 'turn', 'back', 'forward', 'stop']`}
];

/* ---------- Space: more concept cards ---------- */
const SPACE_MORE=[
{en:{title:"Rockets and the rocket equation",tag:"why we need stages",body:"A rocket moves forward by throwing mass backwards: hot gas out of the nozzle one way, the rocket the other. The Tsiolkovsky rocket equation, <bdi dir='ltr'>Δv = ve × ln(m0 / mf)</bdi>, says your speed change depends on the exhaust speed ve and the logarithm of the full-to-empty mass ratio. The logarithm is the tyrant: doubling the fuel does not double the delta-v, so reaching low orbit needs about 9.3 to 10 km/s once gravity and drag losses are counted, and most of a rocket is fuel. Staging drops empty tanks so the rest does not carry dead weight. And launching eastward borrows up to about 0.46 km/s of Earth's spin for free.",cap:"Doubling the fuel does not double the speed gain: the logarithm is why space is hard."},
 ar:{title:"الصواريخ ومعادلة الصاروخ",tag:"لماذا نحتاج إلى مراحل",body:"يدفع الصاروخ نفسه إلى الأمام بقذف كتلة إلى الخلف: غاز ساخن من الفوهة في اتجاه، والصاروخ في الاتجاه الآخر. وتقول معادلة تسيولكوفسكي <bdi dir='ltr'>Δv = ve × ln(m0 / mf)</bdi> إن تغيّر سرعتك يعتمد على سرعة العادم ve وعلى لوغاريتم نسبة الكتلة الممتلئة إلى الفارغة. واللوغاريتم هو المستبد: مضاعفة الوقود لا تضاعف الدلتا-v، لذلك يحتاج الوصول إلى المدار المنخفض نحو 9.3 إلى 10 كم/ث بعد حساب خسائر الجاذبية والمقاومة، ويكون معظم الصاروخ وقودًا. وفصل المراحل يرمي الخزانات الفارغة لكي لا يحمل الباقي وزنًا ميتًا. والإطلاق نحو الشرق يستعير مجانًا حتى نحو 0.46 كم/ث من دوران الأرض.",cap:"مضاعفة الوقود لا تضاعف زيادة السرعة: اللوغاريتم هو سبب صعوبة الفضاء."},
 code:`import math

def delta_v(ve_km_s, m0, mf):
    return ve_km_s * math.log(m0 / mf)

# 3.3 km/s exhaust (kerosene/LOX-class engine), 90% of launch mass is propellant
print(round(delta_v(3.3, 100, 10), 2), "km/s")   # about 7.6 km/s from one stage`},
{en:{title:"Earth observation and remote sensing",tag:"satellites that look down",body:"Many satellites carry cameras that see far more than visible light, and each spectral band tells a different story. Near-infrared reflects strongly from healthy plants, thermal infrared shows heat, and radar (SAR) sees through clouds and at night. The famous vegetation index is <bdi dir='ltr'>NDVI = (NIR − Red) / (NIR + Red)</bdi>: close to 1 means dense healthy vegetation, near 0 means bare ground. When you compare satellites, two numbers matter most: resolution (metres per pixel) and revisit time (days between passes over the same place). Sun-synchronous orbits keep the lighting identical from pass to pass, which makes images easy to compare over time.",cap:"Example: Sentinel-2 sees about 10 m per pixel and revisits each place every few days."},
 ar:{title:"رصد الأرض والاستشعار عن بعد",tag:"أقمار تنظر إلى الأسفل",body:"كثير من الأقمار تحمل كاميرات ترى أكثر بكثير من الضوء المرئي، وكل نطاق طيفي يحكي قصة مختلفة. الأشعة تحت الحمراء القريبة تنعكس بقوة من النبات السليم، والحرارية تُظهر الحرارة، والرادار (SAR) يرى عبر السحاب وفي الليل. والمؤشر الأشهر للنباتات هو <bdi dir='ltr'>NDVI = (NIR − Red) / (NIR + Red)</bdi>: قريب من 1 يعني نباتات كثيفة سليمة، وقريب من 0 يعني أرضًا جرداء. وعند مقارنة الأقمار يهمّ رقمان: الدقة (متر لكل بكسل) وزمن إعادة المرور (الأيام بين مرورين فوق المكان نفسه). والمدارات المتزامنة مع الشمس تُبقي الإضاءة ثابتة من مرور إلى مرور، فيسهل مقارنة الصور عبر الزمن.",cap:"مثال: يرى Sentinel-2 نحو 10 أمتار للبكسل ويعود إلى المكان نفسه كل بضعة أيام."},
 code:`import numpy as np

nir = np.array([0.50, 0.45, 0.10])   # reflectance of 3 pixels: forest, crop, sand
red = np.array([0.05, 0.08, 0.09])

ndvi = (nir - red) / (nir + red)
print(ndvi.round(2))                 # [0.82 0.7  0.05]`},
{en:{title:"Radio links and frequency bands",tag:"how satellites talk",body:"Satellites talk by radio, and the frequency band is a trade. Lower bands (L, S) pass through weather easily and suit navigation and mobile services: GPS L1 is 1575.42 MHz. Higher bands (X, Ku, Ka) carry far more data but suffer in heavy rain. Whatever the band, signals weaken with distance: free-space path loss in dB is <bdi dir='ltr'>20·log10(d in km) + 20·log10(f in MHz) + 32.44</bdi>, so a GEO link at 12 GHz loses about 205 dB. That is why ground stations use big dishes and satellites use sensitive receivers, and why engineers add everything up in a link budget to check the signal survives.",cap:"Rule of thumb: doubling the distance or the frequency costs 6 dB."},
 ar:{title:"وصلات الراديو ونطاقات التردد",tag:"كيف تتحدث الأقمار",body:"تتحدث الأقمار بالراديو، واختيار النطاق مقايضة. النطاقات المنخفضة (L وS) تعبر الطقس بسهولة وتناسب الملاحة والهاتف: تردد GPS L1 هو 1575.42 ميغاهرتز. والنطاقات العالية (X و Ku و Ka) تحمل بيانات أكثر بكثير لكنها تتأثر بالمطر الغزير. وأيًّا كان النطاق، تضعف الإشارة مع المسافة: الفقد في الفضاء الحر بالديسيبل هو <bdi dir='ltr'>20·log10(d بالكم) + 20·log10(f بالميغاهرتز) + 32.44</bdi>، فوصلة GEO على 12 غيغاهرتز تفقد نحو 205 ديسيبل. ولهذا تستخدم المحطات الأرضية أطباقًا كبيرة والأقمار مستقبِلات حساسة، ويجمع المهندسون كل شيء في link budget ليتأكدوا أن الإشارة تصل قوية بما يكفي.",cap:"قاعدة سريعة: مضاعفة المسافة أو التردد تكلّف 6 ديسيبل."},
 code:`import math

def fspl_db(distance_km, freq_mhz):
    return 20 * math.log10(distance_km) + 20 * math.log10(freq_mhz) + 32.44

print(round(fspl_db(36000, 12000), 1))   # GEO, Ku-band: ~205.1 dB
print(round(fspl_db(550, 2200), 1))      # LEO, S-band: ~154.1 dB`},
{en:{title:"Space weather and radiation",tag:"the Sun affects electronics",body:"The Sun is not quiet: it sends a constant solar wind and sometimes bursts of flares and coronal mass ejections. Charged particles can flip bits in memory (single-event upsets), slowly damage solar cells, and charge a satellite's surface until it discharges like static. Earth's radiation belts (the Van Allen belts) are worse, so orbits and shielding are chosen with them in mind, and the ionosphere delays GNSS signals, which storms make worse. Spacecraft fight back with error-correcting memory, watchdog timers that restart a frozen computer, and radiation-tolerant parts.",cap:"A watchdog timer resets the computer if the software stops responding. Add one to your own robots too."},
 ar:{title:"طقس الفضاء والإشعاع",tag:"الشمس تؤثر في الإلكترونيات",body:"الشمس ليست هادئة: ترسل رياحًا شمسية دائمة وأحيانًا انفجارات من التوهجات والانبعاثات الكتلية الإكليلية. تقلب الجسيمات المشحونة بتات في الذاكرة (اضطرابات الحدث الواحد)، وتتلف الخلايا الشمسية ببطء، وقد تشحن سطح القمر حتى يفرغ شحنته كالكهرباء الساكنة. وأحزمة الإشعاع حول الأرض (أحزمة فان ألين) أشد، فتُختار المدارات والتدريع مع وضعها في الحسبان، ويؤخر الأيونوسفير إشارات الـ GNSS وتزيد العواصف هذا التأخير سوءًا. وتدافع المركبات عن نفسها بذاكرة مصححة للأخطاء، ومؤقتات حارسة (watchdog) تعيد تشغيل الحاسوب المتجمد، وقطع تتحمل الإشعاع.",cap:"الـ watchdog يعيد تشغيل الحاسوب إن توقف البرنامج عن الاستجابة. أضفه إلى روبوتاتك أنت أيضًا."}},
{en:{title:"Mini-project: LEO to GEO delta-v budget",tag:"end of course",body:"End-of-course mini-project. Work out how much speed change a trip from a 400 km orbit to geostationary orbit costs. Checklist: 1) Read the Hohmann and vis-viva lessons. 2) Run the code and check it prints the expected numbers. 3) Change r1 to 600 km and predict whether the total goes up or down before you run it. 4) Change the target to a 20,200 km GPS-type orbit (r2 = 26578) and compare. You can now: find the speed at any point of an orbit with vis-viva, plan a two-burn transfer, and turn a mission goal into a delta-v number.",cap:"Two burns, one number: your delta-v."},
 ar:{title:"مشروع مصغّر: ميزانية دلتا-v من LEO إلى GEO",tag:"نهاية الكورس",body:"مشروع نهاية الكورس. احسب كم يكلّف تغيير السرعة في رحلة من مدار ارتفاعه 400 كم إلى المدار الثابت بالنسبة للأرض. الخطوات: 1) اقرأ درسي هومان و vis-viva. 2) شغّل الكود وتأكد أنه يطبع الأرقام المتوقعة. 3) غيّر r1 إلى 600 كم وتوقّع هل يزيد المجموع أم ينقص قبل التشغيل. 4) غيّر الهدف إلى مدار من نوع GPS (r2 = 26578) وقارن. صرت الآن تستطيع: حساب السرعة عند أي نقطة من المدار بمعادلة vis-viva ، وتخطيط انتقال بدفعتين، وتحويل هدف المهمة إلى رقم دلتا-v.",cap:"دفعتان ورقم واحد: دلتا-v."},
 code:`# Mini-project: how much speed change does a trip from low orbit to GEO cost?
# Run: python3 geo_budget.py
from math import sqrt, pi

MU = 398600.4418            # Earth's GM in km^3/s^2
R_EARTH = 6378.137          # km
r1 = R_EARTH + 400          # start: a 400 km circular orbit
r2 = 42164.0                # target: geostationary radius

a = (r1 + r2) / 2           # the transfer ellipse's semi-major axis
v1 = sqrt(MU / r1)                          # circular speed at the start
vp = sqrt(MU * (2 / r1 - 1 / a))            # vis-viva: speed at the low end of the ellipse
va = sqrt(MU * (2 / r2 - 1 / a))            # vis-viva: speed at the high end of the ellipse
v2 = sqrt(MU / r2)                          # circular speed at GEO

burn1 = vp - v1             # first push: stretch the circle into an ellipse
burn2 = v2 - va             # second push: round it off at GEO
trip_hours = pi * sqrt(a**3 / MU) / 3600    # half an ellipse

print("burn 1:", round(burn1, 2), "km/s")
print("burn 2:", round(burn2, 2), "km/s")
print("total :", round(burn1 + burn2, 2), "km/s")
print("coast :", round(trip_hours, 1), "hours")
# expected: burn 1: 2.4, burn 2: 1.46, total: 3.85, coast: 5.3`}
];

/* ---------- AI: more lessons ---------- */
const AI_MORE=[
{en:{title:"A neuron and a neural network",tag:"weights, bias, activation",body:"An artificial neuron does three things: it multiplies each input by a weight, adds everything up with a bias, and passes the result through an activation function such as ReLU, which keeps positive values and zeroes the rest. A layer is many neurons side by side, and a network is layers stacked on layers. Training means adjusting all the weights to shrink the error, by gradient descent: measure which way is downhill on the error surface and take a small step, many thousands of times. Deep learning is just many layers; the idea inside each neuron stays this simple.",cap:"Deep learning is just many layers. The idea per neuron stays this simple."},
 ar:{title:"النيورون والشبكة العصبية",tag:"أوزان وانحياز ودالة تنشيط",body:"النيورون الصناعي يفعل ثلاثة أشياء: يضرب كل مدخل في وزن، ويجمع الكل مع انحياز (bias)، ويمرر الناتج في دالة تنشيط مثل ReLU التي تُبقي القيم الموجبة وتصفّر الباقي. والطبقة نيورونات كثيرة متجاورة، والشبكة طبقات فوق طبقات. والتدريب يعني تعديل كل الأوزان لتصغير الخطأ بطريقة انحدار التدرج: قِس أين الاتجاه الهابط على سطح الخطأ واخطُ خطوة صغيرة، آلاف المرات. والتعلم العميق طبقات كثيرة فقط؛ أما فكرة كل نيورون فتبقى بهذه البساطة.",cap:"التعلم العميق طبقات كثيرة فقط. وفكرة كل نيورون بسيطة بهذا الشكل."},
 code:`import numpy as np

def relu(x):
    return np.maximum(0, x)

x = np.array([0.5, -1.0, 2.0])       # inputs
w = np.array([0.8, 0.2, -0.5])       # weights
b = 0.1                              # bias

z = np.dot(x, w) + b                 # weighted sum
print(relu(z))                       # the neuron output

# Learning = nudging w and b to reduce the error, many small steps.`},
{en:{title:"Is the model any good? Accuracy, precision, recall",tag:"evaluation",body:"Accuracy alone can fool you. If only 1 percent of sensor readings are faults, a model that always says normal is 99 percent accurate and completely useless. The confusion matrix fixes the blind spot by counting true and false positives and negatives. Two questions then matter: precision asks, of the alarms it raised, how many were real; recall asks, of the real faults, how many did it catch. The F1 score blends the two into one number, so a model cannot hide a weak side. And always test on data the model never saw in training, or you are grading its memory, not its skill.",cap:"In safety systems, missing a real fault (low recall) is usually worse than a false alarm."},
 ar:{title:"هل النموذج جيد؟ الدقة والـ Precision والـ Recall",tag:"التقييم",body:"الدقة (accuracy) وحدها قد تخدعك. إن كان 1% فقط من قراءات الحساس أعطالًا، فنموذج يقول «طبيعي» دائمًا دقته 99% ولا فائدة منه إطلاقًا. ومصفوفة الالتباس تعالج هذا العمى بعدّ الإيجابيات والسلبيات الصحيحة والخاطئة. وعندها يهمّ سؤالان: الـ Precision يسأل: من الإنذارات التي أطلقها، كم كان حقيقيًا؟ والـ Recall يسأل: من الأعطال الحقيقية، كم التقط؟ ودرجة F1 تدمج الاثنين في رقم واحد فلا يستطيع النموذج إخفاء ضعفه. واختبر دائمًا على بيانات لم يرها النموذج في التدريب، وإلا فأنت تقيّم ذاكرته لا مهارته.",cap:"في أنظمة الأمان، تفويت عطل حقيقي (recall قليل) غالبًا أسوأ من إنذار كاذب."},
 code:`from sklearn.metrics import confusion_matrix, precision_score, recall_score

truth = [0, 0, 0, 0, 0, 0, 1, 1, 0, 1]   # 1 = real fault
pred  = [0, 0, 0, 1, 0, 0, 1, 0, 0, 1]   # what the model said

print(confusion_matrix(truth, pred))
print("precision", precision_score(truth, pred))   # 2 of 3 alarms were real
print("recall   ", recall_score(truth, pred))      # caught 2 of 3 real faults`},
{en:{title:"Cleaning data with pandas",tag:"real data is messy",body:"Most of an AI project is data work, not modelling. pandas gives you tables (DataFrames), and the usual routine is: load a CSV, look at it (head, describe), handle missing values (drop rows or fill them), fix wrong types, remove impossible values, and scale numbers so one big feature does not dominate the others. Good data beats a fancier model every time, which is why experienced teams spend most of their effort here.",cap:"Garbage in, garbage out. Always plot the data before you trust it."},
 ar:{title:"تنظيف البيانات بـ pandas",tag:"البيانات الحقيقية ليست نظيفة",body:"أغلب مشروع الذكاء الاصطناعي عمل على البيانات لا على النموذج. ومكتبة pandas تعطيك جداول (DataFrames)، والروتين المعتاد: حمّل ملف CSV ، وانظر فيه (head و describe)، وتعامل مع القيم الناقصة (احذف الصفوف أو عوّضها)، وصحّح الأنواع الخاطئة، وأزل القيم المستحيلة، وقِس الأرقام بمقياس واحد لئلا تسيطر خاصية كبيرة على الباقي. البيانات الجيدة تتفوق على نموذج أعقد في كل مرة، ولهذا تقضي الفرق الخبيرة معظم جهدها هنا.",cap:"مدخلات سيئة = مخرجات سيئة. ارسم البيانات دائمًا قبل أن تثق بها."},
 code:`import pandas as pd

df = pd.read_csv("log.csv", names=["time", "temp", "humidity"])
print(df.describe())                      # quick statistics

df["temp"] = df["temp"].fillna(df["temp"].median())   # fill missing values
df = df[(df["temp"] > -40) & (df["temp"] < 85)]       # drop impossible readings

# z-score scaling: mean 0, spread 1
df["temp_z"] = (df["temp"] - df["temp"].mean()) / df["temp"].std()
print(df.head())`}
];

/* ---------- Quizzes ---------- */
const QUIZ={
robotics:[
{en:{q:"Which Arduino Uno pins can do PWM?",o:["Pins marked with ~","Only A0 to A5","Only pin 13","All pins"]},ar:{q:"أي الأطراف في الأردوينو أونو تعمل بـ PWM ؟",o:["الأطراف التي عليها ~","A0 إلى A5 فقط","الطرف 13 فقط","كل الأطراف"]},a:0},
{en:{q:"What does the Raspberry Pi GPIO tolerate?",o:["5 V","3.3 V only","12 V","Any voltage"]},ar:{q:"ماذا تتحمل أطراف GPIO في الراسبيري باي؟",o:["5 فولت","3.3 فولت فقط","12 فولت","أي فولت"]},a:1},
{en:{q:"A 5 V pin, an LED dropping 2 V, 15 mA. What resistor?",o:["20 Ω","200 Ω","2 kΩ","1 MΩ"]},ar:{q:"طرف 5 فولت و LED يفقد 2 فولت و15 مللي أمبير. أي مقاومة مناسبة؟",o:["20 أوم","200 أوم","2 كيلو أوم","1 ميجا أوم"]},a:1},
{en:{q:"Why not drive a motor directly from a GPIO pin?",o:["Pins give only about 20 mA","Motors need data not power","It is illegal","Pins are always HIGH"]},ar:{q:"لماذا لا نشغّل محركًا مباشرة من طرف GPIO ؟",o:["الطرف يعطي نحو 20 مللي أمبير فقط","المحرك يحتاج بيانات لا كهرباء","ممنوع قانونًا","الأطراف دائمًا HIGH"]},a:0},
{en:{q:"What does INPUT_PULLUP do?",o:["Makes a pin an output","Keeps an open pin HIGH so a button press reads LOW","Doubles the voltage","Disables the pin"]},ar:{q:"ماذا تفعل INPUT_PULLUP ؟",o:["تجعل الطرف خرجًا","تترك الطرف المفتوح HIGH وضغطة الزر تُقرأ LOW","تضاعف الجهد","تعطّل الطرف"]},a:1}],
space:[
{en:{q:"At what altitude is a geostationary orbit?",o:["400 km","20,200 km","35,786 km","384,000 km"]},ar:{q:"ارتفاع المدار الثابت بالنسبة للأرض (GEO)؟",o:["400 كم","20,200 كم","35,786 كم","384,000 كم"]},a:2},
{en:{q:"Why does GNSS need at least four satellites?",o:["Three for position, one to fix the receiver clock error","Four antennas","For redundancy only","To see the Sun"]},ar:{q:"لماذا يحتاج الـ GNSS إلى 4 أقمار على الأقل؟",o:["ثلاثة للموقع وواحد لتصحيح خطأ ساعة المستقبِل","أربع هوائيات","للاحتياط فقط","ليرى الشمس"]},a:0},
{en:{q:"Kepler's second law says a satellite moves fastest at…",o:["Apogee","Perigee","The equator","Noon"]},ar:{q:"قانون كبلر الثاني: يكون القمر أسرع ما يمكن عند…",o:["الأوج","الحضيض","خط الاستواء","الظهر"]},a:1},
{en:{q:"What is a Sun-synchronous orbit good for?",o:["Seeing the same place at the same local solar time","Staying over one spot","Cheaper fuel","Talking to the Moon"]},ar:{q:"فيمَ يفيد المدار المتزامن مع الشمس؟",o:["يرى المكان نفسه في التوقيت الشمسي المحلي نفسه","الثبات فوق نقطة واحدة","وقود أرخص","الكلام مع القمر"]},a:0},
{en:{q:"Which sensor combination do rovers use where there is no GNSS?",o:["Only a compass","Visual odometry, IMU and SLAM","Only a clock","Radio stations"]},ar:{q:"ماذا تستخدم مركبات الاستكشاف عندما لا يتوفر GNSS ؟",o:["بوصلة فقط","Visual odometry و IMU و SLAM","ساعة فقط","محطات راديو"]},a:1}],
ai:[
{en:{q:"What does supervised learning need?",o:["Labelled examples","A robot","No data","Only a GPU"]},ar:{q:"ماذا يحتاج التعلم المُشرَف عليه؟",o:["أمثلة معنونة (labels)","روبوت","لا بيانات","بطاقة رسوميات فقط"]},a:0},
{en:{q:"A model that memorises training data but fails on new data is…",o:["Underfitting","Overfitting","Normalised","Converged"]},ar:{q:"النموذج الذي يحفظ بيانات التدريب ويفشل على الجديدة يسمى…",o:["Underfitting","Overfitting","Normalised","Converged"]},a:1},
{en:{q:"In k-NN, what does k mean?",o:["Number of neighbours that vote","Number of features","Kilobytes","Number of classes"]},ar:{q:"في k-NN ، ماذا تعني k؟",o:["عدد الجيران الذين يصوّتون","عدد الخصائص","كيلوبايت","عدد الفئات"]},a:0},
{en:{q:"Only 1% of readings are faults and a model says normal every time. Its accuracy is about…",o:["1%","50%","99%","0%"]},ar:{q:"1% فقط من القراءات أعطال ونموذج يقول طبيعي دائمًا. ما دقته تقريبًا؟",o:["1%","50%","99%","0%"]},a:2},
{en:{q:"Which library gives fast arrays in Python?",o:["NumPy","Turtle","random","time"]},ar:{q:"أي مكتبة تعطي مصفوفات سريعة في بايثون؟",o:["NumPy","Turtle","random","time"]},a:0}]
};

/* ---------- Did you know ---------- */
const FACTS=[
{en:"The ISS circles the Earth about every 92 minutes, so its crew sees around 16 sunrises a day.",ar:"تدور محطة الفضاء حول الأرض كل 92 دقيقة تقريبًا، فيرى طاقمها نحو 16 شروقًا في اليوم."},
{en:"An Arduino Uno's ATmega328P chip runs at 16 MHz and has only 2 KB of RAM, yet it can run a robot.",ar:"تعمل شريحة ATmega328P في الأردوينو أونو على 16 ميغاهرتز وفيها 2 كيلوبايت رام فقط، ومع ذلك تشغّل روبوتًا."},
{en:"GPS satellites carry atomic clocks. Without relativity corrections, positions would drift by about 11 km every day.",ar:"أقمار الـ GPS فيها ساعات ذرية. ولولا تصحيحات النسبية كانت المواقع ستنحرف نحو 11 كم كل يوم."},
{en:"The UAE's Hope probe reached Mars orbit in February 2021, the first Arab interplanetary mission.",ar:"وصل مسبار الأمل الإماراتي إلى مدار المريخ في فبراير 2021، وهو أول مهمة عربية بين الكواكب."},
{en:"The Raspberry Pi 4 is a full computer with up to 8 GB of RAM, in a board the size of a credit card.",ar:"الراسبيري باي 4 كمبيوتر كامل بذاكرة حتى 8 جيجا في لوحة بحجم بطاقة الائتمان."},
{en:"Sputnik 1, launched in 1957, weighed about 83 kg and beeped on two radio frequencies for around three weeks.",ar:"سبوتنيك 1 أُطلق عام 1957 ووزنه حوالي 83 كجم وظل يطلق نبضات راديو لحوالي ثلاثة أسابيع."}
];
