"use strict";
/* UAE end-of-course mini-project. */
(function(){
if(typeof window.UAL!=="undefined")window.UAL.push({en:{"title": "Mini-project: a sourced UAE space brief", "tag": "end of course", "body": "End-of-course mini-project. Write a one-page brief on one UAE space mission, using only facts you can source. Checklist: 1) Pick a mission: Hope, Rashid, MBZ-SAT, an astronaut flight or the strategy. 2) Write five facts. Next to each, put the source from the lab's source list or an official page. 3) Run the code and use it to check your dates and durations. 4) Mark each fact as done or planned, and say planned items can change. 5) Leave out anything you cannot source. You can now: separate confirmed facts from plans, check dates with a script, and credit your sources.", "cap": "Five facts, five sources."},ar:{"title": "مشروع مصغّر: موجز موثّق عن الفضاء الإماراتي", "tag": "نهاية الكورس", "body": "مشروع نهاية الكورس. اكتب موجزًا من صفحة واحدة عن مهمة فضائية إماراتية واحدة مستعملًا فقط حقائق تستطيع توثيقها. الخطوات: 1) اختر مهمة: الأمل أو راشد أو MBZ-SAT أو رحلة رائد أو الاستراتيجية. 2) اكتب خمس حقائق، وبجانب كل واحدة ضع مصدرها من قائمة مصادر المختبر أو من صفحة رسمية. 3) شغّل الكود واستعمله للتحقق من التواريخ والمدد. 4) علّم كل حقيقة بأنها تمت أو مخططة، واذكر أن الأمور المخططة قد تتغير. 5) احذف أي شيء لا تستطيع توثيقه. صرت الآن تستطيع: التمييز بين الحقائق المؤكدة والخطط، والتحقق من التواريخ بسكربت، ونسب المعلومات إلى مصادرها.", "cap": "خمس حقائق وخمسة مصادر."},code:`# Mini-project: check dates and durations for a sourced UAE space brief.
# Run: python3 uae_dates.py
from datetime import date

hope_launch, hope_orbit = date(2020, 7, 20), date(2021, 2, 9)
neyadi_up, neyadi_down = date(2023, 3, 2), date(2023, 9, 4)

print("Hope: launch to Mars orbit =", (hope_orbit - hope_launch).days, "days")
print("AlNeyadi: time on the ISS mission =", (neyadi_down - neyadi_up).days, "days")

# Mark each fact as done or still planned. Planned items can change, so say so in your brief.
facts = [
    ("Hope enters Mars orbit", 2021, "done"),
    ("MBZ-SAT launches", 2025, "done"),
    ("Rashid Rover 2 to the Moon", 2027, "planned"),
    ("MBR Explorer launches", 2028, "planned"),
]
for name, year, status in facts:
    print(("[planned] " if status == "planned" else "[done]    ") + str(year), name)
# expected: Hope 204 days, AlNeyadi 186 days
`});
if(typeof window.CSL!=="undefined")window.CSL.push({en:{"title": "Capstone: will the data fit through the link?", "tag": "CubeSat capstone", "body": "CubeSat capstone. Combine orbit, data and radio in one design question: a 3U Earth-imaging CubeSat makes pictures all day, but can it send them all to the ground? Checklist: 1) Run the code. The first run says NOT OK on purpose. 2) Fix it in three different ways: compress the images, add a second ground station, or take fewer pictures. 3) Pick the fix you like best and write two sentences on its cost, for example extra processing, extra ground hardware or less science. 4) Raise the altitude to 700 km and note what happens to the orbit period. 5) Link it to the earlier lessons: which lesson would tell you the real bit rate you can afford? You can now: turn a mission goal into a data budget, test it, and weigh trade-offs.", "cap": "Make it fit, then explain the trade-off."},ar:{"title": "مشروع ختامي: هل ستتسع البيانات في الوصلة؟", "tag": "مشروع الكيوبسات الختامي", "body": "مشروع الكيوبسات الختامي. اجمع المدار والبيانات والراديو في سؤال تصميم واحد: كيوبسات 3U لتصوير الأرض يلتقط الصور طوال اليوم، فهل يستطيع إرسالها كلها إلى الأرض؟ الخطوات: 1) شغّل الكود. التشغيل الأول يقول غير كافٍ عن قصد. 2) أصلحه بثلاث طرق مختلفة: ضغط الصور، أو إضافة محطة أرضية ثانية، أو التقاط صور أقل. 3) اختر الحل الذي تفضله واكتب جملتين عن كلفته، مثل معالجة إضافية أو عتاد أرضي إضافي أو علم أقل. 4) ارفع الارتفاع إلى 700 كم ولاحظ ما يحدث لزمن المدار. 5) اربطه بالدروس السابقة: أي درس يخبرك بمعدل البتات الذي تستطيع تحمله فعلًا؟ صرت الآن تستطيع: تحويل هدف المهمة إلى ميزانية بيانات واختبارها والموازنة بين الخيارات.", "cap": "اجعلها تتسع ثم اشرح المفاضلة."},code:`# Capstone: will a 3U Earth-imaging CubeSat's data fit through its radio link?
# Run: python3 capstone.py
from math import sqrt, pi

MU, R_EARTH = 398600.4418, 6378.137          # km^3/s^2 and km
altitude = 500                                # km
a = R_EARTH + altitude
period_min = 2 * pi * sqrt(a**3 / MU) / 60

# ---- data made per day (assumed values, change them) ----
images_per_day = 100
mb_per_image = 4.0
compression = 1.0                             # 1.0 = none, 2.0 = half the size
made_mb = images_per_day * mb_per_image / compression

# ---- data we can send per day (assumed values) ----
passes_per_day = 5                            # useful passes over one ground station
pass_seconds = 480                            # 8 minutes of signal each
bitrate = 1_000_000                           # bits per second (S-band)
sent_mb = passes_per_day * pass_seconds * bitrate / 8 / 1e6

print("orbit period :", round(period_min, 1), "min")
print("data made    :", round(made_mb), "MB/day")
print("data sent    :", round(sent_mb), "MB/day")
print("OK, it fits" if sent_mb >= made_mb else "NOT OK: data piles up. Fix it.")
# expected on the first run: period 94.6 min, made 400, sent 300, NOT OK
# fixes to try: compression = 2.0, a second ground station (passes_per_day = 10), or fewer images
`,kid:{"en": {"title": "Can all the pictures reach Earth?", "tag": "big pictures, small pipe", "body": "A little satellite takes many pictures, but it can only send them down when it flies over a ground station, and the radio can only carry so much. In this project a computer counts the pictures made and the pictures that can be sent. If too many pile up, you must fix it, for example by making the pictures smaller. Ask a grown-up to help you run it.", "cap": "Make the pictures fit the pipe."}, "ar": {"title": "هل تصل كل الصور إلى الأرض؟", "tag": "صور كبيرة وأنبوب صغير", "body": "يلتقط القمر الصغير صورًا كثيرة، لكنه لا يستطيع إرسالها إلا حين يمرّ فوق محطة أرضية، والراديو لا يحمل إلا قدرًا محددًا. في هذا المشروع يعدّ الحاسوب الصور المصنوعة والصور التي يمكن إرسالها. فإذا تراكمت صور كثيرة عليك إصلاح ذلك، مثلًا بجعل الصور أصغر. اطلب من شخص كبير أن يساعدك في تشغيله.", "cap": "اجعل الصور تناسب الأنبوب."}}});
})();