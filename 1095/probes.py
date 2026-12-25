import numpy as np,json
from field import run
def packet(m,c,k,h=.025):
    x=np.arange(-56,56,h); dt=.35*h
    u=.0001*np.cos(k*x)*np.exp(-x*x/18)
    q=0*u
    def centroid():
        e=q*q+c*c*np.gradient(u,h)**2+2*m*m*u*u
        return np.sum(abs(x)*e)/sum_numpy(e)
    sum_numpy=np.sum
    for j in range(round(36/dt)+1):
        if j==round(16/dt): a=centroid(); start=j
        if j==round(36/dt): return (centroid()-a)/((j-start)*dt)
        q[1:-1]+=dt*((c/h)**2*(u[2:]+u[:-2]-2*u[1:-1])-2*m*m*u[1:-1])
        u+=dt*q
if __name__=='__main__':
 runs=json.load(open('runs.json'))
 for m,c in [(.6,1),(.8,1),(1,1),(1.2,1),(1.5,1),(1,.75)]:
    r=run(m,c=c,w=0)
    r['speed']=[packet(m,c,k,h) for k,h in [(2,.025),(10,.025),(10,.0125)]]
    print(r['speed'])
    runs.append(r)
 json.dump(runs,open('all.json','w'))
