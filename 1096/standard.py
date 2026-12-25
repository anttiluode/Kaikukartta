import numpy as np
from scipy.integrate import solve_ivp
from scipy.linalg import eigh_tridiagonal
# Isolated static wall, dimensionless coordinates m=c=1.
def standard():
    x=np.arange(0,40,.005)
    f=solve_ivp(lambda t,y:(1-y*y)*np.sqrt((1+.5*(1-y*y))/2),(0,40),[0.],t_eval=x,rtol=1e-11,atol=1e-13).y[0]
    W=2*np.interp(.5,f,x)
    u=f[1:]; a=1/.005**2
    ev=eigh_tridiagonal(2*a-(1-3*u*u+.75*(1-u*u)*(1-5*u*u)),-a*np.ones(len(u)-1),select='i',select_range=(0,0),eigvals_only=True)[0]
    return 2*np.pi/np.sqrt(ev)/W
if __name__=='__main__':print(standard())
