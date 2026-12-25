import json,numpy as np
from probes import packet
d=json.load(open('final.json'))
for r in d[12:18]:
    r['fixed']=packet(r['m'],r['c'],2,.0125)
for key in ['fixed','matched']:
    a=[]
    for r in d[12:17]:
        b,t=np.mean(r['cycles'][-4:],axis=0)[1:3]
        a.append(float(r[key]*t/b))
    print(key,a,np.ptp(a)/a[2]*100)
for r in d:
    assert len(r['trace'])>5*(len(r['frames'])-1)
    assert len(r['cycles'])>=4
s=open('viewer.in',encoding='utf-8-sig').read()
open('index.html','w',encoding='utf8').write(s.replace('DATA',json.dumps(d,separators=(',',':'),allow_nan=False)))
