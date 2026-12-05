#!/usr/bin/env python3
# Builds data.json (scenes + captions timed to the narration WAVs). usage: build_data.py WAVDIR
import json,re,subprocess,glob,sys,os
WAV=sys.argv[1] if len(sys.argv)>1 else "/downloads"
SC="/home/sandbox/nj/scripts/uae"
def E(en,ar): return {"en":en,"ar":ar}
S={ # scenes: f = start fraction of the audio
"u01":("The Hope Probe","مسبار الأمل",[
 (0,"title",E("The Hope Probe","مسبار الأمل"),{"kick":E("EMIRATES MARS MISSION","مشروع الإمارات لاستكشاف المريخ")}),
 (.13,"stat",E("20 JUL 2020","20 يوليو 2020"),{"kick":E("LAUNCH","الإطلاق"),"c":E("From Tanegashima, Japan","من تانيغاشيما، اليابان")}),
 (.28,"orbit",None,{"kick":E("MARS ORBIT · 9 FEB 2021","مدار المريخ · 9 فبراير 2021"),"c":E("The 5th country to reach Mars","خامس دولة تصل إلى المريخ")}),
 (.46,"chips",None,{"kick":E("THREE INSTRUMENTS","ثلاثة أجهزة"),"items":[[E("EXI","EXI"),E("images","الصور")],[E("EMIRS","EMIRS"),E("infrared","تحت الحمراء")],[E("EMUS","EMUS"),E("ultraviolet","فوق البنفسجية")]]}),
 (.72,"stat",E("10 TB","10 تيرابايت"),{"kick":E("DATA SHARED","بيانات مفتوحة"),"c":E("in 16 public releases","في 16 إصدارًا مفتوحًا")}),
 (.88,"stat",E("TO 2028","حتى 2028"),{"kick":E("MISSION EXTENDED","تمديد المهمة"),"c":E("announced 17 February 2026","أُعلن في 17 فبراير 2026")})]),
"u02":("The Rashid rovers","المستكشفان راشد",[
 (0,"title",E("The Rashid rovers","المستكشفان راشد"),{"kick":E("EMIRATES LUNAR MISSION","مهمة الإمارات القمرية")}),
 (.14,"stat",E("RASHID 1","راشد 1"),{"kick":E("APRIL 2023","أبريل 2023"),"c":E("The lander crashed, so the rover never drove","تحطمت المركبة فلم يتحرك المستكشف")}),
 (.42,"stat",E("KEPT GOING","واصلنا العمل"),{"kick":E("MBRSC","مركز محمد بن راشد"),"c":E("Goal met: design and build the rover","تحقق الهدف: تصميم المستكشف وبناؤه")}),
 (.6,"stat",E("RASHID 2","راشد 2"),{"kick":E("FAR SIDE OF THE MOON · PLANNED 2027","الجانب البعيد من القمر · مخطط 2027"),"c":E("on Firefly's Blue Ghost Mission 2","على متن بلو غوست 2 من فايرفلاي")}),
 (.82,"stat",E("RTx RADAR","رادار RTx"),{"kick":E("INTEGRATED · SEPTEMBER 2026","رُكّب · سبتمبر 2026"),"c":E("ground-penetrating radar transmitter","مرسل الرادار الأرضي")})]),
"u03":("MBRSC satellites","أقمار مركز محمد بن راشد",[
 (0,"title",E("MBRSC satellites","أقمار المركز"),{"kick":E("FROM DUBAISAT TO MBZ-SAT","من دبي سات إلى MBZ-SAT")}),
 (.12,"timeline",None,{"kick":E("SATELLITE TIMELINE","الخط الزمني للأقمار"),"items":[["2009",E("DubaiSat-1","دبي سات-1")],["2013",E("DubaiSat-2","دبي سات-2")],["2018",E("KhalifaSat","خليفة سات")],["2025",E("MBZ-SAT","MBZ-SAT"),1]]}),
 (.4,"stat",E("100% UAE","100% إماراتي"),{"kick":E("KHALIFASAT · 29 OCT 2018","خليفة سات · 29 أكتوبر 2018"),"c":E("designed and built by Emirati engineers","صممه وبناه مهندسون إماراتيون")}),
 (.6,"chips",None,{"kick":E("STUDENT CUBESATS","أقمار الطلبة"),"items":[[E("Nayif-1","نايف-1"),E("2017","2017")],[E("HCT-SAT 1","HCT-SAT 1"),E("students","طلبة")]]}),
 (.78,"stat",E("MBZ-SAT","MBZ-SAT"),{"kick":E("14 JANUARY 2025","14 يناير 2025"),"c":E("environment, infrastructure, disaster relief","البيئة والبنية التحتية والإغاثة")})]),
"u04":("The Space Agency and Strategy 2031","وكالة الفضاء والاستراتيجية 2031",[
 (0,"title",E("The Space Agency and Strategy 2031","وكالة الفضاء والاستراتيجية 2031"),{"kick":E("PLANNING THE FUTURE","تخطيط المستقبل")}),
 (.13,"timeline",None,{"kick":E("KEY DATES","تواريخ رئيسية"),"items":[["2014",E("Agency created","إنشاء الوكالة")],["2019",E("Space law","قانون الفضاء")],["29 MAR 2026",E("Strategy 2031 approved","اعتماد الاستراتيجية"),1]]}),
 (.42,"bars",None,{"kick":E("STRATEGY 2031 AIMS","أهداف 2031"),"items":[["x2",E("space companies","شركات الفضاء"),.5],["+60%",E("economic value","القيمة الاقتصادية"),.8],["↑",E("exports","الصادرات"),.65]]}),
 (.72,"stat",E("30","30"),{"kick":E("EARLIER STRATEGY","الاستراتيجية السابقة"),"c":E("led to 30 satellites","أدت إلى 30 قمرًا")}),
 (.88,"stat",E("AN ECONOMY","اقتصاد"),{"kick":E("SPACE IS NOW","الفضاء اليوم"),"c":E("and skilled jobs, not only missions","ووظائف ماهرة، لا مهمات فقط")})]),
"u05":("Emirati astronauts","رواد الفضاء الإماراتيون",[
 (0,"title",E("Emirati astronauts","رواد الفضاء الإماراتيون"),{"kick":E("UAE ASTRONAUT PROGRAMME · 2017","برنامج رواد الفضاء · 2017")}),
 (.15,"stat",E("25 SEP 2019","25 سبتمبر 2019"),{"kick":E("HAZZAA ALMANSOORI","هزاع المنصوري"),"c":E("first Emirati in space, 8 days on the ISS","أول إماراتي في الفضاء، 8 أيام في المحطة")}),
 (.38,"stat",E("6 MONTHS","6 أشهر"),{"kick":E("SULTAN ALNEYADI · 2 MAR to 4 SEP 2023","سلطان النيادي · 2 مارس إلى 4 سبتمبر 2023"),"c":E("the longest Arab space mission","أطول مهمة فضائية عربية")}),
 (.6,"stat",E("7 H 1 MIN","7 س و1 د"),{"kick":E("FIRST ARAB SPACEWALK","أول مشي عربي في الفضاء"),"c":E("Sultan AlNeyadi","سلطان النيادي")}),
 (.8,"chips",None,{"kick":E("SECOND GROUP · APRIL 2021","الدفعة الثانية · أبريل 2021"),"items":[[E("Nora AlMatrooshi","نورا المطروشي"),E("","")],[E("Mohammad AlMulla","محمد الملا"),E("","")]]})]),
"u06":("The space economy","اقتصاد الفضاء",[
 (0,"title",E("The space economy","اقتصاد الفضاء"),{"kick":E("JOBS AND INDUSTRY","وظائف وصناعة")}),
 (.13,"stat",E("170+","170+"),{"kick":E("ORGANISATIONS","جهة"),"c":E("tripled between 2020 and 2025","تضاعفت ثلاث مرات بين 2020 و2025")}),
 (.36,"bars",None,{"kick":E("2026 SURVEY","مسح 2026"),"items":[["+27.1%",E("spending growth","نمو الإنفاق"),.55],["AED 5.52 bn",E("total spending","إجمالي الإنفاق"),.85],["48%",E("commercial share","الحصة التجارية"),.5]]}),
 (.62,"stat",E("SPACE42","SPACE42"),{"kick":E("EARTH OBSERVATION","مراقبة الأرض"),"c":E("pictures become data for emergencies and infrastructure","صور تتحول إلى بيانات للطوارئ والبنية التحتية")}),
 (.82,"stat",E("2x DEGREES","ضعف البرامج"),{"kick":E("2015 TO 2025","2015 إلى 2025"),"c":E("universities offering space degrees","جامعات تقدم برامج الفضاء")})]),
"u07":("The Asteroid Belt mission","مهمة حزام الكويكبات",[
 (0,"title",E("Beyond Mars: the Asteroid Belt","ما بعد المريخ: حزام الكويكبات"),{"kick":E("MBR EXPLORER","MBR EXPLORER")}),
 (.12,"stat",E("7 ASTEROIDS","7 كويكبات"),{"kick":E("BETWEEN MARS AND JUPITER","بين المريخ والمشتري"),"c":E("studied by one probe","يدرسها مسبار واحد")}),
 (.34,"stat",E("Q1 2028","الربع الأول 2028"),{"kick":E("PLANNED LAUNCH","الإطلاق المخطط"),"c":E("on a Japanese H3 rocket","على صاروخ H3 الياباني")}),
 (.55,"stat",E("5 BILLION KM","5 مليارات كم"),{"kick":E("THE JOURNEY","الرحلة"),"c":E("dates can change","قد تتغير المواعيد")}),
 (.72,"chips",None,{"kick":E("THE ARAB SPACE SCENE · 2026","المشهد الفضائي العربي · 2026"),"items":[[E("Shams","شمس"),E("on Artemis II · April","على أرتميس 2 · أبريل")],[E("Saudi-Egyptian satellite","قمر سعودي مصري"),E("approved · June","اعتُمد · يونيو")]]})]),
"u08":("The Emirates and the Moon","الإمارات والقمر",[
 (0,"title",E("The Emirates and the Moon","الإمارات والقمر"),{"kick":E("WHEN PLANS CHANGE","حين تتغير الخطط")}),
 (.12,"stat",E("JAN 2024","يناير 2024"),{"kick":E("NASA + MBRSC","ناسا + مركز محمد بن راشد"),"c":E("UAE to build the Gateway Crew and Science Airlock","الإمارات تبني حجرة العبور لمحطة غيتواي")}),
 (.4,"stat",E("24 MAR 2026","24 مارس 2026"),{"kick":E("NASA PAUSES GATEWAY","ناسا توقف غيتواي"),"c":E("focus shifts to a Moon surface base","التركيز يتحول إلى قاعدة على سطح القمر")}),
 (.62,"stat",E("27 MAR","27 مارس"),{"kick":E("MBRSC","المركز"),"c":E("NASA partnership and Artemis work continue","الشراكة مع ناسا والعمل في أرتميس مستمران")}),
 (.82,"stat",E("RASHID 2","راشد 2"),{"kick":E("STILL PLANNED FOR 2027","ما زال مخططًا لسنة 2027"),"c":E("the UAE's own lunar mission","مهمة الإمارات القمرية الخاصة")})]),
}
def dur(p):
    return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",p]).decode())
def sil(p):
    r=subprocess.run(["ffmpeg","-i",p,"-af","silencedetect=n=-32dB:d=0.22","-f","null","-"],capture_output=True,text=True).stderr
    return [(float(a),float(b)) for a,b in zip(re.findall(r"silence_start: ([\d.]+)",r),re.findall(r"silence_end: ([\d.]+)",r))]
def sents(t): return [s for s in re.split(r'(?<=[.?!؟])\s+',t.strip()) if s]
out={}
for v,(te,ta,scs) in S.items():
    out[v]={}
    for lang in ("en","ar"):
        f=os.path.join(SC,f"{v}-adult{'ar' if lang=='ar' else ''}.txt")
        ss=sents(open(f,encoding="utf-8").read())
        ws=sorted(glob.glob(f"{WAV}/{v}*{lang}*.wav")+glob.glob(f"{WAV}/{v}-adult{'ar' if lang=='ar' else ''}-*.wav"))
        if not ws: continue
        w=ws[0];d=dur(w);T=d+1.4
        # sentence boundaries: snap to silences when the count of gaps fits
        total=sum(len(s) for s in ss);acc=0;bounds=[0.15]
        for s in ss[:-1]:
            acc+=len(s);bounds.append(0.15+acc/total*d)
        gaps=[(a+b)/2 for a,b in sil(w) if a>0.4 and b<d-0.2]
        sn=[]
        for b in bounds[1:]:
            near=min(gaps,key=lambda g:abs(g-b)) if gaps else None
            sn.append(near if near is not None and abs(near-b)<1.2 else b)
        bounds=[0.15]+sn
        out[v][lang]={"title":ta if lang=="ar" else te,"dur":T,"wav":os.path.basename(w),
          "caps":[{"t0":bounds[i],"text":ss[i]} for i in range(len(ss))],
          "scenes":[{"f":f_,"k":k,"t":(L[lang] if L else None),**{kk:(vv[lang] if isinstance(vv,dict) and "en" in vv else ([[ (x[lang] if isinstance(x,dict) else x) for x in it] for it in vv] if kk=="items" else vv)) for kk,vv in extra.items()}} for (f_,k,L,extra) in scs]}
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"data.json"),"w",encoding="utf-8"),ensure_ascii=False)
print({v:list(x) for v,x in out.items()})
