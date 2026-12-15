#!/usr/bin/env python3
"""Kids videos batch 2: Arabic ka04/ka07/sk03/sk14/kal + English k01-k08.

Same model standard/style/pipeline as batch 1 (scripts/export-kids.py):
hook question -> 3 numbered steps (visual matches caption) -> recap ->
«دورك الآن!» / "Your turn!" question. 960x540, 24fps, Piper TTS
(ar_JO-kareem-medium / en_US-amy-medium), one wav per beat.
Delivery: kids-mp4/<stem>-kid-<lang>.mp4.b64 (+ poster .jpg.b64).
Usage: python3 scripts/export-kids2.py [--only ka04 k03-en] [--keep-mp4]
"""
import argparse, base64, importlib.util, math, os, re, subprocess, sys, tempfile, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "kids-mp4"
spec = importlib.util.spec_from_file_location("ek", ROOT / "scripts" / "export-kids.py")
ek = importlib.util.module_from_spec(spec); spec.loader.exec_module(ek)
W, H, FPS, CX, CY = ek.W, ek.H, ek.FPS, ek.CX, ek.CY
SX0, SY0, SX1, SY1 = ek.SX0, ek.SY0, ek.SX1, ek.SY1
(TEAL, WHITE, CREAM, YEL, PINK, CORAL, MINT, SKY, LILAC, BLUE, DBLUE,
 GREEN, DGREEN, ORANGE, GREY, DGREY, RED, PURPLE) = (
 ek.TEAL, ek.WHITE, ek.CREAM, ek.YEL, ek.PINK, ek.CORAL, ek.MINT, ek.SKY,
 ek.LILAC, ek.BLUE, ek.DBLUE, ek.GREEN, ek.DGREEN, ek.ORANGE, ek.GREY,
 ek.DGREY, ek.RED, ek.PURPLE)
ease, pop, ground, arrow, star4 = ek.ease, ek.pop, ek.ground, ek.arrow, ek.star4
earth, moon, sun, mars, kid, astronaut = ek.earth, ek.moon, ek.sun, ek.mars, ek.kid, ek.astronaut

LANG = "ar"
TR = {
 "؟": "?", "واحد... اثنان... ثلاثة...": "one... two... three...",
 "عشر وحدات = عشرة واحدة": "ten ones = one ten",
 "عشر عشرات = مئة ١٠٠": "ten tens = one hundred",
 "ألف": "thousand", "مليون": "million", "ألف ألف": "a thousand thousands",
 "مليار": "billion", "ألف مليون": "a thousand millions",
 "أكثر من مئة مليار نجمة!": "over 100 billion stars!",
 "نصغّر الفضاء كله!": "shrink all of space!",
 "الشمس = كرة شاطئ، متر واحد": "Sun = a 1-metre beach ball",
 "الأرض = حبة بازلاء": "Earth = a pea", "٩ مليمترات فقط!": "only 9 millimetres!",
 "الحجم الحقيقي": "real size", "الشمس": "Sun", "الأرض": "Earth",
 "١٠٧ أمتار... أكثر من ١٠٠ خطوة!": "107 metres... over 100 steps!",
 "شدّ خفي": "an invisible pull", "الأرض تشدّك فتبقى عليها": "Earth pulls you, so you stay",
 "القمر يشدّ البحر": "the Moon pulls the sea", "المدّ والجزر": "the tides",
 "يسقطون معًا... فيطفون!": "falling together... so they float!",
 "القمر": "Moon", "الكتلة Mass": "Mass", "الوزن Weight": "Weight",
 "مادة جسمك: ثابتة": "your body's stuff: fixed",
 "الوزن = قوة شدّ الجاذبية": "weight = gravity's pull",
 "الأرض: ٣٠": "Earth: 30", "÷ ٦": "÷ 6", "القمر: ٥": "Moon: 5",
 "أخفّ بست مرات!": "six times lighter!", "المريخ": "Mars", "المشتري": "Jupiter",
 "يعتمد على سرعتنا!": "it depends on our speed!",
 "١٠٠ كيلومتر في ساعة واحدة": "100 kilometres in one hour",
 "السرعة Speed": "Speed", "الزمن": "Time", "المسافة": "Distance",
 "السرعة": "Speed", "أسرع = وقت أقل": "faster = less time",
 "السيارة: ١٦٠ يومًا": "Car: 160 days", "الطائرة: ١٨ يومًا": "Plane: 18 days",
 "أبولو: ٣ أيام فقط!": "Apollo: just 3 days!",
 "فورًا؟ تقريبًا!": "instantly? almost!",
 "٣٠٠ ألف كيلومتر في الثانية!": "300,000 kilometres per second!",
 "يدور حول الأرض ٧ مرات في ثانية": "7 laps around Earth in one second",
 "ضوء القمر: ثانية واحدة": "Moonlight: one second",
 "ضوء الشمس: ٨ دقائق!": "Sunlight: 8 minutes!",
 "حتى ٢٢ دقيقة للرسالة!": "up to 22 minutes per message!",
 "بالون = صاروخ؟": "balloon = rocket?",
 "الهواء يندفع إلى الخلف": "air rushes backwards",
 "فينطلق البالون إلى الأمام!": "so the balloon shoots forwards!",
 "يصعد": "up", "الغاز لأسفل": "gas down",
 "دائرة": "circle", "مثلث": "triangle", "سداسي": "hexagon",
 "الجاذبية تشدّ نحو المركز": "gravity pulls to the centre",
 "فتصبح الكواكب كرات": "so planets become balls",
 "القطع الناقص Ellipse": "the Ellipse", "دائرة مضغوطة!": "a squashed circle!",
 "حلقات دائرية": "round rings", "عاصفة سداسية!": "a hexagon storm!",
 "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7",
 "٨": "8", "٩": "9", "١٠": "10",
}
DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")
_orig_chip, _orig_text = ek.chip, ek.text
def _tr(s):
    if LANG != "en":
        return s
    if s in TR:
        return TR[s]
    t = s.translate(DIGITS)
    if re.search(r"[\u0600-\u06FF]", t):
        print("UNTRANSLATED in-scene label:", repr(s))
    return t
def chip(d, cx, cy, s, size=24, fill=(30, 27, 64), fg=CREAM, pad=16):
    return _orig_chip(d, cx, cy, _tr(s), size, fill, fg, pad)
def text(d, xy, s, size, fill=WHITE, anchor="mm", bold=True):
    return _orig_text(d, xy, _tr(s), size, fill, anchor, bold)
ek.chip, ek.text = chip, text  # batch-1 scenes pick up translation in EN mode

def make_recap(cards):
    def sc(d, p, t):
        for i, lab in enumerate(cards):
            x = (700 - i * 220) if LANG == "ar" else (260 + i * 220)
            s = pop(p, i * 0.2, 0.35)
            if s <= 0:
                continue
            hl = i == 2 and p > 0.75
            d.rounded_rectangle([x - 96, 168, x + 96, 338], 18,
                                fill=(64, 54, 112), outline=TEAL if hl else (100, 92, 150),
                                width=5 if hl else 3)
            d.ellipse([x - 27, 192, x + 27, 246], fill=TEAL if i == 0 else PURPLE)
            text(d, (x, 217), "١٢٣"[i], 32, (30, 27, 50) if i == 0 else WHITE)
            for j, ln in enumerate(ek.wrap(d, lab, 25, 168)):
                text(d, (x, 282 + j * 34), ln, 25, CREAM)
    return sc

def make_question(draw_fn):
    def sc(d, p, t):
        for i, (x, y) in enumerate(((250, 170), (710, 170), (250, 340), (710, 340))):
            star4(d, x, y, 13 + 4 * math.sin(t * 4 + i * 1.7), YEL)
        d.ellipse([CX - 104, CY - 104, CX + 104, CY + 104], outline=PURPLE, width=6)
        draw_fn(d, CX, CY + 16, t)
        text(d, (CX, CY - 66), "؟", 62, YEL)
    return sc

# ---------------- shared drawings ----------------
def satellite(d, x, y, s=1.0):
    d.rounded_rectangle([x - 26 * s, y - 20 * s, x + 26 * s, y + 20 * s], 8, fill=GREY)
    for sgn in (-1, 1):
        x0 = x + sgn * 30 * s - (84 * s if sgn < 0 else 0)
        d.rectangle([x0, y - 26 * s, x0 + 84 * s, y + 26 * s], fill=DBLUE, outline=SKY, width=2)
        for gx in (28, 56):
            d.line([x + sgn * (30 + gx) * s, y - 26 * s,
                    x + sgn * (30 + gx) * s, y + 26 * s], fill=SKY, width=2)
    d.ellipse([x - 10 * s, y - 10 * s, x + 10 * s, y + 10 * s], fill=YEL)

def robot(d, x, y, s=1.0):
    """Wheeled robot, wheels bottom at y."""
    d.rounded_rectangle([x - 52 * s, y - 96 * s, x + 52 * s, y - 34 * s], 16 * s, fill=(241, 245, 249))
    d.rounded_rectangle([x - 38 * s, y - 84 * s, x + 38 * s, y - 48 * s], 10 * s, fill=(30, 41, 82))
    for dx in (-17, 17):
        d.ellipse([x + dx * s - 8 * s, y - 74 * s, x + dx * s + 8 * s, y - 58 * s], fill=TEAL)
    d.line([x, y - 96 * s, x, y - 122 * s], fill=GREY, width=max(2, int(5 * s)))
    d.ellipse([x - 8 * s, y - 138 * s, x + 8 * s, y - 122 * s], fill=YEL)
    for dx in (-34, 34):
        d.ellipse([x + dx * s - 19 * s, y - 38 * s, x + dx * s + 19 * s, y], fill=(30, 27, 50))
        d.ellipse([x + dx * s - 7 * s, y - 26 * s, x + dx * s + 7 * s, y - 12 * s], fill=GREY)

def phone(d, x, y, s=1.0):
    d.rounded_rectangle([x - 34 * s, y - 64 * s, x + 34 * s, y + 64 * s], 12 * s,
                        fill=(30, 27, 50), outline=GREY, width=3)
    d.rounded_rectangle([x - 27 * s, y - 52 * s, x + 27 * s, y + 44 * s], 6 * s, fill=(56, 120, 90))
    d.line([x - 27 * s, y + 6 * s, x + 27 * s, y - 14 * s], fill=CREAM, width=max(2, int(7 * s)))
    d.line([x - 6 * s, y - 52 * s, x + 12 * s, y + 44 * s], fill=CREAM, width=max(2, int(7 * s)))
    d.ellipse([x - 9 * s, y - 30 * s, x + 9 * s, y - 12 * s], fill=RED)
    d.polygon([(x, y + 2 * s), (x - 8 * s, y - 16 * s), (x + 8 * s, y - 16 * s)], fill=RED)
    d.ellipse([x - 4 * s, y + 52 * s, x + 4 * s, y + 60 * s], fill=GREY)

# ---------------- ka04 k-nearest neighbours ----------------
RED_DOTS = [(250, 190), (300, 250), (215, 285), (330, 175), (275, 330), (360, 300), (205, 225)]
BLUE_DOTS = [(660, 185), (720, 250), (625, 290), (755, 320), (685, 335), (770, 200), (610, 225)]
def dots(d, p, highlight=()):
    for i, (x, y) in enumerate(RED_DOTS):
        s = pop(p, i * 0.05, 0.25)
        if s > 0.2:
            d.ellipse([x - 17 * s, y - 17 * s, x + 17 * s, y + 17 * s], fill=RED)
    for i, (x, y) in enumerate(BLUE_DOTS):
        s = pop(p, 0.3 + i * 0.05, 0.25)
        if s > 0.2:
            d.rounded_rectangle([x - 16 * s, y - 16 * s, x + 16 * s, y + 16 * s], max(1, int(5 * s)), fill=BLUE)

def sc_ka04_hook(d, p, t):
    dots(d, p)
    bob = math.sin(t * 4) * 6
    star4(d, CX, CY - 10 + bob, 30, YEL)
    text(d, (CX, 150), "؟", 66, YEL)
    chip(d, 270, 376, "تفاح أحمر", 24)
    chip(d, 690, 376, "عنب أزرق", 24)
    chip(d, CX, 376, "وأنا؟", 24)

def sc_ka04_s1(d, p, t):
    dots(d, 1)
    star4(d, CX, CY - 10, 28, YEL)
    near = [(610, 225), (360, 300), (625, 290)]  # the 3 actual nearest dots
    for i, (x, y) in enumerate(near):
        q = pop(p, i * 0.22, 0.3)
        if q <= 0:
            continue
        hx = CX + (x - CX) * q; hy = (CY - 10) + (y - (CY - 10)) * q
        d.line([CX, CY - 10, hx, hy], fill=YEL, width=5)
        d.ellipse([x - 27, y - 27, x + 27, y + 27], outline=YEL, width=4)
    chip(d, CX, 146, "انظر إلى أقرب الجيران", 27)

def sc_ka04_s2(d, p, t):
    dots(d, 1)
    # star closer to red cluster; 3 nearest highlighted: 2 red 1 blue
    sx, sy = 460, 285
    star4(d, sx, sy, 28, YEL)
    near = [((360, 300), RED), ((330, 175), RED), ((610, 225), BLUE)]
    # use nearer reds for honest geometry
    near = [((360, 300), RED), ((300, 250), RED), ((610, 225), BLUE)]  # 3 nearest: 2 red, 1 blue
    for i, ((x, y), col) in enumerate(near):
        q = pop(p, i * 0.2, 0.3)
        if q <= 0:
            continue
        d.line([sx, sy, sx + (x - sx) * q, sy + (y - sy) * q], fill=YEL, width=5)
        d.ellipse([x - 27, y - 27, x + 27, y + 27], outline=YEL, width=4)
    if p > 0.55:
        chip(d, CX, 146, "٢ أحمر ضد ١ أزرق", 28)
    if p > 0.8:
        chip(d, CX, 378, "الأغلبية تكسب: تفاح!", 26)

def sc_ka04_s3(d, p, t):
    # boundary between clusters appears; new stars land each side
    dots(d, 1)
    q = ease(p)
    for i in range(9):
        y = 150 + i * 26
        x = CX + 26 * math.sin(i * 1.1)
        if q * 9 > i:
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=TEAL)
    if p > 0.45:
        star4(d, 395, 215, 24, YEL)
        chip(d, 300, 150, "هنا تفاح", 24)
    if p > 0.7:
        star4(d, 575, 315, 24, YEL)
        chip(d, 665, 378, "وهنا عنب", 24)
    chip(d, CX, 378, "حدّ بين الفريقين", 24) if p <= 0.7 else None

# ---------------- ka07 seeing with OpenCV ----------------
def sc_ka07_hook(d, p, t):
    kid(d, 300, 380, 1.05, CORAL, arm_up=True)
    # robot head / camera eye
    robot(d, 640, 372, 1.25)
    for i in range(3):
        r = 26 + i * 24 + 6 * math.sin(t * 5 - i)
        d.arc([640 - r, 250 - r, 640 + r, 250 + r], -50, 50, fill=TEAL, width=6)
    text(d, (470, 158), "؟", 68, YEL)
    chip(d, 640, 150, "كيف يرى الحاسوب؟", 26)

def sc_ka07_s1(d, p, t):
    # apple picture -> pixel grid zoom
    if p < 0.45:
        d.ellipse([CX - 78, CY - 70, CX + 78, CY + 86], fill=RED)
        d.line([CX, CY - 70, CX + 8, CY - 104], fill=(120, 78, 50), width=8)
        d.ellipse([CX + 6, CY - 112, CX + 62, CY - 82], fill=GREEN)
        d.ellipse([CX - 48, CY - 40, CX - 18, CY - 8], fill=(254, 202, 202))
        chip(d, CX, 376, "صورة تفاحة", 26)
    else:
        q = ease((p - 0.45) / 0.55)
        cell = 34
        # pixel apple pattern 9x7
        pat = ["...rr....", "..rrrr...", ".rrrrrr..", "rrrrrrrr.", "rrrrrrrr.",
               ".rrrrrr..", "..rrrr..."]
        for r_i, row in enumerate(pat):
            for c_i, ch in enumerate(row):
                x = CX - 4.5 * cell + c_i * cell; y = 150 + r_i * cell
                if ch == "r":
                    col = RED if (r_i + c_i) % 3 else (220, 70, 70)
                elif r_i == 0 and c_i == 5:
                    col = GREEN
                else:
                    col = (64, 54, 112)
                d.rectangle([x + 2, y + 2, x + cell - 2, y + cell - 2], fill=col)
        if q > 0.5:
            chip(d, CX, 378, "مربعات صغيرة: بكسلات", 26)
    chip(d, CX, 140, "الصورة أرقام!", 27)

def sc_ka07_s2(d, p, t):
    # edge detection: apple outline traced
    d.ellipse([CX - 95, CY - 82, CX + 95, CY + 98], fill=(64, 54, 112))
    q = ease(p)
    d.arc([CX - 95, CY - 82, CX + 95, CY + 98], -90, -90 + 360 * q, fill=YEL, width=9)
    if q > 0.35:
        d.line([CX, CY - 82, CX + 10, CY - 118], fill=YEL, width=8)
    if q > 0.55:
        d.arc([CX + 4, CY - 126, CX + 72, CY - 88], 180, 360, fill=MINT, width=8)
    for i in range(12):
        a = i * math.pi / 6
        x = CX + 150 * math.cos(a); y = CY + 8 + 128 * math.sin(a)
        if q * 12 > i:
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=TEAL)
    chip(d, CX, 140, "يبحث عن الحواف", 28)
    if p > 0.75:
        chip(d, CX, 378, "وجد شكل التفاحة!", 26)

def sc_ka07_s3(d, p, t):
    ground(d)
    # bouncing ball tracked by box
    bx = 260 + ease(p) * 430
    by = 300 - abs(math.sin(p * math.pi * 3)) * 95
    d.ellipse([bx - 34, by - 34, bx + 34, by + 34], fill=ORANGE)
    d.arc([bx - 34, by - 34, bx + 34, by + 34], 200, 340, fill=WHITE, width=5)
    # tracking box with corner brackets
    for dx, dy, sx, sy in ((-52, -52, 1, 1), (52, -52, -1, 1), (-52, 52, 1, -1), (52, 52, -1, -1)):
        d.line([bx + dx, by + dy, bx + dx - sx * 26, by + dy], fill=MINT, width=7)
        d.line([bx + dx, by + dy, bx + dx, by + dy - sy * 26], fill=MINT, width=7)
    robot(d, 225, 382, 0.95)
    chip(d, CX, 146, "يتتبّع الكرة أينما ذهبت", 27)

# ---------------- sk03 GEO ----------------
def sc_sk03_hook(d, p, t):
    earth(d, 330, CY, 92)
    satellite(d, 700, 205 + math.sin(t * 2) * 5, 0.95)
    d.ellipse([330 - 370, CY - 150, 330 + 370, CY + 150], outline=(94, 234, 212), width=3)
    text(d, (520, 150), "؟", 66, YEL)
    chip(d, 700, 330, "يبدو واقفًا!", 26)
    chip(d, 300, 378, "لكنه يطير بسرعة", 24)

def sc_sk03_s1(d, p, t):
    earth(d, 250, CY, 78)
    # altitude ladder to GEO ring
    for i, (lab, x) in enumerate((("قريب", 430), ("أبعد", 580), ("ثابت", 745))):
        q = pop(p, i * 0.22, 0.3)
        if q <= 0.2:
            continue
        d.ellipse([250 - (x - 250), CY - (x - 250) * 0.42, 250 + (x - 250), CY + (x - 250) * 0.42],
                  outline=(94, 234, 212), width=3)
        satellite(d, x, CY - (x - 250) * 0.42, 0.55 + i * 0.14)
        chip(d, x, 378, lab, 23)
    chip(d, CX, 140, "عاليًا جدًا: ٣٦ ألف كيلومتر", 27)

def sc_sk03_s2(d, p, t):
    # Earth rotates, GEO sat rotates with it: same spot above equator
    a = t * 0.55
    earth(d, CX, CY + 16, 96)
    # marker on equator rotating (front/back by cos)
    mx = CX + 96 * math.sin(a); my = CY + 16
    if math.cos(a) > -0.25:
        d.ellipse([mx - 11, my - 11, mx + 11, my + 11], fill=YEL)
    sx = CX + 300 * math.sin(a); sy = CY + 16 - 44 * math.cos(a)
    d.ellipse([CX - 300, CY - 28, CX + 300, CY + 60], outline=(94, 234, 212), width=3)
    satellite(d, sx, sy, 0.8)
    if math.cos(a) > 0.2:
        d.line([mx, my, sx, sy + 18], fill=YEL, width=4)
    chip(d, CX, 140, "يدور مع الأرض بنفس السرعة", 27)
    chip(d, CX, 378, "فيبقى فوق المكان نفسه", 25)

def sc_sk03_s3(d, p, t):
    earth(d, 300, CY, 88)
    satellite(d, 690, 190, 0.95)
    for i in range(3):
        q = (p * 1.5 + i * 0.3) % 1.0
        x = 640 - q * 230; y = 225 + q * 45
        r = 16 + q * 26
        d.arc([x - r, y - r, x + r, y + r], 120, 240, fill=TEAL, width=7)
    # house with dish + TV
    ground(d, 356)
    d.rectangle([215, 300, 305, 372], fill=(254, 243, 214))
    d.polygon([(205, 302), (260, 258), (315, 302)], fill=RED)
    d.rectangle([242, 330, 278, 372], fill=(120, 78, 50))
    d.pieslice([292, 262, 352, 322], 300, 60, fill=GREY)
    if p > 0.5:
        chip(d, 545, 340, "تلفاز وطقس دائمًا", 25)
    chip(d, CX, 140, "إشارة لا تنقطع", 28)

# ---------------- sk14 relativity in your phone ----------------
def clock(d, x, y, r, ang):
    d.ellipse([x - r, y - r, x + r, y + r], fill=(30, 27, 64), outline=YEL, width=4)
    for i in range(12):
        a = i * math.pi / 6
        d.line([x + (r - 9) * math.cos(a), y + (r - 9) * math.sin(a),
                x + (r - 3) * math.cos(a), y + (r - 3) * math.sin(a)], fill=CREAM, width=3)
    d.line([x, y, x + (r - 14) * math.cos(ang), y + (r - 14) * math.sin(ang)], fill=YEL, width=6)
    d.line([x, y, x + (r - 26) * math.cos(ang * 0.4), y + (r - 26) * math.sin(ang * 0.4)], fill=TEAL, width=5)

def sc_sk14_hook(d, p, t):
    phone(d, 360, CY, 1.25)
    satellite(d, 690, 185, 0.9)
    for i in range(3):
        q = (p * 1.6 + i * 0.33) % 1.0
        x = 640 - q * 210; y = 215 + q * 30
        r = 14 + q * 24
        d.arc([x - r, y - r, x + r, y + r], 115, 245, fill=TEAL, width=7)
    text(d, (525, 330), "؟", 64, YEL)
    chip(d, 690, 330, "كيف يعرف مكانك؟", 25)

def sc_sk14_s1(d, p, t):
    phone(d, CX, 330, 0.95)
    sats = [(250, 180), (480, 145), (710, 180)]
    for i, (x, y) in enumerate(sats):
        satellite(d, x, y, 0.62)
        q = pop(p, i * 0.2, 0.35)
        if q > 0:
            d.line([x, y + 26, x + (CX - x) * q, y + 26 + (282 - y) * q], fill=YEL, width=4)
        clock(d, x, y + 72, 27, -math.pi / 2 + t * 3)
    chip(d, CX, 378, "إشارات بتوقيت دقيق جدًا", 25)

def sc_sk14_s2(d, p, t):
    # two clocks drift apart
    clock(d, 300, CY - 10, 78, -math.pi / 2 + t * 2.2)
    clock(d, 660, CY - 10, 78, -math.pi / 2 + t * 2.2 + p * 1.5)
    satellite(d, 660, 150, 0.6)
    earth(d, 300, 150, 40)
    chip(d, 300, 362, "ساعة الأرض", 25)
    chip(d, 660, 362, "ساعة القمر", 25)
    if p > 0.55:
        chip(d, CX, 140, "لا تدقّان بنفس السرعة!", 27)

def sc_sk14_s3(d, p, t):
    phone(d, 330, CY, 1.2)
    # pin lands correctly after correction sweep
    q = ease(p)
    off = (1 - q) * 120
    d.ellipse([330 - 13 + off, CY - 58, 330 + 13 + off, CY - 32], fill=RED)
    d.polygon([(330 + off, CY - 18), (330 - 10 + off, CY - 38), (330 + 10 + off, CY - 38)], fill=RED)
    clock(d, 660, 205, 62, -math.pi / 2 + t * 2.2)
    if p > 0.4:
        chip(d, 660, 320, "نصحّح الفرق كل يوم", 26)
    if p > 0.8:
        chip(d, 330, 378, "أنت هنا بالضبط!", 26)
    chip(d, CX, 140, "النسبية في جيبك", 28)

# ---------------- kal Kalman filter ----------------
def sc_kal_hook(d, p, t):
    ground(d)
    robot(d, 380, 378, 1.15)
    for i, (x, y) in enumerate(((600, 190), (680, 250), (615, 310))):
        text(d, (x, y + math.sin(t * 3 + i * 2) * 7), "؟", 58, YEL)
    chip(d, 380, 150, "أين أنا بالضبط؟", 28)

def sc_kal_s1(d, p, t):
    ground(d)
    q = ease(p)
    x = 270 + q * 300
    for i in range(7):
        fx = 270 + i * 50
        if fx <= x:
            d.ellipse([fx - 6, 366, fx + 6, 376], fill=(148, 132, 210))
    robot(d, x, 378, 1.1)
    # predicted ghost ahead
    gx = x + 185
    d.rounded_rectangle([gx - 52, 378 - 96, gx + 52, 378 - 34], 16, outline=SKY, width=4)
    d.ellipse([gx - 30, 378 - 84, gx + 30, 378 - 48], outline=SKY, width=3)
    arrow(d, x + 62, 300, gx - 62, 300, SKY, 6)
    chip(d, CX, 150, "١. يتوقّع: تحرّكتُ للأمام", 27)
    chip(d, gx, 378, "التوقّع", 23)

def sc_kal_s2(d, p, t):
    ground(d)
    robot(d, 400, 378, 1.1)
    # noisy sensor pings: scattered dots around true position
    for i in range(14):
        a = i * 2.4; r = 46 + (i % 4) * 26
        x = 400 + r * math.cos(a) * 1.5; y = 285 + r * math.sin(a) * 0.8
        if pop(p, i * 0.04, 0.2) > 0.2:
            d.ellipse([x - 8, y - 8, x + 8, y + 8], fill=CORAL)
    for i in range(3):
        r = 40 + i * 34 + 6 * math.sin(t * 5 - i)
        d.arc([400 - r, 250 - r, 400 + r, 250 + r], -55, 55, fill=TEAL, width=6)
    chip(d, CX, 146, "٢. يقيس بالحساسات", 28)
    if p > 0.6:
        chip(d, 690, 330, "لكن القياس مهتزّ", 25)

def sc_kal_s3(d, p, t):
    ground(d)
    # two estimates merge into one star
    q = ease(p)
    x1 = 265 + q * 155; x2 = 695 - q * 155
    d.rounded_rectangle([x1 - 52, 282, x1 + 52, 344], 16, outline=SKY, width=4)
    text(d, (x1, 313), "توقّع", 26, SKY)
    d.rounded_rectangle([x2 - 52, 282, x2 + 52, 344], 16, outline=CORAL, width=4)
    text(d, (x2, 313), "قياس", 26, CORAL)
    if p > 0.55:
        s = pop(p, 0.55, 0.3)
        star4(d, CX, 235, 42 * s, YEL)
        robot(d, CX, 382, 0.95)
        chip(d, CX, 150, "يمزجهما: أفضل تقدير!", 28)
    else:
        chip(d, CX, 150, "٣. يمزج الاثنين", 28)
        text(d, (CX, 313), "+", 54, WHITE)

VIDEOS_AR = {
"ka04": ("الذكاء الاصطناعي · للأطفال", "الجيران الأقرب", [
  ("تفاح أم عنب؟", "نقطة جديدة وصلت! هل هي تفاح أحمر أم عنب أزرق؟ كيف يخمّن الحاسوب؟", sc_ka04_hook),
  ("١. انظر للجيران", "الحيلة بسيطة: انظر إلى أقرب الجيران حول النقطة الجديدة.", sc_ka04_s1),
  ("٢. الأغلبية تكسب", "أقرب ثلاثة جيران: اثنان أحمران وواحد أزرق. الأغلبية تكسب، إذن هي تفاح!", sc_ka04_s2),
  ("٣. حدّ بين الفريقين", "هكذا يرسم الحاسوب حدًّا بين الفريقين، وكل نقطة جديدة تأخذ لون جهتها.", sc_ka04_s3),
  ("هكذا يخمّن الحاسوب", "إذن: انظر للجيران، عدّ الأصوات، والأغلبية تقرّر.", make_recap(["انظر للجيران", "عدّ الأصوات", "الأغلبية تقرّر"])),
  ("دورك الآن!", "والآن دورك: لو كان أقرب جيرانك كلهم عنبًا أزرق، فماذا ستكون؟", make_question(lambda d, x, y, t: star4(d, x, y, 46, YEL))),
]),
"ka07": ("الذكاء الاصطناعي · للأطفال", "كيف يرى الحاسوب؟", [
  ("عيون الحاسوب", "أنت ترى بعينيك، فكيف يرى الروبوت والحاسوب؟ بالكاميرا والأرقام!", sc_ka07_hook),
  ("١. الصورة أرقام", "الصورة عند الحاسوب مربعات صغيرة ملوّنة اسمها بكسلات، وكل بكسل رقم.", sc_ka07_s1),
  ("٢. يبحث عن الحواف", "ثم يبحث عن الحواف، أي الأماكن التي يتغيّر فيها اللون فجأة، فيجد الشكل.", sc_ka07_s2),
  ("٣. يتتبّع الحركة", "وبهذا يستطيع تتبّع كرة متحركة، أو وجهك، أينما ذهب. هذه رؤية الحاسوب!", sc_ka07_s3),
  ("هكذا يرى الحاسوب", "إذن: بكسلات وأرقام، ثم حواف وأشكال، ثم تتبّع للحركة.", make_recap(["بكسلات وأرقام", "حواف وأشكال", "تتبّع الحركة"])),
  ("دورك الآن!", "والآن دورك: كم بكسلًا تتوقّع في صورة وجهك على الهاتف؟", make_question(lambda d, x, y, t: robot(d, x, y + 62, 0.95))),
]),
"sk03": ("المدارات · للأطفال", "المدار الثابت", [
  ("قمر واقف في السماء؟", "بعض الأقمار تبدو واقفة في السماء لا تتحرك! لكنها تطير بسرعة كبيرة. كيف؟", sc_sk03_hook),
  ("١. عاليًا جدًا", "هذا المدار عالٍ جدًا: نحو ستة وثلاثين ألف كيلومتر فوق الأرض.", sc_sk03_s1),
  ("٢. يدور مع الأرض", "هناك يدور القمر بنفس سرعة دوران الأرض، فيبقى فوق المكان نفسه دائمًا.", sc_sk03_s2),
  ("٣. إشارة لا تنقطع", "لذلك تبثّ هذه الأقمار التلفاز والطقس إلينا طوال اليوم دون انقطاع.", sc_sk03_s3),
  ("هكذا يثبت القمر", "إذن: مدار عالٍ، ودوران مع الأرض، وإشارة ثابتة فوقنا.", make_recap(["مدار عالٍ جدًا", "يدور مع الأرض", "إشارة لا تنقطع"])),
  ("دورك الآن!", "والآن دورك: لو وقفت تحت قمر ثابت، هل سيتحرك في سمائك؟", make_question(lambda d, x, y, t: satellite(d, x, y, 0.85))),
]),
"sk14": ("المدارات · للأطفال", "النسبية في هاتفك", [
  ("كيف يعرف هاتفك مكانك؟", "هاتفك يعرف أين أنت بالضبط! يسأل أقمارًا في السماء. لكن هناك سرًّا غريبًا.", sc_sk14_hook),
  ("١. إشارات بتوقيت", "كل قمر يرسل إشارة تقول: أنا هنا، والساعة الآن كذا، بتوقيت دقيق جدًا.", sc_sk14_s1),
  ("٢. ساعات مختلفة", "لكن ساعة القمر لا تدقّ بنفس سرعة ساعة الأرض! السرعة والجاذبية تغيّران الزمن.", sc_sk14_s2),
  ("٣. نصحّح الفرق", "لذلك نصحّح هذا الفرق كل يوم، وإلا ضاعت الخريطة. النسبية تعمل في جيبك!", sc_sk14_s3),
  ("هكذا يعرف مكانك", "إذن: إشارات موقوتة، وساعات مختلفة، وتصحيح يومي ذكي.", make_recap(["إشارات موقوتة", "ساعات مختلفة", "تصحيح كل يوم"])),
  ("دورك الآن!", "والآن دورك: هل تتوقّع أن الزمن يمرّ بنفس السرعة على القمر؟", make_question(lambda d, x, y, t: phone(d, x, y + 6, 0.95))),
]),
"kal": ("الروبوتات · للأطفال", "مرشّح كالمان", [
  ("أين أنا بالضبط؟", "الروبوت يتحرك ويسأل: أين أنا بالضبط؟ عنده حيلة ذكية اسمها مرشّح كالمان.", sc_kal_hook),
  ("١. يتوقّع أولًا", "أولًا يتوقّع: كنت هنا وتحرّكت للأمام، إذن أنا غالبًا هناك.", sc_kal_s1),
  ("٢. ثم يقيس", "ثم يقيس بحساساته. لكن القياس مهتزّ وغير دقيق تمامًا.", sc_kal_s2),
  ("٣. يمزج الاثنين", "فيمزج التوقّع والقياس معًا، ويأخذ أفضل تقدير ممكن لمكانه.", sc_kal_s3),
  ("هكذا يعرف مكانه", "إذن: توقّع، ثم قياس، ثم مزج ذكي. هكذا لا يضيع الروبوت.", make_recap(["يتوقّع", "يقيس", "يمزج بذكاء"])),
  ("دورك الآن!", "والآن دورك: لو أغمضت عينيك ومشيت، كيف ستخمّن أين وصلت؟", make_question(lambda d, x, y, t: robot(d, x, y + 62, 0.95))),
]),
}

# English k01-k08: same scenes as batch 1, English titles/captions/labels.
EN_BEATS = {
"k01": ("Counting to the Stars", ["Can you count the stars?", "1. Group in tens", "2. Giant numbers", "3. Our galaxy, the Milky Way", "How we count big things", "Your turn!"],
 ["Can you count all the stars in the sky? Try: one, two, three... you will never finish!",
  "The secret is grouping! Ten ones become one ten, and ten tens become one hundred.",
  "A million is a thousand thousands, and a billion is a thousand millions. Huge numbers!",
  "Our galaxy, the Milky Way, has more than one hundred billion stars. Imagine that!",
  "So: group in tens, grow the numbers, and you can reach billions of stars.",
  "Now your turn: how many stars can you count in one minute? Try tonight!"],
 ["Group in tens", "Grow the numbers", "Billions of stars"]),
"k02": ("How Big Is Space?", ["Space is huge!", "1. The Sun is a beach ball", "2. Earth is a pea", "3. Walk 107 metres", "How we feel the size", "Your turn!"],
 ["Space is bigger than we can imagine. So how do we understand its size? We shrink it all into a model!",
  "Imagine the Sun is a big beach ball, just one metre wide.",
  "Then Earth becomes a tiny pea, only nine millimetres wide!",
  "And that pea sits one hundred and seven metres away, more than a hundred big steps!",
  "So: shrink space, the Sun is a beach ball, and Earth is a faraway pea.",
  "Now your turn: if the Sun were a football, where would you put the pea?"],
 ["Shrink space", "Sun = beach ball", "Earth = far pea"]),
"k03": ("Gravity: The Invisible Pull", ["Why don't we float away?", "1. An invisible pull", "2. The Moon pulls the sea", "3. Floating astronauts", "How gravity works", "Your turn!"],
 ["Why does an apple fall to the ground, but you don't fly into the sky? It's gravity!",
  "Gravity is an invisible pull between things. Earth is big and heavy, so its pull is strong.",
  "The Moon pulls Earth's oceans a little, so the water rises and falls: those are the tides.",
  "Astronauts float because they and their station are falling around Earth all the time!",
  "So: Earth pulls us, the Moon moves the sea, and astronauts fall forever.",
  "Now your turn: if you jumped on the Moon, would you jump higher or lower? Why?"],
 ["Earth pulls us", "Moon and tides", "Falling forever"]),
"k04": ("Weight on Other Worlds", ["Would your weight change?", "1. Mass and weight", "2. Lighter on the Moon", "3. Mars and Jupiter", "How weight changes", "Your turn!"],
 ["If you travelled to the Moon, would your weight change? Yes! But your mass would stay the same.",
  "Mass is the stuff your body is made of, and it stays fixed. Weight is the force of gravity pulling you.",
  "The Moon's gravity is one sixth of Earth's. A child who weighs thirty here weighs only five on the Moon!",
  "On Mars it becomes about eleven, and on giant Jupiter about seventy-six!",
  "So: mass stays fixed, weight changes, and on the Moon you are much lighter.",
  "Now your turn: where would you jump higher, on the Moon or on Jupiter?"],
 ["Mass stays fixed", "Weight changes", "Moon is lighter"]),
"k05": ("Speed, Distance and Time", ["How long is the trip?", "1. What is speed?", "2. Time equals...", "3. A race to the Moon", "How we plan a trip", "Your turn!"],
 ["The Moon is very far away! How long would it take to get there? It depends on our speed!",
  "Speed tells you how many kilometres you travel in one hour.",
  "And time equals distance divided by speed. Faster means less time.",
  "By car, one hundred and sixty days. By plane, eighteen days. By Apollo rocket, just three days!",
  "So: speed is per hour, time is distance over speed, and the fastest arrives first.",
  "Now your turn: if you rode a bicycle to the Moon, how long do you think it would take?"],
 ["Speed per hour", "Divide distance", "Fastest wins"]),
"k06": ("Light Is Fast, But Not Instant", ["Is light instant?", "1. The fastest thing", "2. From the Moon and Sun", "3. A message to Mars", "How light travels", "Your turn!"],
 ["When you switch on a lamp, does the light arrive instantly? It seems so, but it needs time!",
  "Light is the fastest thing we know: three hundred thousand kilometres in one second!",
  "Moonlight needs about one second to reach us, and sunlight needs eight whole minutes!",
  "And a message to a rover on Mars can need twenty-two minutes! That's why the robot drives itself.",
  "So: light is very fast, but it needs time, so we always see the past.",
  "Now your turn: when you look at a faraway star, do you see it as it is now, or as it was?"],
 ["Light is fast", "But needs time", "We see the past"]),
"k07": ("Push, Pull and Balloon Rockets", ["A balloon flies like a rocket!", "1. Air backwards", "2. Balloon forwards", "3. A real rocket", "How rockets fly", "Your turn!"],
 ["Can a balloon fly like a rocket? Yes! Try this trick with me.",
  "We fix the balloon on a string, then let go: the air rushes backwards, hard.",
  "So the air pushes the balloon forwards along the string, like a tiny rocket!",
  "And a real rocket does the same thing: it throws gas downwards, so it rises upwards!",
  "So: push backwards, and you shoot forwards. That's how balloons and rockets fly!",
  "Now your turn: make a balloon rocket on a string. Which is faster, a big balloon or a small one?"],
 ["Push backwards", "Shoot forwards", "How rockets fly"]),
"k08": ("Shapes in Space", ["Hunt for shapes!", "1. Planets are balls", "2. Oval orbits", "3. Saturn's rings and hexagon", "Shapes we found", "Your turn!"],
 ["Space is full of shapes! Can you find a circle, a triangle, and a hexagon?",
  "Planets and stars are balls, because gravity pulls everything towards the centre equally.",
  "And the paths of planets around the Sun are oval, called ellipses: squashed circles.",
  "Saturn has beautiful round rings, and a hexagon-shaped storm spinning around its north pole!",
  "So: balls for planets, oval orbits, and rings and a hexagon at Saturn.",
  "Now your turn: look at tonight's sky. What is the first shape you will find?"],
 ["Planet balls", "Oval orbits", "Rings and hexagon"]),
}

def build_videos():
    vids = {}
    for stem, (eyebrow, title, beats) in VIDEOS_AR.items():
        vids[stem] = ("ar", eyebrow, title, beats)
    for stem, (title, btitles, caps, cards) in EN_BEATS.items():
        _, ar_beats = ek.VIDEOS[stem]
        beats = []
        for i in range(6):
            if i == 4:
                scene = make_recap(cards)
            elif i == 5:
                scene = make_question(ar_beats[5][2].__closure__[0].cell_contents
                                      if ar_beats[5][2].__closure__ else (lambda d, x, y, t: star4(d, x, y, 46, YEL)))
            else:
                scene = ar_beats[i][2]
            beats.append((btitles[i], caps[i], scene))
        vids[stem + "-en"] = ("en", "Nujoom · Space Physics", title, beats)
    return vids

def frame(vid, lang, eyebrow, beats, beat_idx, p, t):
    from PIL import Image, ImageDraw
    btitle, cap, scene = beats[beat_idx]
    img = Image.new("RGB", (W, H), ek.BG)
    d = ImageDraw.Draw(img, "RGBA")
    for i, (x, y, r) in enumerate(ek.STARS):
        a = 90 + int(70 * (0.5 + 0.5 * math.sin(t * 2 + i * 1.7)))
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 255, 255, a))
    text(d, (CX, 26), eyebrow, 19, TEAL)
    text(d, (CX, 66), btitle, 40, WHITE)
    d.rounded_rectangle([SX0, SY0, SX1, SY1], 18, fill=ek.STAGE)
    scene(d, p, t)
    d.rounded_rectangle([SX0, 412, SX1, 514], 14, fill=ek.CAPBAR)
    lines = ek.wrap(d, cap, 26, SX1 - SX0 - 70)
    y0 = 463 - (len(lines) - 1) * 19
    for i, ln in enumerate(lines):
        text(d, (CX, y0 + i * 38), ln, 26, WHITE)
    return img

VOICES = {
 "ar": ("ar/ar_JO/kareem/medium/ar_JO-kareem-medium.onnx", "ar_JO-kareem-medium.onnx"),
 "en": ("en/en_US/amy/medium/en_US-amy-medium.onnx", "en_US-amy-medium.onnx"),
}
def ensure_voice(lang):
    try:
        from piper import PiperVoice
    except ImportError:
        subprocess.run([sys.executable, "-m", "pip", "install", "-q",
                        "--break-system-packages", "piper-tts"], check=True)
        from piper import PiperVoice
    rel, name = VOICES[lang]
    cache = Path.home() / ".cache" / "nujoom-reels"; cache.mkdir(parents=True, exist_ok=True)
    model = cache / name
    base = "https://huggingface.co/rhasspy/piper-voices/resolve/main/" + rel
    for url, dst in [(base, model), (base + ".json", Path(str(model) + ".json"))]:
        if not dst.exists():
            print("downloading Piper voice ->", dst)
            subprocess.run(["curl", "-sL", "-o", str(dst), url], check=True)
    return PiperVoice.load(str(model))

def render(vid, lang, eyebrow, title, beats, voice, keep_mp4):
    global LANG
    LANG = lang
    from piper.config import SynthesisConfig
    stem = vid[:-3] if vid.endswith("-en") else vid
    OUT.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp); durs, wavs, sr = [], [], None
        for j, (_, cap, _) in enumerate(beats):
            pth = tmp / f"b{j}.wav"
            with wave.open(str(pth), "wb") as wf:
                voice.synthesize_wav(ek.say_text(cap), wf,
                                     syn_config=SynthesisConfig(length_scale=0.94))
            with wave.open(str(pth)) as wf:
                sr = wf.getframerate()
                durs.append(wf.getnframes() / sr)
            wavs.append(pth)
        lead, pause, tail = 0.35, 0.45, 0.7
        starts, tcur = [], lead
        for dur in durs:
            starts.append(tcur); tcur += dur + pause
        total = tcur - pause + tail
        audio = tmp / "audio.wav"
        buf = bytearray(int(total * sr) * 2)
        for pth, st in zip(wavs, starts):
            with wave.open(str(pth)) as wf:
                data = wf.readframes(wf.getnframes())
            off = int(st * sr) * 2
            buf[off:off + len(data)] = data
        with wave.open(str(audio), "wb") as wf:
            wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
            wf.writeframes(bytes(buf))
        mp4 = OUT / f"{stem}-kid-{lang}.mp4"
        cmd = ["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
               "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-i", str(audio),
               "-c:v", "libx264", "-preset", "medium", "-crf", "21",
               "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-ac", "1",
               "-af", "loudnorm=I=-16:TP=-1.5:LRA=11",
               "-movflags", "+faststart", "-shortest", str(mp4)]
        proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
        poster = None
        for f in range(int(total * FPS)):
            t = f / FPS
            bi = max([i for i, st in enumerate(starts) if t >= st - lead] or [0])
            p = (t - starts[bi]) / durs[bi] if t >= starts[bi] else 0.0
            img = frame(vid, lang, eyebrow, beats, bi, max(0.0, min(1.0, p)), t)
            if poster is None and t >= 1.2:
                poster = img.copy()
            proc.stdin.write(img.tobytes())
        proc.stdin.close(); proc.wait()
        if proc.returncode:
            raise SystemExit(f"ffmpeg failed for {vid}")
        jpg = OUT / f"{stem}-kid-{lang}.jpg"
        poster.save(jpg, quality=88)
        for src in (mp4, jpg):
            data = base64.b64encode(src.read_bytes()).decode()
            Path(str(src) + ".b64").write_text(
                "\n".join(data[i:i + 76] for i in range(0, len(data), 76)) + "\n")
        size = mp4.stat().st_size
        if not keep_mp4:
            mp4.unlink(); jpg.unlink()
        print(f"{vid}: {total:.1f}s beats={[round(x,1) for x in durs]} mp4={size/1024:.0f}KiB")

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
            voices[lang] = ensure_voice(lang)
        render(vid, lang, eyebrow, title, beats, voices[lang], args.keep_mp4)

if __name__ == "__main__":
    main()
