import subprocess,re,json,glob,sys,os
def sents(p): return [x for x in re.split(r'(?<=[.?!؟])\s+',open(p,encoding='utf-8').read().strip()) if x]
def run(CH,pat,outf):
    out={}
    for v,ch in CH.items():
        f=glob.glob(pat.format(v=v))[0]
        dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
        err=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-33dB:d=0.2','-f','null','-'],capture_output=True,text=True).stderr
        st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',err)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',err)]
        gaps=[(a+b)/2 for a,b in zip(st,en) if a>0.3 and b<dur-0.3]
        words=[len(c.split()) for c in ch];tot=sum(words);cum=0;b=[0.0];used=-1
        for i,w in enumerate(words[:-1]):
            cum+=w;tgt=cum/tot*(dur-0.2)
            c=[(abs(g-tgt),j) for j,g in enumerate(gaps) if j>used and g>b[-1]+0.6]
            best=min(c) if c else None
            if best and best[0]<2.2:used=best[1];b.append(round(gaps[best[1]],2))
            else:b.append(round(max(tgt,b[-1]+0.8),2))
        total=round(dur+0.4,2)
        out[v]={'dur':total,'caps':[[b[i],(b[i+1] if i+1<len(b) else total),ch[i]] for i in range(len(ch))]}
        print(v,total,[c[0] for c in out[v]['caps']])
    json.dump(out,open(outf,'w'),ensure_ascii=False)

ids=sys.argv[2:];lang=sys.argv[1]
D='/home/sandbox/Nujoom/scripts/robotics-kids/'
sfx='kidsar' if lang=='ar' else 'kids'
CH={v:sents(f'{D}{v}-{sfx}.txt') for v in ids}
outf='/tmp/cs/beats-ar.json' if lang=='ar' else '/tmp/cs/beats.json'
old=json.load(open(outf)) if os.path.exists(outf) else {}
import io,contextlib
run(CH,'/downloads/{v}-'+sfx+'-*.wav','/tmp/cs/_tmp.json')
old.update(json.load(open('/tmp/cs/_tmp.json')));json.dump(old,open(outf,'w'),ensure_ascii=False)
