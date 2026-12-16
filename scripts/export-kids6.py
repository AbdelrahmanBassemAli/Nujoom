#!/usr/bin/env python3
"""Kids videos batch 6: Arabic sk04/ka08/sk06/sk01/kc05 + English
kc07/ka01/kv10/ka06/sk09 (parity batch 5). Same standard/pipeline/voices.
Usage: python3 scripts/export-kids6.py [--only sk04 kc07-en] [--keep-mp4]
"""
import argparse, importlib.util, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("ek5", ROOT / "scripts" / "export-kids5.py")
ek5 = importlib.util.module_from_spec(spec); spec.loader.exec_module(ek5)
ek4, ek2, ek = ek5.ek4, ek5.ek2, ek5.ek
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
 # batch-5 scene labels -> English
 "من يقود القمر الصغير؟": "who flies the little satellite?",
 "صور الكاميرا": "camera pictures", "حرارة البطارية": "battery heat",
 "اتجاه الشمس": "Sun direction",
 "١. الحاسوب يجمع الأخبار": "1. the computer collects news",
 "صوّر الآن!": "take a photo!", "أدر الألواح!": "turn the panels!",
 "أرسل البيانات!": "send the data!",
 "٢. يقرر ويأمر الأجزاء": "2. it decides and commands",
 "٣. وضع الأمان عند الخطر": "3. safe mode in danger",
 "ينام ويشحن حتى يصلح نفسه": "it sleeps and recharges to heal",
 "هل يتعلم الحاسوب كالطفل؟": "can a computer learn like a child?",
 "تفاح": "apples", "عنب": "grapes",
 "١. أمثلة كثيرة مع أسمائها": "1. many examples with names",
 "دائري أحمر = تفاح": "round and red = apple",
 "عناقيد = عنب": "bunches = grapes",
 "٢. يكتشف النمط بنفسه": "2. it finds the pattern itself",
 "تفاح! 🍎": "apple!",
 "٣. يخمّن الجديد وحده": "3. it guesses the new one",
 "كيف يدرس الروفر الصخور؟": "how does the rover study rocks?",
 "١. ليزر يقرأ الصخرة": "1. a laser reads the rock",
 "عينة في أنبوب": "a sample in a tube",
 "٢. مثقاب يجمع عينة": "2. a drill collects a sample",
 "٣. يرسل النتائج للأرض": "3. it sends results to Earth",
 "دماغ صغير من دوائر؟": "a tiny brain of circuits?",
 "مدخلات: صورة": "inputs: a picture",
 "١. خلايا تستقبل الإشارات": "1. cells receive signals",
 "طبقة مخفية تفكر": "a hidden layer thinks",
 "٢. الإشارة تسافر وتقوى": "2. the signal travels and grows",
 "تفاح!": "apple!",
 "٣. الجواب يخرج في النهاية": "3. the answer comes out",
 "ماذا داخل القمر الصناعي؟": "what is inside a satellite?",
 "ألواح شمسية": "solar panels", "هوائي": "antenna",
 "كاميرا": "camera", "بطارية وحاسوب": "battery + computer",
 "١. ألواح تصنع الكهرباء": "1. panels make electricity",
 "٢. كاميرا ترى الأرض": "2. a camera sees Earth",
 "٣. هوائي يرسل الصور": "3. an antenna sends pictures",
})

def _orbit(d, cx, cy, rx, ry, col=SKY, w=4):
    d.ellipse([cx-rx, cy-ry, cx+rx, cy+ry], outline=col, width=w)

def _sat_at(d, cx, cy, rx, ry, ang, s=0.55):
    x, y = cx+rx*math.cos(ang), cy+ry*math.sin(ang)
    satellite(d, x, y, s)
    return x, y

# ---------- sk04 sun-synchronous orbit ----------
def sc_sk04_hook(d, p, t):
    earth(d, CX, 290, 62)
    _orbit(d, CX, 290, 250, 105)
    _sat_at(d, CX, 290, 250, 105, t*0.9)
    sun(d, 140, 175, 30, t)
    chip(d, CX, 140, "قمر يزورنا في نفس الوقت؟", 27)

def sc_sk04_s1(d, p, t):
    earth(d, CX, 290, 62)
    # near-polar orbit tilted, passes over poles
    _orbit(d, CX, 290, 95, 165, TEAL)
    _sat_at(d, CX, 290, 95, 165, t*1.2, 0.55)
    chip(d, CX, 140, "١. مدار يمر فوق القطبين", 27)
    chip(d, CX, 445, "والأرض تدور تحته", 23)

def sc_sk04_s2(d, p, t):
    earth(d, 360, 290, 58)
    sun(d, 760, 200, 34, t)
    for i in range(3):
        arrow(d, 705, 215+i*45, 455, 255+i*35, YEL, 6)
    chip(d, CX, 140, "٢. نفس ضوء الشمس كل مرة", 27)
    chip(d, 360, 445, "الظلال متشابهة في الصور", 23)

def sc_sk04_s3(d, p, t):
    # camera strips photographing Earth
    earth(d, CX, 330, 70)
    satellite(d, CX, 185, 0.7)
    for dx in (-90, 0, 90):
        d.polygon([(CX,215),(CX+dx-38,300),(CX+dx+38,300)], fill=(94,200,220,60))
    chip(d, CX, 140, "٣. صور عادلة للمقارنة", 27)
    chip(d, CX, 445, "نقارن اليوم بالأمس", 23)

# ---------- ka08 bad sensor reading / anomaly ----------
def sc_ka08_hook(d, p, t):
    robot(d, 360, 300, 1.15)
    chip(d, 680, 215, "الحرارة: ٩٩٩؟!", 27)
    text(d, (820, 300), "؟", 56, YEL)
    chip(d, CX, 140, "هل يصدق الروبوت كل رقم؟", 27)

def sc_ka08_s1(d, p, t):
    # readings chart, one spike
    pts = [(220,330),(320,315),(420,325),(520,180),(620,320),(720,310)]
    for i in range(len(pts)-1):
        d.line([pts[i], pts[i+1]], fill=TEAL, width=5)
    for i, (x, y) in enumerate(pts):
        d.ellipse([x-13, y-13, x+13, y+13], fill=RED if i == 3 else YEL)
    chip(d, 520, 130, "قراءة غريبة!", 25)
    chip(d, CX, 445, "١. أحيانًا الحساس يكذب", 26)

def sc_ka08_s2(d, p, t):
    robot(d, 330, 300, 1.1)
    for i, lab in enumerate(("اسأل حساسًا آخر", "قارن بالماضي", "كرر القياس")):
        if p > i*0.3:
            chip(d, 690, 205+i*66, lab, 24)
    chip(d, CX, 140, "٢. يتحقق قبل أن يصدق", 27)

def sc_ka08_s3(d, p, t):
    robot(d, 360, 300, 1.15)
    chip(d, 690, 230, "٩٩٩ = خطأ!", 27)
    chip(d, 690, 315, "الحرارة طبيعية ✓", 25)
    star4(d, 810, 200, 20*pop(p,0.4,0.3)+1, YEL)
    chip(d, CX, 140, "٣. يرمي الرقم الشاذ", 27)

# ---------- sk06 six orbital elements ----------
def sc_sk06_hook(d, p, t):
    earth(d, CX, 290, 58)
    _orbit(d, CX, 290, 260, 110)
    _sat_at(d, CX, 290, 260, 110, 2.4)
    chip(d, CX, 140, "عنوان القمر في الفضاء؟", 27)

def sc_sk06_s1(d, p, t):
    earth(d, 330, 290, 55)
    _orbit(d, 330, 290, 190, 85)
    arrow(d, 330, 290, 500, 240, YEL, 6)
    chip(d, 640, 230, "الحجم والشكل", 25)
    chip(d, 640, 300, "كم يكبر المدار؟", 23)
    chip(d, CX, 140, "١. رقمان لحجم المدار وشكله", 26)

def sc_sk06_s2(d, p, t):
    earth(d, CX, 300, 55)
    for i, ry in enumerate((55, 95, 140)):
        _orbit(d, CX, 300, 250, ry, [TEAL, YEL, PINK][i], 4)
    chip(d, CX, 140, "٢. رقمان لميل المدار واتجاهه", 26)
    chip(d, CX, 450, "كأنه طبق مائل في الفضاء", 23)

def sc_sk06_s3(d, p, t):
    earth(d, CX, 290, 58)
    _orbit(d, CX, 290, 260, 110)
    _sat_at(d, CX, 290, 260, 110, t*1.1, 0.55)
    chip(d, 720, 200, "أين القمر الآن؟", 24)
    chip(d, CX, 140, "٣. رقمان لمكان القمر الآن", 26)

# ---------- sk01 low Earth orbit ----------
def sc_sk01_hook(d, p, t):
    earth(d, CX, 360, 95)
    _orbit(d, CX, 360, 300, 120)
    _sat_at(d, CX, 360, 300, 120, t*1.3, 0.6)
    chip(d, CX, 140, "أقرب مدار للأرض؟", 27)

def sc_sk01_s1(d, p, t):
    earth(d, 330, 300, 70)
    _orbit(d, 330, 300, 165, 80, TEAL)
    _sat_at(d, 330, 300, 165, 80, t*1.8, 0.55)
    chip(d, 690, 230, "قريب جدًا!", 26)
    chip(d, 690, 300, "نحو ٤٠٠ كم فقط", 23)
    chip(d, CX, 140, "١. على بعد خطوة من الأرض", 26)

def sc_sk01_s2(d, p, t):
    earth(d, CX, 300, 62)
    _orbit(d, CX, 300, 240, 100)
    for i in range(3):
        _sat_at(d, CX, 300, 240, 100, t*1.6+i*2.1, 0.55)
    chip(d, CX, 140, "٢. سريع: دورة في ٩٠ دقيقة", 26)
    chip(d, CX, 450, "يرى شروق الشمس ١٦ مرة يوميًا", 23)

def sc_sk01_s3(d, p, t):
    earth(d, CX, 350, 80)
    satellite(d, 330, 200, 0.7)
    satellite(d, 640, 185, 0.6)
    for x in (330, 640):
        d.polygon([(x,230),(x-70,300),(x+70,300)], fill=(94,200,220,55))
    chip(d, CX, 140, "٣. بيت المحطة وأقمار الصور", 26)

# ---------- kc05 orbits and lifetime ----------
def sc_kc05_hook(d, p, t):
    earth(d, CX, 300, 60)
    _orbit(d, CX, 300, 230, 95)
    _sat_at(d, CX, 300, 230, 95, 0.6, 0.55)
    chip(d, CX, 140, "هل يعيش القمر للأبد؟", 27)

def sc_kc05_s1(d, p, t):
    earth(d, CX, 330, 75)
    # thin air wisps + satellite slowing, spiral in
    for i in range(4):
        r = 120+i*28
        d.arc([CX-r*1.7, 330-r, CX+r*1.7, 330+r], 180, 360, fill=SKY, width=3)
    _sat_at(d, CX, 330, 260, 115, 2.8, 0.55)
    chip(d, CX, 140, "١. هواء رقيق يفرمله", 27)
    chip(d, CX, 455, "حتى في الفضاء القريب", 23)

def sc_kc05_s2(d, p, t):
    earth(d, CX, 340, 80)
    for i in range(3):
        _orbit(d, CX, 340, 290-i*45, 125-i*20, [TEAL, YEL, CORAL][i], 4)
    arrow(d, 700, 250, 640, 300, CORAL, 7)
    chip(d, CX, 140, "٢. ينزل قليلًا كل يوم", 27)

def sc_kc05_s3(d, p, t):
    earth(d, 330, 300, 70)
    # shooting star burn-up
    x = 560+ease(p)*180; y = 180+ease(p)*110
    d.line([x-90, y-45, x, y], fill=YEL, width=7)
    star4(d, x, y, 20, ORANGE)
    chip(d, 690, 380, "يحترق كشهاب", 24)
    chip(d, CX, 140, "٣. نهاية نظيفة في الغلاف", 26)

VIDEOS_AR = {
"sk04": ("المدارات · للأطفال", "المدار المتزامن مع الشمس", [
  ("نفس الوقت؟", "قمر يزور مدينتك كل يوم في نفس الوقت تقريبًا! كيف؟ إنه المدار المتزامن مع الشمس.", sc_sk04_hook),
  ("١. فوق القطبين", "يدور القمر فوق القطبين، والأرض تدور تحته، فيرى شريطًا جديدًا في كل دورة.", sc_sk04_s1),
  ("٢. نفس الضوء", "ويمر دائمًا في نفس ضوء الشمس، فتكون الظلال في صوره متشابهة كل مرة.", sc_sk04_s2),
  ("٣. مقارنة عادلة", "لذلك نقارن صور اليوم بالأمس بعدل: هل كبرت المدينة؟ هل ذاب الثلج؟", sc_sk04_s3),
  ("مدار الشمس", "إذن: فوق القطبين، ونفس الضوء، ومقارنة عادلة.", make_recap(["فوق القطبين", "نفس الضوء", "مقارنة عادلة"])),
  ("دورك الآن!", "والآن دورك: لماذا يفيد نفس ضوء الشمس في الصور؟", make_question(lambda d,x,y,t: satellite(d,x,y,0.85))),
]),
"ka08": ("الذكاء الاصطناعي · للأطفال", "قراءة حساس خاطئة", [
  ("رقم مستحيل", "الحساس قال: الحرارة تسعمائة وتسعة وتسعون! هل يصدق الروبوت كل رقم؟", sc_ka08_hook),
  ("١. حساس يكذب", "أحيانًا يخطئ الحساس ويعطي رقمًا غريبًا يقفز بعيدًا عن كل القياسات.", sc_ka08_s1),
  ("٢. يتحقق", "الروبوت الذكي يتحقق: يسأل حساسًا آخر، ويقارن بالماضي، ويكرر القياس.", sc_ka08_s2),
  ("٣. يرمي الشاذ", "فإذا كان الرقم مستحيلًا رماه، وواصل عمله بالقياسات الصحيحة.", sc_ka08_s3),
  ("لا تصدق دائمًا", "إذن: رقم غريب، وتحقق، ورمي الشاذ.", make_recap(["رقم غريب", "يتحقق", "يرمي الشاذ"])),
  ("دورك الآن!", "والآن دورك: كيف تعرف أن ميزانك يكذب عليك؟", make_question(lambda d,x,y,t: robot(d,x,y+40,0.95))),
]),
"sk06": ("المدارات · للأطفال", "العناصر المدارية الستة", [
  ("عنوان القمر", "لكل بيت عنوان من أرقام، وللقمر أيضًا! ستة أرقام تصف مداره كله.", sc_sk06_hook),
  ("١. الحجم والشكل", "رقمان يقولان: كم يكبر المدار؟ وهل هو دائري أم بيضاوي؟", sc_sk06_s1),
  ("٢. الميل والاتجاه", "ورقمان يقولان: كم يميل المدار؟ وإلى أين يتجه، كطبق مائل في الفضاء.", sc_sk06_s2),
  ("٣. مكانه الآن", "وآخر رقمان يقولان: أين القمر الآن بالضبط على مداره؟", sc_sk06_s3),
  ("ستة أرقام", "إذن: حجم وشكل، وميل واتجاه، ومكان الآن. ستة أرقام تكفي!", make_recap(["حجم وشكل", "ميل واتجاه", "مكان الآن"])),
  ("دورك الآن!", "والآن دورك: ما عنوانك أنت؟ كم رقمًا فيه؟", make_question(lambda d,x,y,t: satellite(d,x,y,0.85))),
]),
"sk01": ("المدارات · للأطفال", "المدار القريب", [
  ("أقرب مدار", "أقرب مدار للأرض مزدحم بالأقمار والمحطة! اسمه المدار القريب.", sc_sk01_hook),
  ("١. قريب جدًا", "يبعد نحو أربعمائة كيلومتر فقط، أقرب من رحلة سيارة طويلة!", sc_sk01_s1),
  ("٢. سريع جدًا", "ويدور بسرعة كبيرة: دورة كاملة حول الأرض في تسعين دقيقة فقط.", sc_sk01_s2),
  ("٣. بيت المحطة", "هنا تعيش محطة الفضاء وأقمار الصور، ترى الأرض قريبة وواضحة.", sc_sk01_s3),
  ("المدار القريب", "إذن: قريب، وسريع، وبيت المحطة والصور.", make_recap(["قريب جدًا", "سريع جدًا", "بيت المحطة"])),
  ("دورك الآن!", "والآن دورك: كم مرة ترى المحطة شروق الشمس في اليوم؟", make_question(lambda d,x,y,t: satellite(d,x,y,0.85))),
]),
"kc05": ("كيوب سات · للأطفال", "المدارات والعمر", [
  ("يعيش للأبد؟", "هل يعيش القمر الصغير في مداره إلى الأبد؟ لا! عمره محسوب.", sc_kc05_hook),
  ("١. هواء يفرمله", "حتى في الفضاء القريب يوجد هواء رقيق جدًا، يفرمل القمر ببطء شديد.", sc_kc05_s1),
  ("٢. ينزل كل يوم", "فينزل مداره قليلًا كل يوم، أقرب وأقرب إلى الأرض.", sc_kc05_s2),
  ("٣. نهاية نظيفة", "وفي النهاية يحترق في الغلاف الجوي كشهاب، ولا يترك قمامة في الفضاء.", sc_kc05_s3),
  ("عمر محسوب", "إذن: هواء يفرمل، ونزول بطيء، ونهاية نظيفة.", make_recap(["هواء يفرمل", "ينزل ببطء", "نهاية نظيفة"])),
  ("دورك الآن!", "والآن دورك: لماذا نريد القمر أن يحترق ولا يبقى قمامة؟", make_question(lambda d,x,y,t: ek5._cubesat(d,x,y,0.9))),
]),
}

EN_BEATS = {
"kc07": ("The Satellite's Computer", "CubeSat · for kids",
 ["Who is the captain?", "1. Collects news", "2. Decides and commands", "3. Safe mode", "The captain computer", "Your turn!"],
 ["The little satellite is alone in space, with no driver and no steering wheel! Who flies it? Its clever little computer.",
  "The computer collects news from every part: camera pictures, battery heat, and the Sun's direction.",
  "Then it decides by itself: take a photo now! Turn the panels to the Sun! Send the data to Earth!",
  "And if danger comes, it enters safe mode: it sleeps and recharges its battery until it heals itself.",
  "So: it collects news, decides, and protects itself with safe mode.",
  "Now your turn: why does the satellite need safe mode when it is alone?"],
 ["Collects news", "Decides and commands", "Safe mode"],
 lambda d,x,y,t: ek5._cubesat(d,x,y,0.95)),
"ka01": ("What Is Machine Learning?", "AI · for kids",
 ["Learning like a child?", "1. Many examples", "2. Finds the pattern", "3. Guesses the new one", "How it learns", "Your turn!"],
 ["Can a computer learn like a little child? Yes! It is called machine learning.",
  "We show it many examples with their names: this is an apple, this is grapes, again and again.",
  "It discovers the pattern by itself: apples are round and red, grapes grow in little bunches.",
  "Then it sees a fruit it has never seen before... and guesses its name by itself!",
  "So: many examples, a pattern it finds, and a guess for the new one.",
  "Now your turn: what examples would you teach your computer to know cats?"],
 ["Many examples", "Finds the pattern", "Guesses the new"],
 lambda d,x,y,t: robot(d,x,y+40,0.95)),
"kv10": ("Science Tools", "Rover · for kids",
 ["Rover tools", "1. A laser reads", "2. Drill and sample", "3. Sends to Earth", "A scientist on Mars", "Your turn!"],
 ["The rover is a little scientist on Mars! How does it study rocks so far from us? With clever tools.",
  "It fires a laser at the rock, and reads from its flash what it is made of, without touching it!",
  "Then it drills and collects a small sample in a sealed tube, a treasure from Mars.",
  "And it sends the results and pictures to Earth, so scientists study them from home.",
  "So: a laser reads, a drill collects, and results fly to Earth.",
  "Now your turn: if you were a rover, which rock would you study first?"],
 ["Laser reads", "Drill collects", "Sends to Earth"],
 lambda d,x,y,t: ek4._rover(d,x,y+45,0.85)),
"ka06": ("A Tiny Neural Network", "AI · for kids",
 ["A brain of circuits", "1. Cells receive", "2. Travels and grows", "3. The answer comes out", "A thinking network", "Your turn!"],
 ["Inside the computer is a tiny brain of glowing circuits! It is called a neural network.",
  "Little cells receive signals, like a picture of an apple broken into dots.",
  "The signal travels from cell to cell, growing on the right path and fading on the wrong one.",
  "And in the end the answer comes out: it is an apple! That is how the network thinks.",
  "So: cells receive, a signal travels, and an answer comes out.",
  "Now your turn: why is the network like your brain?"],
 ["Cells receive", "Signal travels", "Answer comes out"],
 lambda d,x,y,t: ek5._net(d,t,1.0)),
"sk09": ("Anatomy of a Satellite", "Orbits · for kids",
 ["Inside the satellite", "1. Solar panels", "2. A camera sees", "3. An antenna talks", "Parts working together", "Your turn!"],
 ["A satellite is not one box! Inside it are parts, and each part has a job. Let us open it!",
  "The solar panels are like big wings, making electricity from sunlight and charging the battery.",
  "The camera is its big eye, photographing Earth from high up: clouds, seas, and cities.",
  "And the antenna is its mouth and ear: it sends pictures to us, and receives our commands.",
  "So: panels for power, a camera for seeing, and an antenna for talking.",
  "Now your turn: what is the most important part of a satellite, and why?"],
 ["Panels for power", "Camera for seeing", "Antenna for talking"],
 lambda d,x,y,t: satellite(d,x,y,0.9)),
}

def build_videos():
    vids = {}
    for stem, (eyebrow, title, beats) in VIDEOS_AR.items():
        vids[stem] = ("ar", eyebrow, title, beats)
    for stem, (title, eyebrow, btitles, caps, cards, qdraw) in EN_BEATS.items():
        ar_beats = ek5.VIDEOS_AR[stem][2]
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
