import numpy as np,json
from scipy.special import erf
from scipy.signal import find_peaks
def run(m=1,g=0,c=1,h=.05,w=1.6,alpha=0):
    dt=h*h*.4 if g else h*.35
    x=np.arange(round(72/h)+1)*h
    p=erf(x/(w or 1.6)); v=np.full_like(x,float(m)); q=p*0
    if not w:
        for _ in range(round(48/dt)):
            u=p[1:-1]
            q[1:-1]+=dt*((c/h)**2*(p[2:]+p[:-2]-2*u)+m*m*u*(1-u*u)*(1+1.5*alpha*(1-u*u))-q[1:-1])
            p+=dt*q
        q=.035*x*np.exp(-x*x/4)
    a=[]; frames=[]
    for k in range(round(110/dt)+1):
        t=k*dt
        if k%max(1,round(.05/dt))==0:
            i=np.argmax(p>=.5)
            width=2*h*(i-1+(.5-p[i-1])/(p[i]-p[i-1]))
            a.append([t,width,p[round(1/h)],v[0]])
            if len(a)%10==1:frames.append(np.stack([p,v])[:,:round(6/h)+1:round(.1/h)].round(5).tolist())
        u=p[1:-1]
        f=u*(1-u*u)*(1+1.5*alpha*(1-u*u))
        if g:
            dv=(v[2:]+v[:-2]-2*v[1:-1])/h**2-.5*g*v[1:-1]*(1-u*u)**2
            d0=2*(v[1]-v[0])/h**2-.5*g*v[0]
        q[1:-1]+=dt*((c/h)**2*(p[2:]+p[:-2]-2*u)+v[1:-1]**2*f)
        p+=dt*q
        if g:
            v[1:-1]+=dt*dv
            v[0]+=dt*d0
    a=np.array(a); t,b,z,V=a.T
    ix=find_peaks(z,prominence=.0001,distance=40)[0]
    peaks=t[ix]+.5*t[1]*(z[ix-1]-z[ix+1])/(z[ix-1]+z[ix+1]-2*z[ix])
    rows=[]
    for l,r in zip(peaks,peaks[1:]):
        mask=(t>=l)&(t<r)
        rows.append([(l+r)/2,b[mask].mean(),r-l,V[mask].mean(),np.ptp(z[mask])])
    print(m,g,c,h,w,len(rows),np.mean(rows[-4:],axis=0),flush=True)
    return dict(alpha=alpha,m=m,g=g,c=c,h=h,w=w,cycles=np.round(rows,6).tolist(),trace=a[::2].round(5).tolist(),frames=frames)
if __name__=='__main__':
    runs=[run(m) for m in [1,.6,.8,1.2,1.5]]+[run(g=g) for g in [.04,.15,.4]]+[run(c=.75),run(w=2.2),run(h=.025),run(g=.15,h=.04)]
    json.dump(runs,open('runs.json','w'))
