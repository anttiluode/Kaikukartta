import numpy as np,json
from scipy.signal import find_peaks
def test(m,h=.05,kick=.18):
    x=np.arange(round(144/h)+1)*h
    from scipy.special import erf
    p=erf(x/1.6);q=p*0;dt=.35*h
    def step(mu):
        u=p[1:-1]
        q[1:-1]+=dt*((p[2:]+p[:-2]-2*u)/h**2+m*m*u*(1-u*u)-mu*q[1:-1])
        p[:]+=dt*q
    for _ in range(round(48/dt)):step(1)
    q[:]=kick*x*np.exp(-x*x/4)
    vals=[]; widths=[]; ids=[round(1/h)]+[round(j/h) for j in np.arange(18,30.1,.25)]
    for i in range(round(186/dt)):
        step(0)
        if i%4==0:
            vals.append(p[ids]);j=np.argmax(p>.5);widths.append(2*h*(j-1+(.5-p[j-1])/(p[j]-p[j-1])))
    a=np.array(vals);a=a[round(80/(4*dt)):]
    def measure(y):
        z=(y-y.mean())*np.hanning(len(y))
        spec=abs(np.fft.rfft(z,131072));j=np.argmax(spec[1:])+1
        return j/(131072*4*dt),4*spec[j]/len(y)
    f,A=measure(a[:,0]);b,B=measure(a[:,1]);d,D=measure(a[:,-1])
    row=[m,h,kick,f,b,d,b/f,d/f,A,B,D]
    y=a[:,1:];t=np.arange(len(y))*4*dt
    z=(np.hanning(len(t))*np.exp(-4j*np.pi*f*t))@(y-y.mean(axis=0))*4/len(t)
    k,offset=np.polyfit(np.arange(18,30.1,.25),np.unwrap(np.angle(z)),1)
    w=np.mean(widths[-len(t):])
    row.extend([w,abs(z).mean(),-k,-2*np.pi/k/w if kick else np.nan])
    print(np.round(row[-4:],7))
    return row
rows=[test(m) for m in [.6,.8,1,1.2,1.5]]+[test(1,.025),test(1,kick=.09),test(1,kick=0)]
np.savetxt('emission.csv',rows,delimiter=',',header='m,h,kick,coreHz,nearHz,farHz,nearRatio,farRatio,coreAmp,nearAmp,farAmp,width,twiceAmp,k,wavelengthInWidths',comments='')
