import json,csv,sustained
from trials import cases,setup
from listen import *
from standard import standard
K=standard()
R=[];movies={};raw=[];rng=np.random.default_rng(42)
for i,c in enumerate(cases):
    kw=setup(*c)
    d=np.load('cache/%d.npz'%i)
    z=d['z']; raw.append(z)
    if d['f'].size:
        f=d['f'];movies[i]=np.clip(np.arcsinh((f-f[0])*600)*35,-127,127).astype(int).tolist()
    t=listen(*z[:2])
    def first(y):
        hits=np.flatnonzero(abs(y)>1e-6)
        return int(hits[0]) if len(hits) else None
    R.append(dict(**kw,W=z[0,0],truth=c[1]/z[0,0],tick=t,hit=first(z[1]),other=first(z[3]),peakA=max(abs(z[1])),peakB=max(abs(z[3]))))
s,o=calibrate([(r['tick'],r['truth']) for r in R[:2]])
def estimates(t):
    if t is None:return None,None
    return s*t+o,K*(t+.75)/2
for i,r in enumerate(R):
    r['fit'],r['front']=estimates(r['tick'])
    if i==22:r['fit'],r['front']=estimates(listen(*raw[i][2:4]))
for key in ['fit','front']:
    e=[100*abs(r[key]/r['truth']-1) for r in R[2:14]]
    print(key,np.mean(e),max(e),R[4][key])
print('constants',s,o,K)
for i in [4,18,19,20,21,22,23,24,25,26]:
    r=R[i];print(i,r['hit'],r['other'],r['fit'],r['peakA'])
with open('results.csv','w',newline='') as f:
    w=csv.DictWriter(f,fieldnames=R[0].keys());w.writeheader();w.writerows(R)
noise=[]
for sigma in [0,1e-7,2e-7,3e-7,5e-7,1e-6,2e-6,3e-6]:
    success=0;false=0
    for _ in range(100):
        false+=bool(np.any(abs(raw[16][1]+rng.normal(0,sigma,len(raw[16][1])))>1e-6))
        for i in range(2,14):
            z=raw[i];t=listen(z[0],z[1]+rng.normal(0,sigma,len(z[1])))
            success+=t!=None and abs((s*t+o)/R[i]['truth']-1)<.05
    noise.append([sigma,round(success/12,2),false])
print(noise)
for i,v in movies.items():
    R[i]['log']=[np.round(raw[i][0],5).tolist()]+[np.log10(np.maximum(abs(raw[i][k]),1e-12)).round(3).tolist() for k in (1,3)]
payload=json.dumps(dict(rows=R,movies=movies,noise=noise,robust=sustained.evaluate()),separators=(',',':'),allow_nan=False)
open('index.html','w',encoding='utf8').write(open('viewer.in',encoding='utf-8-sig').read().replace('PAYLOAD',payload))
