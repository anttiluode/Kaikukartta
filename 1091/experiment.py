import os
os.environ['OPENBLAS_NUM_THREADS']='1'
from pathlib import Path
import numpy as np,networkx as nx,subprocess,json
from scipy.sparse.csgraph import shortest_path
p=Path(__file__).parent
N=128
def snap(G,v,theta):
    A=nx.to_numpy_array(G,nodelist=list(range(N)))
    D=shortest_path(A,unweighted=True)
    assert np.isfinite(D).all() and (A.sum(1)==4).all()
    shells=np.array([(D<=k).sum(1).mean() for k in range(1,13)])
    # Rate of growth in balls between one and three hops. Not an intrinsic dimension.
    exp=np.log(shells[2]/shells[0])/np.log(3)
    # Radar measured in each node's own clock for shortest routes (slow-clock approximation).
    asym=np.mean(abs(v[:,None]-v)*D)
    np.fill_diagonal(D,np.nan)
    return dict(edges=np.transpose(np.where(np.triu(A)>0)),rate=v.copy(),phase=theta.copy(),
        size=shells,growth=exp,path=np.nanmean(D),mismatch=asym,clust=nx.average_clustering(G))
def run(seed,kind,scale=False):
    R=np.random.default_rng(seed)
    G=nx.random_regular_graph(4,N,seed=seed)
    t=R.uniform(0,2*np.pi,N);w=R.normal(.6,.12,N)
    v=np.ones(N);v[0]=.1
    tempo=np.zeros(N)
    if scale:before=nx.average_shortest_path_length(G)
    else:frames=[snap(G,v,t)]
    for epoch in range(24):
        A=nx.to_numpy_array(G,nodelist=list(range(N)))
        memory=[]
        for _ in range(16):
            z=np.exp(1j*t)
            strain=1-(A@z*z.conj()).real/4
            v+=.08*(A@v/4-v)-.017*strain*v+.005*(1-v)
            t=(t+v*(w+.24*(A@z*z.conj()).imag/4))%(2*np.pi)
            memory.append(z)
        Z=np.array(memory)
        C=(Z.T@Z.conj()).real/len(Z)
        tempo=.8*tempo+.2*np.angle(Z[1:]*Z[:-1].conj()).mean(0)
        if kind=='tempo':C=-abs(tempo[:,None]-tempo)
        links=list(G.edges)
        for _ in range(240*N//128):
            i,j=R.integers(len(links),size=2)
            a,b=links[i];c,d=links[j]
            if R.random()<.5:c,d=d,c
            if len({a,b,c,d})<4 or G.has_edge(a,c) or G.has_edge(b,d):continue
            if kind=='fixed':continue
            if kind in ('memory','tempo') and C[a,c]+C[b,d]<=C[a,b]+C[c,d]: continue
            G.remove_edge(a,b);G.remove_edge(c,d);G.add_edge(a,c);G.add_edge(b,d)
            if nx.is_connected(G): links[i]=(a,c);links[j]=(b,d)
            else:
                G.remove_edge(a,c);G.remove_edge(b,d);G.add_edge(a,b);G.add_edge(c,d)
        if not scale and epoch%2==1:frames.append(snap(G,v,t))
    if scale:return [before,nx.average_shortest_path_length(G)]
    # Display positions only, after the entire experiment.
    pos=nx.spring_layout(G,seed=2,iterations=160)
    xy=np.array([pos[i] for i in range(N)])
    xy=(xy-xy.min(0))/np.ptp(xy,axis=0)
    print(seed,kind,*[round(frames[-1][k],3) for k in ('path','growth','clust')])
    return dict(frames=frames,xy=xy)
if __name__=='__main__':
    data=dict(scale=json.loads((p/'scale.json').read_text()),echo=json.loads(subprocess.check_output(['node','echo.js'],cwd=p)),
              graphs=[[run(s,k) for k in ['tempo','memory','random','fixed']] for s in [5,17,29]])
    assert all(e is not None for b in data['echo'] for r in b['rows'] for row in r['echo'] for e in row)
    s=json.dumps(data,default=lambda a:a.round(5).tolist(),allow_nan=False,separators=(',',':'))
    (p/'data.json').write_text(s)
    if (p/'viewer.in').exists():(p/'index.html').write_text((p/'viewer.in').read_text(encoding='utf8').replace('DATA_JSON',s),encoding='utf8')


