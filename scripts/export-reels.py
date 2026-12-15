#!/usr/bin/env python3
"""Export the 89 browser-rendered reels as real vertical MP4 files.

Each reel becomes one 720x1280 H.264 MP4 with burned-in bilingual
captions (Arabic large, English under it) and fixed Arabic narration, so
a reel sounds the same on every device and can be shared outside the
site. The site player (reels.js) uses the MP4 in Arabic mode when
reels-mp4-manifest.js lists it, and keeps the browser-rendered fallback
otherwise (English mode, reduced motion, missing file).

Delivery is base64 text: each MP4 is written to reels-mp4/ as
reel-XXX.mp4.b64 (wrapped at 76 chars) and the binary .mp4 is deleted,
because the GitHub connector push is UTF-8 text only and cannot carry
binary files. reels.js fetches the .b64, decodes it to a Blob and plays
it via an object URL; the download chip saves the same blob as
reel-XXX.mp4. Pass --keep-mp4 to also keep the binary MP4s locally
(e.g. to zip them for social posting) -- but do not push them.

Narration: Piper (offline neural TTS), voice ar_JO-kareem-medium.
The model (~61 MB) is downloaded once to ~/.cache/nujoom-reels/ unless
--model / $PIPER_MODEL points at an existing .onnx file.

Requirements: python3 + Pillow (with libraqm for Arabic shaping),
ffmpeg + ffprobe, node (to read reels-data.js / reels-copy.js),
piper-tts  (pip install piper-tts).

Usage:
  python3 scripts/export-reels.py              # export all reels
  python3 scripts/export-reels.py --only 0 4   # export reels 0 and 4
  python3 scripts/export-reels.py --jobs 3     # parallel ffmpeg encodes
  python3 scripts/export-reels.py --keep-mp4   # also keep binary MP4s
"""
import argparse, base64, json, math, os, re, subprocess, sys, tempfile, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "reels-mp4"
W, H, FPS = 720, 1280, 24
VOICE_URL = ("https://huggingface.co/rhasspy/piper-voices/resolve/main/"
             "ar/ar_JO/kareem/medium/ar_JO-kareem-medium.onnx")
TRACKS = {  # track -> (accent, bg top, bg bottom, label ar, label en)
    "python":   ("#ffd479", (24, 20, 52), (8, 10, 30), "بايثون", "Python"),
    "robotics": ("#ff9a56", (46, 22, 44), (10, 8, 28), "روبوتات", "Robotics"),
    "space":    ("#56e4ff", (10, 28, 66), (4, 8, 26), "فضاء ومدارات", "Space & orbits"),
    "ai":       ("#ac8bff", (34, 18, 64), (8, 6, 30), "ذكاء اصطناعي", "AI"),
}
# Latin terms inside Arabic beats, respelled so the Arabic voice says them.
SAY = {"print": "برينت", "for": "فور", "range": "رينج", "while": "وايل",
       "def": "ديف", "return": "ريتيرن", "gpiozero": "جي بي آي أو زيرو",
       "GPIO17": "جي بي آي أو سبعة عشر", "Button": "باتون",
       "when_pressed": "وين بريسد", "analogWrite": "أنالوج رايت",
       "on": "أون", "ON": "أون", "OFF": "أوف", "LED": "ليد",
       "GPS": "جي بي إس", "GNSS": "جي إن إس إس", "LEO": "ليو",
       "MEO": "ميو", "GEO": "جيو", "SSO": "إس إس أو", "PWM": "بي دبليو إم",
       "UART": "يو آرت", "I2C": "آي تو سي", "SPI": "إس بي آي",
       "TX": "تي إكس", "RX": "آر إكس", "LDR": "إل دي آر", "IR": "آي آر",
       "CSV": "سي إس في", "RTK": "آر تي كي", "SLAM": "سلام",
       "NDVI": "إن دي في آي", "NumPy": "نمباي", "OpenCV": "أوبن سي في",
       "AI": "إيه آي", "NN": "إن إن", "bias": "باياس",
       "activation": "أكتيفيشن", "deep": "ديب", "learning": "ليرنينج",
       "Precision": "بريسيشن", "Recall": "ريكول", "Galileo": "غاليليو",
       "GLONASS": "غلوناس", "BeiDou": "بيدو", "Delta": "دلتا",
       "attitude": "أتيتيود", "bus": "باص", "level": "ليفل",
       "shifter": "شيفتر", "pull": "بول", "up": "أب", "bridge": "بريدج",
       "V": "فولت", "I": "التيار", "R": "المقاومة", "H": "إتش",
       "k": "كي", "v": "في"}


def load_reels():
    """Read REELS from the site sources via node (same data the player uses)."""
    js = ('var LANG="ar";const fs=require("fs");let code="";'
          'for(const f of ["reels-scenes.js","reels-data.js","reels-copy.js"])'
          'code+=fs.readFileSync(f,"utf8")+"\\n";'
          'code+="process.stdout.write(JSON.stringify(REELS.map((r,i)=>"'
          '+"({i,lesson:r.lesson,track:r.track,title:r.title,scene:r.scene,beats:r.beats}))));";'
          'eval(code);')
    r = subprocess.run(["node", "-e", js], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        sys.exit("node failed to read reel data:\n" + r.stderr)
    return json.loads(r.stdout)


def say_text(ar):
    t = re.sub(r"[A-Za-z][A-Za-z0-9_+#.]*",
               lambda m: SAY.get(m.group(0).rstrip("."), ""), ar)
    return re.sub(r"\s+", " ", t).strip(" .") + "."


def ensure_model(path):
    if path and Path(path).exists():
        return Path(path)
    cache = Path.home() / ".cache" / "nujoom-reels"
    cache.mkdir(parents=True, exist_ok=True)
    model = cache / "ar_JO-kareem-medium.onnx"
    for url, dst in [(VOICE_URL, model), (VOICE_URL + ".json", Path(str(model) + ".json"))]:
        if not dst.exists():
            print("downloading Piper voice ->", dst)
            subprocess.run(["curl", "-sL", "-o", str(dst), url], check=True)
    return model


# ---------- drawing ----------
from PIL import Image, ImageDraw, ImageFont

FONT_DIRS = ["/usr/share/fonts/truetype/noto", "/usr/share/fonts/truetype/dejavu"]
from functools import lru_cache
@lru_cache(maxsize=None)
def font(name, size):
    for d in FONT_DIRS:
        p = os.path.join(d, name)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default(size)

F_TITLE = lambda s=46: font("NotoSansArabic-Bold.ttf", s)
F_AR = lambda s=42: font("NotoSansArabic-Bold.ttf", s)
F_EN = lambda s=27: font("NotoSans-Bold.ttf", s)
F_MONO = lambda s=30: font("DejaVuSansMono-Bold.ttf", s)
F_SMALL = lambda s=24: font("NotoSansArabic-Bold.ttf", s)


def hexcol(c):
    return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


AR_RE = re.compile(r"[\u0600-\u06FF\u0750-\u077F]")

def tok_font(tok, size, latin="sans"):
    if AR_RE.search(tok):
        return F_AR(size)
    return F_MONO(size - 3) if latin == "mono" else F_EN(size)

def units(text):
    """Split into Arabic / non-Arabic runs (a token like الـH-bridge needs
    both fonts) plus explicit spaces."""
    return re.findall(r"[\u0600-\u06FF\u0750-\u077F]+|[^\s\u0600-\u06FF\u0750-\u077F]+|\s+", text)

def text_w(draw, text, size, latin="sans"):
    return sum(size * 0.32 if u.isspace()
               else draw.textlength(u, font=tok_font(u, size, latin))
               for u in units(text))

def wrap(draw, text, size, max_w, latin="sans"):
    """Word wrap measuring Arabic and Latin tokens in their own fonts
    (Noto Sans Arabic has no Latin glyphs, so mixed lines need both)."""
    words, lines, cur = text.split(), [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if text_w(draw, trial, size, latin) <= max_w or not cur:
            cur = trial
        else:
            lines.append(cur); cur = w
    if cur:
        lines.append(cur)
    return lines

def draw_centered(draw, lines, size, cx, y, fill, lh, latin="sans", stroke=True):
    for ln in lines:
        toks = ln.split()
        total = text_w(draw, ln, size, latin)
        rtl = bool(AR_RE.search(ln)) and (
            AR_RE.search(toks[0]) or
            len(AR_RE.findall(ln)) >= len(re.findall(r"[A-Za-z]", ln)))
        x = cx + total / 2 if rtl else cx - total / 2
        for u in units(ln):
            if u.isspace():
                x += (-size * 0.32) if rtl else (size * 0.32)
                continue
            fnt = tok_font(u, size, latin)
            w = draw.textlength(u, font=fnt)
            tx = x - w / 2 if rtl else x + w / 2
            draw.text((tx, y + (0 if AR_RE.search(u) else 4)), u, font=fnt,
                      fill=fill, anchor="ma",
                      stroke_width=2 if stroke else 0,
                      stroke_fill=(5, 8, 24))
            x += (-w) if rtl else w
        y += lh
    return y

def scene_lines(scene):
    """Short content lines for the middle card, from the scene params."""
    k, out = scene.get("k"), []
    def lab(x):
        if isinstance(x, list):
            return str(x[1] if len(x) > 1 else x[0])
        return "" if x is None else str(x)
    if k == "code":
        out = list(scene.get("lines", []))[:5]
        if scene.get("out"):
            out.append("▶ " + str(scene["out"]))
    elif k == "bars":
        out = ["%s  %s" % (b[0], b[3] if len(b) > 3 else "") for b in scene.get("bars", [])]
    elif k == "chain":
        out = [" ← ".join(str(n[1]) for n in scene.get("nodes", []))]
    elif k == "box":
        out = ["%s = %s" % (it[0], it[1]) for it in scene.get("items", [])]
    elif k == "cycle":
        out = ["  ".join(str(i) for i in scene.get("items", []))]
    elif k == "duel":
        out = [lab(scene.get("a")), lab(scene.get("b"))]
    elif k == "machine":
        out = [str(scene.get("name", "")), "%s → %s" % (scene.get("inl", ""), scene.get("outl", ""))]
    elif k == "orbit":
        out = [str(l[2]) for l in scene.get("labels", []) if len(l) > 2]
    elif k == "table":
        out = ["  ".join(str(c) for c in row) for row in scene.get("rows", [])][:3]
    elif k == "flow":
        out = ["%s → R → %s" % (scene.get("v", ""), scene.get("i", ""))]
    for key in ("tag", "sub", "mid", "val"):
        v = lab(scene.get(key))
        if v and v not in out:
            out.append(v)
    # drop emoji-only / symbol noise the fonts cannot render
    out = [re.sub(r"[^\w\s=<>+\-*/().,:;|→←▶#'\"–—·°Δ]+", "", s, flags=re.UNICODE).strip()
           for s in out]
    return [s for s in out if s][:5]


def base_frame(reel, beat_idx):
    """Static part of a frame: background, title, visual card. Caption added per frame."""
    accent, top, bot, lab_ar, lab_en = TRACKS.get(reel["track"], TRACKS["space"])
    acc = hexcol(accent)
    strip = Image.new("RGB", (1, H))
    strip.putdata([tuple(int(top[i] + (bot[i] - top[i]) * y / H) for i in range(3))
                   for y in range(H)])
    img = strip.resize((W, H))
    d = ImageDraw.Draw(img, "RGBA")
    seed = reel["i"] * 37 + 11
    for i in range(90):  # deterministic stars
        x = (seed * (i + 3) * 53) % W
        y = (seed * (i + 7) * 97) % H
        r = 1 + (i % 3 == 0)
        d.ellipse([x, y, x + r, y + r], fill=(255, 255, 255, 90 + (i * 29) % 130))
    # brand + track chip
    draw_centered(d, ["نجوم · Nujoom"], 26, W // 2, 44, (255, 255, 255), 34)
    chip = "%s · %s" % (lab_ar, lab_en)
    cw = text_w(d, chip, 24) + 44
    d.rounded_rectangle([(W - cw) / 2, 92, (W + cw) / 2, 138], 23,
                        fill=acc + (235,))
    draw_centered(d, [chip], 24, W // 2, 100, (8, 10, 30), 32, stroke=False)
    # title ar + en
    y = draw_centered(d, wrap(d, reel["title"]["ar"], 46, W - 110),
                      46, W // 2, 168, (255, 255, 255), 58)
    y = draw_centered(d, wrap(d, reel["title"]["en"], 27, W - 130),
                      27, W // 2, y + 8, (190, 210, 245), 36)
    # visual card: planet/robot disc + orbit ring (dot animated per frame)
    cy = 640
    d.ellipse([W // 2 - 235, cy - 150, W // 2 + 235, cy + 150],
              outline=acc + (140,), width=3)
    d.ellipse([W // 2 - 88, cy - 88, W // 2 + 88, cy + 88],
              fill=(38, 92, 200), outline=(8, 12, 34), width=5)
    d.ellipse([W // 2 - 60, cy - 52, W // 2 + 6, cy - 6], fill=(70, 200, 150))
    d.ellipse([W // 2 + 8, cy + 18, W // 2 + 62, cy + 58], fill=(70, 200, 150))
    for ex in (-26, 26):  # eyes, like the site scenes
        d.ellipse([W // 2 + ex - 13, cy - 16, W // 2 + ex + 13, cy + 12], fill=(255, 255, 255))
        d.ellipse([W // 2 + ex - 5, cy - 6, W // 2 + ex + 6, cy + 7], fill=(8, 12, 34))
    d.arc([W // 2 - 26, cy + 8, W // 2 + 26, cy + 44], 15, 165, fill=(8, 12, 34), width=5)
    # scene content lines under the disc
    lines = scene_lines(reel["scene"])
    ly = cy + 185
    for ln in lines:
        latin = "mono" if re.search(r"[A-Za-z0-9_=<>]", ln) else "sans"
        for part in wrap(d, ln, 29, W - 120, latin)[:2]:
            draw_centered(d, [part], 29, W // 2, ly, (225, 238, 255), 40, latin)
            ly += 40
    return img, acc


def caption_card(reel, beat_idx, acc):
    """Transparent card with the beat caption (ar large, en under)."""
    card = Image.new("RGBA", (W - 64, 300), (0, 0, 0, 0))
    d = ImageDraw.Draw(card)
    ar, en = reel["beats"][beat_idx][1], reel["beats"][beat_idx][0]
    ar_lines = wrap(d, ar, 42, W - 150)
    en_lines = wrap(d, en, 26, W - 150)
    h = 34 + len(ar_lines) * 56 + 10 + len(en_lines) * 35 + 26
    card = card.crop((0, 0, W - 64, h))
    d = ImageDraw.Draw(card)
    d.rounded_rectangle([2, 2, W - 66, h - 2], 26, fill=(6, 10, 30, 225),
                        outline=acc + (255,), width=3)
    y = draw_centered(d, ar_lines, 42, (W - 64) // 2, 26, (255, 255, 255), 56)
    draw_centered(d, en_lines, 26, (W - 64) // 2, y + 8, (175, 200, 240), 35)
    return card


# ---------- audio ----------
def synth_beats(voice, reel, tmp):
    """One wav per beat; returns [(path, duration_s)]."""
    from piper.config import SynthesisConfig
    out = []
    for j, b in enumerate(reel["beats"]):
        p = Path(tmp) / ("r%03d-b%d.wav" % (reel["i"], j))
        with wave.open(str(p), "wb") as wf:
            voice.synthesize_wav(say_text(b[1]), wf,
                                 syn_config=SynthesisConfig(length_scale=0.96))
        with wave.open(str(p)) as wf:
            dur = wf.getnframes() / wf.getframerate()
        out.append((p, dur))
    return out


def render_reel(voice, reel, tmp, keep_mp4=False):
    beats = synth_beats(voice, reel, tmp)
    title_dur, pad = 0.9, 0.5
    starts, t = [], title_dur
    for _, dur in beats:
        starts.append(round(t, 2))
        t += dur + pad
    total = t + 0.4
    bases = [base_frame(reel, j) for j in range(len(beats))]
    cards = [caption_card(reel, j, bases[j][1]) for j in range(len(beats))]
    # audio track: silence for the title card, beats at their starts
    sr = 22050
    audio = Path(tmp) / ("r%03d.wav" % reel["i"])
    frames = bytearray(int(total * sr) * 2)
    for (p, _), st in zip(beats, starts):
        with wave.open(str(p)) as wf:
            data = wf.readframes(wf.getnframes())
            assert wf.getframerate() == sr and wf.getnchannels() == 1
        off = int(st * sr) * 2
        frames[off:off + len(data)] = data
    with wave.open(str(audio), "wb") as wf:
        wf.setnchannels(1); wf.setsampwidth(2); wf.setframerate(sr)
        wf.writeframes(bytes(frames))
    out = OUT / ("reel-%03d.mp4" % (reel["i"] + 1))
    ff = subprocess.Popen(
        ["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
         "-s", "%dx%d" % (W, H), "-r", str(FPS), "-i", "-",
         "-i", str(audio), "-c:v", "libx264", "-preset", "veryfast",
         "-crf", "28", "-pix_fmt", "yuv420p", "-r", str(FPS),
         "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart",
         "-metadata", "title=%s" % reel["title"]["en"], str(out)],
        stdin=subprocess.PIPE)
    n = int(total * FPS)
    for f in range(n):
        now = f / FPS
        j = max([k for k, s in enumerate(starts) if now >= s], default=0)
        img, acc = bases[j]
        frame = img.copy()
        d = ImageDraw.Draw(frame, "RGBA")
        # orbiting satellite dot + pulse ring
        ang = now * 1.15 + reel["i"]
        ox, oy = W // 2 + 235 * math.cos(ang), 640 + 150 * math.sin(ang)
        d.ellipse([ox - 17, oy - 17, ox + 17, oy + 17], fill=acc, outline=(8, 12, 34), width=4)
        d.ellipse([ox - 5, oy - 5, ox + 5, oy + 5], fill=(255, 255, 255))
        pr = 100 + 14 * math.sin(now * 2.4)
        d.ellipse([W // 2 - pr, 640 - pr, W // 2 + pr, 640 + pr],
                  outline=(255, 255, 255, 46), width=3)
        # progress segments (3 beats)
        for k in range(3):
            x0 = 36 + k * ((W - 72) // 3)
            x1 = x0 + (W - 72) // 3 - 10
            d.rounded_rectangle([x0, 20, x1, 30], 5, fill=(255, 255, 255, 70))
            if now >= starts[k]:
                end = starts[k + 1] if k < 2 else total
                frac = min(1.0, (now - starts[k]) / max(0.1, end - starts[k]))
                d.rounded_rectangle([x0, 20, x0 + (x1 - x0) * frac, 30], 5, fill=acc)
        # caption slides up at each beat start
        card = cards[j]
        slide = max(0.0, 1.0 - (now - starts[j]) / 0.3) if now >= starts[j] else 1.0
        cy = H - card.height - 42 + int(46 * slide)
        frame.paste(card, (32, cy), card)
        ff.stdin.write(frame.tobytes())
    ff.stdin.close()
    if ff.wait():
        raise RuntimeError("ffmpeg failed for reel %d" % reel["i"])
    # base64 text delivery (see module docstring): the repo carries only
    # the .b64; the binary MP4 is removed unless --keep-mp4 was passed.
    raw = out.read_bytes()
    b64 = base64.encodebytes(raw)  # wrapped at 76 chars, trailing newline
    b64_path = OUT / (out.name + ".b64")
    b64_path.write_bytes(b64)
    if not keep_mp4:
        out.unlink()
    return {"i": reel["i"], "file": "reels-mp4/" + b64_path.name,
            "mp4": "reels-mp4/" + out.name,
            "title": reel["title"], "lesson": reel["lesson"],
            "track": reel["track"], "duration": round(total, 2),
            "beats": starts, "bytes": len(raw), "b64_bytes": len(b64)}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", type=int, nargs="*", help="reel indexes to export")
    ap.add_argument("--model", default=os.environ.get("PIPER_MODEL"))
    ap.add_argument("--jobs", type=int, default=3)
    ap.add_argument("--skip-existing", action="store_true",
                    help="skip reels whose .mp4.b64 already exists (keeps manifest)")
    ap.add_argument("--keep-mp4", action="store_true",
                    help="keep the binary .mp4 next to the .b64 (local use "
                         "only, e.g. zipping for social posting; do not push)")
    args = ap.parse_args()
    reels = load_reels()
    if args.only is not None:
        reels = [reels[i] for i in args.only]
    if args.skip_existing:
        reels = [r for r in reels
                 if not (OUT / ("reel-%03d.mp4.b64" % (r["i"] + 1))).exists()]
    OUT.mkdir(exist_ok=True)
    from piper import PiperVoice
    voice = PiperVoice.load(str(ensure_model(args.model)))
    # Piper synthesis is not thread-safe per voice; synth+render per reel in
    # threads still helps because ffmpeg encoding dominates.
    import threading
    lock = threading.Lock()
    class LockedVoice:
        def synthesize_wav(self, *a, **kw):
            with lock:
                return voice.synthesize_wav(*a, **kw)
    done = []
    with tempfile.TemporaryDirectory() as tmp:
        with ThreadPoolExecutor(max_workers=args.jobs) as ex:
            for meta in ex.map(lambda r: render_reel(LockedVoice(), r, tmp,
                                                     keep_mp4=args.keep_mp4), reels):
                done.append(meta)
                print("reel %3d  %5.1fs  %6.0f KB  %s" %
                      (meta["i"] + 1, meta["duration"], meta["bytes"] / 1024,
                       meta["title"]["en"]))
    # merge with any existing manifest so --only runs keep the full set
    man_path = OUT / "manifest.json"
    old = {}
    if man_path.exists():
        old = {m["i"]: m for m in json.loads(man_path.read_text())["reels"]}
    for m in done:
        old[m["i"]] = m
    all_meta = [old[k] for k in sorted(old)]
    for m in all_meta:  # normalise entries from pre-.b64 manifests
        if not m["file"].endswith(".b64"):
            m.setdefault("mp4", m["file"])
            m["file"] += ".b64"
    man_path.write_text(json.dumps(
        {"voice": "ar_JO-kareem-medium (Piper, offline)", "lang": "ar",
         "size": "720x1280",
         "encoding": "base64 text (.mp4.b64); reels.js decodes to a Blob "
                     "because the GitHub push is UTF-8 text only",
         "reels": all_meta}, ensure_ascii=False, indent=1))
    js = {str(m["i"]): {"f": m["file"], "d": m["duration"], "b": m["beats"]}
          for m in all_meta}
    (ROOT / "reels-mp4-manifest.js").write_text(
        '"use strict";\n/* Generated by scripts/export-reels.py - each reel as base64 text (.mp4.b64, Arabic narration, bilingual captions); reels.js decodes it to a Blob. */\n'
        "window.REELS_MP4=" + json.dumps(js) + ";\n")
    print("exported %d reel(s); manifest lists %d; MP4 total %.1f MB; "
          ".b64 total %.1f MB" %
          (len(done), len(all_meta), sum(m["bytes"] for m in all_meta) / 1e6,
           sum(m.get("b64_bytes", 0) for m in all_meta) / 1e6))


if __name__ == "__main__":
    main()
