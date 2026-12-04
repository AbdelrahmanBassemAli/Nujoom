import json,sys
# id: (title en, ar, [caption idx1.. entries: list of (icon, en, ar)])
D={
'ohm':("OHM'S LAW AND RESISTORS","قانون أوم والمقاومات",[
 [('led','LED','صمام'),('resistor','HELPER?','مساعد؟')],
 [('led','GREEDY LED','صمام شره')],
 [('battery','TOO MUCH','كثير جدًا'),('flame','BURNS OUT','يحترق')],
 [('resistor','RESISTOR','مقاومة')],
 [('battery','VOLTAGE PUSHES','الجهد يدفع'),('resistor','RESISTANCE HOLDS','المقاومة تمنع'),('wave','CURRENT FLOWS','التيار يجري')],
 [('resistor','SMALL RESISTOR','مقاومة صغيرة'),('led','SAFE','آمن'),('star','SHINES','يضيء')]]),
'brd':("THE BREADBOARD","لوحة التجارب",[
 [('board','BREADBOARD','لوحة التجارب')],
 [('board','JUST HOLES?','مجرد ثقوب؟'),('sparks','HIDDEN STRIPS','شرائح مخفية')],
 [('plug','POWER RAILS','خطوط الطاقة'),('bolt','POWER','طاقة')],
 [('board','5 HOLES','٥ ثقوب'),('wire','CONNECTED','متصلة')],
 [('cross','NO GLUE','بلا غراء'),('cross','NO FIRE','بلا نار'),('cross','NO SOLDER','بلا لحام')],
 [('bug','OOPS!','أوه!')],
 [('wire','PULL THE WIRE','اسحب السلك'),('check','TRY AGAIN','حاول مجددًا')]]),
'sig':("DIGITAL AND ANALOG","رقمي وتناظري",[
 [('switch','ON OR OFF','تشغيل أو إيقاف'),('bell','DOORBELL','جرس الباب')],
 [('square','DIGITAL','رقمي')],
 [('moon','DARK','مظلم'),('star','BRIGHT','ساطع')],
 [('wave','ANALOG','تناظري')],
 [('switch','SWITCH','مفتاح'),('led|ledoff','DIGITAL LIGHT','ضوء رقمي')],
 [('knob','DIMMER KNOB','مفتاح التعتيم'),('led','ANALOG LIGHT','ضوء تناظري')]]),
'pwm':("PWM","تعديل عرض النبضة",[
 [('chip','PIN','طرف'),('ledoff','DIM?','خافت؟')],
 [('led|ledoff','BLINK FAST','وميض سريع')],
 [('square','ON OFF ON OFF','تشغيل إيقاف تشغيل إيقاف')],
 [('square','ON A LITTLE','قليلًا'),('ledoff','DIM','خافت')],
 [('square','ON ALL THE TIME','دائمًا'),('led','BRIGHT','ساطع')],
 [('eye','YOUR EYES','عيناك'),('mix','AVERAGE','المتوسط')]]),
}
exec(open('/tmp/cs/rbk_data2.py').read())
only=sys.argv[1:]
js=["const S={};const bnc=(t,k=6,a=8)=>Math.abs(Math.sin(t*k))*a;"]
tr={'TRY THE LESSON':'جرّب الدرس'}
for v,(te,ta,segs) in D.items():
    if only and v not in only: continue
    tr[te]=ta
    js.append(f"S.{v}=()=>{{const b=CFG.caps.map(c=>c[0]),n=CFG.caps.length;")
    js.append(f"const ttl=BIG({json.dumps(te)},{min(54,int(800/(len(te)*0.66+1)))});const st=[0,1,2].map(i=>icon2(['star','bolt','star'][i]));")
    js.append("const bt=CFG.caps[n-2][2].split(' ');const h=Math.ceil(bt.length/2);const tg1=BIG(bt.slice(0,h).join(' '),44,'#fff'),tg2=BIG(bt.slice(h).join(' '),44);const cta=BIG('TRY THE LESSON',48,'#7be08a');if(AR)[tg1,tg2].forEach(q=>{q.setAttribute('direction','rtl');q.style.unicodeBidi='plaintext'});")
    js.append("const items=[];")
    for k,seg in enumerate(segs,1):
        for e,a in [(x[1],x[2]) for x in seg]: tr[e]=a
        sc=2.0 if len(seg)<=1 else (1.7 if len(seg)==2 else 1.35)
        lst=[]
        for ic,e,a in seg:
            if '|' in ic:
                x,y=ic.split('|'); lst.append(f"[mkItem({json.dumps(x)},{json.dumps(e)},{sc}),mkItem({json.dumps(y)},'',{sc})]")
            else: lst.append(f"[mkItem({json.dumps(ic)},{json.dumps(e)},{sc})]")
        js.append(f"items.push({{k:{k},g:[{','.join(lst)}]}});")
    js.append("""return t=>{
 const sh=(t>=b[0]&&t<b[1]);setO(ttl,vis(t,b[0],b[1],.2));tr(ttl,560,300+Math.sin(t*3)*5);st.forEach((s,i)=>{setO(s,vis(t,b[0],b[1],.2));tr(s,330+i*230,420-bnc(t+i*.4,5,22),1.2,Math.sin(t*3+i)*12)});
 items.forEach(it=>{const a=b[it.k],e=b[it.k+1];const m=it.g.length;it.g.forEach((pr,i)=>{const x=(m===1?560:(340+i*(440/(m-1)))),y=290+Math.sin(t*4+i)*6-bnc(t+i,5,10);const on=vis(t,a,e,.25);const pop=ease(ph(t,a+i*.25,a+i*.25+.4));const s=1+.15*(1-pop);
  const bl=pr.length>1;pr.forEach((g,j)=>{let o=on*pop;if(bl){const f=Math.floor(t*3)%2===0;o*=(j===0)===f?1:0}setO(g,o);tr(g,x,y,s)})})});
 setO(tg1,vis(t,b[n-2],b[n-1],.2));setO(tg2,vis(t,b[n-2],b[n-1],.2));tr(tg1,560,250);tr(tg2,560,320);
 setO(cta,t>=b[n-1]?1:0);tr(cta,560,300+Math.sin(t*5)*6,1)}};""")
js.append("Object.assign(TRK,"+json.dumps(tr,ensure_ascii=False)+");")
open('mid_rbk.txt','w',encoding='utf-8').write("\n".join(js)+"\n")
