import json,numpy as np
from probes import packet
runs=json.load(open('all.json'))
for r in runs[-6:]:
    b=np.mean(r['cycles'][-4:],axis=0)[1]
    r['matched']=packet(r['m'],r['c'],2*1.55611722/b,.0125)
    print(r['matched'])
json.dump(runs,open('data.json','w'))
for r in runs:
    t,b,p,v,a=np.mean(r['cycles'][-4:],axis=0)
    print(round(b,4),round(p,4),round(p/b,5),round(v,4),round(r.get('matched',0)*p/b,5))
    if r['g'] and r['h']==.05: print(np.round(np.array(r['cycles'])[:,2],2))
