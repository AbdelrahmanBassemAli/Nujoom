#!/usr/bin/env python3
"""Generate light-theme overrides for the Nujoom Mission Lab CSS.

Walks every stylesheet rule (keeping @media context), substitutes mapped hex
colors, and emits the changed rules under html[data-theme="light"].
Keyframes and font-face are skipped. Hand rules live in theme.css itself;
this script writes theme-auto.css.
"""
import re, sys, os, colorsys

FILES = ["lab.css","hub.css","polish.css","najm.css","glow.css","reels.css",
         "studio.css","fun.css","worlds.css","reels4.css","launch.css"]

# base 6-hex (lowercase, no alpha) -> light replacement
MAP = {
 "050b1b":"eef2fb",  # page navy
 "0b1230":"ffffff",  # card dark
 "0a1230":"ffffff",
 "071026":"f6f9ff",  # input / stage bg
 "06102a":"f6f9ff",
 "0d1838":"ecf1ff",
 "060b1c":"f6f9ff",
 "0b153a":"ffffff",  # glass (alpha kept)
 "1b1458":"dbe4ff",  # gradient end
 "0d2a3f":"d8e7f7",  # gradient start
 "12245c":"d3e0ff",  # body radial top
 "1b2f7a":"c7d8ff",  # hero radial (alpha kept)
 "2a3d78":"c4d2f2",
 "0a0f2c":"eef2fb",  # launch --nj-mid
 "1d5fa8":"1d5fa8",  # keep (colored gradient button)
 "f0f4ff":"16213c",  # ink
 "f4f8ff":"16213c",
 "eaf3ff":"1b2a4a",
 "cfe6ff":"33507a",
 "cdd6ee":"33507a",
 "a0aec5":"4d5d85",  # muted
 "9fb0d8":"4d5d85",
 "56e4ff":"0888b8",  # cyan accent (alpha kept)
 "ac8bff":"6f4fe0",  # violet (alpha kept)
 "ffd479":"9a6b10",  # gold (alpha kept)
 "ffd36b":"9a6b10",
 "ffb54d":"9a6b10",
 "ffb454":"9a6b10",
 "ffd43b":"8a5f0d",
 "5ef0b8":"0c8f60",  # aurora (alpha kept)
 "ffffff":"16213c",  # only matches 8-digit alpha forms via regex below
 "081130":"e9eefb",  # header areas band
 "0f3a52":"d8e7f7",  # quick-button gradient
 "2a1d78":"dbe4ff",
 "0f1c4a":"f2f5ff",  # --g-card gradient
 "0a1236":"ffffff",
 "120f3a":"f2f0ff",
 "dbe4ff":"2a3a5c",  # lesson body text
 "cfe0ff":"2a3a5c",
 "d4defa":"2a3a5c",
 "fff1c9":"9a6b10",  # gold gradient text
}

KEEP = {"ffffff","000000","1d5fa8","06102a","04121f"}  # pure white (media overlays), pure black (shadows), colored accents, text-on-accent-gradient darks

def fallback(h):
    """Rule for unmapped colors: dark desaturated surfaces -> light tint; accents stay."""
    if h in KEEP:
        return None
    r, g, b = (int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
    hh, l, s = colorsys.rgb_to_hls(r, g, b)
    if l < 0.33:
        nl = 0.965 - l * 0.10
        ns = min(s, 0.45) * 0.5
        r2, g2, b2 = colorsys.hls_to_rgb(hh, nl, ns)
        return "".join(f"{round(c*255):02x}" for c in (r2, g2, b2))
    if l > 0.92 and s < 0.35:
        return "1b2a4a"  # near-white text -> ink
    return None

HEX = re.compile(r"#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b")

def sub_color(m):
    h = m.group(1).lower()
    if len(h) == 8:
        base, alpha = h[:6], h[6:]
        to = MAP.get(base) or fallback(base)
        if to and to != base:
            return "#" + to + alpha
        return m.group(0)
    if len(h) == 6:
        to = MAP.get(h) or fallback(h)
        if to and to != h:
            return "#" + to
        return m.group(0)
    if h == "123":
        return "#d8e7f7"
    return m.group(0)

RULE = re.compile(r"([^{}]+)\{([^{}]*)\}")

def process(css, out):
    # strip comments
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    i = 0
    stack = []  # at-rule contexts
    def walk(s, ctx):
        n = len(s)
        pos = 0
        while True:
            m = re.search(r"[^{}]+[{}]", s[pos:])
            if not m:
                break
            head = m.group(0)
            pre, brace = head[:-1].strip(), head[-1]
            start = pos + m.end()
            if brace == "{":
                # find matching close
                depth = 1
                j = start
                while j < n and depth:
                    if s[j] == "{":
                        depth += 1
                    elif s[j] == "}":
                        depth -= 1
                    j += 1
                body = s[start:j-1]
                low = pre.lower()
                if low.startswith("@media"):
                    walk(body, ctx + [pre])
                elif low.startswith("@keyframes") or low.startswith("@-webkit-keyframes") or low.startswith("@font-face") or low.startswith("@supports"):
                    pass
                elif low.startswith("@"):
                    walk(body, ctx)  # unknown wrapper: treat transparently
                else:
                    newbody = HEX.sub(sub_color, body)
                    if newbody != body:
                        sels = [x.strip() for x in pre.split(",") if x.strip()]
                        wrapped = []
                        for sel in sels:
                            if sel.lower().startswith(("html", "body", ":root")):
                                # html[data-theme=light] :root is invalid; rewrite
                                sel2 = re.sub(r"^(:root|html)", 'html[data-theme="light"]', sel, flags=re.I)
                                if not sel2.lower().startswith('html[data-theme="light"]'):
                                    sel2 = 'html[data-theme="light"] ' + sel
                                wrapped.append(sel2)
                            else:
                                wrapped.append('html[data-theme="light"] ' + sel)
                        rule = ",".join(wrapped) + "{" + newbody + "}"
                        if ctx:
                            out.append("@media " + " and ".join(c[6:].strip() for c in ctx) + "{" + rule + "}")
                        else:
                            out.append(rule)
                pos = j
            else:
                pos = start
    walk(css, [])

def main():
    out = ["/* AUTO-GENERATED by gen_theme.py: light-theme overrides. Do not hand-edit. */"]
    for f in FILES:
        if not os.path.exists(f):
            continue
        with open(f, encoding="utf-8") as fh:
            process(fh.read(), out)
    with open("theme-auto.css", "w", encoding="utf-8") as fh:
        fh.write("\n".join(out) + "\n")
    print(f"rules emitted: {len(out)-1}")

if __name__ == "__main__":
    main()
