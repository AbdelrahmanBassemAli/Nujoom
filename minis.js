"use strict";
/* End-of-course mini-projects for AI, CubeSat and Rover. Added after levels.js so they come last. */
(function(){
/* AI lessons: teach in a sensible order (pandas after NumPy, metrics after overfitting, neuron before the tiny network) */
try{if(typeof AILESS!=="undefined"){
  const order=["What is machine learning?","Data with NumPy","Cleaning data with pandas","Your first model: linear regression","Classification with k-NN","Overfitting: memorising is not learning","Is the model any good? Accuracy, precision, recall","A neuron and a neural network","A tiny neural network","Seeing with OpenCV","Space project: spot a bad sensor reading"];
  const pick=order.map(t=>AILESS.find(x=>x.en.title===t));
  if(pick.every(Boolean)){const rest=AILESS.filter(x=>pick.indexOf(x)<0);AILESS.length=0;pick.concat(rest).forEach(x=>AILESS.push(x))}
}}catch(e){}
const M=[{arr:"AILESS",en:{"title": "Mini-project: classify sensor readings with k-NN", "tag": "end of course", "body": "End-of-course mini-project. Train a k-NN classifier from scratch, with no library, that labels a satellite reading as ok or bad. Checklist: 1) Run the code and check it prints accuracy 4 of 4. 2) Remove the division by 20 in distance() and see which test point breaks. 3) Add two more bad training points and a new test point of your own. 4) Change k to 1 and to 5 and compare. You can now: represent data as features, measure distance, classify by majority vote, and test on points the model has not seen.", "cap": "Distance, vote, test."},ar:{"title": "مشروع مصغّر: صنّف قراءات الحساس بـ k-NN", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. درّب مصنّف k-NN من الصفر دون أي مكتبة ليصنّف قراءة القمر الصناعي إلى سليمة أو سيئة. الخطوات: 1) شغّل الكود وتأكد أنه يطبع دقة 4 من 4. 2) احذف القسمة على 20 في distance() وانظر أي نقطة اختبار تفشل. 3) أضف نقطتي تدريب سيئتين ونقطة اختبار من عندك. 4) غيّر k إلى 1 ثم إلى 5 وقارن. صرت الآن تستطيع: تمثيل البيانات كخصائص، وقياس المسافة، والتصنيف بتصويت الأغلبية، والاختبار على نقاط لم يرها النموذج.", "cap": "مسافة وتصويت واختبار."},code:`# Mini-project: classify satellite sensor readings as "ok" or "bad" with k-NN, from scratch.
# Run: python3 knn_sensor.py
from math import sqrt

# (temperature in C, battery in V) and the label a human gave it
train = [
    ((21, 7.4), "ok"), ((24, 7.3), "ok"), ((19, 7.5), "ok"), ((26, 7.2), "ok"),
    ((23, 7.4), "ok"), ((55, 7.3), "bad"), ((60, 6.9), "bad"), ((22, 5.9), "bad"),
    ((25, 5.5), "bad"), ((-30, 7.4), "bad"),
]
test = [((20, 7.4), "ok"), ((58, 7.1), "bad"), ((24, 6.0), "bad"), ((27, 7.3), "ok")]

def distance(a, b):
    # scale temperature by 1/20 so one degree matters less than one tenth of a volt
    return sqrt(((a[0] - b[0]) / 20) ** 2 + (a[1] - b[1]) ** 2)

def predict(point, k=3):
    nearest = sorted(train, key=lambda item: distance(point, item[0]))[:k]
    labels = [label for _, label in nearest]
    return max(set(labels), key=labels.count)       # majority vote

right = 0
for point, truth in test:
    guess = predict(point)
    print(point, "->", guess, "(truth:", truth + ")")
    right += guess == truth
print("accuracy:", right, "of", len(test))
# expected: accuracy: 4 of 4
`},
{arr:"CSL",en:{"title": "Mini-project: CubeSat power and link budget", "tag": "end of course", "body": "End-of-course mini-project. Check that a 1U CubeSat can make enough energy each orbit and close its radio link. Checklist: 1) Run the code. The first run says the power is NOT OK on purpose. 2) Fix it by changing the panel power or the loads, then run again until it says power OK. 3) Change the distance to 1,500 km and see how the link margin changes. 4) Write down which number you changed and why. You can now: add up an energy budget, turn it into pass or fail, and compute a link budget with path loss.", "cap": "Add up the energy, then check the signal."},ar:{"title": "مشروع مصغّر: ميزانية الطاقة والوصلة للكيوبسات", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. تحقق أن كيوبسات 1U ينتج طاقة كافية في كل دورة ويغلق وصلته اللاسلكية. الخطوات: 1) شغّل الكود. التشغيل الأول يقول إن الطاقة غير كافية، وهذا مقصود. 2) أصلحه بتغيير قدرة الألواح أو الأحمال ثم شغّله حتى يقول إن الطاقة كافية. 3) غيّر المسافة إلى 1,500 كم وانظر كيف يتغير هامش الوصلة. 4) اكتب أي رقم غيّرته ولماذا. صرت الآن تستطيع: جمع ميزانية طاقة وتحويلها إلى نجاح أو فشل، وحساب ميزانية وصلة مع فقد المسار.", "cap": "اجمع الطاقة ثم افحص الإشارة."},code:`# Mini-project: a power and link budget for a 1U CubeSat.
# Run: python3 cubesat_budget.py
from math import log10, pi, sqrt

# ---- power per orbit ----
ORBIT_MIN = 92.6            # minutes for a 400 km orbit
SUN_MIN = 60.0              # minutes in sunlight (the rest is eclipse)
PANEL_W = 2.0               # watts the panels make in sunlight (an assumed value)
loads_w = {"computer": 0.4, "radio (average)": 0.6, "ADCS": 0.3, "camera (average)": 0.2}

made_wh = PANEL_W * SUN_MIN / 60
used_wh = sum(loads_w.values()) * ORBIT_MIN / 60
print("energy made :", round(made_wh, 2), "Wh per orbit")
print("energy used :", round(used_wh, 2), "Wh per orbit")
print("power OK" if made_wh > 1.2 * used_wh else "power NOT OK (need 20% margin)")

# ---- link budget (downlink, 437 MHz, 500 km slant range) ----
tx_dbm = 30 + 10 * log10(1.0)       # 1 W transmitter = 30 dBm
tx_gain, rx_gain = 0, 12            # dBi: a simple antenna on the satellite, a Yagi on the ground
distance_km, freq_mhz = 500, 437
fspl = 20 * log10(distance_km) + 20 * log10(freq_mhz) + 32.44     # free-space path loss in dB
rx_dbm = tx_dbm + tx_gain + rx_gain - fspl
sensitivity_dbm = -115              # what the receiver needs for a 9600 baud signal
margin = rx_dbm - sensitivity_dbm
print("path loss   :", round(fspl, 1), "dB")
print("received    :", round(rx_dbm, 1), "dBm")
print("link margin :", round(margin, 1), "dB")
print("link OK" if margin >= 6 else "link NOT OK (want 6 dB or more)")

# expected: power NOT OK on the first run. Your job: fix it, then run again.
# expected link margin: 17.8 dB`},
{arr:"RVL",en:{"title": "Mini-project: A* rover path planner", "tag": "end of course", "body": "End-of-course mini-project. Find the cheapest path for a rover across a grid where sand costs more than easy ground and rocks are blocked. Checklist: 1) Run the code and check it prints cost 8. 2) Change the middle sand cell to a rock and see the path change. 3) Make the sand cost 1 and see the path change again. 4) Change the goal to (2, 2). You can now: describe terrain as a cost grid, search it with A*, and explain why the cheapest path is not always the shortest.", "cap": "Cheapest road, not shortest."},ar:{"title": "مشروع مصغّر: مخطط مسار للروفر بخوارزمية A*", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. اعثر على أرخص مسار لروفر عبر شبكة يكلّف فيها الرمل أكثر من الأرض السهلة وتكون الصخور مغلقة. الخطوات: 1) شغّل الكود وتأكد أنه يطبع تكلفة 8. 2) حوّل خلية الرمل في الوسط إلى صخرة وانظر كيف يتغير المسار. 3) اجعل تكلفة الرمل 1 وانظر المسار مرة أخرى. 4) غيّر الهدف إلى (2, 2). صرت الآن تستطيع: وصف التضاريس كشبكة تكلفة، والبحث فيها بخوارزمية A*، وشرح لماذا الأرخص ليس دائمًا الأقصر.", "cap": "الطريق الأرخص وليس الأقصر."},code:`# Mini-project: find the cheapest path for a rover across a grid with A*.
# Run: python3 rover_astar.py
import heapq

GRID = [            # 1 = easy ground, 3 = sand (costs more), 0 = rock (blocked)
    [1, 1, 1, 1, 1],
    [1, 0, 0, 3, 1],
    [1, 1, 1, 3, 1],
    [3, 0, 1, 1, 1],
    [1, 1, 1, 0, 1],
]
START, GOAL = (0, 0), (4, 4)

def h(a, b):                                     # a guess that never over-estimates: Manhattan distance
    return abs(a[0] - b[0]) + abs(a[1] - b[1])

def astar(start, goal):
    frontier = [(h(start, goal), 0, start, [start])]
    best = {start: 0}
    while frontier:
        _, cost, cell, path = heapq.heappop(frontier)
        if cell == goal:
            return cost, path
        r, c = cell
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < len(GRID) and 0 <= nc < len(GRID[0]) and GRID[nr][nc] != 0:
                new_cost = cost + GRID[nr][nc]
                if new_cost < best.get((nr, nc), 10**9):
                    best[(nr, nc)] = new_cost
                    heapq.heappush(frontier, (new_cost + h((nr, nc), goal), new_cost, (nr, nc), path + [(nr, nc)]))
    return None, []

cost, path = astar(START, GOAL)
print("cost:", cost)
print("path:", path)
# expected: cost 8, a path along the top row and down the right side`}];
const KID={"Mini-project: classify sensor readings with k-NN":{en:{title:"Teach a computer to spot a bad reading",tag:"show it examples, then test it",body:"With a grown-up, show a computer ten examples of good and bad sensor readings. For a new reading, the computer looks for the closest examples and goes with the majority. It is like asking your three nearest friends and picking the answer most of them gave. Then test it on new readings it has never seen.",cap:"Ask the closest examples."},ar:{title:"علّم الحاسوب أن يكتشف قراءة سيئة",tag:"أرِه أمثلة ثم اختبره",body:"اعرض مع شخص كبير على الحاسوب عشرة أمثلة لقراءات جيدة وسيئة. وعند قراءة جديدة يبحث الحاسوب عن أقرب الأمثلة ويأخذ برأي الأغلبية. هذا مثل أن تسأل أقرب ثلاثة أصدقاء وتختار الجواب الذي قاله أغلبهم. ثم اختبره على قراءات جديدة لم يرها.",cap:"اسأل أقرب الأمثلة."}},
"Mini-project: CubeSat power and link budget":{en:{title:"Does the little satellite have enough power?",tag:"count what it makes and what it uses",body:"A small satellite makes power from its solar panels only when the Sun shines on it. It uses power all the time. In this project a computer counts both. If it makes less than it needs, it fails, and you must fix it with more panels or fewer jobs. Ask a grown-up to help you run it.",cap:"Make more than you use."},ar:{title:"هل عند القمر الصغير طاقة كافية؟",tag:"نعدّ ما ينتجه وما يستهلكه",body:"ينتج القمر الصغير الطاقة من ألواحه الشمسية فقط عندما تضيء الشمس عليه. لكنه يستهلك الطاقة طوال الوقت. في هذا المشروع يعدّ الحاسوب الاثنين. فإذا أنتج أقل مما يحتاج فإنه يفشل، وعليك إصلاحه بألواح أكثر أو أعمال أقل. اطلب من شخص كبير أن يساعدك في تشغيله.",cap:"أنتج أكثر مما تستهلك."}},
"Mini-project: A* rover path planner":{en:{title:"Find the easiest road for a rover",tag:"sand is hard, rocks are blocked",body:"A rover looks at a grid map. Smooth ground is easy, sand is harder, and rocks are blocked. The computer adds up the cost of each road and picks the cheapest one. Sometimes the cheapest road is longer. Try changing the map with a grown-up.",cap:"Easiest is not always shortest."},ar:{title:"جد أسهل طريق للروفر",tag:"الرمل صعب والصخور مغلقة",body:"ينظر الروفر إلى خريطة شبكية. الأرض الملساء سهلة، والرمل أصعب، والصخور مغلقة. يجمع الحاسوب تكلفة كل طريق ويختار الأرخص. أحيانًا يكون الأرخص أطول. جرّب تغيير الخريطة مع شخص كبير.",cap:"الأسهل ليس دائمًا الأقصر."}}};
M.forEach(m=>{const arr={AILESS:typeof AILESS!=="undefined"?AILESS:null,CSL:typeof CSL!=="undefined"?CSL:null,RVL:typeof RVL!=="undefined"?RVL:null}[m.arr];if(!arr)return;const L={en:m.en,ar:m.ar,code:m.code};const k=KID[m.en.title];if(k)L.kid=k;arr.push(L)});
})();