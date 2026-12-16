#!/usr/bin/env python3
"""Kids batch 7: Arabic kc03/kv06/sk16/sk10/kc02 + English sk04/ka08/sk06/sk01/kc05."""
import argparse, importlib.util, math
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location("ek6",ROOT/"scripts"/"export-kids6.py")
ek6=importlib.util.module_from_spec(spec);spec.loader.exec_module(ek6)
ek5,ek4,ek2=ek6.ek5,ek6.ek4,ek6.ek2
CX,CY=ek2.CX,ek2.CY
TEAL,WHITE,CREAM,YEL,PINK,CORAL,MINT,SKY,LILAC,BLUE,DBLUE,GREEN,DGREEN,ORANGE,GREY,DGREY,RED,PURPLE=(ek2.TEAL,ek2.WHITE,ek2.CREAM,ek2.YEL,ek2.PINK,ek2.CORAL,ek2.MINT,ek2.SKY,ek2.LILAC,ek2.BLUE,ek2.DBLUE,ek2.GREEN,ek2.DGREEN,ek2.ORANGE,ek2.GREY,ek2.DGREY,ek2.RED,ek2.PURPLE)
ease,pop,ground,arrow,star4=ek2.ease,ek2.pop,ek2.ground,ek2.arrow,ek2.star4
earth,moon,sun,mars,kid=ek2.earth,ek2.moon,ek2.sun,ek2.mars,ek2.kid
chip,text,satellite,robot,phone=ek2.chip,ek2.text,ek2.satellite,ek2.robot,ek2.phone
make_recap,make_question=ek2.make_recap,ek2.make_question
_orbit,_sat_at=ek6._orbit,ek6._sat_at
ek2.TR.update({
"قمر يزورنا في نفس الوقت؟":"a satellite at the same time?","١. مدار يمر فوق القطبين":"1. over the poles","والأرض تدور تحته":"Earth turns below it","٢. نفس ضوء الشمس كل مرة":"2. same sunlight every time","الظلال متشابهة في الصور":"shadows look alike","٣. صور عادلة للمقارنة":"3. fair photos to compare","نقارن اليوم بالأمس":"compare today with yesterday",
"الحرارة: ٩٩٩؟!":"temperature: 999?!","هل يصدق الروبوت كل رقم؟":"believe every number?","قراءة غريبة!":"strange reading!","١. أحيانًا الحساس يكذب":"1. sensors sometimes lie","اسأل حساسًا آخر":"ask another sensor","قارن بالماضي":"compare with the past","كرر القياس":"measure again","٢. يتحقق قبل أن يصدق":"2. it checks first","٩٩٩ = خطأ!":"999 = error!","الحرارة طبيعية ✓":"temperature normal ✓","٣. يرمي الرقم الشاذ":"3. it throws the odd one",
"عنوان القمر في الفضاء؟":"the satellite's space address?","الحجم والشكل":"size and shape","كم يكبر المدار؟":"how big is the orbit?","١. رقمان لحجم المدار وشكله":"1. two numbers: size and shape","٢. رقمان لميل المدار واتجاهه":"2. two numbers: tilt and direction","كأنه طبق مائل في الفضاء":"like a tilted plate in space","أين القمر الآن؟":"where is it now?","٣. رقمان لمكان القمر الآن":"3. two numbers: where it is now",
"أقرب مدار للأرض؟":"the closest orbit to Earth?","قريب جدًا!":"very close!","نحو ٤٠٠ كم فقط":"only about 400 km","١. على بعد خطوة من الأرض":"1. one step from Earth","٢. سريع: دورة في ٩٠ دقيقة":"2. fast: one lap in 90 minutes","يرى شروق الشمس ١٦ مرة يوميًا":"16 sunrises every day","٣. بيت المحطة وأقمار الصور":"3. home of station and cameras",
"هل يعيش القمر للأبد؟":"does a satellite live forever?","١. هواء رقيق يفرمله":"1. thin air slows it","حتى في الفضاء القريب":"even in near space","٢. ينزل قليلًا كل يوم":"2. it sinks a little daily","يحترق كشهاب":"it burns like a shooting star","٣. نهاية نظيفة في الغلاف":"3. a clean end in the air"})

# kc03 subsystems
def sc_kc03_hook(d,p,t):
 ek5._cubesat(d,CX,285,1.15);text(d,(CX+210,215),"؟",56,YEL);chip(d,CX,140,"من ماذا يتكون القمر الصغير؟",27)
def sc_kc03_s1(d,p,t):
 sun(d,150,200,32,t);ek5._cubesat(d,430,285,1.0)
 for i in range(3):arrow(d,215,215+i*45,300,245+i*30,YEL,6)
 chip(d,720,255,"بطارية تشحن",24);chip(d,CX,140,"١. الطاقة: ألواح وبطارية",27)
def sc_kc03_s2(d,p,t):
 ek5._cubesat(d,340,285,1.0)
 for i,lab in enumerate(("حاسوب يفكر","كاميرا ترى","هوائي يتكلم")):
  if p>i*0.3:chip(d,690,205+i*66,lab,25)
 chip(d,CX,140,"٢. العقل والعين والفم",27)
def sc_kc03_s3(d,p,t):
 ek5._cubesat(d,CX,285,1.1)
 for i,col in enumerate((YEL,TEAL,CORAL,MINT)):
  a=t*1.5+i*1.57;star4(d,CX+230*math.cos(a),285+105*math.sin(a),16,col)
 chip(d,CX,140,"٣. فريق واحد يعمل معًا",27);chip(d,CX,450,"كل جزء له وظيفة",23)
# kv06 knowing where it is
def sc_kv06_hook(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.05);text(d,(700,260),"؟",56,YEL);chip(d,CX,140,"كيف يعرف الروفر مكانه؟",27)
def sc_kv06_s1(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,360,305,1.0)
 for i in range(4):d.ellipse([520+i*70,350,552+i*70,374],outline=YEL,width=4)
 chip(d,690,235,"يعد لفات عجله",24);chip(d,CX,140,"١. يعد خطواته كالطفل",27)
def sc_kv06_s2(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,380,305,1.0)
 d.polygon([(650,380),(700,285),(760,380)],fill=GREY);star4(d,705,270,18,YEL)
 chip(d,705,205,"صخرة معروفة",24);chip(d,CX,140,"٢. ينظر إلى علامات حوله",27)
def sc_kv06_s3(d,p,t):
 earth(d,760,190,42);ground(d,380,fill=(120,62,48));ek4._rover(d,400,305,1.0)
 arrow(d,480,205,700,195,TEAL,6);chip(d,590,150,"أنا هنا!",25)
 chip(d,CX,140,"٣. يرسل مكانه للأرض",27)
# sk16 space debris
def sc_sk16_hook(d,p,t):
 earth(d,CX,320,62);_orbit(d,CX,320,270,105)
 for i in range(7):
  a=i*0.9+t*0.5;x,y=CX+270*math.cos(a),320+105*math.sin(a);d.rectangle([x-9,y-7,x+9,y+7],fill=GREY)
 chip(d,CX,140,"قمامة تطير حول الأرض؟",27)
def sc_sk16_s1(d,p,t):
 satellite(d,330,270,0.8)
 for i,(x,y) in enumerate(((620,210),(700,290),(620,365))):
  d.rectangle([x-18,y-13,x+18,y+13],fill=[GREY,CORAL,YEL][i]);arrow(d,x-35,y,455,270,RED,5)
 chip(d,CX,140,"١. قطع قديمة سريعة جدًا",27)
def sc_sk16_s2(d,p,t):
 earth(d,CX,320,58);_orbit(d,CX,320,265,100,TEAL);_sat_at(d,CX,320,265,100,t*1.2,0.55)
 d.ellipse([CX+120,205,CX+150,235],fill=CORAL);chip(d,CX+185,190,"ابتعد!",24)
 chip(d,CX,140,"٢. الأقمار تراقب وتبتعد",27)
def sc_sk16_s3(d,p,t):
 earth(d,330,310,68);x=560+ease(p)*190;y=180+ease(p)*110
 d.line([x-90,y-45,x,y],fill=YEL,width=7);star4(d,x,y,20,ORANGE)
 chip(d,690,390,"تحترق وتنتهي",24);chip(d,CX,140,"٣. تنظيف الفضاء مهم",27)
# sk10 attitude control
def sc_sk10_hook(d,p,t):
 satellite(d,CX,285,0.9);text(d,(CX+220,215),"؟",56,YEL);chip(d,CX,140,"كيف يدير القمر وجهه؟",27)
def sc_sk10_s1(d,p,t):
 satellite(d,400,285,0.8);earth(d,720,330,48);arrow(d,510,285,650,320,TEAL,7)
 chip(d,720,225,"الكاميرا نحو الأرض",24);chip(d,CX,140,"١. يجب أن ينظر بدقة",27)
def sc_sk10_s2(d,p,t):
 ek5._cubesat(d,CX,285,1.05)
 d.ellipse([CX-42,243,CX+42,327],outline=YEL,width=8);arrow(d,CX+55,250,CX+95,300,CORAL,7)
 chip(d,720,260,"عجلة تدور بالداخل",24);chip(d,CX,140,"٢. عجلات صغيرة تديره",27)
def sc_sk10_s3(d,p,t):
 sun(d,150,190,30,t);satellite(d,500,285,0.8)
 for i in range(3):arrow(d,215,205+i*45,390,245+i*30,YEL,6)
 chip(d,720,260,"الألواح نحو الشمس",24);chip(d,CX,140,"٣. اتجاه صحيح، عمل صحيح",27)
# kc02 structure and sizes
def sc_kc02_hook(d,p,t):
 ek5._cubesat(d,390,285,1.1);kid(d,690,330,1.0);chip(d,CX,140,"قمر بحجم علبة أحذية؟",27)
def sc_kc02_s1(d,p,t):
 d.rounded_rectangle([300,205,460,365],12,outline=YEL,width=7)
 chip(d,380,445,"١٠ سم",25);chip(d,690,260,"مكعب واحد",25);chip(d,690,325,"كيلوغرام تقريبًا",23)
 chip(d,CX,140,"١. وحدة صغيرة واحدة",27)
def sc_kc02_s2(d,p,t):
 for i in range(3):d.rounded_rectangle([300+i*125,225,415+i*125,345],10,fill=[CREAM,TEAL,CORAL][i])
 chip(d,CX,140,"٢. نركب المكعبات كالمكعبات",27);chip(d,CX,450,"أكبر يعني أجهزة أكثر",23)
def sc_kc02_s3(d,p,t):
 ek5._cubesat(d,CX,285,1.1);d.arc([CX-170,120,CX+170,450],200,340,fill=MINT,width=7)
 chip(d,CX,140,"٣. هيكل قوي يحميه",27);chip(d,CX,455,"يتحمل الاهتزاز والحرارة",23)

VIDEOS_AR={
"kc03":("كيوب سات · للأطفال","الأنظمة الفرعية",[
 ("أجزاء كثيرة","القمر الصغير ليس صندوقًا واحدًا! داخله أنظمة صغيرة، وكل نظام له وظيفة.",sc_kc03_hook),
 ("١. الطاقة","نظام الطاقة يصنع الكهرباء من الشمس ويخزنها في بطارية لوقت الظلام.",sc_kc03_s1),
 ("٢. العقل والعين","الحاسوب يفكر، والكاميرا ترى، والهوائي يتكلم مع الأرض.",sc_kc03_s2),
 ("٣. فريق واحد","وكل الأنظمة تعمل معًا كفريق واحد، فإذا تعب جزء ساعدته البقية.",sc_kc03_s3),
 ("أنظمة متعاونة","إذن: طاقة، وعقل وعين وفم، وفريق واحد.",make_recap(["طاقة وبطارية","عقل وعين وفم","فريق واحد"])),
 ("دورك الآن!","والآن دورك: ما أهم نظام في القمر الصغير؟ ولماذا؟",make_question(lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)))]),
"kv06":("الروفر · للأطفال","معرفة المكان",[
 ("أين أنا؟","الروفر وحيد على المريخ بلا خريطة طريق! كيف يعرف مكانه؟",sc_kv06_hook),
 ("١. يعد خطواته","يعد لفات عجله خطوة خطوة، فيعرف كم مشى وفي أي اتجاه.",sc_kv06_s1),
 ("٢. علامات حوله","وينظر إلى الصخور والتلال المعروفة حوله، فيقارنها بصور من فوق.",sc_kv06_s2),
 ("٣. يخبر الأرض","ثم يرسل مكانه إلى العلماء على الأرض: أنا هنا بالضبط!",sc_kv06_s3),
 ("يعرف مكانه","إذن: يعد خطواته، ويرى العلامات، ويخبر الأرض.",make_recap(["يعد خطواته","يرى العلامات","يخبر الأرض"])),
 ("دورك الآن!","والآن دورك: كيف تعرف مكانك في حيك دون هاتف؟",make_question(lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)))]),
"sk16":("المدارات · للأطفال","حطام الفضاء",[
 ("قمامة في الفضاء","حول الأرض تطير قطع قديمة من أقمار وصواريخ! اسمها حطام الفضاء.",sc_sk16_hook),
 ("١. سريعة وخطيرة","القطع صغيرة لكنها سريعة جدًا، وقد تؤذي قمرًا يعمل إذا اصطدمت به.",sc_sk16_s1),
 ("٢. مراقبة وابتعاد","لذلك نراقب الحطام من الأرض، والأقمار تبتعد عن طريقه في الوقت المناسب.",sc_sk16_s2),
 ("٣. تنظيف مهم","والأقمار الجديدة تنزل في النهاية وتحترق، حتى لا تزيد القمامة.",sc_sk16_s3),
 ("فضاء نظيف","إذن: حطام سريع، ومراقبة وابتعاد، وتنظيف دائم.",make_recap(["حطام سريع","مراقبة وابتعاد","تنظيف دائم"])),
 ("دورك الآن!","والآن دورك: لماذا يجب أن نبقي الفضاء نظيفًا؟",make_question(lambda d,x,y,t:satellite(d,x,y,0.85)))]),
"sk10":("المدارات · للأطفال","التحكم في الاتجاه",[
 ("يدير وجهه","القمر لا يملك يدين ولا عجلة قيادة! كيف يدير وجهه حيث يريد؟",sc_sk10_hook),
 ("١. نظر دقيق","يجب أن تنظر الكاميرا إلى الأرض بدقة، وإلا صورت الفضاء الفارغ!",sc_sk10_s1),
 ("٢. عجلات داخلية","داخله عجلات صغيرة تدور، فإذا أسرعت أو أبطأت دار القمر بالعكس.",sc_sk10_s2),
 ("٣. عمل صحيح","هكذا تبقى الألواح نحو الشمس والكاميرا نحو الأرض، ويعمل كل شيء صح.",sc_sk10_s3),
 ("اتجاه مضبوط","إذن: نظر دقيق، وعجلات داخلية، واتجاه صحيح.",make_recap(["نظر دقيق","عجلات داخلية","اتجاه صحيح"])),
 ("دورك الآن!","والآن دورك: ماذا يحدث لو دارت الكاميرا بعيدًا عن الأرض؟",make_question(lambda d,x,y,t:satellite(d,x,y,0.85)))]),
"kc02":("كيوب سات · للأطفال","الهيكل والأحجام",[
 ("بحجم علبة","هل تصدق أن قمرًا صناعيًا قد يكون بحجم علبة أحذية؟ هذا هو كيوب سات!",sc_kc02_hook),
 ("١. مكعب صغير","وحدته مكعب طوله عشرة سنتيمترات فقط، ووزنه كيلوغرام تقريبًا.",sc_kc02_s1),
 ("٢. تركيب المكعبات","ونركب مكعبين أو ثلاثة فوق بعضها كألعاب البناء، فيكبر القمر وتزيد أجهزته.",sc_kc02_s2),
 ("٣. هيكل قوي","وهيكله قوي يحمي الأجهزة من اهتزاز الصاروخ وحرارة الشمس وبرد الفضاء.",sc_kc02_s3),
 ("صغير وقوي","إذن: مكعب صغير، وتركيب كالمكعبات، وهيكل قوي.",make_recap(["مكعب صغير","تركيب المكعبات","هيكل قوي"])),
 ("دورك الآن!","والآن دورك: كم مكعبًا يحتاج قمرك؟ ولماذا؟",make_question(lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)))])}

EN_BEATS={
"sk04":("Sun-Synchronous Orbit","Orbits · for kids",["Same time every day?","1. Over the poles","2. Same sunlight","3. Fair comparison","The Sun orbit","Your turn!"],
 ["A satellite visits your city at almost the same time every day! How? It is the Sun-synchronous orbit.","It flies over the poles while Earth turns below, so it sees a new strip on every lap.","And it always passes in the same sunlight, so the shadows in its photos look alike every time.","That is why we can compare today with yesterday fairly: did the city grow? Did the snow melt?","So: over the poles, same sunlight, and fair comparison.","Now your turn: why does the same sunlight help in photos?"],
 ["Over the poles","Same sunlight","Fair comparison"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"ka08":("A Wrong Sensor Reading","AI · for kids",["An impossible number","1. Sensors can lie","2. It checks","3. Throws the odd one","Do not always believe","Your turn!"],
 ["The sensor said: the temperature is nine hundred ninety-nine! Should the robot believe every number?","Sometimes a sensor makes a mistake and gives a strange number, far from all the others.","The smart robot checks: it asks another sensor, compares with the past, and measures again.","If the number is impossible, it throws it away and keeps working with the true readings.","So: a strange number, a check, and throwing the odd one away.","Now your turn: how would you know your scale is lying to you?"],
 ["Strange number","It checks","Throws the odd one"],lambda d,x,y,t:robot(d,x,y+40,0.95)),
"sk06":("The Six Orbital Elements","Orbits · for kids",["The satellite's address","1. Size and shape","2. Tilt and direction","3. Where it is now","Six numbers","Your turn!"],
 ["Every house has an address of numbers, and so does a satellite! Six numbers describe its whole orbit.","Two numbers say: how big is the orbit? And is it round or oval?","Two numbers say: how much does it tilt, and which way does it face, like a tilted plate in space.","And the last two numbers say: where exactly is the satellite on its orbit right now?","So: size and shape, tilt and direction, and where it is now. Six numbers are enough!","Now your turn: what is your address? How many numbers are in it?"],
 ["Size and shape","Tilt and direction","Where it is now"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"sk01":("Low Earth Orbit","Orbits · for kids",["The closest orbit","1. Very close","2. Very fast","3. Home of the station","Low and fast","Your turn!"],
 ["The closest orbit to Earth is crowded with satellites and the space station! It is called low Earth orbit.","It is only about four hundred kilometres away, closer than a long car trip!","And it races around Earth: one full lap in just ninety minutes.","Here live the space station and the camera satellites, seeing Earth close and clear.","So: close, fast, and home of the station and the cameras.","Now your turn: how many sunrises does the station see in one day?"],
 ["Very close","Very fast","Home of the station"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"kc05":("Orbits and Lifetime","CubeSat · for kids",["Live forever?","1. Air slows it","2. Sinks every day","3. A clean end","A counted lifetime","Your turn!"],
 ["Does the little satellite live in its orbit forever? No! Its lifetime is counted.","Even in near space there is very thin air, and it slows the satellite down, very slowly.","So its orbit sinks a little every day, closer and closer to Earth.","In the end it burns up in the atmosphere like a shooting star, leaving no junk in space.","So: air slows it, it sinks slowly, and it ends cleanly.","Now your turn: why do we want it to burn instead of staying as junk?"],
 ["Air slows it","Sinks slowly","A clean end"],lambda d,x,y,t:ek5._cubesat(d,x,y,0.9))}

def build_videos():
 vids={}
 for stem,(eyebrow,title,beats) in VIDEOS_AR.items():vids[stem]=("ar",eyebrow,title,beats)
 for stem,(title,eyebrow,btitles,caps,cards,qdraw) in EN_BEATS.items():
  ar_beats=ek6.VIDEOS_AR[stem][2];beats=[]
  for i in range(6):
   scene=make_recap(cards) if i==4 else make_question(qdraw) if i==5 else ar_beats[i][2]
   beats.append((btitles[i],caps[i],scene))
  vids[stem+"-en"]=("en",eyebrow,title,beats)
 return vids
def main():
 ap=argparse.ArgumentParser();ap.add_argument("--only",nargs="*",default=None);ap.add_argument("--keep-mp4",action="store_true");args=ap.parse_args()
 vids=build_videos();todo=args.only or list(vids);voices={}
 for vid in todo:
  lang,eyebrow,title,beats=vids[vid]
  if lang not in voices:voices[lang]=ek2.ensure_voice(lang)
  ek2.render(vid,lang,eyebrow,title,beats,voices[lang],args.keep_mp4)
if __name__=="__main__":main()
