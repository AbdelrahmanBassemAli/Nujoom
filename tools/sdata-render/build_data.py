#!/usr/bin/env python3
# Builds data.json (scenes + captions timed to the narration WAVs). usage: build_data.py WAVDIR
import json,re,subprocess,glob,sys,os
WAV=sys.argv[1] if len(sys.argv)>1 else "/downloads"
SC="/downloads/sdata-scripts"
def E(en,ar): return {"en":en,"ar":ar}
S={ # scenes: f = start fraction of the audio
"d01":("Where space data lives","أين تعيش بيانات الفضاء",[
 (0,"title",E("Where space data lives","أين تعيش بيانات الفضاء"),{"kick":E("SPACE DATA WITH PYTHON","بيانات الفضاء مع بايثون")}),
 (.15,"chips",None,{"kick":E("FREE PORTALS","بوابات مجانية"),"items":[[E("NASA Earthdata","ناسا Earthdata"),E("Earth science","علوم الأرض")],[E("Copernicus Data Space","كوبيرنيكوس"),E("Sentinel satellites","أقمار Sentinel")],[E("USGS EarthExplorer","هيئة USGS"),E("Landsat","لاندسات")],[E("CelesTrak","CelesTrak"),E("orbit elements","عناصر المدارات")]]}),
 (.42,"chips",None,{"kick":E("FORMATS","الصيغ"),"items":[[E("CSV · JSON","CSV · JSON"),E("tables","جداول")],[E("GeoTIFF","GeoTIFF"),E("imagery","صور")],[E("FITS","FITS"),E("astronomy","فلك")],[E("netCDF · HDF","netCDF · HDF"),E("climate cubes","مكعبات المناخ")]]}),
 (.68,"stat",E("FREE","مجاني"),{"kick":E("ACCOUNT + LICENCE","حساب + رخصة"),"c":E("each dataset says how you may reuse it","كل مجموعة بيانات توضح كيف تعيد استخدامها")}),
 (.85,"stat",E("2 QUESTIONS","سؤالان"),{"kick":E("PORTAL? FORMAT?","أي بوابة؟ أي صيغة؟"),"c":E("half the job is knowing where to look","نصف العمل أن تعرف أين تبحث")})]),
"d02":("Tables and time series","الجداول والسلاسل الزمنية",[
 (0,"title",E("Tables and time series","الجداول والسلاسل الزمنية"),{"kick":E("PANDAS","PANDAS")}),
 (.15,"stat",E("DataFrame","DataFrame"),{"kick":E("LOAD A CSV","تحميل CSV"),"c":E("a table with time as its index","جدول فهرسه الزمن")}),
 (.4,"chips",None,{"kick":E("TWO MOVES","حركتان"),"items":[[E("resample","resample"),E("change the time step","تغيير الخطوة الزمنية")],[E("rolling","rolling"),E("smooth with a window","تنعيم بنافذة متحركة")]]}),
 (.62,"stat",E("1-2%","1-2%"),{"kick":E("EXOPLANET DIP","انخفاض الكوكب"),"c":E("a star dims as a planet crosses it","يخفت النجم حين يمر الكوكب أمامه")}),
 (.84,"stat",E("TIME = INDEX","الزمن = الفهرس"),{"kick":E("DO THIS FIRST","افعل هذا أولًا"),"c":E("every later step gets easier","فيسهل كل ما بعده")})]),
"d03":("Images are arrays","الصور مصفوفات",[
 (0,"title",E("Images are arrays","الصور مصفوفات"),{"kick":E("NUMPY","NUMPY")}),
 (.15,"stat",E("2-D ARRAY","مصفوفة ثنائية"),{"kick":E("ONE BAND","نطاق واحد"),"c":E("one number per pixel, rows by columns","رقم لكل بكسل، صفوفًا وأعمدة")}),
 (.38,"chips",None,{"kick":E("ARRAY TRICKS","حيل المصفوفات"),"items":[[E("shape","shape"),E("the size","الحجم")],[E("dtype","dtype"),E("the value type","نوع القيمة")],[E("slicing","التقطيع"),E("cut a region","اقتطاع منطقة")],[E("histogram","المدرج"),E("brightness spread","توزع السطوع")]]}),
 (.66,"stat",E("2 - 98%","2 - 98%"),{"kick":E("CONTRAST STRETCH","تمديد التباين"),"c":E("cut the extreme pixels, rescale the rest","اقطع الأطراف وأعد قياس الباقي")}),
 (.85,"stat",E("3 BANDS","3 نطاقات"),{"kick":E("A COLOUR IMAGE","صورة ملونة"),"c":E("the same idea three times","الفكرة نفسها ثلاث مرات")})]),
"d04":("GeoTIFF and rasterio","GeoTIFF وrasterio",[
 (0,"title",E("Maps in Python: GeoTIFF","الخرائط في بايثون: GeoTIFF"),{"kick":E("RASTERIO","RASTERIO")}),
 (.15,"chips",None,{"kick":E("PIXELS THAT KNOW WHERE THEY ARE","بكسلات تعرف مكانها"),"items":[[E("CRS","نظام الإحداثيات"),E("the map grid","شبكة الخريطة")],[E("transform","مصفوفة التحويل"),E("pixel to map coordinates","من بكسل إلى إحداثيات")]]}),
 (.42,"stat",E("1 WINDOW","نافذة واحدة"),{"kick":E("READ WHAT YOU NEED","اقرأ ما تحتاجه"),"c":E("one city, not a whole country","مدينة واحدة لا بلد كامل")}),
 (.66,"stat",E("2 GRIDS","شبكتان"),{"kick":E("THE TRAP","الفخ"),"c":E("reproject before combining files","أعد الإسقاط قبل الدمج")}),
 (.85,"stat",E("A MAP","خريطة"),{"kick":E("PICTURE + TRANSFORM","صورة + تحويل"),"c":E("with its transform, a raster becomes a map","مع تحويلها تصبح الصورة النقطية خريطة")})]),
"d05":("FITS and netCDF","FITS وnetCDF",[
 (0,"title",E("FITS and netCDF","FITS وnetCDF"),{"kick":E("TWO FORMATS","صيغتان")}),
 (.14,"stat",E("FITS","FITS"),{"kick":E("ASTRONOMY","علم الفلك"),"c":E("images plus headers full of metadata","صور وترويسات مليئة بالبيانات الوصفية")}),
 (.4,"stat",E("netCDF","netCDF"),{"kick":E("CLIMATE CUBES","مكعبات المناخ"),"c":E("a variable over time, lat and lon","متغير عبر الزمن وخطي العرض والطول")}),
 (.62,"chips",None,{"kick":E("TWO LIBRARIES","مكتبتان"),"items":[[E("astropy","astropy"),E("opens FITS","يفتح FITS")],[E("xarray","xarray"),E("keeps labels attached","يُبقي التسميات مرفقة")]]}),
 (.84,"stat",E("sel()","sel()"),{"kick":E("ASK BY PLACE","اسأل بالمكان"),"c":E("coordinates pick the nearest grid point","الإحداثيات تختار أقرب نقطة شبكة")})]),
"d06":("APIs and STAC search","الواجهات البرمجية وSTAC",[
 (0,"title",E("APIs and catalog search","الواجهات البرمجية والفهارس"),{"kick":E("ASK THE ARCHIVE","اسأل الأرشيف")}),
 (.15,"stat",E("API KEY","مفتاح API"),{"kick":E("NASA OPEN APIs","واجهات ناسا المفتوحة"),"c":E("even DEMO_KEY answers simple calls","حتى المفتاح التجريبي يجيب")}),
 (.4,"stat",E("STAC","STAC"),{"kick":E("SCENE SEARCH","البحث عن المشاهد"),"c":E("bbox + date range + a cloud rule","مستطيل + مدى زمني + قاعدة سحب")}),
 (.63,"stat",E("< 10%","< 10%"),{"kick":E("CLOUD COVER","الغطاء السحابي"),"c":E("the catalog returns matching scenes","يعيد الفهرس المشاهد المطابقة")}),
 (.85,"stat",E("METADATA","البيانات الوصفية"),{"kick":E("READ FIRST","اقرأها أولًا"),"c":E("download only what survives the filter","لا تحمّل إلا ما يبقى بعد التصفية")})]),
"d07":("TLEs and pass prediction","عناصر TLE والتنبؤ بالعبور",[
 (0,"title",E("Tracking satellites: TLEs","تتبّع الأقمار: عناصر TLE"),{"kick":E("PASS PREDICTION","التنبؤ بالعبور")}),
 (.14,"stat",E("2 LINES","سطران"),{"kick":E("TLE","TLE"),"c":E("numbers that describe an orbit right now","أرقام تصف المدار في هذه اللحظة")}),
 (.38,"stat",E("SGP4","SGP4"),{"kick":E("SKYFIELD","SKYFIELD"),"c":E("turns a TLE into a position at any time","يحوّل TLE إلى موضع في أي زمن")}),
 (.6,"stat",E("2 WEEKS","أسبوعان"),{"kick":E("TLES GO STALE","تهرم العناصر"),"c":E("drag slowly changes every low orbit","السحب يغيّر كل مدار منخفض ببطء")}),
 (.84,"stat",E("NEXT PASS","العبور التالي"),{"kick":E("RISE · PEAK · SET","شروق · ذروة · غروب"),"c":E("a fresh TLE means looking up at the right minute","عناصر حديثة تعني النظر في الدقيقة الصحيحة")})]),
"d08":("Project: change over the UAE","مشروع: التغيّر فوق الإمارات",[
 (0,"title",E("Change detection over the UAE","كشف التغيّر فوق الإمارات"),{"kick":E("CAPSTONE PROJECT","المشروع الختامي")}),
 (.13,"stat",E("2 SCENES","مشهدان"),{"kick":E("SENTINEL-2","SENTINEL-2"),"c":E("one older, one recent, little cloud","أحدهما أقدم والآخر حديث، بسحب قليلة")}),
 (.36,"stat",E("NDVI","NDVI"),{"kick":E("PER PIXEL","لكل بكسل"),"c":E("from the red and near-infrared bands","من النطاقين الأحمر والقريب من تحت الأحمر")}),
 (.56,"stat",E("AFTER - BEFORE","بعد - قبل"),{"kick":E("THE CHANGE MAP","خريطة التغيّر"),"c":E("positive where vegetation grew","موجبة حيث نما الغطاء النباتي")}),
 (.72,"chips",None,{"kick":E("BE CAREFUL","كن دقيقًا"),"items":[[E("match grids","طابق الشبكتين"),E("before subtracting","قبل الطرح")],[E("mask clouds","احجب السحب"),E("and water","والماء")],[E("plot both dates","ارسم التاريخين"),E("side by side","جنبًا إلى جنب")]]}),
 (.9,"stat",E("1 AFTERNOON","أمسية واحدة"),{"kick":E("A COMPLETE PROJECT","مشروع كامل"),"c":E("change detection over the UAE","كشف التغيّر فوق الإمارات")})]),
}
SEC=E("SPACE DATA WITH PYTHON","بيانات الفضاء مع بايثون")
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
        f=os.path.join(SC,f"{v}-msa-{lang}.txt")
        ss=sents(open(f,encoding="utf-8").read())
        ws=sorted(glob.glob(f"{WAV}/{v}-{lang}-*.wav")+glob.glob(f"{WAV}/{v}-msa-{lang}*.wav"))
        if not ws:
            print("MISSING WAV",v,lang);continue
        w=ws[0];d=dur(w);T=d+1.4
        total=sum(len(s) for s in ss);acc=0;bounds=[0.15]
        for s in ss[:-1]:
            acc+=len(s);bounds.append(0.15+acc/total*d)
        gaps=[(a+b)/2 for a,b in sil(w) if a>0.4 and b<d-0.2]
        sn=[]
        for b in bounds[1:]:
            near=min(gaps,key=lambda g:abs(g-b)) if gaps else None
            sn.append(near if near is not None and abs(near-b)<1.2 else b)
        bounds=[0.15]+sn
        out[v][lang]={"sec":SEC[lang],"title":ta if lang=="ar" else te,"dur":T,"wav":os.path.basename(w),
          "caps":[{"t0":bounds[i],"text":ss[i]} for i in range(len(ss))],
          "scenes":[{"f":f_,"k":k,"t":(L[lang] if L else None),**{kk:(vv[lang] if isinstance(vv,dict) and "en" in vv else ([[ (x[lang] if isinstance(x,dict) else x) for x in it] for it in vv] if kk=="items" else vv)) for kk,vv in extra.items()}} for (f_,k,L,extra) in scs]}
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"data.json"),"w",encoding="utf-8"),ensure_ascii=False)
print({v:list(x) for v,x in out.items()})
