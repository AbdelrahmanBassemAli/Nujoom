import subprocess,re,json,glob,sys
def sents(md):
    out={};cur=None
    for line in open(md,encoding='utf-8'):
        line=line.strip()
        m=re.match(r'^([a-z][a-z0-9]{2}) \(',line)
        if m: cur=m.group(1);continue
        if cur and line and not line.startswith('#'):
            out[cur]=[s for s in re.split(r'(?<=[.?!؟])\s+',line) if s];cur=None
    return out
SPLIT={'c02':['والسكك هي'],'c08':['وفي الكسوف']}
MERGE={'c06':[(4,5)],'a01':[(5,6),(5,6)]}
BR={}
def fix(ar):
    for v,ps in SPLIT.items():
        if v in ar:
            o=[]
            for x in ar[v]:
                for p in ps:
                    if p in x:
                        a,b=x.split(p,1);o+=[a.strip().rstrip('،'),p+b];break
                else:o.append(x)
            ar[v]=o
    for v,ms in MERGE.items():
        if v in ar:
            for a,b in ms:ar[v][a]=ar[v][a]+' '+ar[v][b];del ar[v][b]
    for v,(be,ba) in BR.items():
        for _ in range(ba):
            if v in ar and len(ar[v])>2: ar[v][0]=ar[v][0]+' '+ar[v][1];del ar[v][1]
    return ar
def fix_en(e):
    for v,(be,ba) in BR.items():
        for _ in range(be):
            if v in e and len(e[v])>2: e[v][0]=e[v][0]+' '+e[v][1];del e[v][1]
    return e
def run(lab,lang):
    en=fix_en(sents(f'/downloads/adult-{lab}-en.md'));ar=fix(sents(f'/downloads/adult-{lab}-ar.md'))
    CH=en if lang=='en' else ar
    pat='/downloads/{v}-adult-*.wav' if lang=='en' else '/downloads/{v}-adultar-*.wav'
    out={}
    for v,ch in CH.items():
        if len(sys.argv)>3 and v not in sys.argv[3:]: continue
        fs=glob.glob(pat.format(v=v))
        if not fs: continue
        f=fs[0]
        dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
        err=subprocess.run(['ffmpeg','-i',f,'-af','silencedetect=n=-33dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
        st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',err)];en_=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',err)]
        gaps=[(a+b)/2 for a,b in zip(st,en_) if a>0.3 and b<dur-0.3]
        words=[len(c.split()) for c in ch];tot=sum(words);cum=0;b=[0.0];used=-1
        for i,w in enumerate(words[:-1]):
            cum+=w;tgt=cum/tot*(dur-0.2)
            c=[(abs(g-tgt),j) for j,g in enumerate(gaps) if j>used and g>b[-1]+0.5]
            best=min(c) if c else None
            if best and best[0]<2.0:used=best[1];b.append(round(gaps[best[1]],2))
            else:b.append(round(max(tgt,b[-1]+0.7),2))
        total=round(dur+0.4,2)
        out[v]={'dur':total,'caps':[[b[i],(b[i+1] if i+1<len(b) else total),ch[i]] for i in range(len(ch))]}
        print(lang,v,total,len(ch),[x[0] for x in out[v]['caps']])
    return out
if __name__=='__main__':
    lab=sys.argv[1];lang=sys.argv[2]
    import glob as g,os as o
    import json as j;BR.update(j.load(open('/tmp/fx/'+{'space':'out','cubesat':'cs','ai':'ai','robotics':'rb','rover':'ro'}[lab]+'.bridges.json')))
    json.dump(run(lab,lang),open(f'/tmp/ad/beats{"-ar" if lang=="ar" else ""}.json','w'),ensure_ascii=False)
