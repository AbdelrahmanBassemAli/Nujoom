#!/usr/bin/env python3
"""Kids batch 8: Arabic sk15/kv04/ka02/kv02/kc09 + English kc03/kv06/sk16/sk10/kc02."""
import argparse, importlib.util, math
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location("ek7",ROOT/"scripts"/"export-kids7.py")
ek7=importlib.util.module_from_spec(spec);spec.loader.exec_module(ek7)
ek2=ek7.ek2; ek4=ek7.ek4; ek5=ek7.ek5
CX,CY=ek2.CX,ek2.CY
TEAL,WHITE,CREAM,YEL,PINK,CORAL,MINT,SKY,LILAC,BLUE,DBLUE,GREEN,DGREEN,ORANGE,GREY,DGREY,RED,PURPLE=(ek2.TEAL,ek2.WHITE,ek2.CREAM,ek2.YEL,ek2.PINK,ek2.CORAL,ek2.MINT,ek2.SKY,ek2.LILAC,ek2.BLUE,ek2.DBLUE,ek2.GREEN,ek2.DGREEN,ek2.ORANGE,ek2.GREY,ek2.DGREY,ek2.RED,ek2.PURPLE)
ease,pop,ground,arrow,star4=ek2.ease,ek2.pop,ek2.ground,ek2.arrow,ek2.star4
earth,moon,sun,mars,kid=ek2.earth,ek2.moon,ek2.sun,ek2.mars,ek2.kid
chip,text,satellite,robot,phone=ek2.chip,ek2.text,ek2.satellite,ek2.robot,ek2.phone
make_recap,make_question=ek2.make_recap,ek2.make_question
_orbit,_sat_at=ek7._orbit,ek7._sat_at
ek2.TR.update({
"من ماذا يتكون القمر الصغير؟":"what is inside the little satellite?","بطارية تشحن":"battery charges","١. الطاقة: ألواح وبطارية":"1. power: panels and battery","حاسوب يفكر":"computer thinks","كاميرا ترى":"camera sees","هوائي يتكلم":"antenna talks","٢. العقل والعين والفم":"2. brain, eye and mouth","٣. فريق واحد يعمل معًا":"3. one team together","كل جزء له وظيفة":"every part has a job",
"كيف يعرف الروفر مكانه؟":"how does the rover know where it is?","يعد لفات عجله":"counts wheel turns","١. يعد خطواته كالطفل":"1. counts its steps","صخرة معروفة":"a known rock","٢. ينظر إلى علامات حوله":"2. looks at landmarks","أنا هنا!":"I am here!","٣. يرسل مكانه للأرض":"3. sends its place to Earth",
"قمامة تطير حول الأرض؟":"junk flying around Earth?","١. قطع قديمة سريعة جدًا":"1. old, very fast pieces","ابتعد!":"move away!","٢. الأقمار تراقب وتبتعد":"2. satellites watch and dodge","تحترق وتنتهي":"burns and ends","٣. تنظيف الفضاء مهم":"3. cleaning space matters",
"كيف يدير القمر وجهه؟":"how does a satellite turn its face?","الكاميرا نحو الأرض":"camera toward Earth","١. يجب أن ينظر بدقة":"1. it must look precisely","عجلة تدور بالداخل":"a wheel spins inside","٢. عجلات صغيرة تديره":"2. small wheels turn it","الألواح نحو الشمس":"panels toward the Sun","٣. اتجاه صحيح، عمل صحيح":"3. right direction, right work",
"قمر بحجم علبة أحذية؟":"a satellite like a shoebox?","١٠ سم":"10 cm","مكعب واحد":"one cube","كيلوغرام تقريبًا":"about one kilogram","١. وحدة صغيرة واحدة":"1. one small unit","٢. نركب المكعبات كالمكعبات":"2. stack cubes like blocks","أكبر يعني أجهزة أكثر":"bigger means more devices","٣. هيكل قوي يحميه":"3. a strong frame protects it","يتحمل الاهتزاز والحرارة":"handles shaking and heat"})

# sk15 navigation for robots and spacecraft
def sc_sk15_hook(d,p,t):
 satellite(d,350,260,0.8);robot(d,650,330,0.95);text(d,(CX,180),"?",56,YEL);chip(d,CX,140,"كيف يجد طريقه في الفضاء؟",27)
def sc_sk15_s1(d,p,t):
 earth(d,760,190,42);satellite(d,360,285,0.8);arrow(d,470,250,690,205,TEAL,6)
 chip(d,580,300,"أين أنا؟",24);chip(d,CX,140,"١. يعرف مكانه أولًا",27)
def sc_sk15_s2(d,p,t):
 mars(d,760,300,52);satellite(d,330,250,0.75)
 for i in range(4):star4(d,450+i*80,250+35*math.sin(t*2+i),13,YEL)
 arrow(d,430,250,680,290,CORAL,6);chip(d,CX,140,"٢. يختار الطريق للهدف",27)
def sc_sk15_s3(d,p,t):
 earth(d,300,320,55);mars(d,700,250,45)
 for i in range(6):
  x=380+i*52;y=300-30*math.sin(i/5*3.14);d.ellipse([x-7,y-7,x+7,y+7],fill=MINT)
 chip(d,CX,450,"يصحح طريقه قليلًا قليلًا",23);chip(d,CX,140,"٣. يصحح وهو يمشي",27)
# kv04 power on another world
def sc_kv04_hook(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.05);text(d,(700,250),"?",56,YEL);chip(d,CX,140,"من أين تأتي طاقته؟",27)
def sc_kv04_s1(d,p,t):
 sun(d,170,190,34,t);ground(d,380,fill=(120,62,48));ek4._rover(d,520,305,1.0)
 for i in range(3):arrow(d,235,205+i*40,400,260+i*25,YEL,6)
 chip(d,CX,140,"١. ألواح تشرب ضوء الشمس",27)
def sc_kv04_s2(d,p,t):
 ground(d,380,fill=(90,50,60));ek4._rover(d,430,305,1.0);moon(d,760,180,30)
 d.rounded_rectangle([620,300,760,370],12,outline=MINT,width=6);d.rectangle([632,312,632+90*ease(p),358],fill=MINT)
 chip(d,690,255,"بطارية الليل",24);chip(d,CX,140,"٢. بطارية لليل البارد",27)
def sc_kv04_s3(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.0)
 chip(d,700,240,"ينام ويوفر",24);chip(d,700,320,"يستيقظ للعمل",24);chip(d,CX,140,"٣. يوفر الطاقة بحكمة",27)
# ka02 data with NumPy
def sc_ka02_hook(d,p,t):
 for i in range(5):
  for j in range(3):d.ellipse([330+i*75,215+j*65,365+i*75,250+j*65],fill=[TEAL,YEL,CORAL][j])
 text(d,(CX,160),"?",48,YEL);chip(d,CX,120,"أرقام كثيرة... كيف نرتبها؟",27)
def sc_ka02_s1(d,p,t):
 for r in range(3):
  for c in range(5):
   col=MINT if r==1 else GREY
   d.rounded_rectangle([300+c*78,215+r*62,362+c*78,262+r*62],8,fill=col)
 chip(d,720,285,"صفوف وأعمدة",24);chip(d,CX,140,"١. جدول مرتب من الأرقام",27)
def sc_ka02_s2(d,p,t):
 for i in range(5):chip(d,300+i*95,250,str(i+1),26)
 arrow(d,300,330,680,330,CORAL,7);chip(d,720,250,"×٢",34);chip(d,CX,140,"٢. عملية واحدة على الكل",27)
def sc_ka02_s3(d,p,t):
 for i,v in enumerate((2,4,6,8,10)):chip(d,300+i*95,250,str(v),26)
 chip(d,CX,360,"بسرعة البرق!",26);chip(d,CX,140,"٣. NumPy يحسب بسرعة",27)
# kv02 wheels tracks or legs
def sc_kv02_hook(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.0);text(d,(700,250),"?",56,YEL);chip(d,CX,140,"عجل أم أرجل؟",27)
def sc_kv02_s1(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.05)
 chip(d,700,260,"سريع وبسيط",24);chip(d,CX,140,"١. العجل للطريق السهل",27)
def sc_kv02_s2(d,p,t):
 ground(d,380,fill=(120,62,48))
 for i in range(4):d.polygon([(300+i*110,380),(355+i*110,300),(410+i*110,380)],fill=GREY)
 ek4._rover(d,500,270,0.9);chip(d,CX,140,"٢. ست عجلات تتسلق الصخور",27)
def sc_kv02_s3(d,p,t):
 ground(d,380,fill=(120,62,48));robot(d,430,320,1.0)
 chip(d,700,260,"يخطو فوق العوائق",23);chip(d,700,330,"لكن ببطء",23);chip(d,CX,140,"٣. الأرجل تتخطى... ببطء",27)
# kc09 from idea to launch
def sc_kc09_hook(d,p,t):
 kid(d,350,330,1.0);ek5._cubesat(d,650,270,1.0);chip(d,CX,140,"من فكرة إلى الفضاء؟",27)
def sc_kc09_s1(d,p,t):
 d.rounded_rectangle([300,200,660,390],14,fill=CREAM)
 for i in range(3):d.line([350,250+i*45,610,250+i*45],fill=GREY,width=6)
 chip(d,CX,140,"١. نرسم ونخطط المهمة",27)
def sc_kc09_s2(d,p,t):
 ek5._cubesat(d,430,285,1.1);chip(d,700,240,"نختبره",25);chip(d,700,320,"نهزه ونبرده",23)
 chip(d,CX,140,"٢. نبنيه ونختبره جيدًا",27)
def sc_kc09_s3(d,p,t):
 y=360-ease(p)*170;d.polygon([(460,y),(500,y-90),(540,y)],fill=CORAL);d.rectangle([465,y,535,y+70],fill=TEAL)
 star4(d,500,y+105,22,ORANGE);chip(d,700,250,"إلى المدار!",25);chip(d,CX,140,"٣. صاروخ يحمله للمدار",27)

VIDEOS_AR={
"sk15":("المدارات · للأطفال","الملاحة في الفضاء",[
 ("يجد طريقه","قمر وحيد في الفضاء الواسع بلا لافتات طريق! كيف يجد طريقه؟",sc_sk15_hook),
 ("١. أين أنا؟","أولًا يعرف مكانه بالضبط، من النجوم وإشارات الأرض.",sc_sk15_s1),
 ("٢. الطريق للهدف","ثم يختار الطريق إلى هدفه، ويحسب كم يحتاج من وقود.",sc_sk15_s2),
 ("٣. تصحيح دائم","وفي الطريق يصحح مساره قليلًا قليلًا حتى يصل سالمًا.",sc_sk15_s3),
 ("ملاحة ذكية","إذن: يعرف مكانه، ويختار الطريق، ويصحح وهو يمشي.",make_recap(["يعرف مكانه","يختار الطريق","يصحح دائمًا"])),
 ("دورك الآن!","والآن دورك: كيف تجد طريقك إلى مكان جديد؟",make_question(lambda d,x,y,t:satellite(d,x,y,0.85)))]),
"kv04":("الروفر · للأطفال","الطاقة على عالم آخر",[
 ("طاقة من أين؟","على المريخ لا توجد محطات شحن! من أين تأتي طاقة الروفر؟",sc_kv04_hook),
 ("١. ضوء الشمس","ألواحه الشمسية تشرب ضوء الشمس وتحوله إلى كهرباء.",sc_kv04_s1),
 ("٢. بطارية الليل","وفي الليل البارد يعيش على بطاريته التي شحنها نهارًا.",sc_kv04_s2),
 ("٣. توفير حكيم","لذلك ينام ويوفر طاقته، ويستيقظ وقت العمل المهم.",sc_kv04_s3),
 ("طاقة محسوبة","إذن: شمس نهارًا، وبطارية ليلًا، وتوفير دائمًا.",make_recap(["شمس نهارًا","بطارية ليلًا","توفير دائمًا"])),
 ("دورك الآن!","والآن دورك: ماذا تفعل لو غطى الغبار الألواح الشمسية؟",make_question(lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)))]),
"ka02":("الذكاء الاصطناعي · للأطفال","البيانات مع NumPy",[
 ("أرقام كثيرة","صورة واحدة فيها آلاف الأرقام! كيف نرتبها ونحسبها؟",sc_ka02_hook),
 ("١. جدول مرتب","نرتب الأرقام في جدول من صفوف وأعمدة، كدفتر منظم.",sc_ka02_s1),
 ("٢. عملية على الكل","ثم نعمل عملية واحدة على الجدول كله مرة واحدة، لا رقمًا رقمًا.",sc_ka02_s2),
 ("٣. سرعة البرق","مكتبة NumPy تفعل ذلك بسرعة البرق، فيتعلم الحاسوب أسرع.",sc_ka02_s3),
 ("أرقام مرتبة","إذن: جدول مرتب، وعملية على الكل، وسرعة كبيرة.",make_recap(["جدول مرتب","عملية على الكل","سرعة كبيرة"])),
 ("دورك الآن!","والآن دورك: أين ترى جداول الأرقام في حياتك؟",make_question(lambda d,x,y,t:robot(d,x,y+40,0.95)))]),
"kv02":("الروفر · للأطفال","عجل أم أرجل؟",[
 ("كيف يتحرك؟","على المريخ صخور ورمال! هل يمشي الروفر بعجل أم بأرجل؟",sc_kv02_hook),
 ("١. العجل السهل","العجل سريع وبسيط على الطريق السهل المستوي.",sc_kv02_s1),
 ("٢. ست عجلات","لذلك لروفرات المريخ ست عجلات تتسلق الصخور وتتوازن.",sc_kv02_s2),
 ("٣. الأرجل البطيئة","الأرجل تتخطى العوائق الكبيرة، لكنها بطيئة ومعقدة.",sc_kv02_s3),
 ("اختيار ذكي","إذن: عجل للسهل، وست عجلات للصخور، وأرجل للعوائق.",make_recap(["عجل للسهل","ست عجلات للصخور","أرجل للعوائق"])),
 ("دورك الآن!","والآن دورك: لو صممت روفرًا للرمال، ماذا تختار؟",make_question(lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)))]),
"kc09":("كيوب سات · للأطفال","من الفكرة إلى الإطلاق",[
 ("فكرة كبيرة","كل قمر يبدأ فكرة صغيرة في رأس مهندس! كيف يصل إلى الفضاء؟",sc_kc09_hook),
 ("١. رسم وتخطيط","نرسم القمر ونخطط مهمته: ماذا سيفعل في المدار؟",sc_kc09_s1),
 ("٢. بناء واختبار","ثم نبنيه ونختبره: نهزه ونبرده ونسخنه كأنه في الفضاء.",sc_kc09_s2),
 ("٣. الإطلاق","أخيرًا يحمله صاروخ إلى مداره، ويبدأ عمله فوق الأرض.",sc_kc09_s3),
 ("رحلة كاملة","إذن: فكرة ورسم، وبناء واختبار، ثم إطلاق.",make_recap(["فكرة ورسم","بناء واختبار","ثم إطلاق"])),
 ("دورك الآن!","والآن دورك: ما مهمة قمرك الصغير لو بنيته؟",make_question(lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)))])}

EN_BEATS={
"kc03":("Subsystems","CubeSat · for kids",["Many parts","1. Power","2. Brain and eye","3. One team","Working together","Your turn!"],
 ["The little satellite is not one box! Inside it are small systems, and every system has a job.","The power system makes electricity from the Sun and stores it in a battery for the dark.","The computer thinks, the camera sees, and the antenna talks to Earth.","And all the systems work together as one team, so if one part gets tired the others help.","So: power, brain eye and mouth, and one team.","Now your turn: what is the most important system in the little satellite? Why?"],
 ["Power and battery","Brain, eye, mouth","One team"],lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)),
"kv06":("Knowing Where You Are","Rover · for kids",["Where am I?","1. Counts steps","2. Landmarks","3. Tells Earth","It knows its place","Your turn!"],
 ["The rover is alone on Mars with no road map! How does it know where it is?","It counts its wheel turns step by step, so it knows how far and which way it went.","And it looks at the known rocks and hills around it, comparing them with pictures from above.","Then it sends its place to the scientists on Earth: I am exactly here!","So: it counts steps, sees landmarks, and tells Earth.","Now your turn: how do you know where you are in your neighbourhood without a phone?"],
 ["Counts steps","Sees landmarks","Tells Earth"],lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)),
"sk16":("Space Debris","Orbits · for kids",["Junk in space","1. Fast and dangerous","2. Watch and dodge","3. Cleaning matters","Clean space","Your turn!"],
 ["Around Earth fly old pieces of satellites and rockets! They are called space debris.","The pieces are small but very fast, and they can hurt a working satellite if they hit it.","So we watch the debris from Earth, and satellites move out of its way in time.","And new satellites come down at the end and burn up, so the junk does not grow.","So: fast debris, watching and dodging, and always cleaning.","Now your turn: why must we keep space clean?"],
 ["Fast debris","Watch and dodge","Always cleaning"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"sk10":("Attitude Control","Orbits · for kids",["Turning its face","1. Precise looking","2. Inner wheels","3. Right work","Steady direction","Your turn!"],
 ["A satellite has no hands and no steering wheel! How does it turn its face where it wants?","The camera must look at Earth precisely, or it will photograph empty space!","Inside it are small spinning wheels; when they speed up or slow down, the satellite turns the other way.","That way the panels stay toward the Sun and the camera toward Earth, and everything works right.","So: precise looking, inner wheels, and the right direction.","Now your turn: what happens if the camera turns away from Earth?"],
 ["Precise looking","Inner wheels","Right direction"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"kc02":("Structure and Sizes","CubeSat · for kids",["Shoebox size","1. Small cube","2. Stacking cubes","3. Strong frame","Small and strong","Your turn!"],
 ["Can you believe a satellite can be the size of a shoebox? That is a CubeSat!","Its unit is a cube only ten centimetres long, weighing about one kilogram.","And we stack two or three cubes on top of each other like building blocks, so it grows and carries more devices.","Its frame is strong and protects the devices from rocket shaking, Sun heat and space cold.","So: a small cube, stacking like blocks, and a strong frame.","Now your turn: how many cubes does your satellite need? Why?"],
 ["Small cube","Stacking cubes","Strong frame"],lambda d,x,y,t:ek5._cubesat(d,x,y,0.9))}

def build_videos():
 vids={}
 for stem,(eyebrow,title,beats) in VIDEOS_AR.items():vids[stem]=("ar",eyebrow,title,beats)
 for stem,(title,eyebrow,btitles,caps,cards,qdraw) in EN_BEATS.items():
  ar_beats=ek7.VIDEOS_AR[stem][2];beats=[]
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
