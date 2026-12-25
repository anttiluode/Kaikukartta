"""Separate checks. same: page carries sim.js. field: full nonlinear field, second order grid, energy centroid. noise: how exact the timing must be."""
import sys, numpy as np
R2=np.sqrt(2)
def force(p,al): s=1-p*p; return p*s*(1+1.5*al*s)
def lead(k): return 2*R2*(1/(1+2*k*k)+2/(4+2*k*k))
def send(cs,k,al,h=.05,L=110,s=7.):
    x=np.arange(-L,L+h/2,h); w=np.sqrt(k*k+2); vg=k/w; dt=.4*h
    b=np.ones_like(x)
    for i,c in enumerate(cs): b*=np.tanh((x-c)/R2)*(1 if i%2==0 else -1)
    r=0*b
    if al:
        for _ in range(int(60/dt)):
            r[1:-1]+=dt*((b[2:]+b[:-2]-2*b[1:-1])/h**2+force(b[1:-1],al)-r[1:-1]); b+=dt*r
        r[:]=0
    z=x+45; e=1e-4*np.exp(-z*z/(2*s*s)); p=b+e*np.cos(k*z); q=e*w*np.sin(k*z)+vg*z/s**2*e*np.cos(k*z)
    for _ in range(int(90/vg/dt)):
        for P,Q in((p,q),(b,r)):
            Q[1:-1]+=dt*((P[2:]+P[:-2]-2*P[1:-1])/h**2+force(P[1:-1],al)); P+=dt*Q
    d=p-b; E=(q-r)**2+np.gradient(d,h)**2+2*d*d; f=x>25
    return E[x<-20].sum()/E.sum(),(x[f]*E[f]).sum()/E[f].sum()
def field():
    print('energy sent back, and lead against theory')
    for k in(1.,1.5,2.):
        r0,x0=send((),k,0)
        for name,cs,al in(('no wall',(),0),('one',(0.,),0),('two',(-9.,9.),0),('three',(-16.,0.,16.),0),('one, altered',(0.,),.5)):
            r,x=send(cs,k,al); print(f'  pitch {k} {name:13s} {r:.2e}  {x-x0:.3f}'+('' if al else f'  {len(cs)*lead(k):.3f}'))
def noise():
    rng=np.random.default_rng(1); k=np.array([1,1.6,2.4]); s=lead(k); m=4000
    print('right count of 0-4 walls, distance unknown, pitches 1, 1.6, 2.4')
    for sig in(.05,.1,.2,.3,.5):
        n=rng.integers(0,5,m); y=84-n[:,None]*s+rng.normal(0,sig,(m,3))
        c=np.stack([y+j*s for j in range(5)]); g=((c-c.mean(2,keepdims=True))**2).sum(2).argmin(0)
        print(f'  error {sig} in distance: {100*(g==n).mean():.0f}%')
def same():
    print('index.html carries sim.js:',open('sim.js',encoding='utf8').read() in open('index.html',encoding='utf8').read())
if __name__=='__main__':
    for n in sys.argv[1:] or['same','noise','field']: globals()[n]()
