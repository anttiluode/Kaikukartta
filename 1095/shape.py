import numpy as np,json
from field import run
from probes import packet
runs=json.load(open('data.json'))
for alpha in [-.5,.5,1]:
    r=run(w=0,alpha=alpha)
    b=np.mean(r['cycles'][-4:],axis=0)[1]
    r['matched']=packet(1,1,2*1.55611722/b,.0125)
    print(r['matched'],np.round(np.array(r['cycles'])[-6:],4))
    runs.append(r)
json.dump(runs,open('final.json','w'))
