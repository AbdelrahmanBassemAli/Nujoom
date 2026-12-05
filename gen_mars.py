#!/usr/bin/env python3
"""Generate the selectable Mars theme (terracotta / cream / gold, 60-30-10).

Walks every stylesheet in load order (keeping @media context) and re-emits each
colored rule under html[data-theme="mars"] with the palette remapped:
dark navy surfaces -> deep emerald, light surfaces -> cream / pale mint,
blue and violet accents -> emerald (dark) or canary (bright).
Rules that already belong to the light theme are re-emitted after the base
rules so they keep their precedence. Hand tuning lives in emerald.css.
Run from the repo root: python3 gen_mars.py   (writes mars-auto.css)
"""
import re, colorsys

FILES = ["lab.css","hub.css","polish.css","najm.css","glow.css","reels.css","studio.css","fun.css",
 "worlds.css","reels4.css","reels5.css","launch.css","theme-auto.css","theme.css","cert.css","class.css",
 "perf.css","kids.css","station.css","profile.css","learn.css","flash.css","labs.css","gates.css",
 "opening.css","mission.css","touch.css"]
SEL = 'html[data-theme="mars"]'
TEXT_PROPS = {"color","fill","stroke","caret-color","-webkit-text-fill-color","text-decoration-color","--ink","--muted"}

def hx(r,g,b): return "%02x%02x%02x"%tuple(max(0,min(255,round(c*255))) for c in (r,g,b))
def hls(h,l,s): return hx(*colorsys.hls_to_rgb(h/360.0,l,s))

def conv(h6, prop):
    r,g,b=(int(h6[i:i+2],16)/255 for i in (0,2,4))
    hh,l,s=colorsys.rgb_to_hls(r,g,b); hue=hh*360
    text = prop in TEXT_PROPS
    if h6=="ffffff":
        return "ffffff" if text else "fbf3e2"
    if h6=="000000": return h6
    if 120<=hue<175 and s>0.3 and l<0.8:
        if text: return "f2b134" if l>=0.5 else hls(14,l*0.8,0.55)
        if l<0.33: return hls(14,min(0.30,0.045+l*1.15),0.58)
        if l<0.5: return hls(14,l*0.8,0.6)
        return "f2b134"
    bluish = 175<=hue<=285 and s>0.12
    if not bluish:
        # near-neutral very light surfaces -> cream
        if not text and s<0.12 and l>0.93: return "fbf3e2"
        return h6
    cyanish = hue<225
    if text:
        if l>=0.8: return "f6ead4"
        if l>=0.55:
            if s>0.5: return "f2b134" if cyanish else "f4c9a8"
            return "e6cdb8"
        return hls(14,l*0.8,0.55)
    if l<0.33: return hls(14,min(0.30,0.045+l*1.15),0.58)
    if l<0.6: return hls(14,l*0.78,0.6)
    if l>=0.97: return "fbf3e2"
    if l>=0.93: return hls(38,l,0.5)
    if l>=0.8: return hls(24,l,0.4)
    if s>0.5: return "f2b134" if cyanish else "f4c9a8"
    return hls(22,l,0.25)

HEX=re.compile(r"#([0-9a-fA-F]{8}|[0-9a-fA-F]{6})\b")
RGBA=re.compile(r"rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)")
def conv_value(prop, val):
    def fh(m):
        h=m.group(1).lower(); base=h[:6]; a=h[6:]
        return "#"+conv(base,prop)+a
    def fr(m):
        r,g,b=int(m.group(1)),int(m.group(2)),int(m.group(3))
        n=conv("%02x%02x%02x"%(r,g,b),prop)
        a=m.group(4)
        return "rgba(%d,%d,%d,%s)"%(int(n[0:2],16),int(n[2:4],16),int(n[4:6],16),a) if a else "rgb(%d,%d,%d)"%(int(n[0:2],16),int(n[2:4],16),int(n[4:6],16))
    return RGBA.sub(fr,HEX.sub(fh,val))

DECL=re.compile(r"(?:^|;)\s*([-\w]+)\s*:\s*([^;]+)")
def conv_body(body):
    out=[]; changed=False
    for m in DECL.finditer(body):
        p,v=m.group(1),m.group(2).strip()
        if "url(" in v and "data:" in v: continue
        nv=conv_value(p.lower(),v)
        if nv!=v: changed=True; out.append(f"{p}:{nv}")
    if changed and re.search(r"background-clip\s*:\s*text",body):
        for m in DECL.finditer(body):
            p=m.group(1).lower()
            if p in ("background-clip","-webkit-background-clip","-webkit-text-fill-color","color") and not any(o.lower().startswith(p+":") for o in out):
                out.append(f"{m.group(1)}:{m.group(2).strip()}")
    return ";".join(out) if changed else None

LIGHT=re.compile(r'html\[data-theme=["\']?light["\']?\]',re.I)
def retarget(sel):
    if LIGHT.search(sel): return LIGHT.sub(SEL,sel), True
    if re.match(r"^(:root|html|body)\b",sel,re.I):
        s=re.sub(r"^(:root|html)",SEL,sel,flags=re.I)
        return (s if s.startswith(SEL) else SEL+" "+sel), False
    return SEL+" "+sel, False

def walk(s, ctx, base, light):
    n=len(s); pos=0
    while True:
        m=re.search(r"[^{}]+[{}]",s[pos:])
        if not m: break
        pre,brace=m.group(0)[:-1].strip(),m.group(0)[-1]
        start=pos+m.end()
        if brace=="{":
            depth=1; j=start
            while j<n and depth:
                if s[j]=="{": depth+=1
                elif s[j]=="}": depth-=1
                j+=1
            body=s[start:j-1]; low=pre.lower()
            if low.startswith("@media") or (low.startswith("@") and not low.startswith(("@keyframes","@-webkit-keyframes","@font-face","@supports","@property"))):
                walk(body,ctx+[pre],base,light)
            elif low.startswith("@"): pass
            else:
                nb=conv_body(body)
                if nb:
                    sels=[x.strip() for x in pre.split(",") if x.strip()]
                    # skip rules written for the dark theme explicitly
                    sels=[x for x in sels if "data-theme=\"dark\"" not in x and "data-theme=dark" not in x]
                    if sels:
                        isl=False; outs=[]
                        for x in sels:
                            t,l=retarget(x); outs.append(t); isl=isl or l
                        rule=",".join(outs)+"{"+nb+"}"
                        if ctx: rule="@media "+" and ".join(c[6:].strip() for c in ctx if c.lower().startswith("@media"))+"{"+rule+"}" if any(c.lower().startswith("@media") for c in ctx) else rule
                        (light if isl else base).append(rule)
            pos=j
        else: pos=start

base=[]; light=[]
for f in FILES:
    css=open(f,encoding="utf-8").read()
    css=re.sub(r"/\*.*?\*/","",css,flags=re.S)
    walk(css,[],base,light)
open("mars-auto.css","w",encoding="utf-8").write("/* AUTO-GENERATED by gen_mars.py: Mars theme overrides. Do not hand-edit; tune mars.css. */\n"+"\n".join(base+light)+"\n")
print("base",len(base),"light",len(light))
