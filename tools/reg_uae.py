#!/usr/bin/env python3
# Idempotent registration of the "uae" area (Space in the UAE). Safe to re-run after a rebase.
import re,sys
def rd(f): return open(f,encoding='utf-8').read()
def wr(f,s): open(f,'w',encoding='utf-8').write(s)
def sub1(f,old,new,must=True):
    s=rd(f)
    if new in s: return
    if old not in s:
        if must: sys.exit("MISSING in %s: %s"%(f,old[:80]))
        return
    wr(f,s.replace(old,new,1))
def sub_all(f,old,new):
    s=rd(f)
    if old in s: wr(f,s.replace(old,new))
# plain area lists: add "uae" after "speng" inside the ordered area arrays
for f in ["cert.js","fun.js","levels.js","class.js"]:
    s=rd(f); s2=re.sub(r'("astro","speng")(?!,"uae")',r'\1,"uae"',s); wr(f,s2)
s=rd("common.js"); wr("common.js",re.sub(r'"speng"(,"books")',r'"speng","uae"\1',s))
# class.js short code + icon + resolveRef regex
s=rd("class.js")
if 'uae:"u"' not in s:
    s=s.replace('speng:"g"}','speng:"g",uae:"u"}',1).replace('g:"speng"}','g:"speng",u:"uae"}',1).replace('speng:"🚀"}','speng:"🚀",uae:"🌙"}',1)
    s=s.replace('[rsacvetg]','[rsacvetgu]')
    wr("class.js",s)
# gates.js
s=rd("gates.js")
if '"uae"' not in s.split("const SAT=")[0]:
    s=s.replace('["speng","#ff6e4a"]]','["speng","#ff6e4a"],["uae","#ff5a5f"]]',1)
if 'uae:["Emirates' not in s:
    s=s.replace('speng:["Rocket Lab","معمل الصواريخ"]}','speng:["Rocket Lab","معمل الصواريخ"],uae:["Emirates Space Lab","معمل الفضاء الإماراتي"]}',1)
    s=s.replace('speng:["Space Engineering Lab","معمل هندسة الفضاء"]}','speng:["Space Engineering Lab","معمل هندسة الفضاء"],uae:["Space in the UAE","الفضاء في الإمارات"]}',1)
    s=s.replace("then try the rocket equation.\"]","then try the rocket equation.\"],uae:[\"ابدأ بالخط الزمني ثم جرّب زمن وصول الإشارة.\",\"Start with the timeline, then try the signal delay.\"]",1)
if "\nuae:'" not in s:
    art="uae:'<defs><linearGradient id=\"gID\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffd0d0\"/><stop offset=\"1\" stop-color=\"#c0313a\"/></linearGradient></defs><circle cx=\"22\" cy=\"26\" r=\"14\" fill=\"url(#gID)\" fill-opacity=\".5\" stroke=\"#ffd9d9\" stroke-width=\"2\"/><path d=\"M10 26h24M22 12v28\" stroke=\"#ffe9e9\" stroke-width=\"1.6\" opacity=\".7\"/><rect x=\"30\" y=\"8\" width=\"10\" height=\"6\" rx=\"1.5\" fill=\"#fff\"/><path d=\"M32 14l-3 6M38 14l3 6\" stroke=\"#ffd9d9\" stroke-width=\"1.5\"/><circle cx=\"35\" cy=\"11\" r=\"1.4\" fill=\"#c0313a\"/>',\n"
    j=s.index('};\nlet _artN=0;'); s=s[:j]+',\n'+art.rstrip(',\n')+s[j:]
s=s.replace('["rsense","astro","speng"]):','["rsense","astro","speng","uae"]):') if False else s
s=re.sub(r'concat\(kid\?\[\]:\["rsense","astro","speng"\]\)',r'concat(kid?[]:["rsense","astro","speng","uae"])',s)
s=s.replace('speng:"#ff6e4a"};let tot','speng:"#ff6e4a",uae:"#ff5a5f"};let tot',1) if 'uae:"#ff5a5f"};let tot' not in s else s
s=s.replace('["speng","sat",62,88]]','["speng","sat",62,88],["uae","planet",34,90]]',1) if '["uae","planet"' not in s else s
wr("gates.js",s)
# labs.js
s=rd("labs.js")
s=s.replace('speng:"#ff6e4a"}','speng:"#ff6e4a",uae:"#ff5a5f"}',1) if 'uae:"#ff5a5f"' not in s else s
s=re.sub(r'\["rsense","astro","speng"\]',r'["rsense","astro","speng","uae"]',s) if '"speng","uae"' not in s else s
wr("labs.js",s)
# hub.js
s=rd("hub.js")
s=s.replace('"astro","speng","books"]','"astro","speng","uae","books"]',1) if '"speng","uae","books"' not in s else s
if ' uae:\'' not in s:
    s=s.replace(" ai:'<circle cx=\"5\" cy=\"6\"", " uae:'<path d=\"M12 3a9 9 0 1 0 9 9 7 7 0 0 1-9-9z\"/><path d=\"M17 3l.7 1.6L19.4 5l-1.7.7L17 7.4l-.7-1.7L14.6 5l1.7-.4z\"/>',\n ai:'<circle cx=\"5\" cy=\"6\"",1)
if 'const UAE_IMG=' not in s:
    img='const UAE_IMG=`<svg viewBox="0 0 320 180" aria-hidden="true"><defs><linearGradient id="uag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050818"/><stop offset="1" stop-color="#2a0e1a"/></linearGradient></defs><rect width="320" height="180" fill="url(#uag)"/><circle cx="50" cy="28" r="1.4" fill="#fff" opacity=".8"/><circle cx="120" cy="18" r="1" fill="#fff" opacity=".6"/><circle cx="280" cy="30" r="1.3" fill="#fff" opacity=".8"/><circle cx="30" cy="80" r="1" fill="#fff" opacity=".5"/><circle cx="170" cy="40" r="1.2" fill="#fff" opacity=".6"/><path d="M0 150 Q 80 130 160 148 T 320 140 V180 H0Z" fill="#c9884a"/><path d="M0 162 Q 90 146 170 160 T 320 154 V180 H0Z" fill="#a8682f"/><circle cx="235" cy="70" r="30" fill="#c0522f"/><circle cx="224" cy="62" r="6" fill="#9a3f22"/><circle cx="246" cy="84" r="4" fill="#9a3f22"/><ellipse cx="235" cy="70" rx="58" ry="14" fill="none" stroke="#ffd479" stroke-width="1.4" stroke-dasharray="4 4" transform="rotate(-18 235 70)"/><g transform="translate(180 50) rotate(-18)"><rect x="-9" y="-5" width="18" height="10" rx="2" fill="#f0f4ff"/><rect x="-22" y="-3" width="11" height="6" fill="#56e4ff"/><rect x="11" y="-3" width="11" height="6" fill="#56e4ff"/><circle cx="0" cy="0" r="2.2" fill="#ff5a5f"/></g><g transform="translate(70 120)"><path d="M0 0 L8 -22 L16 0Z" fill="#ffd9d9"/><rect x="-2" y="0" width="20" height="26" fill="#fff" opacity=".9"/><rect x="-2" y="0" width="20" height="26" fill="none" stroke="#ff5a5f" stroke-width="1.5"/></g></svg>`;\n'
    s=s.replace("const ASTRO_IMG=",img+"const ASTRO_IMG=",1)
s=s.replace('"astro","speng"].map(a=>{','"astro","speng","uae"].map(a=>{',1) if '"speng","uae"].map' not in s else s
s=s.replace('a==="speng"?SPENG_IMG:NEURAL','a==="speng"?SPENG_IMG:a==="uae"?UAE_IMG:NEURAL',1) if 'UAE_IMG:NEURAL' not in s else s
if ' uae:[["#uaLab"' not in s:
    s=s.replace(' speng:[["#seLab","subSim"]',' uae:[["#uaLab","subSim"],["#uaLessons","subLessons",1],["#quiz-uae","subQuiz"]],\n speng:[["#seLab","subSim"]',1)
s=s.replace('["speng","areaSpeng"],["books"','["speng","areaSpeng"],["uae","areaUae"],["books"',1) if '["uae","areaUae"]' not in s else s
wr("hub.js",s)
# index.src.html
s=rd("index.src.html")
if 'data-area="uae"' not in s:
    s=s.replace('    <button type="button" role="tab" data-area="books">','    <button type="button" role="tab" data-area="uae"><i aria-hidden="true">🌙</i><span data-i18n="areaUae">Space in the UAE</span></button>\n    <button type="button" role="tab" data-area="books">',1)
if 'id="area-uae"' not in s:
    s=s.replace('  <div class="area" id="area-books">','  <div class="area" id="area-uae"><div id="uaeRoot"></div></div>\n  <div class="area" id="area-books">',1)
if 'src="uae.js' not in s:
    s=re.sub(r'(<script src="speng\.js\?v=\d+" defer></script>)',r'\1<script src="uae.js?v=1" defer></script>',s,1)
if 'uae.css' not in s:
    s=re.sub(r'(<link[^>]*perf\.css[^>]*>)',r'\1\n<link rel="stylesheet" href="uae.css?v=1">',s,1)
wr("index.src.html",s)
s=rd("cert.js")
for k,v in [("rsense","Remote Sensing"),("astro","Astronomy"),("speng","Space Engineering"),("uae","Space in the UAE")]:
    if re.search(r'\b'+k+r':\{en:',s) is None:
        s=s.replace('rover:{en:"Planetary Rovers",lessons:0}','rover:{en:"Planetary Rovers",lessons:0},\n  '+k+':{en:"'+v+'",lessons:0}',1) if k=="rsense" else s.replace('\n};\n\nfunction pdfEsc',',\n  '+k+':{en:"'+v+'",lessons:0}\n};\n\nfunction pdfEsc',1)
wr("cert.js",s)
print("registered")
