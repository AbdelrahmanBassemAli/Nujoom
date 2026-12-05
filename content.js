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
{en:{title:"Ohm's law and resistors",tag:"V = I × R",body:"Voltage (V) pushes current (I) through resistance (R). Ohm's law links them: V = I × R. Once an LED lights, its resistance drops sharply, so without a resistor it draws too much current and burns out. Example: a 5 V pin, an LED that drops about 2 V and likes about 15 mA: R = (5 − 2) / 0.015 = 200 Ω, so use 220 Ω.",cap:"Higher resistor value = dimmer LED, safer circuit. When unsure, start with 330 Ω."},
 ar:{title:"قانون أوم والمقاومات",tag:"V = I × R",body:"الجهد (V) يدفع التيار (I) في مقاومة (R). ويربط بينها قانون أوم: <bdi dir='ltr'>V = I × R</bdi>. تنخفض مقاومة الـLED بشدة بعد أن يضيء، فمن دون مقاومة يسحب تيارًا كبيرًا ويحترق. مثال: طرف 5 فولت وLED يفقد نحو 2 فولت ويريد 15 مللي أمبير: <bdi dir='ltr'>R = (5 − 2) / 0.015 = 200</bdi> أوم، أي استخدم 220 أوم.",cap:"مقاومة أكبر = LED أخفت ودائرة أكثر أمانًا. وإن لم تكن متأكدًا فابدأ بـ 330 أوم."},
 code:`# Ohm's law as a tiny Python helper
def resistor_for_led(supply_v, led_v, current_a):
    return (supply_v - led_v) / current_a

print(resistor_for_led(5, 2.0, 0.015))   # 200.0 ohms -> pick 220
print(resistor_for_led(3.3, 2.0, 0.010)) # 130.0 ohms -> pick 150`},
{en:{title:"Breadboard basics",tag:"build without soldering",body:"A breadboard has holes connected in hidden strips. The two long rails on the sides are for power (+) and ground (−). In the middle, each short column of five holes (a to e, and f to j) is connected, and the gap in the middle isolates the two halves, so a chip straddling the gap does not short its pins. Build in this order: power rails, components, signal wires, and plug in the power last.",cap:"Always connect GND of every board together (a common ground)."},
 ar:{title:"أساسيات البريدبورد",tag:"ابني من غير لحام",body:"في لوحة التجارب فتحات متصلة بشرائط مخفية. السكتان الطويلتان على الجانب للكهرباء (+) والأرضي (−). وفي الوسط كل عمود قصير من خمس فتحات (من a إلى e، ومن f إلى j) متصل ببعضه، والفاصل في الوسط يعزل النصفين، فالشريحة التي تقف على الفاصل لا تتلامس أطرافها. ابنِ بهذا الترتيب: سكك الكهرباء، ثم القطع، ثم أسلاك الإشارة، ثم وصّل الكهرباء في الآخر.",cap:"وصّل الأرضي GND في كل اللوحات ببعضها (أرضي مشترك)."}},
{en:{title:"Digital vs analog signals",tag:"HIGH/LOW or a range",body:"A digital signal has two states, HIGH (5 V or 3.3 V) and LOW (0 V): buttons, switches, motion sensors. An analog signal is any value in a range: a light sensor (LDR), a potentiometer, a temperature sensor. The Arduino Uno reads analog on A0 to A5 with a 10-bit converter, giving numbers 0 to 1023. The Raspberry Pi has no analog inputs, so you add an ADC chip such as the MCP3008.",cap:"analogRead(A0) returns 0 to 1023. Map it to what you need: a percentage, a voltage, an angle."},
 ar:{title:"إشارات رقمية وتناظرية",tag:"HIGH/LOW أو مدى كامل",body:"للإشارة الرقمية حالتان: HIGH (5 أو 3.3 فولت) وLOW (0 فولت): أزر ومفاتيح وحساسات حركة. أما التناظرية فأي قيمة في مدى: حساس ضوء (LDR) أو بوتنشيومتر أو حساس حرارة. يقرأ الأردوينو أونو التناظري على A0 إلى A5 بمحوّل 10 بت فيعطي أرقامًا من 0 إلى 1023. والراسبيري باي ليس فيه مداخل تناظرية، فتضيف شريحة ADC مثل MCP3008.",cap:"analogRead(A0) ترجع 0 إلى 1023. حوّلها إلى ما تحتاجه: نسبة أو فولت أو زاوية."},
 code:`# Arduino C++: read a light sensor and print it
int ldr = A0;
void setup() { Serial.begin(9600); }
void loop() {
  int value = analogRead(ldr);        // 0..1023
  float percent = value * 100.0 / 1023;
  Serial.println(percent);
  delay(500);
}`},
{en:{title:"PWM: faking analog with a digital pin",tag:"dim LEDs, drive servos",body:"PWM switches a pin ON and OFF very fast. The fraction of time it is ON is the duty cycle. 25 percent duty looks like a dim LED or a slow motor; 100 percent is full power. On the Uno, pins marked ~ (3, 5, 6, 9, 10, 11) do PWM with analogWrite(pin, 0 to 255). A hobby servo uses a different kind of PWM: a pulse every 20 ms whose width (about 1 to 2 ms) sets the angle.",cap:"analogWrite(9, 128) is about 50 percent duty."},
 ar:{title:"PWM: نعمل تناظري من طرف رقمي",tag:"تعتيم LED وتشغيل سيرفو",body:"الـPWM يفتح الطرف ويغلقه بسرعة كبيرة. والنسبة التي يكون فيها مشغّلًا تسمى duty cycle. 25 في المئة تبدو كـLED خافت أو محرك بطيء؛ و100 في المئة قوة كاملة. في الأونو الأطراف التي عليها ~ (3 و5 و6 و9 و10 و11) تعمل PWM بـ analogWrite(pin, من 0 إلى 255). أما السيرفو فيستخدم نوعًا آخر: نبضة كل 20 ملّي ثانية يحدد عرضها (نحو 1 إلى 2 ملّي ثانية) الزاوية.",cap:"analogWrite(9, 128) تعني تقريبًا 50 في المئة."},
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
{en:{title:"Talking to chips: UART, I2C and SPI",tag:"serial buses",body:"UART uses two wires (TX, RX) between two devices: your Arduino and the PC over USB, a GPS module. I2C uses two shared wires (SDA data, SCL clock) and gives every device an address, so many sensors share one bus. SPI uses four wires and is faster: displays, SD cards. Rule of thumb: UART for modules, I2C for many slow sensors, SPI for speed.",cap:"On the Uno: I2C is A4 (SDA) and A5 (SCL). On the Pi: GPIO2 (SDA) and GPIO3 (SCL)."},
 ar:{title:"الكلام مع الشرائح: UART وI2C وSPI",tag:"ناقلات تسلسلية",body:"يستخدم الـUART سلكين (TX وRX) بين جهازين: الأردوينو والحاسوب عبر USB، أو وحدة GPS. ويستخدم الـI2C سلكين مشتركين (SDA للبيانات وSCL للساعة) ولكل جهاز عنوان، فتشارك حساسات كثيرة ناقلًا واحدًا. والـSPI بأربعة أسلاك وأسرع: الشاشات وبطاقات SD. قاعدة سريعة: UART للوحدات، وI2C لحساسات كثيرة بطيئة، وSPI للسرعة.",cap:"في الأونو: I2C هو A4 (SDA) وA5 (SCL). وفي الباي: GPIO2 (SDA) وGPIO3 (SCL)."},
 code:`# Raspberry Pi: scan the I2C bus for sensors (after enabling I2C)
# in a terminal:  i2cdetect -y 1
from smbus2 import SMBus

with SMBus(1) as bus:
    # 0x76 is a common address for the BMP280 pressure sensor
    chip_id = bus.read_byte_data(0x76, 0xD0)
    print(hex(chip_id))`},
{en:{title:"Motors and drivers",tag:"never power a motor from a pin",body:"A GPIO pin can supply only about 20 mA, while a small motor needs hundreds. A pin must never drive a motor directly. Use a driver: a transistor for one direction, or an H-bridge (L298N, L293D, TB6612) to reverse direction and control speed with PWM. Give the motor its own supply, share the ground with the controller, and add a diode across the motor so the voltage spike does not hurt the board.",cap:"Servos have the driver built in. Steppers need a stepper driver."},
 ar:{title:"الموتورات والـDrivers",tag:"لا تشغّل محركًا من طرف مباشرة",body:"يعطي الطرف الواحد نحو 20 مللي أمبير فقط، والمحرك الصغير يحتاج مئات. لذلك لا يجوز للطرف أن يشغّل محركًا مباشرة. استخدم Driver: ترانزستورًا لاتجاه واحد، أو H-bridge (مثل L298N وL293D وTB6612) لعكس الاتجاه والتحكم في السرعة بالـPWM. أعطِ المحرك مصدر كهرباء خاصًا به، وشارك الأرضي مع المتحكم، وضع دايودًا على المحرك لئلا تضر الشرارة العكسية اللوحة.",cap:"السيرفو فيه الـDriver في داخله. والمحرك الخطوي يحتاج Stepper driver."}},
{en:{title:"Power and safety rules",tag:"protect your boards",body:"1) The Arduino Uno works at 5 V; the Raspberry Pi GPIO works at 3.3 V and is NOT 5 V tolerant: a 5 V signal into a Pi pin can destroy it. Use a level shifter or a voltage divider. 2) Check polarity before powering on. 3) Never short 5 V to GND. 4) Disconnect power before changing wires. 5) Keep the Pi on a proper 5 V / 3 A USB-C supply; weak supplies cause random reboots and the lightning-bolt warning.",cap:"Most dead boards come from wrong voltage or a short, not from code."},
 ar:{title:"قواعد الكهرباء والأمان",tag:"احمي لوحاتك",body:"1) يعمل الأردوينو أونو على 5 فولت؛ وأطراف الراسبيري باي تعمل على 3.3 فولت ولا تتحمل 5 فولت: إشارة 5 فولت تدخل طرف باي قد تحرقه. استخدم level shifter أو مقسّم جهد. 2) تأكد من القطبية قبل التشغيل. 3) لا توصّل 5 فولت بالأرضي أبدًا. 4) افصل الكهرباء قبل تغيير الأسلاك. 5) شغّل الباي على شاحن USB-C حقيقي 5 فولت / 3 أمبير؛ فالشواحن الضعيفة تسبب إعادة تشغيل عشوائية وعلامة البرق.",cap:"معظم اللوحات التي تتلف سببها جهد خاطئ أو ماس كهربائي، لا الشيفرة."}},
{en:{title:"Buttons: pull-ups and debouncing",tag:"stable inputs",body:"A button pin that is not connected to anything floats and reads random values. A pull-up resistor ties it to HIGH; pressing the button connects it to GND (LOW). Both the Uno (INPUT_PULLUP) and the Pi (gpiozero turns it on for you) have built-in pull-ups. Real buttons also bounce: they flicker for a few milliseconds when pressed. Ignore changes for about 20 to 50 ms (debounce) or you will count one press as many.",cap:"With INPUT_PULLUP, pressed means LOW. It surprises everyone once."},
 ar:{title:"الأزر: Pull-up وDebounce",tag:"مدخلات مستقرة",body:"طرف الزر إن لم يكن موصولًا بشيء يصبح عائمًا ويقرأ قيمًا عشوائية. ومقاومة pull-up تربطه بـ HIGH؛ وعند الضغط على الزر يتصل بالأرضي (LOW). في الأونو (INPUT_PULLUP) والباي (مكتبة gpiozero تفعّلها) pull-up جاهز. والأزر الحقيقية ترتعش: تومض بضعة ملّي ثوانٍ وقت الضغط. تجاهل التغييرات نحو 20 إلى 50 ملّي ثانية (debounce) وإلا ستحسب ضغطة واحدة كأنها كثيرة.",cap:"مع INPUT_PULLUP: المضغوط يعني LOW. يفاجئ الجميع مرة."},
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
}`}
];

/* ---------- Robotics: project builds ---------- */
const PROJECTS=[
{en:{title:"Night light with a light sensor",tag:"Arduino · beginner · 30 min",body:"Parts: Arduino Uno, LDR, 10 kΩ resistor, LED, 220 Ω resistor, breadboard, jumper wires. Build a voltage divider with the LDR and the 10 kΩ resistor, send its middle point to A0, and put the LED with its resistor on pin 9. When the room gets dark, the LED fades in. You practise analog input, PWM and map().",cap:"Stretch goal: add a button that switches between auto and always-on."},
 ar:{title:"أباجورة بحساس ضوء",tag:"أردوينو · مبتدئ · 30 دقيقة",body:"القطع: أردوينو أونو، LDR، مقاومة 10 كيلو، LED، مقاومة 220، لوحة تجارب، أسلاك. اصنع مقسّم جهد من الـLDR والمقاومة 10 كيلو، ووصّل نقطة المنتصف بـ A0، وضع الـLED ومقاومته على الطرف 9. عندما تُظلم الغرفة يضيء الـLED تدريجيًا. ستتمرن على المدخل التناظري والـPWM ودالة map().",cap:"تحدٍّ: أضف زرًا يبدّل بين الوضع التلقائي والتشغيل الدائم."},
 code:`const int LDR = A0, LED = 9;
void setup() { pinMode(LED, OUTPUT); }
void loop() {
  int light = analogRead(LDR);              // 0 dark .. 1023 bright (depends on wiring)
  int glow = map(light, 0, 1023, 255, 0);   // darker room = brighter LED
  analogWrite(LED, constrain(glow, 0, 255));
  delay(20);
}`},
{en:{title:"Parking sensor with ultrasonic distance",tag:"Arduino · beginner · 45 min",body:"Parts: Arduino Uno, HC-SR04 ultrasonic sensor, buzzer, LED, resistor. The sensor sends a 40 kHz ping and times the echo. Distance = time × speed of sound / 2 (about 343 m/s). The closer the object, the faster the buzzer beeps. This is the same time-of-flight idea behind radar altimeters and lidar.",cap:"Sound travels about 29 microseconds per centimetre, and the ping goes there and back."},
 ar:{title:"حساس ركنة بالموجات فوق الصوتية",tag:"أردوينو · مبتدئ · 45 دقيقة",body:"القطع: أردوينو أونو، حساس HC-SR04، بازر، LED، مقاومة. يرسل الحساس نبضة 40 كيلوهرتز ويقيس زمن الصدى. المسافة = الزمن × سرعة الصوت / 2 (نحو 343 م/ث). كلما اقترب الجسم أصدر البازر صفيرًا أسرع. وهي فكرة زمن الطيران نفسها في مقياس الارتفاع الراداري والليدار.",cap:"يقطع الصوت تقريبًا 29 ميكروثانية للسنتيمتر، والنبضة تذهب وتعود."},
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
  if (d < 100) { tone(BUZ, 2000, 40); }
  delay(constrain(d * 4, 40, 400));         // closer = faster beeps
}`},
{en:{title:"Line-following robot",tag:"Arduino · intermediate · 2 hours",body:"Parts: Arduino Uno, two IR line sensors, L298N or TB6612 motor driver, two DC motors with wheels, a chassis, a battery pack. The sensors see the dark line. If the left sensor sees the line, turn left; if the right one does, turn right; if both are on the line, go straight. Start slow, then add a proportional correction (the P in PID) for smooth driving.",cap:"Tip: power the motors from the battery pack, not from the Arduino 5 V pin."},
 ar:{title:"روبوت يتتبع الخط",tag:"أردوينو · متوسط · ساعتين",body:"القطع: أردوينو أونو، حساسا IR، مشغّل محركات L298N أو TB6612، محركان بعجلتين، هيكل، بطارية. تكشف الحساسات الخط الغامق. إن رأى الحساس الأيسر الخط فانعطف يسارًا، وإن رأى الأيمن فانعطف يمينًا، وإن كان الاثنان على الخط فسِر مستقيمًا. ابدأ ببطء، ثم أضف تصحيحًا تناسبيًا (الـP في PID) لحركة أنعم.",cap:"نصيحة: شغّل المحركات من البطارية، لا من طرف الـ5 فولت في الأردوينو."},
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
{en:{title:"Pi temperature and humidity logger",tag:"Raspberry Pi · beginner · 1 hour",body:"Parts: Raspberry Pi, DHT22 sensor, 10 kΩ resistor. Read the sensor every minute, append a line with the time to a CSV file, and later plot it with Python. This is the seed of every telemetry system: sense, timestamp, store, analyse.",cap:"Next step: send the numbers to a small web page or a phone app."},
 ar:{title:"مسجّل حرارة ورطوبة بالراسبيري باي",tag:"راسبيري باي · مبتدئ · ساعة",body:"القطع: راسبيري باي، حساس DHT22، مقاومة 10 كيلو. اقرأ الحساس كل دقيقة، وسجّل سطرًا بالوقت في ملف CSV، ثم ارسمه ببايثون. وهذه بذرة أي نظام قياس عن بُعد: استشعار، وختم زمني، وتخزين، وتحليل.",cap:"الخطوة التالية: أرسل الأرقام إلى صفحة ويب صغيرة أو تطبيق هاتف."},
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
{en:{title:"Pi camera motion alarm",tag:"Raspberry Pi · intermediate · 2 hours",body:"Parts: Raspberry Pi, camera module or USB webcam. Grab frames with OpenCV, subtract the previous frame, and count how many pixels changed. If many changed, something moved: save a photo and turn on an LED or buzzer. It is a first step toward real computer vision on a robot.",cap:"Lighting changes also trigger it. Raise the threshold if it is too sensitive."},
 ar:{title:"إنذار حركة بكاميرا الباي",tag:"راسبيري باي · متوسط · ساعتين",body:"القطع: راسبيري باي، كاميرا أو ويب كام USB. التقط إطارات بـOpenCV، واطرح الإطار السابق، وعدّ كم بكسل تغيّر. إن تغيّر الكثير فهناك شيء تحرك: احفظ صورة وشغّل LED أو بازرًا. وهي أول خطوة نحو الرؤية الحاسوبية الحقيقية على روبوت.",cap:"تغيّر الإضاءة يشغّله أيضًا. ارفع الحد إن كان حساسًا أكثر من اللازم."},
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
{en:{title:"CanSat-style telemetry probe",tag:"Arduino + Pi · advanced · weekend",body:"A CanSat is a mini satellite the size of a soda can, launched on a rocket or a drone. Build the idea: an Arduino reads a pressure and temperature sensor (BMP280) and an accelerometer, sends a data line over a radio module (or a Bluetooth module for testing) every second, and a Raspberry Pi on the ground receives, logs and plots it. You practise sensors, serial protocols, packet design and telemetry, the real skills of a satellite team.",cap:"Design a packet: time, pressure, temperature, acceleration, and a checksum so the receiver can reject corrupted lines."},
 ar:{title:"مجس قياس عن بعد على طريقة CanSat",tag:"أردوينو + باي · متقدم · أجازة",body:"الـCanSat قمر صناعي صغير بحجم علبة مشروب غازي، يُطلق بصاروخ أو درون. ابنِ الفكرة: أردوينو يقرأ حساس ضغط وحرارة (BMP280) ومقياس تسارع، ويرسل سطر بيانات عبر وحدة راديو (أو بلوتوث للتجربة) كل ثانية، وراسبيري باي على الأرض تستقبل وتسجل وترسم. ستتمرن على الحساسات وبروتوكولات التسلسلي وتصميم الحزم والقياس عن بُعد، وهي المهارات الحقيقية لفريق الأقمار.",cap:"صمّم الحزمة: الوقت والضغط والحرارة والتسارع وchecksum لكي يرفض المستقبِل الأسطر التالفة."},
 code:`# Ground-station side (Raspberry Pi): parse and verify a telemetry line
# line format:  t,pressure_hpa,temp_c,accel_g*checksum
def checksum(text):
    c = 0
    for ch in text:
        c ^= ord(ch)
    return c

def parse(line):
    body, _, given = line.strip().partition("*")
    if int(given, 16) != checksum(body):
        return None                       # corrupted packet
    t, p, temp, g = body.split(",")
    return {"t": float(t), "hpa": float(p), "c": float(temp), "g": float(g)}

print(parse("12.0,1012.5,31.2,1.01*" + format(checksum("12.0,1012.5,31.2,1.01"), "02X")))`}
];

/* ---------- Space: more concept cards ---------- */
const SPACE_MORE=[
{en:{title:"Rockets and the rocket equation",tag:"why we need stages",body:"A rocket pushes itself forward by throwing mass backwards. The Tsiolkovsky equation says <bdi dir='ltr'>Δv = ve × ln(m0 / mf)</bdi>: the speed change depends on the exhaust speed (ve) and the logarithm of the full-to-empty mass ratio. Reaching low Earth orbit needs about 9.3 to 10 km/s once gravity and drag losses are counted, so most of a rocket is fuel. Staging drops empty tanks so the rest does not carry dead weight. Launching eastward gives a free boost of up to about 0.46 km/s from Earth's spin.",cap:"Doubling the fuel does not double the speed gain: the logarithm is why space is hard."},
 ar:{title:"الصواريخ ومعادلة الصاروخ",tag:"لماذا نحتاج إلى مراحل",body:"يدفع الصاروخ نفسه إلى الأمام بأن يقذف كتلة إلى الخلف. تقول معادلة تسيولكوفسكي <bdi dir='ltr'>Δv = ve × ln(m0 / mf)</bdi>: يعتمد تغيّر السرعة على سرعة العادم (ve) ولوغاريتم نسبة الكتلة الممتلئة إلى الفارغة. الوصول إلى مدار أرضي منخفض يحتاج نحو 9.3 إلى 10 كم/ث بعد حساب خسائر الجاذبية والمقاومة، فمعظم الصاروخ وقود. وفصل المراحل يرمي الخزانات الفارغة لكي لا يحمل الباقي وزنًا ميتًا. والإطلاق نحو الشرق يعطي دفعة مجانية تصل إلى نحو 0.46 كم/ث من دوران الأرض.",cap:"مضاعفة الوقود لا تضاعف زيادة السرعة: اللوغاريتم هو سبب صعوبة الفضاء."},
 code:`import math

def delta_v(ve_km_s, m0, mf):
    return ve_km_s * math.log(m0 / mf)

# 3.3 km/s exhaust (kerosene/LOX-class engine), 90% of launch mass is propellant
print(round(delta_v(3.3, 100, 10), 2), "km/s")   # about 7.6 km/s from one stage`},
{en:{title:"Earth observation and remote sensing",tag:"satellites that look down",body:"Many satellites carry cameras that see more than visible light. Each spectral band shows something different: near-infrared reflects strongly from healthy plants, thermal infrared shows heat, radar (SAR) sees through clouds and at night. A famous index is <bdi dir='ltr'>NDVI = (NIR − Red) / (NIR + Red)</bdi>: close to 1 means dense healthy vegetation, near 0 bare ground. Resolution (metres per pixel) and revisit time (days between passes) are the two numbers to compare satellites. Sun-synchronous orbits give consistent lighting for comparing images over time.",cap:"Example: Sentinel-2 sees about 10 m per pixel and revisits each place every few days."},
 ar:{title:"رصد الأرض والاستشعار عن بعد",tag:"أقمار تنظر إلى الأسفل",body:"كثير من الأقمار تحمل كاميرات ترى أكثر من الضوء المرئي. كل نطاق طيفي يُظهر شيئًا مختلفًا: الأشعة تحت الحمراء القريبة تنعكس بقوة من النبات السليم، والحرارية تُظهر الحرارة، والرادار (SAR) يرى من خلال السحاب وفي الليل. ومؤشر مشهور هو <bdi dir='ltr'>NDVI = (NIR − Red) / (NIR + Red)</bdi>: قريب من 1 يعني نباتات كثيفة سليمة، وقريب من 0 أرضًا جرداء. والدقة (متر لكل بكسل) وزمن إعادة المرور (الأيام بين المرات) هما الرقمان اللذان تُقارَن بهما الأقمار. والمدارات المتزامنة مع الشمس تعطي إضاءة ثابتة لمقارنة الصور على مدى الوقت.",cap:"مثال: يرى Sentinel-2 نحو 10 أمتار للبكسل ويعود إلى المكان نفسه كل بضعة أيام."},
 code:`import numpy as np

nir = np.array([0.50, 0.45, 0.10])   # reflectance of 3 pixels: forest, crop, sand
red = np.array([0.05, 0.08, 0.09])

ndvi = (nir - red) / (nir + red)
print(ndvi.round(2))                 # [0.82 0.7  0.05]`},
{en:{title:"Radio links and frequency bands",tag:"how satellites talk",body:"Satellites talk by radio. Lower bands (L, S) pass through weather easily and suit navigation and mobile services: GPS L1 is 1575.42 MHz. Higher bands (X, Ku, Ka) carry far more data but suffer in heavy rain. Signals weaken with distance: free-space path loss in dB is 20·log10(d in km) + 20·log10(f in MHz) + 32.44. A GEO link at 12 GHz loses about 205 dB, so ground stations use big dishes and satellites use sensitive receivers. Engineers add everything in a link budget to check the signal is strong enough.",cap:"Rule of thumb: doubling the distance or the frequency costs 6 dB."},
 ar:{title:"وصلات الراديو ونطاقات التردد",tag:"كيف تتحدث الأقمار",body:"تتحدث الأقمار بالراديو. النطاقات المنخفضة (L وS) تعبر الطقس بسهولة وتناسب الملاحة والهاتف: تردد GPS L1 هو 1575.42 ميغاهرتز. والعالية (X وKu وKa) تحمل بيانات أكثر بكثير لكنها تتأثر بالمطر الغزير. تضعف الإشارة مع المسافة: الفقد في الفضاء الحر بالديسيبل = 20·log10(المسافة بالكم) + 20·log10(التردد بالميغاهرتز) + 32.44. ووصلة GEO على 12 غيغاهرتز تفقد نحو 205 ديسيبل، ولهذا تكون المحطات الأرضية بأطباق كبيرة والأقمار بمستقبلات حساسة. ويجمع المهندسون كل شيء في link budget ليتأكدوا أن الإشارة كافية.",cap:"قاعدة سريعة: مضاعفة المسافة أو التردد تكلّف 6 ديسيبل."},
 code:`import math

def fspl_db(distance_km, freq_mhz):
    return 20 * math.log10(distance_km) + 20 * math.log10(freq_mhz) + 32.44

print(round(fspl_db(36000, 12000), 1))   # GEO, Ku-band: ~205.1 dB
print(round(fspl_db(550, 2200), 1))      # LEO, S-band: ~153.7 dB`},
{en:{title:"Space weather and radiation",tag:"the Sun affects electronics",body:"The Sun sends out a constant solar wind and sometimes bursts: flares and coronal mass ejections. Charged particles can flip bits in memory (single-event upsets), damage solar cells, and charge a satellite's surface until it discharges. The Earth's radiation belts (Van Allen belts) are dangerous for electronics, so orbits and shielding are chosen carefully. The ionosphere also delays GNSS signals, and storms can degrade positioning. Spacecraft use error-correcting memory, watchdog timers and radiation-tolerant parts.",cap:"A watchdog timer resets the computer if the software stops responding. Add one to your own robots too."},
 ar:{title:"طقس الفضاء والإشعاع",tag:"الشمس تؤثر في الإلكترونيات",body:"ترسل الشمس رياحًا شمسية ثابتة وأحيانًا انفجارات: توهجات وانبعاثات كتلة إكليلية. يمكن للجسيمات المشحونة أن تقلب بتات في الذاكرة (single-event upsets) وتتلف الخلايا الشمسية وتشحن سطح القمر حتى يفرّغ شحنته. وأحزمة الإشعاع حول الأرض (فان ألين) خطر على الإلكترونيات، فتُختار المدارات والتدريع بعناية. كما أن الأيونوسفير يؤخر إشارات الـGNSS، والعواصف تقلل دقة التحديد. وتستخدم المركبات ذاكرة بتصحيح الأخطاء ومؤقتات watchdog وقطعًا مقاومة للإشعاع.",cap:"الـwatchdog يعيد تشغيل الحاسوب إن توقف البرنامج عن الاستجابة. أضفه إلى روبوتاتك أنت أيضًا."}}
];

/* ---------- AI: more lessons ---------- */
const AI_MORE=[
{en:{title:"A neuron and a neural network",tag:"weights, bias, activation",body:"An artificial neuron multiplies each input by a weight, adds them up with a bias, and passes the result through an activation function (such as ReLU, which keeps positives and zeroes negatives). A layer is many neurons side by side; a network stacks layers. Training means adjusting all the weights to reduce the error, using gradient descent: take a small step downhill on the error surface, many times.",cap:"Deep learning is just many layers. The idea per neuron stays this simple."},
 ar:{title:"النيورون والشبكة العصبية",tag:"أوزان وانحياز ودالة تنشيط",body:"النيورون الصناعي يضرب كل مدخل في وزن، ويجمعها مع انحياز (bias)، ويمرر الناتج في دالة تنشيط (مثل ReLU التي تُبقي الموجب وتصفّر السالب). والطبقة نيورونات كثيرة متجاورة؛ والشبكة طبقات فوق بعضها. والتدريب يعني تعديل كل الأوزان لتقليل الخطأ بطريقة انحدار التدرج: خطوة صغيرة إلى الأسفل على سطح الخطأ، مرات كثيرة.",cap:"التعلم العميق طبقات كثيرة فقط. وفكرة كل نيورون بسيطة بهذا الشكل."},
 code:`import numpy as np

def relu(x):
    return np.maximum(0, x)

x = np.array([0.5, -1.0, 2.0])       # inputs
w = np.array([0.8, 0.2, -0.5])       # weights
b = 0.1                              # bias

z = np.dot(x, w) + b                 # weighted sum
print(relu(z))                       # the neuron output

# Learning = nudging w and b to reduce the error, many small steps.`},
{en:{title:"Is the model any good? Accuracy, precision, recall",tag:"evaluation",body:"Accuracy alone can fool you. If only 1 percent of sensor readings are faults, a model that always says normal is 99 percent accurate and useless. A confusion matrix counts true and false positives and negatives. Precision answers: of the alarms it raised, how many were real? Recall answers: of the real faults, how many did it catch? Always test on data the model never saw during training.",cap:"In safety systems, missing a real fault (low recall) is usually worse than a false alarm."},
 ar:{title:"النموذج كويس ولا لأ؟ الدقة والـPrecision والـRecall",tag:"التقييم",body:"الدقة (accuracy) وحدها قد تخدعك. إن كان 1 في المئة فقط من قراءات الحساس أعطالًا، فنموذج يقول طبيعي دائمًا دقته 99 في المئة ولا فائدة منه. ومصفوفة الالتباس تعدّ الإيجابيات والسلبيات الصحيحة والخاطئة. والـPrecision تجيب: من الإنذارات التي أطلقها كم كان حقيقيًا؟ والـRecall تجيب: من الأعطال الحقيقية كم التقط؟ اختبر دائمًا على بيانات لم يرها النموذج في التدريب.",cap:"في أنظمة الأمان، تفويت عطل حقيقي (recall قليل) غالبًا أسوأ من إنذار كاذب."},
 code:`from sklearn.metrics import confusion_matrix, precision_score, recall_score

truth = [0, 0, 0, 0, 0, 0, 1, 1, 0, 1]   # 1 = real fault
pred  = [0, 0, 0, 1, 0, 0, 1, 0, 0, 1]   # what the model said

print(confusion_matrix(truth, pred))
print("precision", precision_score(truth, pred))   # 2 of 3 alarms were real
print("recall   ", recall_score(truth, pred))      # caught 2 of 3 real faults`},
{en:{title:"Cleaning data with pandas",tag:"real data is messy",body:"Most of an AI project is data work. pandas gives you tables (DataFrames). Typical steps: load a CSV, look at it (head, describe), handle missing values (drop or fill), fix types, remove obvious errors, and scale numbers so one big feature does not dominate. Good data beats a fancier model.",cap:"Garbage in, garbage out. Always plot the data before you trust it."},
 ar:{title:"تنظيف البيانات بـpandas",tag:"البيانات الحقيقية ليست نظيفة",body:"أغلب مشروع الذكاء الاصطناعي عمل على البيانات. مكتبة pandas تعطيك جداول (DataFrames). الخطوات المعتادة: حمّل ملف CSV، وانظر فيه (head وdescribe)، وتعامل مع القيم الناقصة (احذف أو عوّض)، وصحّح الأنواع، وأزل الأخطاء الواضحة، وقِس الأرقام بمقياس واحد لئلا تسيطر خاصية كبيرة. البيانات الجيدة أفضل من نموذج أعقد.",cap:"مدخلات سيئة = مخرجات سيئة. ارسم البيانات دائمًا قبل أن تثق بها."},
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
{en:{q:"Which Arduino Uno pins can do PWM?",o:["Pins marked with ~","Only A0 to A5","Only pin 13","All pins"]},ar:{q:"أي الأطراف في الأردوينو أونو تعمل بـ PWM؟",o:["الأطراف التي عليها ~","A0 إلى A5 فقط","الطرف 13 فقط","كل الأطراف"]},a:0},
{en:{q:"What does the Raspberry Pi GPIO tolerate?",o:["5 V","3.3 V only","12 V","Any voltage"]},ar:{q:"ماذا تتحمل أطراف GPIO في الراسبيري باي؟",o:["5 فولت","3.3 فولت فقط","12 فولت","أي فولت"]},a:1},
{en:{q:"A 5 V pin, an LED dropping 2 V, 15 mA. What resistor?",o:["20 Ω","200 Ω","2 kΩ","1 MΩ"]},ar:{q:"طرف 5 فولت وLED يفقد 2 فولت و15 مللي أمبير. أي مقاومة مناسبة؟",o:["20 أوم","200 أوم","2 كيلو أوم","1 ميجا أوم"]},a:1},
{en:{q:"Why not drive a motor directly from a GPIO pin?",o:["Pins give only about 20 mA","Motors need data not power","It is illegal","Pins are always HIGH"]},ar:{q:"لماذا لا نشغّل محركًا مباشرة من طرف GPIO؟",o:["الطرف يعطي نحو 20 مللي أمبير فقط","المحرك يحتاج بيانات لا كهرباء","ممنوع قانونًا","الأطراف دائمًا HIGH"]},a:0},
{en:{q:"What does INPUT_PULLUP do?",o:["Makes a pin an output","Keeps an open pin HIGH so a button press reads LOW","Doubles the voltage","Disables the pin"]},ar:{q:"ماذا تفعل INPUT_PULLUP؟",o:["تجعل الطرف خرجًا","تترك الطرف المفتوح HIGH وضغطة الزر تُقرأ LOW","تضاعف الجهد","تعطّل الطرف"]},a:1}],
space:[
{en:{q:"At what altitude is a geostationary orbit?",o:["400 km","20,200 km","35,786 km","384,000 km"]},ar:{q:"ارتفاع المدار الثابت بالنسبة للأرض (GEO)؟",o:["400 كم","20,200 كم","35,786 كم","384,000 كم"]},a:2},
{en:{q:"Why does GNSS need at least four satellites?",o:["Three for position, one to fix the receiver clock error","Four antennas","For redundancy only","To see the Sun"]},ar:{q:"لماذا يحتاج الـGNSS إلى 4 أقمار على الأقل؟",o:["ثلاثة للموقع وواحد لتصحيح خطأ ساعة المستقبل","أربع هوائيات","للاحتياط فقط","ليرى الشمس"]},a:0},
{en:{q:"Kepler's second law says a satellite moves fastest at…",o:["Apogee","Perigee","The equator","Noon"]},ar:{q:"قانون كبلر الثاني: يكون القمر أسرع ما يمكن عند…",o:["الأوج","الحضيض","خط الاستواء","الظهر"]},a:1},
{en:{q:"What is a Sun-synchronous orbit good for?",o:["Seeing the same place at the same local solar time","Staying over one spot","Cheaper fuel","Talking to the Moon"]},ar:{q:"فيمَ يفيد المدار المتزامن مع الشمس؟",o:["يرى المكان نفسه في التوقيت الشمسي المحلي نفسه","الثبات فوق نقطة واحدة","وقود أرخص","الكلام مع القمر"]},a:0},
{en:{q:"Which sensor combination do rovers use where there is no GNSS?",o:["Only a compass","Visual odometry, IMU and SLAM","Only a clock","Radio stations"]},ar:{q:"ماذا تستخدم مركبات الاستكشاف عندما لا يتوفر GNSS؟",o:["بوصلة فقط","Visual odometry وIMU وSLAM","ساعة فقط","محطات راديو"]},a:1}],
ai:[
{en:{q:"What does supervised learning need?",o:["Labelled examples","A robot","No data","Only a GPU"]},ar:{q:"ماذا يحتاج التعلم المُشرَف عليه؟",o:["أمثلة معنونة (labels)","روبوت","لا بيانات","بطاقة رسوميات فقط"]},a:0},
{en:{q:"A model that memorises training data but fails on new data is…",o:["Underfitting","Overfitting","Normalised","Converged"]},ar:{q:"النموذج الذي يحفظ بيانات التدريب ويفشل على الجديدة يسمى…",o:["Underfitting","Overfitting","Normalised","Converged"]},a:1},
{en:{q:"In k-NN, what does k mean?",o:["Number of neighbours that vote","Number of features","Kilobytes","Number of classes"]},ar:{q:"في k-NN، ماذا تعني k؟",o:["عدد الجيران الذين يصوّتون","عدد الخصائص","كيلوبايت","عدد الفئات"]},a:0},
{en:{q:"Only 1% of readings are faults and a model says normal every time. Its accuracy is about…",o:["1%","50%","99%","0%"]},ar:{q:"1% فقط من القراءات أعطال ونموذج يقول طبيعي دائمًا. ما دقته تقريبًا؟",o:["1%","50%","99%","0%"]},a:2},
{en:{q:"Which library gives fast arrays in Python?",o:["NumPy","Turtle","random","time"]},ar:{q:"أي مكتبة تعطي مصفوفات سريعة في بايثون؟",o:["NumPy","Turtle","random","time"]},a:0}]
};

/* ---------- Did you know ---------- */
const FACTS=[
{en:"The ISS circles the Earth about every 92 minutes, so its crew sees around 16 sunrises a day.",ar:"تدور محطة الفضاء حول الأرض كل 92 دقيقة تقريبًا، فيرى طاقمها نحو 16 شروقًا في اليوم."},
{en:"An Arduino Uno's ATmega328P chip runs at 16 MHz and has only 2 KB of RAM, yet it can run a robot.",ar:"تعمل شريحة ATmega328P في الأردوينو أونو على 16 ميغاهرتز وفيها 2 كيلوبايت رام فقط، ومع ذلك تشغّل روبوتًا."},
{en:"GPS satellites carry atomic clocks. Without relativity corrections, positions would drift by about 11 km every day.",ar:"أقمار الـGPS فيها ساعات ذرية. ولولا تصحيحات النسبية كانت المواقع ستنحرف نحو 11 كم كل يوم."},
{en:"The UAE's Hope probe reached Mars orbit in February 2021, the first Arab interplanetary mission.",ar:"وصل مسبار الأمل الإماراتي إلى مدار المريخ في فبراير 2021، وهو أول مهمة عربية بين الكواكب."},
{en:"The Raspberry Pi 4 is a full computer with up to 8 GB of RAM, in a board the size of a credit card.",ar:"الراسبيري باي 4 كمبيوتر كامل بذاكرة حتى 8 جيجا في لوحة بحجم بطاقة الائتمان."},
{en:"Sputnik 1, launched in 1957, weighed about 83 kg and beeped on two radio frequencies for around three weeks.",ar:"سبوتنيك 1 أُطلق عام 1957 ووزنه حوالي 83 كجم وظل يطلق نبضات راديو لحوالي ثلاثة أسابيع."}
];
