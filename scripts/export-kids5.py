#!/usr/bin/env python3
"""Kids videos batch 5: Arabic kc07/ka01/kv10/ka06/sk09 (next weakest in
audit ending «جرّب الدرس!») + English sk08/sk13/sk02/sk12/kv05 (parity
with batch 4 Arabic). Same standard/pipeline/voices as batches 1-4.
Usage: python3 scripts/export-kids5.py [--only kc07 sk08-en] [--keep-mp4]
"""
import argparse, importlib.util, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("ek4", ROOT / "scripts" / "export-kids4.py")
ek4 = importlib.util.module_from_spec(spec); spec.loader.exec_module(ek4)
ek2, ek = ek4.ek2, ek4.ek
CX, CY = ek2.CX, ek2.CY
(TEAL, WHITE, CREAM, YEL, PINK, CORAL, MINT, SKY, LILAC, BLUE, DBLUE,
 GREEN, DGREEN, ORANGE, GREY, DGREY, RED, PURPLE) = (
 ek2.TEAL, ek2.WHITE, ek2.CREAM, ek2.YEL, ek2.PINK, ek2.CORAL, ek2.MINT,
 ek2.SKY, ek2.LILAC, ek2.BLUE, ek2.DBLUE, ek2.GREEN, ek2.DGREEN,
 ek2.ORANGE, ek2.GREY, ek2.DGREY, ek2.RED, ek2.PURPLE)
ease, pop, ground, arrow, star4 = ek2.ease, ek2.pop, ek2.ground, ek2.arrow, ek2.star4
earth, moon, sun, mars, kid = ek2.earth, ek2.moon, ek2.sun, ek2.mars, ek2.kid
chip, text = ek2.chip, ek2.text
satellite, robot, phone = ek2.satellite, ek2.robot, ek2.phone
make_recap, make_question = ek2.make_recap, ek2.make_question

ek2.TR.update({
 # batch-4 scene labels -> English
 "قوانين تحكم الكواكب": "laws that rule the planets",
 "١. قطع ناقص، الشمس بؤرة": "1. an ellipse, Sun at a focus",
 "الشمس": "Sun", "بؤرة فارغة": "empty focus",
 "٢. مساحات متساوية، زمن واحد": "2. equal areas, equal time",
 "سريع قرب الشمس": "fast near the Sun", "بطيء بعيدًا": "slow far away",
 "٣. الأبعد أبطأ في الدوران": "3. farther means slower",
 "قريب: سنة قصيرة": "near: a short year", "بعيد: سنة طويلة": "far: a long year",
 "من يدلّ هاتفك على الطريق؟": "who guides your phone?",
 "١. كوكبة أقمار": "1. a constellation of satellites",
 "أقمار كثيرة حول الأرض": "many satellites around Earth",
 "٢. إشارات بتوقيت دقيق": "2. precisely timed signals",
 "كل قمر يرسل وقته ومكانه": "each sends its time and place",
 "٣. أربع إشارات تحدد المكان": "3. four signals fix your place",
 "تقاطع الإشارات = مكانك": "where signals cross = you",
 "بين القريب والبعيد": "between near and far",
 "مدار في الوسط؟": "an orbit in the middle?",
 "١. قريب وبعيد": "1. near and far",
 "قريب: سريع، يرى قليلًا": "near: fast, sees a little",
 "بعيد ثابت: يرى نصف الأرض": "far and fixed: sees half of Earth",
 "٢. الوسط الذهبي": "2. the golden middle",
 "متوسط: نحو ٢٠ ألف كيلومتر": "middle: about 20,000 km up",
 "دورة في نحو ١٢ ساعة": "one lap in about 12 hours",
 "٣. بيت أقمار الملاحة": "3. home of navigation satellites",
 "من يتحدث مع الأقمار؟": "who talks to satellites?",
 "١. محطة أرضية بطبق كبير": "1. a ground station, big dish",
 "طبق كبير يرسل ويستقبل": "a big dish sends and receives",
 "٢. دوبلر: صوت الإشارة يتغير": "2. Doppler: the signal changes",
 "يقترب: موجات مضغوطة": "coming: waves squeezed",
 "يبتعد: موجات ممدودة": "leaving: waves stretched",
 "٣. محطات حول العالم تتناوب": "3. stations worldwide take turns",
 "كيف يرى الروفر ويسمع؟": "how does the rover see?",
 "١. كاميرات كالعيون": "1. cameras like eyes",
 "عينان على صارٍ عالٍ": "two eyes on a tall mast",
 "٢. إحساس بالميل والحركة": "2. feeling tilt and motion",
 "يحسّ بالميل ويعدّ اللفات": "feels tilt, counts wheel turns",
 "٣. حواس كثيرة، صورة واحدة": "3. many senses, one picture",
 "كاميرات خطر ترى الصخرة": "hazard cameras spot the rock",
 "GPS هنا!": "GPS lives here!",
})

# ---------- kc07 onboard computer ----------
def _cubesat(d, x, y, s=1.0, face=True):
    d.rounded_rectangle([x-58*s, y-58*s, x+58*s, y+58*s], int(12*s), fill=CREAM)
    d.rounded_rectangle([x-58*s, y-58*s, x+58*s, y-30*s], int(12*s), fill=ORANGE)
    for dx in (-1, 1):
        d.rectangle([x+min(dx*58,dx*118)*s, y-16*s, x+max(dx*58,dx*118)*s, y+16*s], fill=DBLUE)
        for i in range(3):
            d.line([x+dx*(78+i*20)*s, y-16*s, x+dx*(78+i*20)*s, y+16*s], fill=SKY, width=3)
    if face:
        for dx in (-22, 22):
            d.ellipse([x+(dx-9)*s, y-14*s, x+(dx+9)*s, y+4*s], fill=(20,18,40))
        d.arc([x-18*s, y+8*s, x+18*s, y+38*s], 15, 165, fill=(20,18,40), width=int(5*s))

def sc_kc07_hook(d, p, t):
    _cubesat(d, 400, 270, 1.15)
    text(d, (700, 220), "؟", 58, YEL)
    chip(d, CX, 140, "من يقود القمر الصغير؟", 27)

def sc_kc07_s1(d, p, t):
    _cubesat(d, 330, 270, 1.0)
    d.rounded_rectangle([590, 185, 790, 345], 14, fill=(30,27,64))
    for i, row in enumerate(("صور الكاميرا", "حرارة البطارية", "اتجاه الشمس")):
        if p > i*0.28:
            chip(d, 690, 222+i*52, row, 23)
    arrow(d, 480, 265, 575, 265, TEAL, 8)
    chip(d, CX, 140, "١. الحاسوب يجمع الأخبار", 27)

def sc_kc07_s2(d, p, t):
    _cubesat(d, 330, 270, 1.0)
    cmds = [("صوّر الآن!", CORAL), ("أدر الألواح!", TEAL), ("أرسل البيانات!", YEL)]
    for i, (c, col) in enumerate(cmds):
        if p > i*0.3:
            chip(d, 690, 205+i*66, c, 25)
            arrow(d, 575, 205+i*66, 490, 250, col, 6)
    chip(d, CX, 140, "٢. يقرر ويأمر الأجزاء", 27)

def sc_kc07_s3(d, p, t):
    _cubesat(d, CX, 260, 1.1)
    # safe mode: panels to sun, zzz, shield
    sun(d, 150, 180, 30, t)
    for i in range(3):
        text(d, (CX+120+i*38, 175-i*30), "z", 30+i*8, SKY)
    d.arc([CX-150, 110, CX+150, 410], 200, 340, fill=MINT, width=7)
    chip(d, CX, 140, "٣. وضع الأمان عند الخطر", 27)
    chip(d, CX, 392, "ينام ويشحن حتى يصلح نفسه", 24)

# ---------- ka01 what is machine learning ----------
def sc_ka01_hook(d, p, t):
    robot(d, 360, 300, 1.15)
    for i, (x, y, col) in enumerate(((620,200,CORAL),(700,270,TEAL),(620,340,YEL))):
        d.ellipse([x-34, y-34, x+34, y+34], fill=col)
    text(d, (810, 190), "؟", 54, YEL)
    chip(d, CX, 140, "هل يتعلم الحاسوب كالطفل؟", 27)

def sc_ka01_s1(d, p, t):
    # labelled examples: apples vs grapes
    for i in range(4):
        x = 250+i*70
        d.ellipse([x-26, 220, x+26, 272], fill=RED)
        d.line([x, 220, x+8, 200], fill=DGREEN, width=5)
    chip(d, 355, 330, "تفاح", 26)
    for i in range(4):
        x = 610+i*62
        for dx, dy in ((0,0),(-16,22),(16,22),(0,42)):
            d.ellipse([x+dx-15, 215+dy, x+dx+15, 245+dy], fill=PURPLE)
    chip(d, 700, 330, "عنب", 26)
    chip(d, CX, 140, "١. أمثلة كثيرة مع أسمائها", 27)

def sc_ka01_s2(d, p, t):
    robot(d, 330, 300, 1.1)
    # pattern: round+red vs bunches
    d.ellipse([590, 190, 670, 270], fill=RED)
    chip(d, 630, 315, "دائري أحمر = تفاح", 23)
    for dx, dy in ((0,0),(-20,28),(20,28),(0,54)):
        d.ellipse([760+dx-18, 195+dy, 760+dx+18, 231+dy], fill=PURPLE)
    chip(d, 760, 315, "عناقيد = عنب", 23)
    chip(d, CX, 140, "٢. يكتشف النمط بنفسه", 27)

def sc_ka01_s3(d, p, t):
    robot(d, 330, 300, 1.1)
    d.ellipse([620, 205, 700, 285], fill=RED)
    d.line([660, 205, 670, 182], fill=DGREEN, width=6)
    if p > 0.45:
        chip(d, 660, 340, "تفاح! 🍎", 28)
        star4(d, 790, 210, 22*pop(p,0.5,0.3)+1, YEL)
    chip(d, CX, 140, "٣. يخمّن الجديد وحده", 27)

# ---------- kv10 science tools ----------
def sc_kv10_hook(d, p, t):
    mars(d, 790, 180, 40)
    ground(d, 372, fill=(120,62,48))
    ek4._rover(d, 420, 300, 1.05)
    text(d, (700, 300), "؟", 56, YEL)
    chip(d, CX, 140, "كيف يدرس الروفر الصخور؟", 27)

def sc_kv10_s1(d, p, t):
    ground(d, 372, fill=(120,62,48))
    ek4._rover(d, 360, 300, 1.0)
    # laser zap to rock + sparkles
    d.polygon([(650,372),(700,305),(752,372)], fill=GREY)
    if p > 0.25:
        d.line([455, 175, 700, 320], fill=RED, width=6)
        for dx, dy in ((-30,-25),(25,-35),(0,-55)):
            star4(d, 700+dx, 320+dy, 13, YEL)
    chip(d, CX, 140, "١. ليزر يقرأ الصخرة", 27)

def sc_kv10_s2(d, p, t):
    ground(d, 372, fill=(120,62,48))
    ek4._rover(d, 380, 300, 1.0)
    # drill into ground, dust, core tube
    depth = ease(p)*70
    d.rectangle([668, 250, 684, 330+depth], fill=DGREY)
    d.polygon([(658,330+depth),(694,330+depth),(676,362+depth)], fill=GREY)
    d.rounded_rectangle([740, 230, 782, 340], 10, fill=SKY)
    d.rectangle([746, 300, 776, 334], fill=(150,90,60))
    chip(d, 700, 190, "عينة في أنبوب", 23)
    chip(d, CX, 140, "٢. مثقاب يجمع عينة", 27)

def sc_kv10_s3(d, p, t):
    ground(d, 372, fill=(120,62,48))
    ek4._rover(d, 340, 300, 1.0)
    earth(d, 760, 190, 42)
    for i in range(3):
        r = 34+((t*55+i*36) % 105)
        d.arc([760-r, 190-r, 760+r, 190+r], 90, 200, fill=TEAL, width=4)
    arrow(d, 520, 240, 680, 215, YEL, 7)
    chip(d, CX, 140, "٣. يرسل النتائج للأرض", 27)

# ---------- ka06 tiny neural network ----------
def _net(d, t, lit=1.0):
    layers = [(300,[200,290,380]), (480,[165,255,345]), (660,[225,335])]
    for li in range(2):
        for y1 in layers[li][1]:
            for y2 in layers[li+1][1]:
                d.line([layers[li][0], y1, layers[li+1][0], y2],
                       fill=(94,200,220) if lit>0.5 else DGREY, width=3)
    for li, (x, ys) in enumerate(layers):
        for y in ys:
            on = lit > li/3
            d.ellipse([x-27, y-27, x+27, y+27], fill=YEL if on else (30,27,64),
                      outline=CREAM, width=3)

def sc_ka06_hook(d, p, t):
    _net(d, t, 0.4+0.6*abs(math.sin(t*1.4)))
    chip(d, CX, 140, "دماغ صغير من دوائر؟", 27)

def sc_ka06_s1(d, p, t):
    _net(d, t, 0.34)
    chip(d, 300, 445, "مدخلات: صورة", 23)
    d.rounded_rectangle([215, 120, 385, 165], 10, fill=(30,27,64))
    chip(d, CX, 140, "١. خلايا تستقبل الإشارات", 26)

def sc_ka06_s2(d, p, t):
    _net(d, t, ease(p))
    chip(d, 480, 445, "طبقة مخفية تفكر", 23)
    chip(d, CX, 140, "٢. الإشارة تسافر وتقوى", 27)

def sc_ka06_s3(d, p, t):
    _net(d, t, 1.0)
    d.ellipse([760, 200, 830, 270], fill=RED)
    chip(d, 795, 320, "تفاح!", 26)
    chip(d, CX, 140, "٣. الجواب يخرج في النهاية", 27)

# ---------- sk09 anatomy of a satellite ----------
def _sat_parts(d, hi=None):
    satellite(d, 430, 262, 1.5)
    parts = [("ألواح شمسية", 215, 180, "panels"), ("هوائي", 430, 130, "ant"),
             ("كاميرا", 640, 205, "cam"), ("بطارية وحاسوب", 640, 330, "bus")]
    for lab, x, y, key in parts:
        col = YEL if hi == key else CREAM
        chip(d, x, y, lab, 23)
        if hi == key:
            star4(d, x, y-42, 15, YEL)

def sc_sk09_hook(d, p, t):
    satellite(d, 430, 262, 1.5)
    text(d, (720, 220), "؟", 56, YEL)
    chip(d, CX, 140, "ماذا داخل القمر الصناعي؟", 27)

def sc_sk09_s1(d, p, t):
    _sat_parts(d, "panels")
    sun(d, 140, 330, 28, t)
    chip(d, CX, 140, "١. ألواح تصنع الكهرباء", 27)

def sc_sk09_s2(d, p, t):
    _sat_parts(d, "cam")
    earth(d, 780, 360, 40)
    d.polygon([(505,300),(735,330),(825,390)], fill=(94,200,220,70))
    chip(d, CX, 140, "٢. كاميرا ترى الأرض", 27)

def sc_sk09_s3(d, p, t):
    _sat_parts(d, "ant")
    for i in range(3):
        r = 26+((t*55+i*32) % 92)
        d.arc([430-r, 175-r, 430+r, 175+r], 200, 340, fill=TEAL, width=4)
    chip(d, CX, 140, "٣. هوائي يرسل الصور", 27)

VIDEOS_AR = {
"kc07": ("كيوب سات · للأطفال", "حاسوب القمر", [
  ("من القائد؟", "القمر الصغير وحده في الفضاء، بلا سائق ولا مقود! من يقوده؟ حاسوبه الصغير الذكي.", sc_kc07_hook),
  ("١. يجمع الأخبار", "الحاسوب يجمع الأخبار من كل جزء: صور الكاميرا، وحرارة البطارية، واتجاه الشمس.", sc_kc07_s1),
  ("٢. يقرر ويأمر", "ثم يقرر وحده: صوّر الآن! أدر الألواح نحو الشمس! أرسل البيانات إلى الأرض!", sc_kc07_s2),
  ("٣. وضع الأمان", "وإذا حدث خطر، يدخل وضع الأمان: ينام ويشحن بطاريته حتى يصلح نفسه.", sc_kc07_s3),
  ("حاسوب القائد", "إذن: يجمع الأخبار، ويقرر، ويحمي نفسه بوضع الأمان.", make_recap(["يجمع الأخبار", "يقرر ويأمر", "وضع الأمان"])),
  ("دورك الآن!", "والآن دورك: لماذا يحتاج القمر وضع أمان وهو وحده؟", make_question(lambda d,x,y,t: _cubesat(d,x,y,0.95))),
]),
"ka01": ("الذكاء الاصطناعي · للأطفال", "ما التعلم الآلي؟", [
  ("يتعلم كالطفل؟", "هل يستطيع الحاسوب أن يتعلم مثل الطفل الصغير؟ نعم! اسمه التعلم الآلي.", sc_ka01_hook),
  ("١. أمثلة كثيرة", "نريه أمثلة كثيرة مع أسمائها: هذا تفاح، وهذا عنب، مرات ومرات.", sc_ka01_s1),
  ("٢. يكتشف النمط", "فيكتشف النمط وحده: التفاح دائري أحمر، والعنب عناقيد صغيرة.", sc_ka01_s2),
  ("٣. يخمّن الجديد", "وبعدها يرى فاكهة جديدة لم يرها من قبل... ويخمّن اسمها وحده!", sc_ka01_s3),
  ("هكذا يتعلم", "إذن: أمثلة كثيرة، ونمط يكتشفه، وتخمين للجديد.", make_recap(["أمثلة كثيرة", "يكتشف النمط", "يخمّن الجديد"])),
  ("دورك الآن!", "والآن دورك: ما الأمثلة التي تعلّمها لحاسوبك ليتعرف على القطط؟", make_question(lambda d,x,y,t: robot(d,x,y+40,0.95))),
]),
"kv10": ("الروفر · للأطفال", "أدوات العلم", [
  ("أدوات الروفر", "الروفر عالم صغير على المريخ! كيف يدرس الصخور وهو بعيد عنا؟ بأدوات ذكية.", sc_kv10_hook),
  ("١. ليزر يقرأ", "يطلق ليزرًا على الصخرة، فيقرأ من وميضها مما صُنعت، دون أن يلمسها!", sc_kv10_s1),
  ("٢. مثقاب وعينة", "ثم يحفر بمثقابه ويجمع عينة صغيرة في أنبوب محكم، كنز من المريخ.", sc_kv10_s2),
  ("٣. يرسل للأرض", "ويرسل النتائج والصور إلى الأرض، فيدرسها العلماء وهم في بيوتهم.", sc_kv10_s3),
  ("عالم على المريخ", "إذن: ليزر يقرأ، ومثقاب يجمع، ونتائج تطير إلى الأرض.", make_recap(["ليزر يقرأ", "مثقاب يجمع", "يرسل للأرض"])),
  ("دورك الآن!", "والآن دورك: لو كنت روفرًا، ما أول صخرة تدرسها؟", make_question(lambda d,x,y,t: ek4._rover(d,x,y+45,0.85))),
]),
"ka06": ("الذكاء الاصطناعي · للأطفال", "شبكة عصبية صغيرة", [
  ("دماغ من دوائر", "داخل الحاسوب دماغ صغير من دوائر مضيئة! اسمها الشبكة العصبية.", sc_ka06_hook),
  ("١. خلايا تستقبل", "خلايا صغيرة تستقبل الإشارات، مثل صورة تفاحة مقسمة إلى نقاط.", sc_ka06_s1),
  ("٢. تسافر وتقوى", "تسافر الإشارة من خلية لخلية، وتقوى في الطريق الصحيح وتضعف في الخاطئ.", sc_ka06_s2),
  ("٣. الجواب يخرج", "وفي النهاية يخرج الجواب: إنها تفاحة! هكذا تفكر الشبكة.", sc_ka06_s3),
  ("شبكة تفكر", "إذن: خلايا تستقبل، وإشارة تسافر، وجواب يخرج.", make_recap(["خلايا تستقبل", "إشارة تسافر", "جواب يخرج"])),
  ("دورك الآن!", "والآن دورك: لماذا تشبه الشبكة دماغك؟", make_question(lambda d,x,y,t: _net(d,t,1.0))),
]),
"sk09": ("المدارات · للأطفال", "تشريح قمر صناعي", [
  ("داخل القمر", "القمر الصناعي ليس صندوقًا واحدًا! داخله أجزاء، ولكل جزء وظيفة. هيا نفتحه!", sc_sk09_hook),
  ("١. ألواح شمسية", "الألواح الشمسية كأجنحة كبيرة، تصنع الكهرباء من ضوء الشمس وتشحن البطارية.", sc_sk09_s1),
  ("٢. كاميرا ترى", "والكاميرا عينه الكبيرة، تصور الأرض من عالٍ: غيومًا وبحارًا ومدنًا.", sc_sk09_s2),
  ("٣. هوائي يرسل", "والهوائي فمه وأذنه: يرسل الصور إلينا، ويستقبل أوامرنا.", sc_sk09_s3),
  ("أجزاء تعمل معًا", "إذن: ألواح للطاقة، وكاميرا للرؤية، وهوائي للكلام.", make_recap(["ألواح للطاقة", "كاميرا للرؤية", "هوائي للكلام"])),
  ("دورك الآن!", "والآن دورك: ما أهم جزء في القمر برأيك؟ لماذا؟", make_question(lambda d,x,y,t: satellite(d,x,y,0.9))),
]),
}

EN_BEATS = {
"sk08": ("Kepler's Laws", "Orbits · for kids",
 ["Laws of the planets", "1. An ellipse", "2. Changing speed", "3. Farther is slower", "Kepler's three laws", "Your turn!"],
 ["Who rules the planets' dance around the Sun? A scientist called Kepler found three clever laws!",
  "Law one: every planet travels in an ellipse, an oval, and the Sun sits at one focus, not in the middle!",
  "Law two: near the Sun the planet speeds up, far away it slows down, sweeping equal areas in equal time.",
  "Law three: the farther a planet is from the Sun, the longer its year. Mercury is fast, Neptune is very slow!",
  "So: an oval orbit, a changing speed, and a longer year the farther out you go.",
  "Now your turn: where does a planet move faster, near the Sun or far from it?"],
 ["Oval orbit", "Changing speed", "Farther is slower"],
 lambda d,x,y,t: sun(d,x,y,44,t)),
"sk13": ("Navigation Constellations", "Orbits · for kids",
 ["Who guides your phone?", "1. A constellation", "2. Timed signals", "3. Signals cross", "How it knows your place", "Your turn!"],
 ["Your phone knows exactly where you are on the map! Who tells it? Many satellites flying above us.",
  "Around Earth are navigation constellations, like GPS, orbiting and watching every place.",
  "Each satellite sends a signal saying: I am here, and the time is exactly this, with super-precise timing.",
  "Your phone receives four signals or more, and from where they cross it works out your place exactly!",
  "So: many satellites, timed signals, and a crossing that fixes your place.",
  "Now your turn: why do we need four satellites, not just one?"],
 ["Many satellites", "Timed signals", "Signals cross"],
 lambda d,x,y,t: phone(d,x,y+6,0.95)),
"sk02": ("Medium Earth Orbit", "Orbits · for kids",
 ["An orbit in the middle", "1. Near and far", "2. The golden middle", "3. Home of navigation", "Medium Earth orbit", "Your turn!"],
 ["Some satellites are near and fast, others far and fixed. Between them is a golden middle orbit!",
  "The near one flies fast and sees a small patch; the far fixed one always sees half of Earth.",
  "Medium orbit is about twenty thousand kilometres up, and one lap around Earth takes about twelve hours.",
  "And here live the navigation satellites like GPS, seeing your phone from high above and covering all Earth.",
  "So: not near, not far, a golden middle, and home of navigation satellites.",
  "Now your turn: why don't navigation satellites live in the very near orbit?"],
 ["Golden middle", "20,000 km up", "Home of navigation"],
 lambda d,x,y,t: satellite(d,x,y,0.85)),
"sk12": ("Ground Stations and Doppler", "Orbits · for kids",
 ["Who talks to satellites?", "1. A big dish", "2. The Doppler effect", "3. Taking turns", "How we talk to them", "Your turn!"],
 ["The satellite is very far away, so who talks to it and hears it? Ground stations with giant dishes!",
  "A ground station is a big dish that sends commands and receives pictures and data from the satellite.",
  "As the satellite approaches, its signal waves squeeze together; as it leaves, they stretch. That is Doppler, like a passing train's whistle!",
  "And stations around the world take turns: when the satellite sets for one, another receives it.",
  "So: big dishes, a signal changed by Doppler, and stations taking turns worldwide.",
  "Now your turn: when do the signal waves squeeze, coming closer or moving away?"],
 ["Big dish", "Doppler effect", "Stations take turns"],
 lambda d,x,y,t: ek4._dish(d,x,y+30,0.9)),
"kv05": ("Rover Senses", "Rover · for kids",
 ["Rover senses", "1. Camera eyes", "2. Feeling tilt", "3. One picture", "Many senses", "Your turn!"],
 ["The rover is alone on Mars with no driver! How does it see its path and dodge rocks? With many senses.",
  "Two cameras on a tall mast, like eyes, see depth: what is near and what is far.",
  "Sensors feel tilt and speeding up, and every wheel counts its turns, so it knows how far it drove.",
  "Hazard cameras by the wheels spot rocks, so the rover joins all its senses and steers around danger.",
  "So: camera eyes, tilt feeling, and counting turns, one safe picture.",
  "Now your turn: if the rover's eyes broke, which sense would save it?"],
 ["Camera eyes", "Feeling tilt", "Counting turns"],
 lambda d,x,y,t: ek4._rover(d,x,y+40,0.85)),
}

def build_videos():
    vids = {}
    for stem, (eyebrow, title, beats) in VIDEOS_AR.items():
        vids[stem] = ("ar", eyebrow, title, beats)
    for stem, (title, eyebrow, btitles, caps, cards, qdraw) in EN_BEATS.items():
        ar_beats = ek4.VIDEOS_AR[stem][2]
        beats = []
        for i in range(6):
            if i == 4:
                scene = make_recap(cards)
            elif i == 5:
                scene = make_question(qdraw)
            else:
                scene = ar_beats[i][2]
            beats.append((btitles[i], caps[i], scene))
        vids[stem + "-en"] = ("en", eyebrow, title, beats)
    return vids

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*", default=None)
    ap.add_argument("--keep-mp4", action="store_true")
    args = ap.parse_args()
    vids = build_videos()
    todo = args.only or list(vids)
    voices = {}
    for vid in todo:
        lang, eyebrow, title, beats = vids[vid]
        if lang not in voices:
            voices[lang] = ek2.ensure_voice(lang)
        ek2.render(vid, lang, eyebrow, title, beats, voices[lang], args.keep_mp4)

if __name__ == "__main__":
    main()
