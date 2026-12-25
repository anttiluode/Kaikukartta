"""Regenerate the offline viewer with Python, numpy and scipy."""
from pathlib import Path
import numpy as np,json
from scipy.special import j0
root=Path(__file__).parent
P=np.array([[.15,.22],[.44,.12],[.78,.24],[.24,.67],[.52,.83],[.85,.72],[.53,.45]])
i,j=np.triu_indices(7,1); child=j==6
dist=np.linalg.norm(P[i]-P[j],axis=1)
freq=np.r_[np.linspace(.28,.95,13),np.linspace(1.03,5.97,61)]
q=.8
def kernel(h,d):
    n=np.arange(int(h*6)+1)
    f=freq[:,None]**2-(n/h)**2
    return j0(np.pi*np.sqrt(f.clip(0))[:,:,None]*d)*(f>=0)[:,:,None]
def predict(K,a,b):
    n=np.arange(K.shape[1])
    v=np.sqrt(np.where(n,2.,1.))*np.cos(np.pi*a*n)
    u=np.sqrt(np.where(n,2.,1.))*np.cos(np.pi*np.asarray(b)[:,None]*n)
    live=(K[:,:,0]!=0).astype(float)
    vv=live@(v*v)
    same=np.einsum('fnp,n->fp',K,v*v)/vv[:,None]
    mixed=np.einsum('fnp,bn->bfp',K[:,:,child],u*v)/np.sqrt((u*u@live.T)*vv)[:,:,None]
    return q*same,q*mixed
def sample(a,rng):
    K=kernel(1,dist)
    M,B=predict(K,.5,[a])
    M[:,child]=B[0]
    cov=np.tile(np.eye(7),(len(freq),1,1));cov[:,i,j]=M;cov[:,j,i]=M
    samples=rng.normal(size=(len(freq),4096,7))@np.linalg.cholesky(cov).transpose(0,2,1)
    C=samples.transpose(0,2,1)@samples
    return C[:,i,j]/np.sqrt(C[:,i,i]*C[:,j,j])
heights=np.arange(10,61)/40
def run(seed):
    r=np.random.default_rng(seed)
    levels=[.5,.55,.6,.7,.8,.9,1.]
    D=np.array([sample(a,r) for a in levels])
    D[:, :13]=D[0,:13]
    grid=np.linspace(.01,1.5,1600)
    tau=grid[np.argmin(((q*j0(np.pi*freq[:13,None,None]*grid)-D[0,:13,:,None])**2).sum(0),axis=1)]
    # Parent records are retained. The child supplies only six new pair curves.
    parents=D[0]; extra=D[:,:,child]
    scores=[];params=[]
    for h in heights:
        K=kernel(h,tau)
        best=np.full(len(D),np.inf);pars=np.zeros((len(D),2))
        for a in np.arange(11)/20:
            B=np.arange(round(a*20),21)/20
            S,C=predict(K,a,B)
            err=((parents-S)**2).sum()
            errs=err+((extra[:,None]-C)**2).sum((2,3))
            errs[0]=err
            ix=errs.argmin(1);m=errs.min(1)
            pars[m<best]=np.c_[np.full(len(D),a),B[ix]][m<best]
            best=np.minimum(best,m)
        scores.append(np.sqrt(best/(parents.size+np.r_[0,np.full(len(D)-1,extra[0].size)])))
        params.append(pars)
    scores=np.array(scores).T
    # Prefer the smaller room only for numerical ties.
    ix=(scores<=scores.min(1)[:,None]+1e-10).argmax(1)
    print(seed,heights[ix],np.round(scores[:,[10,30]],4).tolist())
    assert np.isclose(scores[0,10],scores[0,30],atol=1e-10,rtol=0)
    sq=np.zeros((7,7));sq[i,j]=tau**2
    J=np.eye(7)-np.ones((7,7))/7
    eig,U=np.linalg.eigh(-.5*J@(sq+sq.T)@J)
    xy=U[:,-2:]*np.sqrt(eig[-2:])
    A,_,B=np.linalg.svd(xy.T@(P-P.mean(0)))
    aligned=xy@A@B+P.mean(0)
    return dict(aligned=aligned,true=dist,levels=levels,points=P,heights=heights,errors=scores,best=heights[ix],pitch=freq,
        distances=tau,maperr=np.median(abs(tau-dist)/dist)*100,params=np.array(params)[ix,np.arange(len(D))],
        curves=extra[:,:,0],flaterror=np.sqrt(np.mean((parents[:13]-q*j0(np.pi*freq[:13,None]*tau))**2)))
if __name__=='__main__':
    data=[run(i) for i in [17,28,39]]
    s=json.dumps(data,default=lambda x:x.tolist(),allow_nan=False)
    (root/'measurements.json').write_text(s)
    if (root/'viewer.in').exists():
        (root/'index.html').write_text((root/'viewer.in').read_text(encoding='utf8').replace('MEASUREMENTS',s),encoding='utf8')

