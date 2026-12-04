import subprocess,re,json,glob,sys,os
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


def sents(p): return [x for x in re.split(r'(?<=[.?!؟])\s+',open(p,encoding='utf-8').read().strip()) if x]
D='/home/sandbox/Nujoom/scripts/rover/'
for lang,sfx,out,pat in (('en','kids','/tmp/kid2/beats.json','/downloads/kv01-kids-*.wav'),('ar','kidsar','/tmp/kidar/beats.json','/downloads/kv01-kidsar-*.wav')):
    p=sents(D+'kv01-'+sfx+'.txt')
    assert len(p)==9,len(p)
    ch=[p[0],p[1]+' '+p[2],p[3],p[4],p[5]+' '+p[6],p[7],p[8]]
    run({'kv01':ch},pat,'/tmp/_k.json')
    json.dump(json.load(open('/tmp/_k.json')),open(out,'w'),ensure_ascii=False)
