#!/usr/bin/env python3
"""Kids videos batch 4: Arabic sk08/sk13/sk02/sk12/kv05 + English
ka03/ka05/sk11/sk05/sk07 (parity with batch 3 Arabic).

Same model standard/style/pipeline/voices as batches 1-3:
hook question -> 3 numbered steps (visual matches caption) -> recap ->
«دورك الآن!» / "Your turn!". 960x540, 24fps, Piper TTS.
Delivery: kids-mp4/<stem>-kid-<lang>.mp4.b64 (+ poster .jpg.b64).
Usage: python3 scripts/export-kids4.py [--only sk08 ka03-en] [--keep-mp4]
"""
import argparse, importlib.util, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("ek3", ROOT / "scripts" / "export-kids3.py")
ek3 = importlib.util.module_from_spec(spec); spec.loader.exec_module(ek3)
ek2, ek = ek3.ek2, ek3.ek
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

# English in-scene labels for the batch-3 scenes reused below.
ek2.TR.update({
 "كم ستطول نبتتي؟": "how tall will my plant grow?",
 "العمر ←": "age →", "الطول ↑": "height ↑",
 "نقاط من قياسات حقيقية": "dots from real measurements",
 "خطّ يمرّ وسط النقاط": "a line through the middle",
 "نخمّن طول الغد!": "guess tomorrow's height!",
 "نمدّ الخطّ للمستقبل": "extend the line ahead",
 "حفظ كل شيء!": "memorised everything!",
 "خطّ متعرّج يحفظ النقاط": "a wiggly line memorises the dots",
 "نقطة جديدة؟ أخطأ!": "a new dot? it missed!",
 "فهم الفكرة، لا الحفظ": "understand, don't memorise",
 "خطّ بسيط أملس": "a simple smooth line",
 "كيف يصعد لمدار أعلى؟": "how does it climb higher?",
 "١. دفعة أولى قوية": "1. a strong first push",
 "٢. يبحر في قطع ناقص": "2. it sails an ellipse",
 "٣. دفعة ثانية للتثبيت": "3. a second push to settle",
 "مدار دائري جديد!": "a new round orbit!",
 "يقف طويلًا في الشمال": "it lingers over the north",
 "سريع قرب الأرض": "fast near Earth",
 "بطيء في الأعلى": "slow at the top",
 "يرى الشمال ساعات": "sees the north for hours",
 "ثلاثة أقمار تتناوب": "three satellites take turns",
 "تغطية لا تنقطع": "coverage that never drops",
 "١. مدار طويل ممدود": "1. a long stretched orbit",
 "٢. يتباطأ في القمة": "2. it slows at the top",
 "٣. فريق من ثلاثة": "3. a team of three",
 "لماذا لا يسقط القمر؟": "why doesn't the satellite fall?",
 "١. ارمِ الكرة... تسقط": "1. throw the ball... it falls",
 "٢. يسقط... ويخطئ الأرض!": "2. it falls... and misses Earth!",
 "بلا محرك!": "no engine!",
 "٣. الجاذبية تحني الطريق": "3. gravity bends the path",
})

# ---------------- sk08 Kepler's laws ----------------
def _ellipse_pt(a, cx=480, cy=262, rx=250, ry=118):
    return cx + rx * math.cos(a), cy + ry * math.sin(a)

def sc_sk08_hook(d, p, t):
    sun(d, 392, 262, 34, t)
    d.ellipse([230, 144, 730, 380], outline=SKY, width=4)
    a = t * 0.8
    x, y = _ellipse_pt(a)
    d.ellipse([x - 20, y - 20, x + 20, y + 20], fill=BLUE)
    d.ellipse([x - 20, y - 20, x + 8, y + 20], fill=MINT)
    text(d, (790, 180), "؟", 58, YEL)
    chip(d, CX, 140, "قوانين تحكم الكواكب", 27)

def sc_sk08_s1(d, p, t):
    sun(d, 392, 262, 32, t)
    d.ellipse([230, 144, 730, 380], outline=SKY, width=4)
    d.ellipse([230, 144, 730, 380], outline=YEL, width=4)
    # focus markers: sun at one focus, empty other focus
    for fx, lab in ((392, "الشمس"), (568, "بؤرة فارغة")):
        d.line([fx - 12, 250, fx + 12, 274], fill=WHITE, width=5)
        d.line([fx - 12, 274, fx + 12, 250], fill=WHITE, width=5)
        chip(d, fx, 392, lab, 22)
    a = -0.7 + ease(p) * 1.4
    x, y = _ellipse_pt(a)
    d.ellipse([x - 18, y - 18, x + 18, y + 18], fill=BLUE)
    chip(d, CX, 140, "١. قطع ناقص، الشمس بؤرة", 27)

def sc_sk08_s2(d, p, t):
    sun(d, 392, 262, 30, t)
    d.ellipse([230, 144, 730, 380], outline=SKY, width=4)
    # two swept wedges of equal area: near (short+wide angle) far (long+narrow)
    for a0, a1, col in ((2.75, 3.55, CORAL), (-0.28, 0.28, TEAL)):
        pts = [(392, 262)] + [_ellipse_pt(a0 + (a1 - a0) * i / 16) for i in range(17)]
        d.polygon(pts, fill=col)
    chip(d, 268, 392, "سريع قرب الشمس", 23)
    chip(d, 700, 392, "بطيء بعيدًا", 23)
    chip(d, CX, 140, "٢. مساحات متساوية، زمن واحد", 26)

def sc_sk08_s3(d, p, t):
    sun(d, 300, CY, 30, t)
    for r, col, lab in ((105, CORAL, "قريب: سنة قصيرة"), (185, TEAL, "بعيد: سنة طويلة")):
        d.ellipse([300 - r, CY - r * 0.72, 300 + r, CY + r * 0.72], outline=col, width=4)
        a = t * (1.6 if r == 105 else 0.55)
        x, y = 300 + r * math.cos(a), CY + r * 0.72 * math.sin(a)
        d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=col)
    chip(d, 700, 210, "قريب: سنة قصيرة", 24)
    chip(d, 700, 300, "بعيد: سنة طويلة", 24)
    chip(d, CX, 140, "٣. الأبعد أبطأ في الدوران", 27)

# ---------------- sk13 GNSS constellations ----------------
def _gnss(d, p, t, mode):
    earth(d, CX, 338, 56)
    sats = [(-2.35, CORAL), (-1.57, TEAL), (-0.79, YEL)]
    for a, col in sats:
        x, y = CX + 205 * math.cos(a), 338 + 205 * math.sin(a)
        satellite(d, x, y, 0.62)
        if mode in ("s2", "s3"):
            d.line([x, y + 18, CX, 292], fill=col, width=4)
    kid(d, CX + 95, 372, 0.8, TEAL)
    if mode == "hook":
        text(d, (CX + 210, 180), "؟", 56, YEL)
        chip(d, CX, 140, "من يدلّ هاتفك على الطريق؟", 26)
    elif mode == "s1":
        for i, (a, col) in enumerate(sats):
            x, y = CX + 205 * math.cos(a), 338 + 205 * math.sin(a)
            if p > i * 0.25:
                star4(d, x, y - 46, 16, YEL)
        chip(d, 250, 200, "أقمار كثيرة حول الأرض", 24)
        chip(d, CX, 140, "١. كوكبة أقمار", 28)
    elif mode == "s2":
        chip(d, 255, 215, "كل قمر يرسل وقته ومكانه", 23)
        chip(d, CX, 140, "٢. إشارات بتوقيت دقيق", 27)
    else:
        for r in (46, 74, 102):
            d.ellipse([CX - r, 292 - r * 0.55, CX + r, 292 + r * 0.55],
                      outline=MINT, width=3)
        star4(d, CX, 292, 20 * pop(p, 0.3, 0.3) + 1, YEL)
        chip(d, 720, 215, "تقاطع الإشارات = مكانك", 24)
        chip(d, CX, 140, "٣. أربع إشارات تحدد المكان", 26)

def sc_sk13_hook(d, p, t): _gnss(d, p, t, "hook")
def sc_sk13_s1(d, p, t): _gnss(d, p, t, "s1")
def sc_sk13_s2(d, p, t): _gnss(d, p, t, "s2")
def sc_sk13_s3(d, p, t): _gnss(d, p, t, "s3")

# ---------------- sk02 medium Earth orbit ----------------
def _orbits(d, t, hi=None):
    earth(d, 400, CY, 46)
    for r, col, name in ((78, CORAL, "leo"), (132, TEAL, "meo"), (182, LILAC, "geo")):
        w = 7 if hi == name else 3
        d.ellipse([400 - r, CY - r, 400 + r, CY + r], outline=col, width=w)
        a = -0.9 + t * (1.5 if name == "leo" else 0.8 if name == "meo" else 0.35)
        satellite(d, 400 + r * math.cos(a), CY + r * math.sin(a), 0.5)

def sc_sk02_hook(d, p, t):
    _orbits(d, t, "meo")
    chip(d, 720, 200, "مدار في الوسط؟", 26)
    text(d, (720, 290), "؟", 58, YEL)
    chip(d, CX, 140, "بين القريب والبعيد", 27)

def sc_sk02_s1(d, p, t):
    _orbits(d, t, "leo")
    chip(d, 715, 190, "قريب: سريع، يرى قليلًا", 24)
    chip(d, 715, 320, "بعيد ثابت: يرى نصف الأرض", 23)
    chip(d, CX, 140, "١. قريب وبعيد", 28)

def sc_sk02_s2(d, p, t):
    _orbits(d, t, "meo")
    chip(d, 720, 205, "متوسط: نحو ٢٠ ألف كيلومتر", 24)
    chip(d, 720, 300, "دورة في نحو ١٢ ساعة", 24)
    chip(d, CX, 140, "٢. الوسط الذهبي", 28)

def sc_sk02_s3(d, p, t):
    earth(d, CX, 335, 58)
    for a in (-2.4, -1.57, -0.74):
        x, y = CX + 250 * math.cos(a), 335 + 250 * math.sin(a)
        satellite(d, x, y, 0.6)
        d.line([x, y + 16, CX, 290], fill=TEAL, width=4)
    phone(d, CX + 110, 330, 0.85)
    chip(d, CX, 140, "٣. بيت أقمار الملاحة", 27)
    if p > 0.6:
        chip(d, 255, 215, "GPS هنا!", 25)

# ---------------- sk12 ground stations & Doppler ----------------
def _dish(d, x, y, s=1.0):
    d.chord([x - 62 * s, y - 62 * s, x + 62 * s, y + 62 * s], 200, 340, fill=GREY)
    d.chord([x - 50 * s, y - 50 * s, x + 50 * s, y + 50 * s], 200, 340, fill=CREAM)
    d.line([x, y - 8 * s, x, y + 52 * s], fill=DGREY, width=int(10 * s))
    d.line([x - 34 * s, y + 58 * s, x + 34 * s, y + 58 * s], fill=DGREY, width=int(8 * s))
    d.ellipse([x - 8 * s, y - 34 * s, x + 8 * s, y - 18 * s], fill=CORAL)

def sc_sk12_hook(d, p, t):
    ground(d)
    _dish(d, 330, 300, 1.15)
    satellite(d, 680, 180, 0.75)
    for i in range(3):
        r = 30 + ((t * 60 + i * 34) % 100)
        d.arc([680 - r, 180 - r, 680 + r, 180 + r], 90, 180, fill=TEAL, width=4)
    chip(d, CX, 140, "من يتحدث مع الأقمار؟", 27)

def sc_sk12_s1(d, p, t):
    ground(d)
    _dish(d, 300, 305, 1.05)
    x = 250 + ease(p) * 480
    y = 250 - math.sin(ease(p) * math.pi) * 95
    satellite(d, x, y, 0.66)
    d.line([x, y + 20, 300, 272], fill=YEL, width=4)
    chip(d, 690, 330, "طبق كبير يرسل ويستقبل", 24)
    chip(d, CX, 140, "١. محطة أرضية بطبق كبير", 27)

def sc_sk12_s2(d, p, t):
    ground(d)
    _dish(d, 300, 305, 1.0)
    # approaching: waves squeezed; receding: stretched
    satellite(d, 560, 185, 0.62)
    for i, r in enumerate((26, 44, 62)):
        d.arc([560 - r, 185 - r, 560 + r, 185 + r], 100, 190, fill=CORAL, width=5)
    chip(d, 560, 300, "يقترب: موجات مضغوطة", 23)
    satellite(d, 790, 185, 0.62)
    for r in (30, 62, 94):
        d.arc([790 - r, 185 - r, 790 + r, 185 + r], 100, 190, fill=SKY, width=5)
    chip(d, 790, 300, "يبتعد: موجات ممدودة", 23)
    chip(d, CX, 140, "٢. دوبلر: صوت الإشارة يتغير", 26)

def sc_sk12_s3(d, p, t):
    earth(d, CX, 272, 72)
    for a in (3.6, 4.71, 5.8):
        x, y = CX + 108 * math.cos(a), 272 + 108 * math.sin(a)
        _dish(d, x, y - 6, 0.42)
    x = CX + 158 * math.cos(t * 0.8); y = 272 + 158 * math.sin(t * 0.8)
    satellite(d, x, y, 0.6)
    d.ellipse([CX - 158, 114, CX + 158, 430], outline=TEAL, width=3)
    chip(d, CX, 140, "٣. محطات حول العالم تتناوب", 26)

# ---------------- kv05 rover senses ----------------
def _rover(d, x, y, s=1.0):
    # body, mast with camera eyes, arm, six wheels
    d.rounded_rectangle([x - 95 * s, y - 62 * s, x + 95 * s, y - 8 * s], int(14 * s), fill=CREAM)
    d.line([x + 55 * s, y - 62 * s, x + 55 * s, y - 128 * s], fill=GREY, width=int(10 * s))
    d.rounded_rectangle([x + 22 * s, y - 152 * s, x + 92 * s, y - 122 * s], int(8 * s), fill=DGREY)
    for dx in (40, 74):
        d.ellipse([x + (dx - 11) * s, y - 148 * s, x + (dx + 11) * s, y - 126 * s], fill=SKY)
        d.ellipse([x + (dx - 4) * s, y - 141 * s, x + (dx + 4) * s, y - 133 * s], fill=(20, 18, 40))
    d.line([x - 80 * s, y - 30 * s, x - 138 * s, y + 18 * s], fill=GREY, width=int(11 * s))
    for dx in (-72, 0, 72):
        d.line([x + dx * s, y - 10 * s, x + dx * s, y + 26 * s], fill=GREY, width=int(9 * s))
        d.ellipse([x + (dx - 27) * s, y + 18 * s, x + (dx + 27) * s, y + 72 * s], fill=DGREY)
        d.ellipse([x + (dx - 10) * s, y + 35 * s, x + (dx + 10) * s, y + 55 * s], fill=GREY)

def sc_kv05_hook(d, p, t):
    mars(d, 790, 185, 42)
    ground(d, 372, fill=(120, 62, 48))
    _rover(d, 430, 300, 1.05)
    text(d, (700, 300), "؟", 56, YEL)
    chip(d, CX, 140, "كيف يرى الروفر ويسمع؟", 27)

def sc_kv05_s1(d, p, t):
    ground(d, 372, fill=(120, 62, 48))
    _rover(d, 360, 300, 1.05)
    # stereo vision cones to a rock
    for dy in (-137, -137):
        d.polygon([(455, 300 + dy), (760, 250), (760, 360)], fill=(94, 200, 220, 70))
    d.polygon([(730, 372), (765, 315), (805, 372)], fill=GREY)
    chip(d, 720, 200, "عينان على صارٍ عالٍ", 24)
    chip(d, CX, 140, "١. كاميرات كالعيون", 28)

def sc_kv05_s2(d, p, t):
    ground(d, 372, fill=(120, 62, 48))
    _rover(d, 420, 292, 1.05)
    # tilt arc + wheel counters
    d.arc([300, 150, 540, 390], 200, 290, fill=YEL, width=6)
    arrow(d, 345, 190, 315, 225, YEL, 7)
    for i, dx in enumerate((-72, 0, 72)):
        d.ellipse([420 + dx - 22, 118, 420 + dx + 22, 162], fill=(30, 27, 64))
        text(d, (420 + dx, 140), str(3 + i), 26, CREAM)
    chip(d, 730, 230, "يحسّ بالميل ويعدّ اللفات", 24)
    chip(d, CX, 392, "٢. إحساس بالميل والحركة", 26)

def sc_kv05_s3(d, p, t):
    ground(d, 372, fill=(120, 62, 48))
    _rover(d, 360, 300, 1.0)
    # hazard cameras spot a rock ahead, path bends around
    d.polygon([(640, 372), (678, 322), (718, 372)], fill=GREY)
    d.arc([430, 300, 760, 430], 180, 330, fill=MINT, width=7)
    arrow(d, 745, 360, 790, 345, MINT, 8)
    d.line([640, 300, 678, 330], fill=RED, width=5)
    d.line([716, 300, 678, 330], fill=RED, width=5)
    chip(d, 700, 210, "كاميرات خطر ترى الصخرة", 24)
    chip(d, CX, 140, "٣. حواس كثيرة، صورة واحدة", 26)

VIDEOS_AR = {
"sk08": ("المدارات · للأطفال", "قوانين كبلر", [
  ("قوانين الكواكب", "من يحكم رقصة الكواكب حول الشمس؟ عالم اسمه كبلر وجد ثلاثة قوانين ذكية!", sc_sk08_hook),
  ("١. قطع ناقص", "القانون الأول: كل كوكب يدور في قطع ناقص، بيضاوي، والشمس في إحدى بؤرتيه، لا في الوسط!", sc_sk08_s1),
  ("٢. سرعة متغيرة", "الثاني: قرب الشمس يسرع الكوكب، وبعيدًا عنها يبطئ، فيمسح مساحات متساوية في زمن واحد.", sc_sk08_s2),
  ("٣. الأبعد أبطأ", "الثالث: كلما ابتعد الكوكب عن الشمس، طالت سنته. عطارد سريع، ونبتون بطيء جدًّا!", sc_sk08_s3),
  ("قوانين كبلر الثلاثة", "إذن: مدار بيضاوي، وسرعة تتغير، وسنة أطول كلما ابتعدنا.", make_recap(["مدار بيضاوي", "سرعة تتغير", "الأبعد أبطأ"])),
  ("دورك الآن!", "والآن دورك: أين يتحرك الكوكب أسرع، قرب الشمس أم بعيدًا عنها؟", make_question(lambda d, x, y, t: sun(d, x, y, 44, t))),
]),
"sk13": ("المدارات · للأطفال", "كوكبات الملاحة", [
  ("من يدلّ هاتفك؟", "هاتفك يعرف مكانك على الخريطة بدقة! من يخبره؟ أقمار كثيرة تدور فوقنا.", sc_sk13_hook),
  ("١. كوكبة أقمار", "حول الأرض كوكبات أقمار ملاحة، مثل GPS، تدور وتراقب كل مكان.", sc_sk13_s1),
  ("٢. إشارات دقيقة", "كل قمر يرسل إشارة تقول: أنا هنا، والوقت الآن كذا، بتوقيت دقيق جدًّا.", sc_sk13_s2),
  ("٣. تقاطع الإشارات", "هاتفك يستقبل أربع إشارات أو أكثر، ويحسب من تقاطعها مكانك بالضبط!", sc_sk13_s3),
  ("هكذا يعرف مكانك", "إذن: أقمار كثيرة، وإشارات موقوتة، وتقاطع يحدد مكانك.", make_recap(["كوكبة أقمار", "إشارات موقوتة", "تقاطع الإشارات"])),
  ("دورك الآن!", "والآن دورك: لماذا نحتاج أربعة أقمار، لا قمرًا واحدًا؟", make_question(lambda d, x, y, t: phone(d, x, y + 6, 0.95))),
]),
"sk02": ("المدارات · للأطفال", "المدار المتوسط", [
  ("مدار في الوسط", "بعض الأقمار قريبة سريعة، وبعضها بعيدة ثابتة. وبينهما مدار وسط ذهبي!", sc_sk02_hook),
  ("١. قريب وبعيد", "القريب يطير بسرعة ويرى بقعة صغيرة، والبعيد الثابت يرى نصف الأرض دائمًا.", sc_sk02_s1),
  ("٢. الوسط الذهبي", "المدار المتوسط على بعد نحو عشرين ألف كيلومتر، ويدور حول الأرض في نحو اثنتي عشرة ساعة.", sc_sk02_s2),
  ("٣. بيت الملاحة", "وهنا تسكن أقمار الملاحة مثل GPS، فترى هاتفك من عالٍ وتغطي الأرض كلها.", sc_sk02_s3),
  ("المدار المتوسط", "إذن: لا قريب ولا بعيد، وسط ذهبي، وبيت أقمار الملاحة.", make_recap(["وسط ذهبي", "٢٠ ألف كيلومتر", "بيت الملاحة"])),
  ("دورك الآن!", "والآن دورك: لماذا لا تسكن أقمار الملاحة في المدار القريب جدًّا؟", make_question(lambda d, x, y, t: satellite(d, x, y, 0.85))),
]),
"sk12": ("المدارات · للأطفال", "المحطات ودوبلر", [
  ("من يتحدث مع الأقمار؟", "القمر الصناعي بعيد جدًّا، فمن يتحدث معه ويسمعه؟ محطات أرضية بأطباق عملاقة!", sc_sk12_hook),
  ("١. طبق كبير", "المحطة الأرضية طبق كبير يرسل الأوامر ويستقبل الصور والبيانات من القمر.", sc_sk12_s1),
  ("٢. تأثير دوبلر", "وحين يقترب القمر تنضغط موجات إشارته، وحين يبتعد تتمدد. هذا تأثير دوبلر، مثل صفارة قطار يمرّ!", sc_sk12_s2),
  ("٣. تناوب عالمي", "ومحطات حول العالم تتناوب: حين يغيب القمر عن واحدة، تستقبله أخرى.", sc_sk12_s3),
  ("هكذا نتحدث معها", "إذن: أطباق كبيرة، وإشارة تتغير بدوبلر، ومحطات تتناوب حول العالم.", make_recap(["طبق كبير", "تأثير دوبلر", "محطات تتناوب"])),
  ("دورك الآن!", "والآن دورك: متى تنضغط موجات إشارة القمر، وهو يقترب أم يبتعد؟", make_question(lambda d, x, y, t: _dish(d, x, y + 30, 0.9))),
]),
"kv05": ("الروفر · للأطفال", "حواس الروفر", [
  ("حواس الروفر", "الروفر على المريخ وحده بلا سائق! كيف يرى طريقه ويتجنب الصخور؟ بحواس كثيرة.", sc_kv05_hook),
  ("١. عيون كاميرات", "كاميرتان على صارٍ عالٍ كعينين، تريان العمق: ما القريب وما البعيد.", sc_kv05_s1),
  ("٢. إحساس بالميل", "وحساسات تحسّ بالميل والتسارع، وكل عجلة تعدّ لفاتها، فيعرف كم مشى.", sc_kv05_s2),
  ("٣. صورة واحدة", "وكاميرات خطر عند العجلات ترى الصخور، فيجمع الروفر كل الحواس ويلتفّ حول الخطر.", sc_kv05_s3),
  ("حواس كثيرة", "إذن: عيون كاميرات، وإحساس بالميل، وعدّ لفات، صورة واحدة آمنة.", make_recap(["عيون كاميرات", "إحساس بالميل", "عدّ اللفات"])),
  ("دورك الآن!", "والآن دورك: لو تعطّلت عينا الروفر، ما الحاسة التي تنقذه؟", make_question(lambda d, x, y, t: _rover(d, x, y + 40, 0.85))),
]),
}

# English parity for batch-3 Arabic videos: same scenes, EN titles/captions.
EN_BEATS = {
"ka03": ("Linear Regression", "AI · for kids",
 ["How tall will my plant grow?", "1. Measurement dots", "2. A line through the middle", "3. Guess the future", "How the computer guesses", "Your turn!"],
 ["Your plant grows every week! Can the computer guess how tall it will be tomorrow? Yes, with a smart line!",
  "First we measure and draw dots: age here, and height here. Every dot is a real measurement.",
  "Then we draw a straight line through the middle of the dots, not chasing every dot. That is linear regression!",
  "We extend the line forward, and guess the plant's height next week.",
  "So: measurement dots, a line through the middle, and a guess about the future.",
  "Now your turn: measure a plant every day, and guess its height after a week!"],
 ["Measurement dots", "Line through the middle", "Guess the future"],
 lambda d, x, y, t: kid(d, x, y + 66, 0.95, TEAL)),
"ka05": ("Overfitting", "AI · for kids",
 ["Memorised everything!", "1. A line that memorises", "2. A new question", "3. A simple line", "Understanding beats memory", "Your turn!"],
 ["Is memorising always smart? Sometimes whoever memorises everything fails the first new question!",
  "Look: a wiggly line passes through every dot exactly. It memorised them all by heart!",
  "But a new dot arrived that it had never seen... and it missed completely! That is overfitting.",
  "The simple smooth line does not memorise, it understands the idea, so it gets the new one right too.",
  "So: full memorising fails, simplicity understands, and understanding wins with the new.",
  "Now your turn: do you prefer memorising answers, or understanding the idea? Why?"],
 ["Full memorising", "Fails the new", "Simplicity understands"],
 lambda d, x, y, t: star4(d, x, y, 46, YEL)),
"sk11": ("The Hohmann Transfer", "Orbits · for kids",
 ["How does it climb?", "1. First push", "2. Quiet sailing", "3. Second push", "How a satellite moves up", "Your turn!"],
 ["Our satellite is in a near orbit, and we want it in a higher, farther orbit. Does it fly straight up? No! It has a trick.",
  "First, a strong push from the engine, and the satellite enters an egg-shaped path called an ellipse.",
  "Then it sails quietly halfway, slowing down as it moves away from Earth.",
  "And at the top, a small second push, and it settles into its new round orbit. That is the Hohmann transfer!",
  "So: a push, an elliptical sail, and a final push at the top.",
  "Now your turn: why doesn't the satellite fly in a straight line upward?"],
 ["First push", "Elliptical sail", "Push at the top"],
 lambda d, x, y, t: satellite(d, x, y, 0.85)),
"sk05": ("The Molniya Orbit", "Orbits · for kids",
 ["A satellite parked in the north?", "1. A stretched orbit", "2. Slow at the top", "3. A team of three", "How Molniya works", "Your turn!"],
 ["Some satellites linger long over Earth's cold north. How? With a long, stretched orbit!",
  "The Molniya orbit is a long ellipse: it comes close to Earth and speeds up a lot as it passes by.",
  "Then it climbs high above the north and slows down, seeing the northern lands for long hours.",
  "And three satellites take turns: one watches, the other two are on their way. Coverage that never drops!",
  "So: a stretched orbit, speed near Earth, and a long slow stay over the north.",
  "Now your turn: where is the satellite fastest, near Earth or far from it?"],
 ["Stretched orbit", "Fast near Earth", "Slow in the north"],
 lambda d, x, y, t: satellite(d, x, y, 0.85)),
"sk07": ("What Is an Orbit?", "Orbits · for kids",
 ["Why doesn't it fall?", "1. Throw the ball", "2. It falls and misses", "3. Falling forever", "That is an orbit", "Your turn!"],
 ["The satellite is above us always and never falls on our heads! What is the secret? It really is falling... but it misses Earth!",
  "Throw a ball: it flies a little, then falls. Throw it harder: it flies farther before falling.",
  "Throw it at a huge speed from high up: it falls toward Earth, but Earth curves away beneath it, so it misses every time!",
  "That is how a satellite circles: falling forever around Earth, gravity bending its path, with no engine!",
  "So: great speed, falling toward Earth, and curving without end. That is an orbit!",
  "Now your turn: what happens if the satellite suddenly stopped in place?"],
 ["Great speed", "Falling forever", "Misses Earth"],
 lambda d, x, y, t: satellite(d, x, y, 0.85)),
}

def build_videos():
    vids = {}
    for stem, (eyebrow, title, beats) in VIDEOS_AR.items():
        vids[stem] = ("ar", eyebrow, title, beats)
    for stem, (title, eyebrow, btitles, caps, cards, qdraw) in EN_BEATS.items():
        ar_beats = ek3.VIDEOS_AR[stem][2]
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
