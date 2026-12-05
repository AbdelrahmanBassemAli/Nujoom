#!/usr/bin/env python3
"""Generate the selectable Nebula, Ocean and Desert themes from the Mars generator + Mars hand tuning.
For each theme it re-runs the gen_mars.py recolor with a different palette (writes <name>-auto.css)
and re-keys mars.css to the new palette (writes <name>.css). Run from the repo root: python3 gen_themes.py"""
import re
MARS_GEN=open("gen_mars.py",encoding="utf-8").read()
MARS_CSS=open("mars.css",encoding="utf-8").read()
# role colours in mars.css / gen_mars.py -> per-theme values
KEYS=["navy","base","dark","g1","g2","g3","g4","mid","acc","accl","accd","ink","cream","card","cream2","mu","mu2","gdk","cy","glow","shadow","glass"]
MARS=dict(navy="662b1a",base="7a3420",dark="4a1d11",g1="b4562f",g2="8a3b22",g3="5e2717",g4="7d3720",mid="c8663f",acc="f2b134",accl="f7cc6b",accd="e0a800",
 ink="3a1a10",cream="f6ead4",card="fbf3e2",cream2="f0d6c0",mu="7a5445",mu2="6b4636",gdk="8a5a00",cy="a24a2c",glow="e0804f",shadow="1e0905",glass="faf0dc")
T={
 "nebula":dict(name="nebula",hue=268,sat=0.58,lt=268,rot=55,sa=1.15,
  navy="3d2080",base="44267f",dark="2a1457",g1="7a4fd0",g2="5a34a8",g3="2f1860",g4="4f2d94",mid="8f68d8",acc="ff8fc0",accl="ffc2de",accd="d6307f",
  ink="26143f",cream="f3edfb",card="faf7ff",cream2="d9ccf0",mu="6a5890",mu2="5a4880",gdk="9c1f62",cy="6a3fb0",glow="9a74e6",shadow="0e0620",glass="f6f1fd"),
 "ocean":dict(name="ocean",hue=197,sat=0.62,lt=190,rot=-18,sa=1.1,
  navy="0b4a63",base="0e5a75",dark="07384d",g1="1a8fb0",g2="0f6a88",g3="08435a",g4="0d6480",mid="2aa3c0",acc="ff8a5c",accl="ffc1a6",accd="d4521f",
  ink="0c2f3c",cream="eaf6f6",card="f4fcfc",cream2="c9e6ea",mu="4b7280",mu2="3f6270",gdk="a8431a",cy="0f7f9c",glow="3bbbd6",shadow="031820",glass="eef9f9"),
 "desert":dict(name="desert",hue=40,sat=0.42,lt=40,rot=190,sa=0.75,
  navy="5e4824",base="6e5530",dark="44331a",g1="a8834a",g2="84652f",g3="523c1d",g4="6b522b",mid="b8934f",acc="f0b429",accl="f7d27a",accd="b07a00",
  ink="35260f",cream="f7ecd2",card="fdf6e4",cream2="ead9b4",mu="7a6540",mu2="66532f",gdk="8a5a00",cy="9a6f2a",glow="d9b36a",shadow="1a1005",glass="faf1da"),
}
def rekey(text,p):
    # replace by unique placeholder first so palettes never chain
    for i,k in enumerate(KEYS): text=re.sub(MARS[k],"@@%d@@"%i,text,flags=re.I)
    for i,k in enumerate(KEYS): text=text.replace("@@%d@@"%i,p[k])
    return text
for n,p in T.items():
    g=MARS_GEN
    g=g.replace('html[data-theme="mars"]','html[data-theme="%s"]'%n).replace("mars-auto.css",n+"-auto.css").replace("gen_mars.py","gen_themes.py")
    g=g.replace("hls(14,","hls(%d,"%p["hue"]).replace("0.58)","%s)"%p["sat"]).replace("0.6)","%s)"%min(0.8,p["sat"]+0.02))
    g=re.sub(r"hls\(38,l,0\.5\)","hls(%d,l,0.5)"%p["lt"],g); g=g.replace("hls(24,l,0.4)","hls(%d,l,0.4)"%p["lt"]).replace("hls(22,l,0.25)","hls(%d,l,0.25)"%p["lt"])
    g=g.replace('"f4c9a8"','"%s"'%p["accl"]).replace('"e6cdb8"','"%s"'%p["cream2"])
    for old,k in (("f2b134","acc"),("f6ead4","cream"),("fbf3e2","card")): g=g.replace('"%s"'%old,'"%s"'%p[k])
    g=g.replace("\"f2b134\"","\"%s\""%p["acc"])
    open("/tmp/_g_%s.py"%n,"w",encoding="utf-8").write(g)
    exec(compile(g,"gen_"+n,"exec"),{"__name__":"x"})
    c=MARS_CSS.replace('data-theme="mars"','data-theme="%s"'%n)
    c=rekey(c,p)
    c=c.replace("hue-rotate(168deg) saturate(1.1)","hue-rotate(%ddeg) saturate(%s)"%(p["rot"],p["sa"]))
    c=c.replace("Mars theme","%s theme"%n.capitalize()).replace("emerald","%s"%n) if False else c.replace("/* Mars theme","/* %s theme (re-keyed from mars.css by gen_themes.py)"%n.capitalize())
    c+='html[data-theme="%s"] .foot,html[data-theme="%s"] .foot .linkish{color:#%s;opacity:1}\n'%(n,n,p["cream2"])
    open(n+".css","w",encoding="utf-8").write(c)
    print(n,"ok")
