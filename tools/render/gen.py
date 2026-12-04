import re,sys,os
def load(path):
    d={}
    for blk in open(path).read().split('\n\n')[1:]:
        ls=blk.strip().split('\n')
        if len(ls)<2: continue
        d[ls[0].split()[0]]=re.split(r'(?<=[.!?؟])\s+',ls[1].strip())
    return d
def build(lab,fixes,outdir='/tmp/fx/out'):
    os.makedirs(outdir,exist_ok=True)
    en=load(f'/downloads/'+('robotics-adult' if lab=='robotics' else 'adult-'+lab)+'-en.md'); ar=load(f'/downloads/'+('robotics-adult' if lab=='robotics' else 'adult-'+lab)+'-ar.md')
    names=[]
    for vid,(be,ba,fx) in fixes.items():
        for L,src,b,suf in (('en',en,be,'adult'),('ar',ar,ba,'adultar')):
            s=list(src[vid]); assert len(s)>=3,(vid,L)
            n0=len(s)
            for idx,(e,a) in fx.items():
                s[idx]=e if L=='en' else a
            s[0]=s[0]+' '+b
            fn=f'{outdir}/{vid}-{suf}.txt'; open(fn,'w').write(' '.join(s)+'\n'); names.append(fn)
    return names
