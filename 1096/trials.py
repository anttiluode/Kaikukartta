from field import run
import numpy as np
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
cases=[('anchor',24),('anchor',56)]+[('test',d) for d in [27,31,36,41,46,51,60,65]]+[('scale',40,.8),('scale',40,1.25),('scale',55,.9),('scale',25,1.4)]+[('soft',36,1,.09),('hard',36,1,.27),('alone',36,1,.18,None),('quiet',36,1,0),('original',36,1,.18,0,0),('both',36,1,.18,.14,0),('late',36,1,.18,.14,0,12),('both II',36,1,.18,.14),('reverse',36,1,0,.18)]+[('mesh',36,1,.18,0,al,0,h) for al in [0,.5] for h in [.1,.025]]
def setup(kind,d,m=1,a=.18,b=0,alpha=.5,delay=0,h=.05):return locals()
def calc(i):
    kw=setup(*cases[i]);kind=kw.pop('kind')
    z,f=run(**kw,save=i in [4,18,19,21])
    np.savez('cache/%d.npz'%i,z=z,f=f)
    print(i,kind,flush=True)
if __name__=='__main__':
    Path('cache').mkdir(exist_ok=True)
    with ThreadPoolExecutor(2) as pool:list(pool.map(calc,range(len(cases))))
