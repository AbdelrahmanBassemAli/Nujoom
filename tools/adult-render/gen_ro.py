import json
# per video: (title en, title ar, segments[(a,b,icon,color,items[(en,ar)],label(en,ar))])
V={
'v01':("WHY SEND ROVERS","لماذا نرسل المركبات الجوالة",[
 (1,3,'rover','cy',[("EARTH","الأرض"),("ROBOT GEOLOGIST","جيولوجي آلي"),("MARS","المريخ")],("GOES WHERE PEOPLE CANNOT","يذهب حيث لا يستطيع البشر")),
 (3,5,'','am',[("SOJOURNER 1997","سوجورنر ١٩٩٧"),("SPIRIT · OPPORTUNITY","سبيريت · أبورتيونيتي"),("CURIOSITY · PERSEVERANCE","كيوريوسيتي · بيرسيفيرانس")],("FROM MICROWAVE TO LABORATORY","من حجم الميكروويف إلى مختبر كامل")),
 (5,7,'','gr',[("RASHID · DUBAI","راشد · دبي"),("LAUNCH 2022","الإطلاق ٢٠٢٢"),("LANDER LOST 2023","فقدان المركبة ٢٠٢٣"),("NEXT ROVER PLANNED","روفر جديد مخطط")],("THE UAE JOINS THE MOON","الإمارات تصل إلى القمر"))]),
'v02':("WHEELS, TRACKS OR LEGS","عجلات أم جنزير أم أرجل",[
 (1,3,'rover','cy',[("WHEELS","عجلات"),("SIMPLE","بسيطة"),("EFFICIENT","كفؤة"),("STEERABLE","قابلة للتوجيه")],("EVERY MARS ROVER USES WHEELS","كل مركبة جوالة على المريخ تستخدم العجلات")),
 (3,5,'','am',[("TRACKS: MORE MASS","جنزير: كتلة أكبر"),("TRACKS: JAM IN SAND","جنزير: يعلق بالرمل"),("LEGS: COMPLEX","أرجل: معقدة"),("LEGS: SLOW","أرجل: بطيئة")],("EACH OPTION COSTS SOMETHING","لكل خيار ثمن")),
 (5,7,'','rd',[("CURIOSITY: THIN WHEELS TORN","كيوريوسيتي: عجلات رقيقة تمزقت"),("PERSEVERANCE: TOUGHER WHEELS","بيرسيفيرانس: عجلات أمتن")],("EVEN WHEELS ARE MISSION CRITICAL","حتى العجلات حاسمة للمهمة"))]),
'v04':("POWER","الطاقة",[
 (1,3,'sun','am',[("EARTH SUN: 100%","شمس الأرض: 100%"),("MARS SUN: UNDER 50%","شمس المريخ: أقل من 50%")],("SOLAR: LIGHT AND PROVEN","الطاقة الشمسية: خفيفة ومجرّبة")),
 (3,5,'','rd',[("DARK NIGHTS","ليالٍ مظلمة"),("DUST ON PANELS","غبار على الألواح"),("DUST STORM","عاصفة غبار"),("OPPORTUNITY ENDS · ~15 YEARS","نهاية أبورتيونيتي · نحو ١٥ عامًا")],("DUST ENDS SOLAR MISSIONS","الغبار ينهي المهام الشمسية")),
 (5,7,'','gr',[("PLUTONIUM DECAY","تحلل البلوتونيوم"),("HEAT","حرارة"),("RTG","مولد نظائر مشعة"),("STEADY POWER","طاقة ثابتة")],("DAY AND NIGHT, FOR DECADES","ليلًا ونهارًا، لعقود"))]),
'v05':("SENSING THE WORLD","استشعار العالم",[
 (1,3,'rover','cy',[("NAV CAMERAS · MAST","كاميرات الملاحة · الصاري"),("STEREO DEPTH","عمق مجسم"),("HAZARD CAMERAS · CORNERS","كاميرات المخاطر · الزوايا")],("TWO EYES ON A MAST","عينان على صارٍ")),
 (3,5,'','am',[("IMU: TILT","وحدة القصور: الميل"),("IMU: ACCELERATION","وحدة القصور: التسارع"),("WHEEL MOTORS COUNT TURNS","محركات العجلات تعدّ الدورات")],("EACH SENSE IS PARTIAL","كل حاسة ناقصة")),
 (5,7,'','rd',[("CAMERAS: BLIND IN DARK","الكاميرات: عمياء في الظلام"),("WHEELS: SLIP IN SAND","العجلات: تنزلق في الرمل"),("IMU: DRIFTS","وحدة القصور: تنحرف")],("NO SENSOR CAN BE TRUSTED ALONE","لا يمكن الوثوق بحساس واحد"))]),
'v06':("WHERE AM I?","أين أنا؟",[
 (1,3,'rover','rd',[("NO GPS ON MARS","لا نظام تحديد مواقع على المريخ"),("COUNT WHEEL TURNS","عدّ دورات العجلات"),("ADD IMU READINGS","جمع قراءات القصور")],("DEAD RECKONING","التقدير بالحساب")),
 (3,6,'','gr',[("WHEELS SLIP · DRIFT UP TO 10%","انزلاق العجلات · انحراف حتى 10%"),("TRACK ROCKS IN STEREO IMAGES","تتبع الصخور في الصور المجسمة"),("VISUAL ODOMETRY","القياس البصري"),("ERROR NEAR 1%","الخطأ قرابة 1%")],("TWO METHODS, ONE POSITION","طريقتان، موضع واحد"))]),
'v07':("MAPPING WITH SLAM","الخرائط مع SLAM",[
 (1,3,'','cy',[("MAP NEEDS POSITION","الخريطة تحتاج الموضع"),("POSITION NEEDS MAP","الموضع يحتاج الخريطة")],("THE CHICKEN AND EGG PROBLEM","مشكلة الدجاجة والبيضة")),
 (3,6,'','gr',[("GROWING MAP OF LANDMARKS","خريطة معالم تنمو"),("REFINE MAP AND POSE","تحسين الخريطة والوضعية"),("VACUUMS · WAREHOUSES","المكانس · المستودعات")],("MAP AND PLACE, BUILT TOGETHER","الخريطة والمكان، معًا"))]),
'v08':("WHO DECIDES?","من يقرر؟",[
 (1,3,'','am',[("EARTH","الأرض"),("3 TO 22 MIN ONE WAY","من 3 إلى 22 دقيقة باتجاه واحد"),("MARS","المريخ")],("NO JOYSTICK DRIVING","لا قيادة بعصا التحكم")),
 (3,5,'rover','cy',[("ONE COMMAND SEQUENCE PER SOL","تسلسل أوامر واحد لكل سول"),("ROVER RUNS IT ALONE","المركبة تنفذه وحدها")],("THE ROVER OBEYS ALONE","المركبة تنفذ وحدها")),
 (5,7,'rover','gr',[("IMAGES","صور"),("FIND HAZARDS","اكتشاف المخاطر"),("STEER AROUND","الالتفاف حولها")],("AUTONAV: SEVERAL TIMES FASTER","الملاحة الذاتية: أسرع بعدة أضعاف"))]),
'v09':("ONE DRIVE, STEP BY STEP","قيادة واحدة، خطوة بخطوة",[
 (1,3,'','cy',[("STUDY YESTERDAY'S IMAGES","دراسة صور الأمس"),("PICK A GOAL","اختيار هدف"),("SIMULATE THE ROUTE","محاكاة المسار")],("IT STARTS ON EARTH","تبدأ على الأرض")),
 (3,5,'rover','am',[("MORNING: SEQUENCE UP","الصباح: إرسال التسلسل"),("DRIVE · HAZARD CAMERAS WATCH","القيادة · كاميرات المخاطر تراقب"),("EVENING: RESULTS HOME","المساء: النتائج إلى الأرض")],("EVERY METER IS REHEARSED","كل متر متدرَّب عليه")),
 (5,7,'rover','gr',[("SAFE TERRAIN","أرض آمنة"),("AUTONAV TAKES OVER","الملاحة الذاتية تتولى"),("MORE GROUND COVERED","مساحة أكبر")],("BEYOND WHAT PLANNERS SAW","أبعد مما رآه المخططون"))]),
'v10':("SCIENCE ON MARS","العلم على المريخ",[
 (1,3,'rover','cy',[("ARM","الذراع"),("DRILL","المثقاب"),("SPECTROMETERS","مطيافات"),("ROCK CHEMISTRY","كيمياء الصخر")],("DRIVING IS ONLY THE COMMUTE","القيادة مجرد التنقل")),
 (3,5,'','am',[("BEST CORES","أفضل العينات"),("SEALED IN TITANIUM TUBES","مختومة في أنابيب تيتانيوم"),("CACHE ON MARS","مخزن على المريخ"),("FUTURE MISSION → EARTH","مهمة مستقبلية ← الأرض")],("THE FIRST LEG OF SAMPLE RETURN","الشوط الأول لإعادة العينات")),
 (5,7,'','rd',[("MASS","الكتلة"),("POWER","الطاقة"),("TIME","الزمن")],("EVERY INSTRUMENT IS A TRADE","كل أداة مفاضلة"))])
}
js=["// ---------- ROVER adult scenes (generated by gen_ro.py)",
"const rvIcon=(g,kind)=>{const o=Gp(g);if(kind==='sun'){Ci(o,0,0,34,{fill:C.am,'fill-opacity':.9});for(let i=0;i<10;i++){const a=i*.628;L(o,Math.cos(a)*44,Math.sin(a)*44,Math.cos(a)*60,Math.sin(a)*60,{stroke:C.am,'stroke-width':4})}return o}R(o,-56,-24,112,30,{rx:8,fill:C.pn,stroke:C.cy,'stroke-width':3});R(o,-30,-40,40,16,{rx:4,fill:C.pn,stroke:C.pb,'stroke-width':2});[-44,0,44].forEach(x=>{Ci(o,x,22,13,{fill:C.pn,stroke:C.am,'stroke-width':3});Ci(o,x,22,3,{fill:C.am})});L(o,34,-24,34,-52,{stroke:C.cy,'stroke-width':4});R(o,24,-64,22,13,{rx:3,fill:C.cy});L(o,-56,-8,-76,-24,{stroke:C.gr,'stroke-width':4});return o};",
"const rvSeg=(a,b,icon,col,items,label)=>[a,b,g=>{const ic=icon?rvIcon(g,icon):null;const n=items.length,col_=C[col];const x0=70,x1=890,sp=(x1-x0)/n,w=Math.min(200,sp-14);const bx=items.map((s,i)=>{const o=rbBox(g,s,col_,w,66,Math.max(10,Math.min(16,(w-16)/(tx(s).length*.62))));return o});const ar=[];for(let i=0;i<n-1;i++)ar.push(L(g,0,0,0,0,{stroke:C.dm,'stroke-width':3}));const lb=Tx(g,label,480,385,22,col_);const k=a;\n return(t,lt)=>{if(ic){tr(ic,480+Math.sin(lt*.8)*60,150+Math.sin(lt*3)*3);setO(ic,sh(t,k,0))}bx.forEach((o,i)=>{pop(o,x0+sp*(i+.5),icon?285:230,sh(t,k,.2+i*.5));});ar.forEach((l,i)=>{const cx=x0+sp*(i+1);l.setAttribute('x1',cx-9);l.setAttribute('x2',cx+9);l.setAttribute('y1',icon?285:230);l.setAttribute('y2',icon?285:230);setO(l,sh(t,k,.5+i*.5))});setO(lb,sh(t,k,.2+n*.5))}}];",
"const tw=(v)=>{};"]
tr={}
tt=[]
for v,(te,ta,segs) in V.items():
    tr[te]=ta
    js.append(f"SC.{v}=[")
    out=[]
    for a,b,icon,col,items,(le,la) in segs:
        for e,aa in items: tr[e]=aa
        tr[le]=la
        its=json.dumps([e for e,_ in items])
        out.append(f"rvSeg({a},{b},{json.dumps(icon)},{json.dumps(col)},{its},{json.dumps(le)})")
    js.append(",\n".join(out)+"];")
    tt.append(f"{v}:{json.dumps(te)}")
js.append("META.lab[1]=Object.assign(META.lab[1],{"+",".join(tt)+"});")
js.append("if(['v01','v02','v04','v05','v06','v07','v08','v09','v10'].includes(V))META.lab[0]='ROVER LAB';")
open('mid_ro1.txt','w',encoding='utf-8').write("\n".join(js)+"\n")
tr["ROVER LAB"]="مختبر الروفر"
open('tr_ro.txt','w',encoding='utf-8').write("Object.assign(TR,"+json.dumps(tr,ensure_ascii=False)+");\n")
