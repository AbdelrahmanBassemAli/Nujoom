#!/usr/bin/env python3
"""Kids batch 9: Arabic kv08/btn/kc04/var/kc06 + English sk15/kv04/ka02/kv02/kc09."""
import argparse, importlib.util, math
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
spec=importlib.util.spec_from_file_location("ek8",ROOT/"scripts"/"export-kids8.py")
ek8=importlib.util.module_from_spec(spec);spec.loader.exec_module(ek8)
ek2=ek8.ek2; ek4=ek8.ek4; ek5=ek8.ek5
CX,CY=ek2.CX,ek2.CY
TEAL,WHITE,CREAM,YEL,PINK,CORAL,MINT,SKY,LILAC,BLUE,DBLUE,GREEN,DGREEN,ORANGE,GREY,DGREY,RED,PURPLE=(ek2.TEAL,ek2.WHITE,ek2.CREAM,ek2.YEL,ek2.PINK,ek2.CORAL,ek2.MINT,ek2.SKY,ek2.LILAC,ek2.BLUE,ek2.DBLUE,ek2.GREEN,ek2.DGREEN,ek2.ORANGE,ek2.GREY,ek2.DGREY,ek2.RED,ek2.PURPLE)
ease,pop,ground,arrow,star4=ek2.ease,ek2.pop,ek2.ground,ek2.arrow,ek2.star4
earth,moon,sun,mars,kid=ek2.earth,ek2.moon,ek2.sun,ek2.mars,ek2.kid
chip,text,satellite,robot,phone=ek2.chip,ek2.text,ek2.satellite,ek2.robot,ek2.phone
make_recap,make_question=ek2.make_recap,ek2.make_question
ek2.TR.update({
"كيف يجد طريقه في الفضاء؟":"how does it find its way in space?","أين أنا؟":"where am I?","١. يعرف مكانه أولًا":"1. knows its place first","٢. يختار الطريق للهدف":"2. chooses the route","يصحح طريقه قليلًا قليلًا":"corrects little by little","٣. يصحح وهو يمشي":"3. corrects as it goes",
"من أين تأتي طاقته؟":"where does its power come from?","١. ألواح تشرب ضوء الشمس":"1. panels drink sunlight","بطارية الليل":"night battery","٢. بطارية لليل البارد":"2. battery for cold night","ينام ويوفر":"sleeps and saves","يستيقظ للعمل":"wakes to work","٣. يوفر الطاقة بحكمة":"3. saves power wisely",
"أرقام كثيرة... كيف نرتبها؟":"many numbers... how to sort them?","صفوف وأعمدة":"rows and columns","١. جدول مرتب من الأرقام":"1. a tidy table of numbers","٢. عملية واحدة على الكل":"2. one operation on all","بسرعة البرق!":"lightning fast!","٣. NumPy يحسب بسرعة":"3. NumPy calculates fast",
"عجل أم أرجل؟":"wheels or legs?","سريع وبسيط":"fast and simple","١. العجل للطريق السهل":"1. wheels for easy ground","٢. ست عجلات تتسلق الصخور":"2. six wheels climb rocks","يخطو فوق العوائق":"steps over obstacles","لكن ببطء":"but slowly","٣. الأرجل تتخطى... ببطء":"3. legs step over... slowly",
"من فكرة إلى الفضاء؟":"from idea to space?","١. نرسم ونخطط المهمة":"1. draw and plan the mission","نختبره":"we test it","نهزه ونبرده":"shake it, chill it","٢. نبنيه ونختبره جيدًا":"2. build and test it well","إلى المدار!":"to orbit!","٣. صاروخ يحمله للمدار":"3. a rocket carries it up"})

# kv08 remote control vs autonomy
def sc_kv08_hook(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.0);text(d,(700,250),"?",56,YEL);chip(d,CX,140,"من يقود الروفر؟",27)
def sc_kv08_s1(d,p,t):
 earth(d,220,270,45);mars(d,760,300,50);ek4._rover(d,760,240,0.7)
 arrow(d,290,255,660,240,TEAL,6);chip(d,480,200,"إشارة بطيئة...",24);chip(d,CX,140,"١. الأرض بعيدة جدًا",27)
def sc_kv08_s2(d,p,t):
 ground(d,380,fill=(120,62,48))
 for i in range(3):d.polygon([(560+i*90,380),(605+i*90,310),(650+i*90,380)],fill=GREY)
 ek4._rover(d,400,305,1.0);arrow(d,480,300,560,320,CORAL,6);chip(d,CX,140,"٢. يرى الخطر بنفسه",27)
def sc_kv08_s3(d,p,t):
 ground(d,380,fill=(120,62,48));ek4._rover(d,430,305,1.0)
 chip(d,710,240,"يقف ويلف",24);chip(d,710,320,"ثم يكمل",24);chip(d,CX,140,"٣. يقرر وحده بسرعة",27)
# btn buttons
def sc_btn_hook(d,p,t):
 d.rounded_rectangle([380,220,580,380],20,fill=DBLUE);d.ellipse([450,265,510,325],fill=RED)
 text(d,(700,270),"?",56,YEL);chip(d,CX,140,"ماذا يفعل الزر؟",27)
def sc_btn_s1(d,p,t):
 d.rounded_rectangle([380,220,580,380],20,fill=DBLUE);d.ellipse([450,265,510,325],fill=RED)
 arrow(d,480,190,480,255,YEL,8);chip(d,720,280,"إصبع يضغط",24);chip(d,CX,140,"١. تضغط الزر",27)
def sc_btn_s2(d,p,t):
 d.rounded_rectangle([300,240,520,360],16,fill=DBLUE);d.ellipse([380,270,440,330],fill=MINT)
 arrow(d,540,300,640,300,TEAL,7);chip(d,740,300,"إشارة!",26);chip(d,CX,140,"٢. إشارة كهربائية تسري",27)
def sc_btn_s3(d,p,t):
 robot(d,430,320,1.05);star4(d,650,230,24,YEL);star4(d,720,300,18,PINK)
 chip(d,700,380,"الروبوت يتحرك!",24);chip(d,CX,140,"٣. الروبوت يستجيب",27)
# kc04 power and panels
def sc_kc04_hook(d,p,t):
 ek5._cubesat(d,480,285,1.1);text(d,(720,250),"?",56,YEL);chip(d,CX,140,"من أين كهرباء القمر؟",27)
def sc_kc04_s1(d,p,t):
 sun(d,180,200,36,t);ek5._cubesat(d,600,285,1.05)
 for i in range(3):arrow(d,250,215+i*45,460,255+i*30,YEL,6)
 chip(d,CX,140,"١. ألواح تصنع الكهرباء",27)
def sc_kc04_s2(d,p,t):
 ek5._cubesat(d,400,285,1.0)
 d.rounded_rectangle([620,280,780,360],12,outline=MINT,width=6);d.rectangle([632,292,632+110*ease(p),348],fill=MINT)
 chip(d,700,240,"بطارية ممتلئة",24);chip(d,CX,140,"٢. بطارية تخزن الفائض",27)
def sc_kc04_s3(d,p,t):
 earth(d,480,470,150);ek5._cubesat(d,480,250,1.0);moon(d,780,170,28)
 chip(d,700,320,"في الظل يعيش",23);chip(d,CX,140,"٣. في الظل على البطارية",27)
# var variables
def sc_var_hook(d,p,t):
 d.rounded_rectangle([380,210,580,390],16,fill=CREAM);text(d,(480,300),"؟",64,DBLUE)
 chip(d,CX,140,"صندوق يحفظ رقمًا؟",27)
def sc_var_s1(d,p,t):
 d.rounded_rectangle([330,210,560,390],16,fill=CREAM);text(d,(445,290),"score",34,DBLUE);text(d,(445,345),"= 5",40,CORAL)
 chip(d,720,300,"اسم وقيمة",24);chip(d,CX,140,"١. صندوق له اسم",27)
def sc_var_s2(d,p,t):
 d.rounded_rectangle([330,210,560,390],16,fill=CREAM);text(d,(445,290),"score",34,DBLUE);text(d,(445,345),"= 6",40,CORAL)
 chip(d,720,260,"نزيد واحدًا",24);chip(d,720,330,"القيمة تتغير",24);chip(d,CX,140,"٢. القيمة تتغير",27)
def sc_var_s3(d,p,t):
 robot(d,400,320,1.0);chip(d,690,250,"النقاط: ٦",26);chip(d,690,330,"السرعة: ٣",26)
 chip(d,CX,140,"٣. البرنامج يتذكر",27)
# kc06 communications
def sc_kc06_hook(d,p,t):
 ek5._cubesat(d,400,270,1.0);earth(d,740,330,55);text(d,(580,200),"?",52,YEL)
 chip(d,CX,140,"كيف يتكلم القمر؟",27)
def sc_kc06_s1(d,p,t):
 ek5._cubesat(d,350,270,0.95)
 for i in range(3):
  r=40+i*35+20*ease(p);d.arc([350-r,270-r,350+r,270+r],-50,50,fill=TEAL,width=6)
 chip(d,720,300,"موجات راديو",24);chip(d,CX,140,"١. موجات تحمل الرسائل",27)
def sc_kc06_s2(d,p,t):
 ek5._cubesat(d,320,240,0.85);arrow(d,430,270,620,330,TEAL,6)
 d.polygon([(640,400),(720,300),(800,400)],fill=GREY);d.ellipse([680,290,760,340],fill=SKY)
 chip(d,720,240,"محطة أرضية",24);chip(d,CX,140,"٢. طبق كبير يستقبل",27)
def sc_kc06_s3(d,p,t):
 earth(d,300,320,50);ek5._cubesat(d,680,250,0.95);arrow(d,390,300,580,270,CORAL,6)
 chip(d,500,380,"أوامر جديدة",24);chip(d,CX,140,"٣. والأرض ترد بالأوامر",27)

VIDEOS_AR={
"kv08":("الروفر · للأطفال","التحكم عن بعد والاستقلالية",[
 ("من يقود؟","الروفر على المريخ وحيد! من يقوده من الأرض البعيدة؟",sc_kv08_hook),
 ("١. إشارة بطيئة","إشارة الراديو من الأرض تحتاج دقائق لتصل، فلا قيادة لحظية!",sc_kv08_s1),
 ("٢. يرى بنفسه","لذلك يرى الروفر الصخور والحفر بحساساته وكاميراته.",sc_kv08_s2),
 ("٣. يقرر وحده","ويقرر وحده بسرعة: يقف، ويلف، ثم يكمل طريقه بأمان.",sc_kv08_s3),
 ("سائق ذكي","إذن: إشارة بطيئة، وعيون يقظة، وقرار سريع وحده.",make_recap(["إشارة بطيئة","عيون يقظة","قرار وحده"])),
 ("دورك الآن!","والآن دورك: متى تحتاج أن تقرر وحدك بسرعة؟",make_question(lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)))]),
"btn":("الروبوتات · للأطفال","الأزرار",[
 ("زر صغير","زر صغير أحمر! ماذا يحدث عندما تضغطه؟",sc_btn_hook),
 ("١. الضغطة","إصبعك يضغط الزر فيغلق دائرة كهربائية صغيرة.",sc_btn_s1),
 ("٢. الإشارة","تسري إشارة كهربائية تقول للمتحكم: لقد ضُغط الزر!",sc_btn_s2),
 ("٣. الاستجابة","فيستجيب الروبوت فورًا: يتحرك، أو يضيء، أو يصدر صوتًا.",sc_btn_s3),
 ("ضغطة واحدة","إذن: ضغطة، ثم إشارة، ثم استجابة.",make_recap(["ضغطة","إشارة","استجابة"])),
 ("دورك الآن!","والآن دورك: ماذا يفعل زر الجرس في بيتك؟",make_question(lambda d,x,y,t:robot(d,x,y+40,0.95)))]),
"kc04":("كيوب سات · للأطفال","الطاقة والألواح",[
 ("كهرباء من أين؟","القمر الصغير في الفضاء بلا مقبس كهرباء! من أين طاقته؟",sc_kc04_hook),
 ("١. الألواح","ألواحه الشمسية تحول ضوء الشمس إلى كهرباء.",sc_kc04_s1),
 ("٢. البطارية","والبطارية تخزن الكهرباء الفائضة لوقت الحاجة.",sc_kc04_s2),
 ("٣. الظل","وعندما يمر في ظل الأرض، يعيش على بطاريته حتى يعود الضوء.",sc_kc04_s3),
 ("طاقة الشمس","إذن: ألواح تصنع، وبطارية تخزن، وظل محسوب.",make_recap(["ألواح تصنع","بطارية تخزن","ظل محسوب"])),
 ("دورك الآن!","والآن دورك: لماذا تحتاج البطارية إذا كانت الشمس موجودة؟",make_question(lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)))]),
"var":("البرمجة · للأطفال","المتغيرات",[
 ("صندوق سحري","في البرمجة صندوق سحري يحفظ الأرقام! ما اسمه؟",sc_var_hook),
 ("١. اسم وقيمة","اسمه متغير، وله اسم مثل النقاط، وقيمة مثل خمسة.",sc_var_s1),
 ("٢. قيمة تتغير","وكلما كسبت نقطة، تتغير القيمة داخل الصندوق نفسه.",sc_var_s2),
 ("٣. ذاكرة البرنامج","هكذا يتذكر البرنامج النقاط والسرعة وأسماء اللاعبين.",sc_var_s3),
 ("صناديق ذكية","إذن: اسم، وقيمة، وتغيير عند الحاجة.",make_recap(["اسم","قيمة","تغيير"])),
 ("دورك الآن!","والآن دورك: ما المتغيرات في لعبتك المفضلة؟",make_question(lambda d,x,y,t:robot(d,x,y+40,0.95)))]),
"kc06":("كيوب سات · للأطفال","الاتصالات",[
 ("قمر يتكلم؟","القمر الصغير بعيد فوق الأرض! كيف يكلمنا؟",sc_kc06_hook),
 ("١. موجات راديو","يرسل موجات راديو تحمل صوره وقياساته عبر الفضاء.",sc_kc06_s1),
 ("٢. محطة أرضية","وطبق كبير على الأرض يستقبل الموجات الضعيفة ويقويها.",sc_kc06_s2),
 ("٣. أوامر الأرض","والعلماء يردون بأوامر جديدة: صوّر هنا، وجرّب هذا!",sc_kc06_s3),
 ("حديث الفضاء","إذن: موجات ترسل، وطبق يستقبل، وأوامر تعود.",make_recap(["موجات ترسل","طبق يستقبل","أوامر تعود"])),
 ("دورك الآن!","والآن دورك: ماذا ستقول لقمرك الصغير؟",make_question(lambda d,x,y,t:ek5._cubesat(d,x,y,0.9)))])}

EN_BEATS={
"sk15":("Navigation in Space","Orbits · for kids",["Finding the way","1. Where am I?","2. Route to target","3. Always correcting","Smart navigation","Your turn!"],
 ["A lonely satellite in wide space with no road signs! How does it find its way?","First it knows exactly where it is, from the stars and signals from Earth.","Then it chooses the route to its target, and calculates how much fuel it needs.","And on the way it corrects its path little by little until it arrives safely.","So: know your place, choose the route, and correct as you go.","Now your turn: how do you find your way to a new place?"],
 ["Know your place","Choose the route","Always correcting"],lambda d,x,y,t:satellite(d,x,y,0.85)),
"kv04":("Power on Another World","Rover · for kids",["Power from where?","1. Sunlight","2. Night battery","3. Wise saving","Counted power","Your turn!"],
 ["On Mars there are no charging stations! Where does the rover's power come from?","Its solar panels drink sunlight and turn it into electricity.","And in the cold night it lives on the battery it charged during the day.","So it sleeps and saves its power, and wakes up for the important work.","So: Sun by day, battery by night, and saving always.","Now your turn: what if dust covers the solar panels?"],
 ["Sun by day","Battery by night","Saving always"],lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)),
"ka02":("Data with NumPy","AI · for kids",["Many numbers","1. Tidy table","2. One operation","3. Lightning speed","Tidy numbers","Your turn!"],
 ["One picture holds thousands of numbers! How do we sort and calculate them?","We arrange the numbers in a table of rows and columns, like a tidy notebook.","Then we do one operation on the whole table at once, not number by number.","The NumPy library does that at lightning speed, so the computer learns faster.","So: a tidy table, one operation on all, and great speed.","Now your turn: where do you see tables of numbers in your life?"],
 ["Tidy table","Operation on all","Great speed"],lambda d,x,y,t:robot(d,x,y+40,0.95)),
"kv02":("Wheels or Legs?","Rover · for kids",["How to move?","1. Easy wheels","2. Six wheels","3. Slow legs","Smart choice","Your turn!"],
 ["On Mars there are rocks and sand! Should the rover move on wheels or on legs?","Wheels are fast and simple on flat, easy ground.","That is why Mars rovers have six wheels that climb rocks and stay balanced.","Legs can step over big obstacles, but they are slow and complicated.","So: wheels for easy ground, six wheels for rocks, and legs for obstacles.","Now your turn: if you designed a rover for sand, what would you choose?"],
 ["Wheels for easy","Six wheels for rocks","Legs for obstacles"],lambda d,x,y,t:ek4._rover(d,x,y+45,0.85)),
"kc09":("From Idea to Launch","CubeSat · for kids",["Big idea","1. Draw and plan","2. Build and test","3. Launch","Full journey","Your turn!"],
 ["Every satellite starts as a small idea in an engineer's head! How does it reach space?","We draw the satellite and plan its mission: what will it do in orbit?","Then we build it and test it: shake it, chill it and heat it as if it were in space.","Finally a rocket carries it to its orbit, and it begins its work above Earth.","So: idea and drawing, building and testing, then launch.","Now your turn: what is your little satellite's mission if you build it?"],
 ["Idea and drawing","Build and test","Then launch"],lambda d,x,y,t:ek5._cubesat(d,x,y,0.9))}

def build_videos():
 vids={}
 for stem,(eyebrow,title,beats) in VIDEOS_AR.items():vids[stem]=("ar",eyebrow,title,beats)
 for stem,(title,eyebrow,btitles,caps,cards,qdraw) in EN_BEATS.items():
  ar_beats=ek8.VIDEOS_AR[stem][2];beats=[]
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
