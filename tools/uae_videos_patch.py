#!/usr/bin/env python3
# Idempotent: video panels, lesson ids and objectives for the "Space in the UAE" section (vid-u01..u08).
import json
def rd(f): return open(f,encoding='utf-8').read()
def wr(f,s): open(f,'w',encoding='utf-8').write(s)
SLUG=["the-hope-probe-emirates-mars-mission","the-rashid-rovers","mbrsc-and-its-satellites","the-uae-space-agency-and-the-national-sp","emirati-astronauts","the-space-economy-and-careers","beyond-mars-the-asteroid-belt-mission-an","the-emirates-and-the-moon"]
T=[("the Hope Probe","مسبار الأمل","Video: Hope","فيديو: الأمل"),
("the Rashid rovers","المستكشفان راشد","Video: Rashid","فيديو: راشد"),
("MBRSC satellites","أقمار مركز محمد بن راشد","Video: satellites","فيديو: الأقمار"),
("the Space Agency and Strategy 2031","وكالة الفضاء والاستراتيجية 2031","Video: strategy","فيديو: الاستراتيجية"),
("Emirati astronauts","رواد الفضاء الإماراتيون","Video: astronauts","فيديو: الرواد"),
("the space economy","اقتصاد الفضاء","Video: economy","فيديو: الاقتصاد"),
("the Asteroid Belt mission","مهمة حزام الكويكبات","Video: asteroids","فيديو: الكويكبات"),
("the Emirates and the Moon","الإمارات والقمر","Video: the Moon","فيديو: القمر")]
O=[
({"o":["Give the launch and Mars-orbit dates of the Hope Probe","Name the three instruments on Hope","Say what Hope found beyond Mars's atmosphere"],"q":"Which country number was the UAE to reach Mars?","a":"The fifth.","n":[1]},
 {"o":["أن تذكر تاريخي إطلاق الأمل ودخوله مدار المريخ","أن تسمّي الأجهزة الثلاثة في الأمل","أن تقول ما وجده الأمل غير غلاف المريخ الجوي"],"q":"ما ترتيب الإمارات بين الدول التي وصلت إلى المريخ؟","a":"الخامسة."}),
({"o":["Explain what happened to Rashid 1","Say where Rashid Rover 2 is planned to go","Name the instrument integrated in September 2026"],"q":"Why did Rashid 1 never drive?","a":"Its lander crashed during landing in April 2023.","n":[1]},
 {"o":["أن تشرح ما حدث لراشد 1","أن تقول إلى أين يُخطط أن يذهب راشد 2","أن تسمّي الجهاز الذي رُكّب في سبتمبر 2026"],"q":"لماذا لم يتحرك راشد 1 قط؟","a":"لأن مركبة الهبوط تحطمت أثناء الهبوط في أبريل 2023."}),
({"o":["Name the first satellite built entirely in the UAE","Say what MBZ-SAT is used for","Explain why student CubeSats matter"],"q":"Which satellite was the first built entirely in the UAE?","a":"KhalifaSat, launched on 29 October 2018.","n":[1]},
 {"o":["أن تسمّي أول قمر بُني بالكامل في الإمارات","أن تقول فيمَ يُستخدم MBZ-SAT","أن تشرح لماذا تهم أقمار الطلبة الصغيرة"],"q":"أي قمر كان أول قمر بُني بالكامل في الإمارات؟","a":"خليفة سات، الذي أُطلق في 29 أكتوبر 2018."}),
({"o":["Say when the UAE Space Agency was created","State two aims of the National Space Strategy 2031","Say when the Cabinet approved the strategy"],"q":"By how much does the strategy aim to raise the sector's economic value?","a":"By 60 percent.","n":[2]},
 {"o":["أن تقول متى أُنشئت وكالة الإمارات للفضاء","أن تذكر هدفين للاستراتيجية الوطنية للفضاء 2031","أن تقول متى اعتمد مجلس الوزراء الاستراتيجية"],"q":"بكم تهدف الاستراتيجية إلى رفع القيمة الاقتصادية للقطاع؟","a":"بنسبة 60 بالمئة."}),
({"o":["Name the first Emirati in space and the date","Describe Sultan AlNeyadi's mission","Name the second group of Emirati astronauts"],"q":"Who was the first Arab to walk in space?","a":"Sultan AlNeyadi, for 7 hours and 1 minute.","n":[2]},
 {"o":["أن تسمّي أول إماراتي في الفضاء والتاريخ","أن تصف مهمة سلطان النيادي","أن تسمّي الدفعة الثانية من الرواد الإماراتيين"],"q":"من أول عربي مشى في الفضاء؟","a":"سلطان النيادي، لمدة 7 ساعات ودقيقة واحدة."}),
({"o":["Give two numbers that show the sector is growing","Say where commercial spending comes from","Explain why a student can build a space career at home"],"q":"What share of space spending came from the commercial sector?","a":"48 percent.","n":[1]},
 {"o":["أن تذكر رقمين يدلان على نمو القطاع","أن تقول من أين يأتي الإنفاق التجاري","أن تشرح لماذا يستطيع الطالب بناء مسار فضائي في بلده"],"q":"ما حصة القطاع التجاري من إنفاق الفضاء؟","a":"48 بالمئة."}),
({"o":["Say how many asteroids the MBR Explorer will study","Give the planned launch period and rocket","Name one other Arab space milestone of 2026"],"q":"How many asteroids will the MBR Explorer study?","a":"Seven.","n":[1]},
 {"o":["أن تقول كم كويكبًا سيدرس MBR Explorer","أن تذكر فترة الإطلاق المخططة والصاروخ","أن تسمّي إنجازًا فضائيًا عربيًا آخر في 2026"],"q":"كم كويكبًا سيدرس MBR Explorer؟","a":"سبعة."}),
({"o":["Describe the 2024 airlock agreement","Say what NASA announced on 24 March 2026","Say what MBRSC said it would continue"],"q":"What did NASA pause in March 2026?","a":"Gateway as a standalone station.","n":[2]},
 {"o":["أن تصف اتفاق حجرة العبور لعام 2024","أن تقول ما أعلنته ناسا يوم 24 مارس 2026","أن تقول ما قال المركز إنه سيواصله"],"q":"ماذا أوقفت ناسا في مارس 2026؟","a":"غيتواي بوصفها محطة مستقلة."}),
]
# videos.js
s=rd("videos.js")
if 'id:"vid-u01"' not in s:
    ent=""
    for i,(te,ta,se,sa) in enumerate(T,1):
        ent+=(' {id:"vid-u0%d",area:"uae",before:"uaeRoot",sub:"subVidU0%d",land:1,\n  src:{en:"media/u0%d-msa-en.mp4",ar:"media/u0%d-msa-ar.mp4"},\n  poster:{en:"media/u0%d-msa-en.jpg",ar:"media/u0%d-msa-ar.jpg"},\n  title:{en:"Watch: %s",ar:"شاهد: %s"},\n  hint:{en:"A short narrated lesson with Najm.",ar:"درس قصير بالشرح الصوتي مع نجم."}},\n'%(i,i,i,i,i,i,te,ta))
    mark=' {id:"orbvideo"'
    assert mark in s
    s=s.replace(mark,ent+mark,1)
    wr("videos.js",s)
s=rd("videos.js")
if '"vid-u01":' not in s:
    les=",\n"+",".join('"vid-u0%d":"%s"'%(i+1,SLUG[i]) for i in range(8))
    k=s.index('"vid-e08":"designing-a-mission"')+len('"vid-e08":"designing-a-mission"')
    s=s[:k]+les+s[k:]
    strs="".join(' STR.en.subVidU0%d="%s";STR.ar.subVidU0%d="%s";\n'%(i+1,T[i][2],i+1,T[i][3]) for i in range(8))
    m=' STR.en.subVidLeo='
    s=s.replace(m,strs+m,1)
    wr("videos.js",s)
# lobj.js
s=rd("lobj.js")
if '"vid-u01"' not in s:
    body=""
    for i,(e,a) in enumerate(O,1):
        ee=dict(e);ar=dict(a)
        body+='"vid-u0%d":{"en": %s, "ar": %s},\n'%(i,json.dumps(ee,ensure_ascii=False),json.dumps(ar,ensure_ascii=False))
    j=s.rindex('};')
    s=s[:j].rstrip()
    if not s.endswith(','): s+=','
    s+='\n'+body.rstrip(',\n')+'\n};\n'
    wr("lobj.js",s)
print("videos patched")
