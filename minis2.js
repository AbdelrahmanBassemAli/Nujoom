"use strict";
/* End-of-course mini-projects, part 2 (Remote Sensing, Astronomy, Space Engineering, Math & Physics, Space Weather, Space Data, GNSS). */
(function(){
const M=[{arr:"RSL",en:{"title": "Mini-project: NDVI vegetation map", "tag": "end of course", "body": "End-of-course mini-project. Turn red and near-infrared reflectance into a vegetation map. Checklist: 1) Run the code and check the first row matches the expected line. 2) Find the water cell and explain why its NDVI is negative. 3) Change a sparse cell to red 0.1 and nir 0.5 and see its label change. 4) Add a new row of your own. You can now: compute NDVI, turn it into classes, and read a vegetation map.", "cap": "Red and near-infrared, then a label."},ar:{"title": "مشروع مصغّر: خريطة NDVI للنباتات", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. حوّل انعكاس الضوء الأحمر والأشعة تحت الحمراء القريبة إلى خريطة للنباتات. الخطوات: 1) شغّل الكود وتأكد أن الصف الأول يطابق السطر المتوقع. 2) ابحث عن خلية الماء وفسّر لماذا قيمة NDVI فيها سالبة. 3) غيّر خلية متفرقة إلى أحمر 0.1 و NIR 0.5 وانظر كيف يتغير التصنيف. 4) أضف صفًا من عندك. صرت الآن تستطيع: حساب NDVI وتحويله إلى فئات وقراءة خريطة نباتات.", "cap": "أحمر وتحت أحمر ثم تصنيف."},code:`# Mini-project: an NDVI vegetation map from red and near-infrared (NIR) reflectance.
# Run: python3 ndvi_map.py
# Each cell holds (red, nir) reflectance between 0 and 1.
scene = [
    [(0.10, 0.50), (0.12, 0.48), (0.30, 0.33)],
    [(0.08, 0.55), (0.25, 0.30), (0.35, 0.36)],
    [(0.05, 0.02), (0.28, 0.30), (0.40, 0.42)],   # the 0.05 / 0.02 cell is water
]

def ndvi(red, nir):
    return (nir - red) / (nir + red)

def label(v):
    if v < 0:      return "water"
    if v < 0.2:    return "bare"
    if v < 0.5:    return "sparse"
    return "healthy"

for row in scene:
    values = [ndvi(r, n) for r, n in row]
    print([round(v, 2) for v in values], [label(v) for v in values])
# expected first row: [0.67, 0.6, 0.05] ['healthy', 'healthy', 'bare']
`},
{arr:"ASTL",en:{"title": "Mini-project: how long does light take?", "tag": "end of course", "body": "End-of-course mini-project. Work out how long light takes to reach the Moon, the Sun and Jupiter, and how far a light-year is. Checklist: 1) Run the code and check the numbers against the expected line. 2) Add Mars at 225 million km and Neptune at 4.5 billion km. 3) Explain why we see the Sun as it was 8 minutes ago. You can now: use the speed of light to turn distances into times, and explain what a light-year measures.", "cap": "Distance divided by speed."},ar:{"title": "مشروع مصغّر: كم يستغرق الضوء ليصل؟", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. احسب كم يستغرق الضوء ليصل إلى القمر والشمس والمشتري، وكم تبلغ السنة الضوئية. الخطوات: 1) شغّل الكود وقارن الأرقام بالسطر المتوقع. 2) أضف المريخ على بعد 225 مليون كم ونبتون على بعد 4.5 مليار كم. 3) فسّر لماذا نرى الشمس كما كانت قبل 8 دقائق. صرت الآن تستطيع: استعمال سرعة الضوء لتحويل المسافات إلى أزمنة وشرح ما تقيسه السنة الضوئية.", "cap": "المسافة مقسومة على السرعة."},code:`# Mini-project: how long does light take to reach different objects?
# Run: python3 light_travel.py
C = 299792.458                      # speed of light, km/s
YEAR_S = 365.25 * 24 * 3600
LIGHT_YEAR_KM = C * YEAR_S          # one light-year in km

targets_km = {
    "Moon": 384400,
    "Sun": 149.6e6,
    "Jupiter (average)": 778.5e6,
}
for name, d in targets_km.items():
    seconds = d / C
    print(name, "->", round(seconds, 1), "s =", round(seconds / 60, 1), "min")

proxima_ly = 4.24
print("1 light-year =", round(LIGHT_YEAR_KM / 1e12, 2), "trillion km")
print("Proxima Centauri:", round(proxima_ly * LIGHT_YEAR_KM / 1e12, 1), "trillion km, light takes", proxima_ly, "years")
# expected: Moon 1.3 s, Sun 499.0 s (8.3 min), Jupiter 2596.8 s (43.3 min), light-year 9.46
`},
{arr:"SPL",en:{"title": "Mini-project: two-stage delta-v budget", "tag": "end of course", "body": "End-of-course mini-project. Use the rocket equation to find out whether a two-stage rocket can reach low orbit. Checklist: 1) Run the code and note each stage's delta-v. 2) Set stage1_fuel back to 140 and see the answer change to not enough. 3) Find the smallest fuel that reaches 9,400 m/s. 4) Try a heavier payload. You can now: apply the rocket equation, add stage delta-v, and explain why staging helps.", "cap": "Add up the speed gained by each stage."},ar:{"title": "مشروع مصغّر: ميزانية دلتا-v لصاروخ بمرحلتين", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. استعمل معادلة الصاروخ لتعرف هل يصل صاروخ بمرحلتين إلى مدار منخفض. الخطوات: 1) شغّل الكود ولاحظ دلتا-v لكل مرحلة. 2) أعد stage1_fuel إلى 140 وشاهد الجواب يتغير إلى غير كافٍ. 3) جد أقل وقود يصل إلى 9,400 م/ث. 4) جرّب حمولة أثقل. صرت الآن تستطيع: تطبيق معادلة الصاروخ وجمع دلتا-v للمراحل وشرح لماذا تفيد المراحل.", "cap": "اجمع السرعة التي تكسبها كل مرحلة."},code:`# Mini-project: a delta-v budget for a two-stage rocket, using the rocket equation.
# Run: python3 two_stage.py
from math import log

G0 = 9.80665
def delta_v(isp, m_start, m_end):
    return isp * G0 * log(m_start / m_end)      # dv = ve * ln(m0 / mf)

# masses in tonnes
payload = 5
stage2_dry, stage2_fuel = 4, 36
stage1_dry, stage1_fuel = 12, 190
m0 = payload + stage2_dry + stage2_fuel + stage1_dry + stage1_fuel
after_stage1 = m0 - stage1_fuel                 # stage 1 burns its fuel
dv1 = delta_v(300, m0, after_stage1)
m_start2 = after_stage1 - stage1_dry            # drop the empty stage 1
dv2 = delta_v(340, m_start2, m_start2 - stage2_fuel)
total = dv1 + dv2
print("stage 1:", round(dv1), "m/s")
print("stage 2:", round(dv2), "m/s")
print("total  :", round(total), "m/s")
print("enough for low orbit (about 9400 m/s)?", total >= 9400)
`},
{arr:"MPL",en:{"title": "Mini-project: simulate a fall with Euler's method", "tag": "end of course", "body": "End-of-course mini-project. Simulate a falling object with a loop and compare with the formula. Checklist: 1) Run the code and compare the two lines. 2) Change dt to 0.001 and see the gap shrink. 3) Change g to 1.62, the Moon, and predict the new distance first. You can now: turn a law of motion into a loop, and check a simulation against a formula.", "cap": "Run it, change it, explain it."},ar:{"title": "مشروع مصغّر: محاكاة سقوط بطريقة أويلر", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. حاكِ سقوط جسم بحلقة تكرار وقارنه بالمعادلة. الخطوات: 1) شغّل الكود وقارن السطرين. 2) غيّر dt إلى 0.001 وشاهد الفرق يصغر. 3) غيّر g إلى 1.62، أي القمر، وتوقّع المسافة الجديدة أولًا. صرت الآن تستطيع: تحويل قانون حركة إلى حلقة تكرار والتحقق من المحاكاة بمعادلة.", "cap": "شغّله وغيّره وفسّره."},code:`# Mini-project: simulate a falling object with a loop (Euler's method) and check it against a formula.
# Run: python3 fall_sim.py
g = 9.81
dt = 0.01
t, y, v = 0.0, 0.0, 0.0            # y = distance fallen (m), v = speed (m/s)
while t < 3.0 - 1e-9:
    v += g * dt                    # speed grows by g each second
    y += v * dt                    # distance grows by speed times a small time step
    t += dt
print("simulated  after 3 s:", round(y, 2), "m,", round(v, 2), "m/s")
print("formula    after 3 s:", round(0.5 * g * 3 ** 2, 2), "m,", round(g * 3, 2), "m/s")
# expected: simulated 44.29 m (a little more than the formula 44.15 m). Try dt = 0.001 and watch it get closer.
`},
{arr:"WXL",en:{"title": "Mini-project: is tonight risky for satellites?", "tag": "end of course", "body": "End-of-course mini-project. Read a Kp forecast table and give a plain-language answer. Checklist: 1) Run the code. 2) Change one value to 8 and see the advice. 3) Add one more time slot. 4) Write one sentence that a satellite operator could act on. You can now: read Kp, map it to a risk level, and turn data into advice.", "cap": "Run it, change it, explain it."},ar:{"title": "مشروع مصغّر: هل الليلة خطرة على الأقمار؟", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. اقرأ جدول توقعات Kp وأعطِ جوابًا بلغة بسيطة. الخطوات: 1) شغّل الكود. 2) غيّر قيمة إلى 8 وانظر النصيحة. 3) أضف فترة زمنية أخرى. 4) اكتب جملة واحدة يستطيع مشغّل قمر أن يتصرف بناءً عليها. صرت الآن تستطيع: قراءة Kp وربطه بمستوى خطر وتحويل البيانات إلى نصيحة.", "cap": "شغّله وغيّره وفسّره."},code:`# Mini-project: is tonight risky for satellites? Read a Kp forecast and give a plain answer.
# Run: python3 kp_risk.py
forecast = {"00-03": 2, "03-06": 3, "06-09": 5, "09-12": 6, "12-15": 4, "15-18": 3}

def risk(kp):
    if kp >= 8: return "severe"
    if kp >= 7: return "strong"
    if kp >= 5: return "storm"      # NOAA G1 starts at Kp 5
    return "quiet"

for slot, kp in forecast.items():
    print(slot, "Kp", kp, "->", risk(kp))
worst = max(forecast.values())
print("worst Kp:", worst, "->", risk(worst))
print("Advice:", "watch drag and GPS" if worst >= 5 else "no action needed")
# expected: worst Kp 6 -> storm, advice: watch drag and GPS
`},
{arr:"SDL",en:{"title": "Mini-project: find the odd reading", "tag": "end of course", "body": "End-of-course mini-project. Find the odd reading in telemetry with the mean and standard deviation. Checklist: 1) Run the code and check the expected anomaly. 2) Change the threshold from 2 to 3 and see what happens. 3) Put the odd value in another position. 4) Paste in 10 values of your own. You can now: summarise a data series, measure how unusual a value is, and flag anomalies.", "cap": "Run it, change it, explain it."},ar:{"title": "مشروع مصغّر: اعثر على القراءة الشاذة", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. اعثر على القراءة الشاذة في بيانات القياس باستعمال المتوسط والانحراف المعياري. الخطوات: 1) شغّل الكود وتأكد من الشذوذ المتوقع. 2) غيّر العتبة من 2 إلى 3 وانظر ماذا يحدث. 3) ضع القيمة الشاذة في موضع آخر. 4) ألصق عشر قيم من عندك. صرت الآن تستطيع: تلخيص سلسلة بيانات وقياس مدى غرابة قيمة وتعليم الشذوذ.", "cap": "شغّله وغيّره وفسّره."},code:`# Mini-project: find the odd one out in telemetry using the mean and standard deviation.
# Run: python3 anomaly.py
from statistics import mean, pstdev

temps = [21.1, 21.3, 21.0, 21.4, 21.2, 29.8, 21.1, 21.3]      # one reading is wrong
m, s = mean(temps), pstdev(temps)
print("mean", round(m, 2), "std", round(s, 2))
for i, x in enumerate(temps):
    z = (x - m) / s                                           # how many standard deviations away
    if abs(z) > 2:
        print("anomaly at index", i, "value", x, "z =", round(z, 1))
# expected: anomaly at index 5 value 29.8 with z = 2.6
`},
{arr:"GNL",en:{"title": "Mini-project: trilateration by hand", "tag": "end of course", "body": "End-of-course mini-project. Find a position from three distances, the idea behind GNSS, in two dimensions. Checklist: 1) Run the code and check the position is (3, 4). 2) Move the true position and see that the answer follows. 3) Add 0.1 km of error to one distance and see how far the answer moves. You can now: turn distances into a position and see how measurement errors spread into position errors.", "cap": "Run it, change it, explain it."},ar:{"title": "مشروع مصغّر: التثليث بالحساب", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. اعثر على موقع من ثلاث مسافات، وهي فكرة GNSS ، في بعدين. الخطوات: 1) شغّل الكود وتأكد أن الموقع (3, 4). 2) حرّك الموقع الحقيقي وشاهد الجواب يتبعه. 3) أضف خطأ 0.1 كم إلى إحدى المسافات وانظر كم يتحرك الجواب. صرت الآن تستطيع: تحويل المسافات إلى موقع ورؤية كيف تنتقل أخطاء القياس إلى أخطاء في الموقع.", "cap": "شغّله وغيّره وفسّره."},code:`# Mini-project: find a position from three distances (trilateration in 2D).
# Run: python3 trilat.py
from math import hypot

stations = [(0.0, 0.0), (10.0, 0.0), (0.0, 10.0)]    # known positions, in km
true = (3.0, 4.0)                                    # we pretend we do not know this
dist = [hypot(true[0] - x, true[1] - y) for x, y in stations]   # what the receiver measures

(x1, y1), (x2, y2), (x3, y3) = stations
d1, d2, d3 = dist
# Subtract circle 1 from circles 2 and 3. That leaves two straight lines:
a1, b1 = 2 * (x2 - x1), 2 * (y2 - y1)
c1 = d1**2 - d2**2 + x2**2 - x1**2 + y2**2 - y1**2
a2, b2 = 2 * (x3 - x1), 2 * (y3 - y1)
c2 = d1**2 - d3**2 + x3**2 - x1**2 + y3**2 - y1**2
det = a1 * b2 - a2 * b1
x = (c1 * b2 - c2 * b1) / det
y = (a1 * c2 - a2 * c1) / det
print("distances:", [round(d, 2) for d in dist])
print("position :", (round(x, 2), round(y, 2)))
# expected: distances [5.0, 8.06, 6.71] and position (3.0, 4.0)
`}];
const KID={"Mini-project: NDVI vegetation map":{en:{title:"Make a plant-health map",tag:"plants love near-infrared light",body:"Healthy plants bounce back a lot of invisible near-infrared light and soak up red light. A computer compares the two numbers for every little square of a picture. A big difference means healthy plants. With a grown-up, run the project and see which squares are healthy, bare or water.",cap:"Compare two kinds of light."},ar:{title:"اصنع خريطة لصحة النباتات",tag:"النباتات تحب الأشعة تحت الحمراء",body:"النباتات السليمة تعكس كثيرًا من الأشعة تحت الحمراء غير المرئية وتمتص الضوء الأحمر. يقارن الحاسوب الرقمين لكل مربع صغير في الصورة. الفرق الكبير يعني نباتات سليمة. شغّل المشروع مع شخص كبير وانظر أي المربعات سليمة أو جرداء أو ماء.",cap:"قارن بين نوعين من الضوء."}},
"Mini-project: how long does light take?":{en:{title:"How long does light travel?",tag:"light is fast, space is big",body:"Light is the fastest thing there is, but space is huge. Sunlight takes about eight minutes to reach us, so we see the Sun as it was eight minutes ago. A light-year is the distance light travels in one whole year. With a grown-up, run the project to see the times. Never look at the Sun directly.",cap:"Space is big, even for light."},ar:{title:"كم يسافر الضوء؟",tag:"الضوء سريع والفضاء كبير",body:"الضوء أسرع شيء موجود، لكن الفضاء ضخم. يستغرق ضوء الشمس نحو ثماني دقائق ليصل إلينا، فنرى الشمس كما كانت قبل ثماني دقائق. والسنة الضوئية هي المسافة التي يقطعها الضوء في سنة كاملة. شغّل المشروع مع شخص كبير لترى الأزمنة. لا تنظر إلى الشمس مباشرة أبدًا.",cap:"الفضاء كبير حتى على الضوء."}},
"Mini-project: two-stage delta-v budget":{en:{title:"Will the rocket reach orbit?",tag:"two stages, one big total",body:"A rocket needs about 9.4 kilometres per second to reach low orbit. It gets its speed from burning fuel. The first stage burns its fuel and is dropped. The second stage then starts lighter, so it goes faster. A computer adds the two speeds. With a grown-up, find how much fuel is enough.",cap:"Drop weight, gain speed."},ar:{title:"هل يصل الصاروخ إلى المدار؟",tag:"مرحلتان ومجموع كبير",body:"يحتاج الصاروخ نحو 9.4 كيلومتر في الثانية للوصول إلى مدار منخفض. يأخذ سرعته من حرق الوقود. تحرق المرحلة الأولى وقودها ثم تُترك. وتبدأ الثانية أخف فتسرع أكثر. يجمع الحاسوب السرعتين. جد مع شخص كبير كم وقودًا يكفي.",cap:"اترك الوزن واكسب السرعة."}}};
const T={RSL:typeof RSL!=="undefined"?RSL:null,ASTL:typeof ASTL!=="undefined"?ASTL:null,SPL:typeof SPL!=="undefined"?SPL:null,MPL:typeof MPL!=="undefined"?MPL:null,WXL:typeof WXL!=="undefined"?WXL:null,SDL:typeof SDL!=="undefined"?SDL:null,GNL:typeof GNL!=="undefined"?GNL:null};
M.forEach(m=>{const arr=T[m.arr];if(!arr)return;const L={en:m.en,ar:m.ar,code:m.code};const k=KID[m.en.title];if(k)L.kid=k;arr.push(L)});
})();