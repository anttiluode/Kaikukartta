import numpy as np
from listen import listen,calibrate
rng=np.random.default_rng(42)
data=[np.load('cache/%d.npz'%i)['z'] for i in range(17)]
from trials import cases
def sustained(y):
    return np.sqrt(np.convolve(y*y,np.ones(16)/16,'full')[:len(y)])
def decision(z):
    return listen(z[0],sustained(z[1]),3e-6)
def true(i):return cases[i][1]/data[i][0,0]
a,b=calibrate([(decision(data[i]),true(i)) for i in [0,1]])
def evaluate():
    out=[]
    for sigma in [0,1e-7,2e-7,3e-7,5e-7,1e-6,2e-6,3e-6]:
        success=0;false=0
        for _ in range(100):
            false+=bool(np.any(sustained(data[16][1]+rng.normal(0,sigma,len(data[16][1])))>3e-6))
            for i in range(2,14):
                z=data[i];t=decision([z[0],z[1]+rng.normal(0,sigma,len(z[1]))])
                success+=t is not None and abs((a*t+b)/true(i)-1)<.05
        out.append([sigma,round(success/12,2),false])
    return out
if __name__=='__main__':print(evaluate())
