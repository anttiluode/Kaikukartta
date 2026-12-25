"""Check how typical separation grows with population."""
import experiment as e
import json
data=[]
for n in (64,128,256,512):
    e.N=n
    for seed in (5,17,29):
        data.append([n,seed,*e.run(seed,'tempo',scale=True)])
        print(data[-1],flush=True)
(e.p/'scale.json').write_text(json.dumps(data))
