#!/usr/bin/env python3
"""Kids videos batch 3: Arabic ka03/ka05/sk11/sk05/sk07 + English
ka04/ka07/sk03/sk14/kal (parity with batch 2 Arabic).

Same model standard/style/pipeline/voices as batches 1-2
(scripts/export-kids.py + export-kids2.py): hook question -> 3 numbered
steps (visual matches caption) -> recap -> «دورك الآن!» / "Your turn!".
960x540, 24fps, Piper TTS (ar_JO-kareem-medium / en_US-amy-medium).
Delivery: kids-mp4/<stem>-kid-<lang>.mp4.b64 (+ poster .jpg.b64).
Usage: python3 scripts/export-kids3.py [--only ka03 kal-en] [--keep-mp4]
"""
import argparse, importlib.util, math
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("ek2", ROOT / "scripts" / "export-kids2.py")
ek2 = importlib.util.module_from_spec(spec); spec.loader.exec_module(ek2)
ek = ek2.ek
CX, CY = ek2.CX, ek2.CY
(TEAL, WHITE, CREAM, YEL, PINK, CORAL, MINT, SKY, LILAC, BLUE, DBLUE,
 GREEN, DGREEN, ORANGE, GREY, DGREY, RED, PURPLE) = (
 ek2.TEAL, ek2.WHITE, ek2.CREAM, ek2.YEL, ek2.PINK, ek2.CORAL, ek2.MINT,
 ek2.SKY, ek2.LILAC, ek2.BLUE, ek2.DBLUE, ek2.GREEN, ek2.DGREEN,
 ek2.ORANGE, ek2.GREY, ek2.DGREY, ek2.RED, ek2.PURPLE)
ease, pop, ground, arrow, star4 = ek2.ease, ek2.pop, ek2.ground, ek2.arrow, ek2.star4
earth, moon, kid, astronaut = ek2.earth, ek2.moon, ek2.kid, ek2.astronaut
chip, text = ek2.chip, ek2.text
satellite, robot, phone = ek2.satellite, ek2.robot, ek2.phone
make_recap, make_question = ek2.make_recap, ek2.make_question

# English in-scene labels for the batch-2 scenes reused below.
ek2.TR.update({
 "تفاح أحمر": "red apples", "عنب أزرق": "blue grapes", "وأنا؟": "and me?",
 "انظر إلى أقرب الجيران": "look at the nearest neighbours",
 "٢ أحمر ضد ١ أزرق": "2 red vs 1 blue",
 "الأغلبية تكسب: تفاح!": "majority wins: apple!",
 "هنا تفاح": "apple here", "وهنا عنب": "grapes here",
 "حدّ بين الفريقين": "a border between the teams",
 "كيف يرى الحاسوب؟": "how does a computer see?",
 "صورة تفاحة": "a picture of an apple",
 "مربعات صغيرة: بكسلات": "tiny squares: pixels",
 "الصورة أرقام!": "a picture is numbers!",
 "يبحث عن الحواف": "it looks for edges",
 "وجد شكل التفاحة!": "found the apple shape!",
 "يتتبّع الكرة أينما ذهبت": "tracks the ball everywhere",
 "يبدو واقفًا!": "it looks parked!",
 "لكنه يطير بسرعة": "but it flies fast",
 "قريب": "near", "أبعد": "farther", "ثابت": "fixed",
 "عاليًا جدًا: ٣٦ ألف كيلومتر": "very high: 36,000 km",
 "يدور مع الأرض بنفس السرعة": "turns with Earth, same speed",
 "فيبقى فوق المكان نفسه": "so it stays over one place",
 "تلفاز وطقس دائمًا": "TV and weather, always",
 "إشارة لا تنقطع": "a signal that never drops",
 "كيف يعرف مكانك؟": "how does it know where you are?",
 "إشارات بتوقيت دقيق جدًا": "signals with super-precise timing",
 "ساعة الأرض": "Earth's clock", "ساعة القمر": "the satellite's clock",
 "لا تدقّان بنفس السرعة!": "they don't tick at the same speed!",
 "نصحّح الفرق كل يوم": "we correct the gap daily",
 "أنت هنا بالضبط!": "you are exactly here!",
 "النسبية في جيبك": "relativity in your pocket",
 "أين أنا بالضبط؟": "where exactly am I?",
 "١. يتوقّع: تحرّكتُ للأمام": "1. It predicts: I moved forward",
 "التوقّع": "the prediction",
 "٢. يقيس بالحساسات": "2. It measures with sensors",
 "لكن القياس مهتزّ": "but the measurement wobbles",
 "توقّع": "prediction", "قياس": "measurement",
 "يمزجهما: أفضل تقدير!": "blend them: best estimate!",
 "٣. يمزج الاثنين": "3. It blends the two",
})

# ---------------- ka03 linear regression ----------------
PTS = [(300, 320), (370, 292), (430, 300), (500, 252), (560, 262),
       (630, 212), (690, 222), (745, 178)]
def axes(d):
    d.line([250, 352, 790, 352], fill=GREY, width=4)
    d.line([250, 352, 250, 140], fill=GREY, width=4)
    arrow(d, 760, 352, 792, 352, GREY, 4)
    arrow(d, 250, 168, 250, 138, GREY, 4)

def sc_ka03_hook(d, p, t):
    ground(d)
    # kid beside a growing plant, question mark
    kid(d, 330, 380, 1.05, TEAL)
    h = 60 + ease(p) * 130
    d.line([560, 372, 560, 372 - h], fill=GREEN, width=9)
    for i in range(4):
        y = 372 - h * (0.3 + i * 0.2)
        d.ellipse([560 - 46, y - 16, 560, y + 8], fill=GREEN)
        d.ellipse([560, y - 30, 606, y - 6], fill=DGREEN)
    d.ellipse([545, 372 - h - 34, 575, 372 - h - 4], fill=PINK)
    text(d, (700, 180), "؟", 70, YEL)
    chip(d, 560, 140, "كم ستطول نبتتي؟", 27)

def sc_ka03_s1(d, p, t):
    axes(d)
    chip(d, 520, 378, "العمر ←", 23)
    chip(d, 330, 150, "الطول ↑", 23)
    for i, (x, y) in enumerate(PTS):
        s = pop(p, i * 0.08, 0.25)
        if s > 0.2:
            d.ellipse([x - 13 * s, y - 13 * s, x + 13 * s, y + 13 * s], fill=ORANGE)
    if p > 0.75:
        chip(d, CX, 140, "نقاط من قياسات حقيقية", 26)

def sc_ka03_s2(d, p, t):
    axes(d)
    for x, y in PTS:
        d.ellipse([x - 12, y - 12, x + 12, y + 12], fill=ORANGE)
    # line rotates into best fit through the middle
    ang = -0.30 + (1 - ease(p)) * 0.42
    cx, cy, L = 522, 256, 300
    x1, y1 = cx - L * math.cos(ang), cy - L * math.sin(ang)
    x2, y2 = cx + L * math.cos(ang), cy + L * math.sin(ang)
    d.line([x1, y1, x2, y2], fill=TEAL, width=8)
    if p > 0.7:
        chip(d, CX, 140, "خطّ يمرّ وسط النقاط", 27)

def sc_ka03_s3(d, p, t):
    axes(d)
    for x, y in PTS:
        d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=ORANGE)
    d.line([270, 332, 772, 181], fill=TEAL, width=8)
    # dashed extension + predicted star
    q = ease(p)
    ex, ey = 772 + 8, 181
    for i in range(4):
        if q * 4 > i:
            d.line([ex + i * 4, ey - i * 1.2, ex + i * 4 + 2, ey - i * 1.2 - 0.6],
                   fill=YEL, width=5)
    star4(d, 762, 172, 26 * pop(p, 0.35, 0.3) + 0.01, YEL)
    d.line([762, 352, 762, 200], fill=YEL, width=3)
    if p > 0.6:
        chip(d, 640, 378, "نخمّن طول الغد!", 26)
    chip(d, CX, 140, "نمدّ الخطّ للمستقبل", 27)

# ---------------- ka05 overfitting ----------------
def sc_ka05_hook(d, p, t):
    # kid face cramming a book, stars swirling
    d.ellipse([CX - 88, CY - 105, CX + 88, CY + 71], fill=ek.SKIN)
    d.pieslice([CX - 92, CY - 118, CX + 92, CY + 30], 180, 360, fill=ek.HAIR)
    for dx in (-34, 34):
        d.ellipse([CX + dx - 10, CY - 42, CX + dx + 10, CY - 22], fill=(30, 27, 50))
    d.arc([CX - 30, CY + 2, CX + 30, CY + 42], 15, 165, fill=(30, 27, 50), width=6)
    # open book
    d.polygon([(CX - 120, 352), (CX, 322), (CX, 392), (CX - 120, 392)], fill=CREAM)
    d.polygon([(CX + 120, 352), (CX, 322), (CX, 392), (CX + 120, 392)], fill=WHITE)
    for i in range(3):
        d.line([CX - 100, 352 + i * 13, CX - 18, 338 + i * 13], fill=GREY, width=4)
        d.line([CX + 18, 338 + i * 13, CX + 100, 352 + i * 13], fill=GREY, width=4)
    for i in range(5):
        a = t * 1.6 + i * 1.26
        star4(d, CX + 190 * math.cos(a), CY - 40 + 70 * math.sin(a), 15, YEL)
    chip(d, CX, 140, "حفظ كل شيء!", 28)

def _wiggle(d, p, col, width=7):
    pts = []
    for i in range(61):
        x = 270 + i * 8.3
        y = 330 - i * 2.1 + 52 * math.sin(i * 0.85)
        if i / 60 <= p:
            pts.append((x, y))
    if len(pts) > 1:
        d.line(pts, fill=col, width=width, joint="curve")

def sc_ka05_s1(d, p, t):
    axes(d)
    for x, y in PTS:
        d.ellipse([x - 12, y - 12, x + 12, y + 12], fill=ORANGE)
    _wiggle(d, ease(p), PINK)
    if p > 0.75:
        chip(d, CX, 140, "خطّ متعرّج يحفظ النقاط", 26)

def sc_ka05_s2(d, p, t):
    axes(d)
    for x, y in PTS:
        d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=ORANGE)
    _wiggle(d, 1, PINK)
    # new point far from wiggly line, big X
    s = pop(p, 0.25, 0.3)
    if s > 0.2:
        x, y = 660, 300
        d.ellipse([x - 15 * s, y - 15 * s, x + 15 * s, y + 15 * s], fill=MINT)
        if p > 0.6:
            d.line([x - 34, y - 34, x + 34, y + 34], fill=RED, width=10)
            d.line([x - 34, y + 34, x + 34, y - 34], fill=RED, width=10)
    chip(d, CX, 140, "نقطة جديدة؟ أخطأ!", 28)

def sc_ka05_s3(d, p, t):
    axes(d)
    for x, y in PTS:
        d.ellipse([x - 11, y - 11, x + 11, y + 11], fill=ORANGE)
    q = ease(p)
    d.line([270, 332, 270 + 502 * q, 332 - 151 * q], fill=TEAL, width=8)
    if p > 0.55:
        x, y = 660, 215
        d.ellipse([x - 15, y - 15, x + 15, y + 15], fill=MINT)
        d.line([x - 26, y + 2, x - 8, y + 20], fill=GREEN, width=10)
        d.line([x - 8, y + 20, x + 30, y - 26], fill=GREEN, width=10)
        chip(d, CX, 378, "فهم الفكرة، لا الحفظ", 26)
    chip(d, CX, 140, "خطّ بسيط أملس", 28)

# ---------------- sk11 Hohmann transfer ----------------
def sc_sk11_hook(d, p, t):
    earth(d, CX, CY, 48)
    d.ellipse([CX - 88, CY - 88, CX + 88, CY + 88], outline=SKY, width=4)
    d.ellipse([CX - 134, CY - 134, CX + 134, CY + 134], outline=(100, 92, 150), width=3)
    a = -math.pi / 2 + t * 0.9
    satellite(d, CX + 88 * math.cos(a), CY + 88 * math.sin(a), 0.5)
    text(d, (CX + 210, CY - 90), "؟", 56, YEL)
    chip(d, CX, 378, "كيف يصعد لمدار أعلى؟", 26)

def _hohmann(d, p, phase):
    earth(d, 430, CY, 44)
    d.ellipse([430 - 84, CY - 84, 430 + 84, CY + 84], outline=SKY, width=4)
    d.ellipse([430 - 134, CY - 134, 430 + 134, CY + 134], outline=(100, 92, 150), width=3)
    # transfer ellipse: centre offset right, touches both circles
    d.ellipse([430 - 84, CY - 109, 430 + 134, CY + 109], outline=YEL, width=4)
    if phase == 1:
        x, y = 430 - 84, CY
        satellite(d, x, y, 0.5)
        fl = 1 + 0.35 * math.sin(t_global[0] * 18)
        d.polygon([(x + 40, y - 12), (x + 40 + 62 * fl, y), (x + 40, y + 12)], fill=ORANGE)
        d.polygon([(x + 40, y - 7), (x + 40 + 38 * fl, y), (x + 40, y + 7)], fill=YEL)
    elif phase == 2:
        a = math.pi + ease(p) * math.pi  # left point -> top -> right point
        x = 455 + 109 * math.cos(a); y = CY + 109 * math.sin(a)
        satellite(d, x, y, 0.62)
    else:
        x, y = 430 + 134, CY
        satellite(d, x, y, 0.5)
        fl = 1 + 0.35 * math.sin(t_global[0] * 18)
        d.polygon([(x - 40, y - 12), (x - 40 - 62 * fl, y), (x - 40, y + 12)], fill=ORANGE)
        d.polygon([(x - 40, y - 7), (x - 40 - 38 * fl, y), (x - 40, y + 7)], fill=YEL)

t_global = [0.0]
def sc_sk11_s1(d, p, t):
    t_global[0] = t; _hohmann(d, p, 1)
    chip(d, CX, 140, "١. دفعة أولى قوية", 28)
def sc_sk11_s2(d, p, t):
    t_global[0] = t; _hohmann(d, p, 2)
    chip(d, CX, 140, "٢. يبحر في قطع ناقص", 28)
def sc_sk11_s3(d, p, t):
    t_global[0] = t; _hohmann(d, p, 3)
    chip(d, CX, 140, "٣. دفعة ثانية للتثبيت", 28)
    if p > 0.55:
        chip(d, 660, 378, "مدار دائري جديد!", 25)

# ---------------- sk05 Molniya orbit ----------------
def _molniya(d, p, t, mode):
    earth(d, 330, 328, 50)
    # tall ellipse, Earth near bottom focus
    d.ellipse([330 - 118, 252 - 130, 330 + 118, 252 + 130], outline=YEL, width=4)
    if mode == "hook":
        a = -math.pi / 2 + 0.5 * math.sin(t * 0.7)
        x = 330 + 118 * math.cos(a); y = 252 + 130 * math.sin(a)
        satellite(d, x, y, 0.7)
        chip(d, 640, 200, "يقف طويلًا في الشمال", 25)
        text(d, (640, 290), "؟", 60, YEL)
    elif mode == "fast":
        a = math.pi / 2 - ease(p) * 1.5
        x = 330 + 118 * math.cos(a); y = 252 + 130 * math.sin(a)
        satellite(d, x, y, 0.7)
        for i in range(3):
            d.line([x - 70 - i * 26, y - 18 + i * 18, x - 30 - i * 26, y - 18 + i * 18],
                   fill=SKY, width=6)
        chip(d, 640, 200, "سريع قرب الأرض", 26)
    elif mode == "slow":
        a = -math.pi / 2 + (p - 0.5) * 0.55
        x = 330 + 118 * math.cos(a); y = 252 + 130 * math.sin(a)
        satellite(d, x, y, 0.75)
        d.line([x, y + 26, 330, 300], fill=TEAL, width=4)
        # snowy north cap marker
        d.pieslice([330 - 50, 328 - 50, 330 + 50, 328 + 50], 200, 340, fill=WHITE)
        chip(d, 640, 200, "بطيء في الأعلى", 26)
        chip(d, 640, 290, "يرى الشمال ساعات", 25)
    else:  # relay of three
        for i, a in enumerate((-math.pi / 2, math.pi / 6, math.pi * 5 / 6)):
            x = 330 + 118 * math.cos(a); y = 252 + 130 * math.sin(a)
            satellite(d, x, y, 0.58)
            if i == 0:
                d.line([x, y + 22, 330, 300], fill=TEAL, width=4)
        chip(d, 650, 210, "ثلاثة أقمار تتناوب", 25)
        chip(d, 650, 300, "تغطية لا تنقطع", 25)

def sc_sk05_hook(d, p, t): _molniya(d, p, t, "hook")
def sc_sk05_s1(d, p, t):
    _molniya(d, p, t, "fast"); chip(d, CX, 140, "١. مدار طويل ممدود", 28)
def sc_sk05_s2(d, p, t):
    _molniya(d, p, t, "slow"); chip(d, CX, 140, "٢. يتباطأ في القمة", 28)
def sc_sk05_s3(d, p, t):
    _molniya(d, p, t, "relay"); chip(d, CX, 140, "٣. فريق من ثلاثة", 28)

# ---------------- sk07 what is an orbit ----------------
def sc_sk07_hook(d, p, t):
    earth(d, CX, CY + 60, 105)
    # cannonball arcs
    for i, (r, col) in enumerate(((150, CORAL), (195, YEL), (245, MINT))):
        d.arc([CX - r, CY + 60 - r, CX + r, CY + 60 + r], 180, 180 + 130 * ease(p),
              fill=col, width=6)
    satellite(d, CX - 245, CY + 60, 0.6)
    text(d, (CX + 250, 170), "؟", 62, YEL)
    chip(d, CX, 140, "لماذا لا يسقط القمر؟", 28)

def sc_sk07_s1(d, p, t):
    ground(d)
    kid(d, 300, 380, 1.05, CORAL, arm_up=True)
    q = ease(p)
    x = 360 + q * 380; y = 250 - math.sin(q * math.pi) * 110 + q * q * 120
    d.ellipse([x - 24, y - 24, x + 24, y + 24], fill=ORANGE)
    for i in range(6):
        qq = i / 6 * q
        xx = 360 + qq * 380; yy = 250 - math.sin(qq * math.pi) * 110 + qq * qq * 120
        d.ellipse([xx - 5, yy - 5, xx + 5, yy + 5], fill=GREY)
    chip(d, CX, 146, "١. ارمِ الكرة... تسقط", 28)

def sc_sk07_s2(d, p, t):
    earth(d, CX, CY + 30, 92)
    d.ellipse([CX - 215, CY + 30 - 215, CX + 215, CY + 30 + 215], outline=TEAL, width=4)
    a = math.pi + t * 0.85
    x = CX + 215 * math.cos(a); y = CY + 30 + 215 * math.sin(a)
    satellite(d, x, y, 0.66)
    # gravity arrow toward centre
    arrow(d, x, y, x + (CX - x) * 0.32, y + (CY + 30 - y) * 0.32, YEL, 7)
    chip(d, CX, 140, "٢. يسقط... ويخطئ الأرض!", 27)

def sc_sk07_s3(d, p, t):
    earth(d, 320, CY, 84)
    d.ellipse([320 - 235, CY - 235, 320 + 235, CY + 235], outline=TEAL, width=4)
    a = -0.6 + t * 0.8
    x = 320 + 235 * math.cos(a); y = CY + 235 * math.sin(a)
    satellite(d, x, y, 0.66)
    # no-engine badge: crossed flame
    bx, by = 700, 230
    d.ellipse([bx - 52, by - 52, bx + 52, by + 52], outline=RED, width=8)
    d.polygon([(bx, by - 34), (bx + 24, by + 18), (bx - 24, by + 18)], fill=ORANGE)
    d.line([bx - 40, by + 40, bx + 40, by - 40], fill=RED, width=9)
    chip(d, 700, 330, "بلا محرك!", 26)
    chip(d, CX, 140, "٣. الجاذبية تحني الطريق", 27)

VIDEOS_AR = {
"ka03": ("الذكاء الاصطناعي · للأطفال", "الانحدار الخطي", [
  ("كم ستطول نبتتي؟", "نبتتك تكبر كل أسبوع! هل يستطيع الحاسوب تخمين طولها غدًا؟ نعم، بخطّ ذكي!", sc_ka03_hook),
  ("١. نقاط القياس", "أولًا نقيس ونرسم نقاطًا: العمر هنا، والطول هنا. كل نقطة قياس حقيقي.", sc_ka03_s1),
  ("٢. خطّ وسط النقاط", "ثم نرسم خطًّا مستقيمًا يمرّ وسط النقاط، لا يطارد كل نقطة. هذا هو الانحدار الخطي!", sc_ka03_s2),
  ("٣. نخمّن المستقبل", "نمدّ الخطّ إلى الأمام، فنخمّن طول النبتة في الأسبوع القادم.", sc_ka03_s3),
  ("هكذا يخمّن الحاسوب", "إذن: نقاط قياس، وخطّ وسطها، وتخمين للمستقبل.", make_recap(["نقاط قياس", "خطّ وسط النقاط", "تخمين المستقبل"])),
  ("دورك الآن!", "والآن دورك: قِس طول نبتة كل يوم، وخمّن طولها بعد أسبوع!", make_question(lambda d, x, y, t: kid(d, x, y + 66, 0.95, TEAL))),
]),
"ka05": ("الذكاء الاصطناعي · للأطفال", "فرط التلاؤم", [
  ("حفظ كل شيء!", "هل الحفظ دائمًا ذكاء؟ أحيانًا من يحفظ كل شيء يفشل في أول سؤال جديد!", sc_ka05_hook),
  ("١. خطّ يحفظ النقاط", "انظر: خطّ متعرّج يمرّ بكل نقطة بالضبط. حفظها كلها عن ظهر قلب!", sc_ka05_s1),
  ("٢. سؤال جديد", "لكن جاءت نقطة جديدة لم يرها من قبل... فأخطأ تمامًا! هذا هو فرط التلاؤم.", sc_ka05_s2),
  ("٣. خطّ بسيط", "الخطّ البسيط الأملس لا يحفظ، بل يفهم الفكرة، فيصيب مع الجديد أيضًا.", sc_ka05_s3),
  ("الفهم يغلب الحفظ", "إذن: الحفظ الكامل يفشل، والبساطة تفهم، والفهم ينجح مع الجديد.", make_recap(["حفظ كامل", "يفشل مع الجديد", "بساطة تفهم"])),
  ("دورك الآن!", "والآن دورك: هل تفضّل حفظ الإجابات، أم فهم الفكرة؟ لماذا؟", make_question(lambda d, x, y, t: star4(d, x, y, 46, YEL))),
]),
"sk11": ("المدارات · للأطفال", "انتقال هوهمان", [
  ("كيف يصعد القمر؟", "قمرنا في مدار قريب، ونريده في مدار أعلى بعيد. هل يطير مستقيمًا؟ لا! عنده حيلة.", sc_sk11_hook),
  ("١. دفعة أولى", "أولًا دفعة قوية من المحرك، فيدخل القمر طريقًا بيضاويًّا اسمه قطع ناقص.", sc_sk11_s1),
  ("٢. إبحار هادئ", "ثم يبحر بهدوء نصف الطريق، ويتباطأ كلما ابتعد عن الأرض.", sc_sk11_s2),
  ("٣. دفعة ثانية", "وعند القمة دفعة ثانية صغيرة، فيستقرّ في مداره الدائري الجديد. هذا انتقال هوهمان!", sc_sk11_s3),
  ("هكذا ينتقل القمر", "إذن: دفعة، وإبحار بيضاوي، ودفعة أخيرة في القمة.", make_recap(["دفعة أولى", "إبحار بيضاوي", "دفعة في القمة"])),
  ("دورك الآن!", "والآن دورك: لماذا لا يطير القمر في خط مستقيم إلى الأعلى؟", make_question(lambda d, x, y, t: satellite(d, x, y, 0.85))),
]),
"sk05": ("المدارات · للأطفال", "مدار مولنيا", [
  ("قمر يقف في الشمال؟", "بعض الأقمار تقف طويلًا فوق شمال الأرض البارد. كيف؟ بمدار طويل ممدود!", sc_sk05_hook),
  ("١. مدار ممدود", "مدار مولنيا بيضاوي طويل: يقترب من الأرض فيسرع جدًّا مارًّا بجانبها.", sc_sk05_s1),
  ("٢. بطيء في القمة", "ثم يصعد عاليًا فوق الشمال ويتباطأ، فيرى البلاد الشمالية ساعات طويلة.", sc_sk05_s2),
  ("٣. فريق ثلاثة", "وثلاثة أقمار تتناوب: واحد يراقب، والآخران في الطريق. تغطية لا تنقطع!", sc_sk05_s3),
  ("هكذا يعمل مولنيا", "إذن: مدار ممدود، وسرعة قرب الأرض، وبطء طويل فوق الشمال.", make_recap(["مدار ممدود", "سريع قرب الأرض", "بطيء في الشمال"])),
  ("دورك الآن!", "والآن دورك: أين يكون القمر أسرع، قرب الأرض أم بعيدًا عنها؟", make_question(lambda d, x, y, t: satellite(d, x, y, 0.85))),
]),
"sk07": ("المدارات · للأطفال", "ما المدار؟", [
  ("لماذا لا يسقط القمر؟", "القمر الصناعي فوقنا دائمًا ولا يسقط على رؤوسنا! ما السر؟ إنه يسقط فعلًا... لكنه يخطئ الأرض!", sc_sk07_hook),
  ("١. ارمِ الكرة", "ارمِ كرة: تطير قليلًا ثم تسقط. ارمها أقوى: تطير أبعد قبل أن تسقط.", sc_sk07_s1),
  ("٢. يسقط ويخطئ", "وارمها بسرعة هائلة من عالٍ: تسقط نحو الأرض، لكن الأرض تنحني تحتها، فتخطئها كل مرة!", sc_sk07_s2),
  ("٣. سقوط دائم", "هكذا يدور القمر: سقوط دائم حول الأرض، والجاذبية تحني طريقه، بلا محرك!", sc_sk07_s3),
  ("هذا هو المدار", "إذن: سرعة كبيرة، وسقوط نحو الأرض، وانحناء لا ينتهي. هذا هو المدار!", make_recap(["سرعة كبيرة", "سقوط دائم", "يخطئ الأرض"])),
  ("دورك الآن!", "والآن دورك: ماذا يحدث لو توقّف القمر فجأة في مكانه؟", make_question(lambda d, x, y, t: satellite(d, x, y, 0.85))),
]),
}

# English parity for batch-2 Arabic videos: same scenes, EN titles/captions.
EN_BEATS = {
"ka04": ("Nearest Neighbours", "AI · for kids",
 ["Apple or grapes?", "1. Look at the neighbours", "2. Majority wins", "3. A border between teams", "How the computer guesses", "Your turn!"],
 ["A new dot has arrived! Is it a red apple or blue grapes? How does the computer guess?",
  "The trick is simple: look at the nearest neighbours around the new dot.",
  "The three nearest neighbours: two red and one blue. Majority wins, so it is an apple!",
  "That is how the computer draws a border between the two teams, and every new dot takes its side's colour.",
  "So: look at the neighbours, count the votes, and the majority decides.",
  "Now your turn: if all your nearest neighbours were blue grapes, what would you be?"],
 ["Look at neighbours", "Count the votes", "Majority decides"],
 lambda d, x, y, t: star4(d, x, y, 46, YEL)),
"ka07": ("How Does a Computer See?", "AI · for kids",
 ["Computer eyes", "1. A picture is numbers", "2. It looks for edges", "3. It tracks movement", "How a computer sees", "Your turn!"],
 ["You see with your eyes. So how do a robot and a computer see? With a camera and numbers!",
  "To a computer, a picture is tiny coloured squares called pixels, and every pixel is a number.",
  "Then it looks for edges, the places where colour suddenly changes, and finds the shape.",
  "That is how it can track a moving ball, or your face, wherever it goes. That is computer vision!",
  "So: pixels and numbers, then edges and shapes, then tracking movement.",
  "Now your turn: how many pixels do you think are in a photo of your face on a phone?"],
 ["Pixels and numbers", "Edges and shapes", "Tracking movement"],
 lambda d, x, y, t: robot(d, x, y + 62, 0.95)),
"sk03": ("The Fixed Orbit", "Orbits · for kids",
 ["A satellite parked in the sky?", "1. Very, very high", "2. It turns with Earth", "3. A signal that never drops", "How the satellite stays fixed", "Your turn!"],
 ["Some satellites look parked in the sky, not moving at all! But they fly very fast. How?",
  "This orbit is very high: about thirty-six thousand kilometres above Earth.",
  "Up there, the satellite turns at the same speed as Earth, so it stays over the same place always.",
  "That is why these satellites beam TV and weather to us all day without a break.",
  "So: a high orbit, turning with Earth, and a fixed signal above us.",
  "Now your turn: if you stood under a fixed satellite, would it move in your sky?"],
 ["A very high orbit", "Turns with Earth", "Signal never drops"],
 lambda d, x, y, t: satellite(d, x, y, 0.85)),
"sk14": ("Relativity in Your Phone", "Orbits · for kids",
 ["How does your phone know?", "1. Signals with timing", "2. Different clocks", "3. We correct the gap", "How it knows where you are", "Your turn!"],
 ["Your phone knows exactly where you are! It asks satellites in the sky. But there is a strange secret.",
  "Each satellite sends a signal saying: I am here, and the time is this, with super-precise timing.",
  "But the satellite's clock does not tick at the same speed as Earth's clock! Speed and gravity change time.",
  "So we correct this gap every day, or the map would be lost. Relativity works in your pocket!",
  "So: timed signals, different clocks, and a smart daily correction.",
  "Now your turn: do you think time passes at the same speed on the Moon?"],
 ["Timed signals", "Different clocks", "Corrected daily"],
 lambda d, x, y, t: phone(d, x, y + 6, 0.95)),
"kal": ("The Kalman Filter", "Robotics · for kids",
 ["Where exactly am I?", "1. It predicts first", "2. Then it measures", "3. It blends the two", "How it knows its place", "Your turn!"],
 ["The robot moves and asks: where exactly am I? It has a smart trick called the Kalman filter.",
  "First it predicts: I was here and moved forward, so I am probably over there.",
  "Then it measures with its sensors. But the measurement wobbles and is not perfectly exact.",
  "So it blends the prediction and the measurement together, and takes the best possible estimate of its place.",
  "So: predict, then measure, then blend smartly. That is how the robot never gets lost.",
  "Now your turn: if you closed your eyes and walked, how would you guess where you ended up?"],
 ["It predicts", "It measures", "It blends smartly"],
 lambda d, x, y, t: robot(d, x, y + 62, 0.95)),
}

def build_videos():
    vids = {}
    for stem, (eyebrow, title, beats) in VIDEOS_AR.items():
        vids[stem] = ("ar", eyebrow, title, beats)
    for stem, (title, eyebrow, btitles, caps, cards, qdraw) in EN_BEATS.items():
        ar_beats = ek2.VIDEOS_AR[stem][2]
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
