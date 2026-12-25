import numpy as np
from scipy.signal import find_peaks
def run(d=30,m=1,a=.18,b=0,h=.05,delay=0,save=False,alpha=0):
    dt=.4*h; n=round(135/m/h); i=n; j=i+round(d/h)
    x=(np.arange(j+n+1)-i)*h; D=x[j]
    K=lambda x:np.tanh(x*m/np.sqrt(2))
    p=K(x)-K(x-D)-1 if b!=None else K(x)
    q=p*0
    def kick(x):
        z=m*x
        return m*z*np.exp(-z*z/4)
    for _ in range(25):
        u=p[1:-1]
        from scipy.linalg import solve_banded
        off=np.ones_like(u)/h**2
        # tiny regularization for translation mode
        delta=solve_banded((1,1),np.array([off,-2*off+m*m*(1-3*u*u+1.5*alpha*(1-u*u)*(1-5*u*u))-.1*m*m,off]),(p[2:]+p[:-2]-2*u)/h**2+m*m*u*(1-u*u)*(1+1.5*alpha*(1-u*u)))
        p[1:-1]-=delta
    q+=a*kick(x)
    L=round(.78/m/h)
    ids=[i-L,i,i+L,j-L,j,j+L]
    def read(i,s):
        l=round(3/m/h)
        y=s*p[i-l:i+l+1]
        left,mid,right=np.interp([-.5,0,.5],y,np.arange(-l,l+1)*h)
        return right-left,(right+left-2*mid)/(right-left)
    log=[];frames=[]
    for k in range(round(190/m/dt)):
        if b and k==round(delay/dt):q-=b*kick(x-D)
        if k%round(.08/dt)==0:log.append([*read(i,1),*(read(j,-1) if b is not None else (0.,0.)),p[i],p[j]])
        if save and k%round(.4/dt)==0:frames.append(p[i-round(6/h):j+round(6/h)+1:round(.2/h)].copy())
        u=p[1:-1]
        q[1:-1]+=dt*((p[2:]+p[:-2]-2*u)/h**2+m*m*u*(1-u*u)*(1+1.5*alpha*(1-u*u)))
        p+=dt*q
    return np.array(log).T,np.array(frames)
