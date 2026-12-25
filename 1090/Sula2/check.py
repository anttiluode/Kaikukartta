"""Independent checks of sim.js. Needs numpy, scipy, node.  python -B check.py [name ...]"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.integrate import solve_ivp
here = Path(__file__).resolve().parent
K, M, m = np.pi, 8*np.sqrt(2)/np.pi**2, np.sqrt(2)          # wall weight M, stiffness m

def node(code): return json.loads(subprocess.run(['node', '-e', "const S=require('./sim.js');" + code], cwd=here, capture_output=True, text=True, check=True).stdout)
def gaps(g, d, T=1600, dy=.2):
    return np.array(node(f"const r=S.run({{valley:'many',g:{g},T:{T},B:200,dy:{dy},walls:[{{y:{-d/2},s:1}},{{y:{d/2},s:1}}]}});console.log(JSON.stringify(r.walls.map((w,k)=>w.length<2?[0,0]:[r.X[k*r.N+w[w.length-1].i]-r.X[k*r.N+w[0].i],r.V[k*r.N+w[0].i]])))"))

def solver():
    """Two unlike walls and one like, solved again as plain ODEs in Python."""
    y = np.arange(-80, 80.01, .2); n = len(y); g = .01; T = 160
    kink = lambda c: 4/K*np.arctan(np.exp(m*(y - c)))
    p0 = kink(-22) + kink(-6) - kink(14)
    def rhs(t, z):
        p, q, v = z[:n], z[n:2*n], z[2*n:]
        lap = lambda a, l, r: (np.r_[a[1:], r] + np.r_[l, a[:-1]] - 2*a)/.04
        return np.r_[q, lap(p, p[0], p[-1]) - v*v*2/K*np.sin(K*p), lap(v, 1, 1) - 2*g*v*2/K**2*(1 - np.cos(K*p))]
    ts = np.arange(4, T + 1, 4.); z = solve_ivp(rhs, (0, T), np.r_[p0, 0*y, 1 + 0*y], method='DOP853', t_eval=ts, rtol=1e-7, atol=1e-9).y
    d = node(f"const r=S.run({{valley:'many',g:.01,T:{T},B:80,walls:[{{y:-22,s:1}},{{y:-6,s:1}},{{y:14,s:-1}}]}});console.log(JSON.stringify({{y:[...r.y],v:[...r.V],w:r.walls.map(w=>w.map(q=>r.y[q.i]))}}))")
    V = np.array(d['v']).reshape(len(ts), -1)
    for k in (4, 14, 24, 39):
        p = z[:n, k]; own = [round(float(np.interp(l, np.sort([p[i], p[i+1]]), [y[i], y[i+1]] if p[i] < p[i+1] else [y[i+1], y[i]])), 1)
                             for i in range(n-1) for l in (1, 3) if min(p[i], p[i+1]) < l <= max(p[i], p[i+1])]
        print(f't={ts[k]:3.0f} clock rms difference {np.sqrt(np.mean((np.interp(d["y"], y, z[2*n:, k]) - V[k])**2)):.4f} | walls here {own} | sim.js (4-unit average) {[round(a, 1) for a in d["w"][k]]}')

def single():
    """One resting wall drains its own clock at rate g M whatever v is, so v = 1 - g M sqrt(t/pi)."""
    v = node("const r=S.run({valley:'many',g:.02,T:800,B:200,walls:[{y:0,s:1}]});console.log(JSON.stringify([9,49,99,199].map(k=>r.V[k*r.N+r.N/2])))")
    for t, a in zip((40, 200, 400, 800), v): print(f'one wall, g=.02, t={t}: clock {a:.3f}, formula {1 - .02*M*np.sqrt(t/np.pi):.3f}')

def bond():
    """Pull g M^2/2 against wall repulsion 4 M m v^2 exp(-m d) gives d = ln(8 m v^2/(g M))/m."""
    for g in (.0025, .005, .01, .02):
        row = []
        for d in (10, 16, 24):
            a = gaps(g, d, T=2000 if g < .005 else 1600)[-50:]; row.append((a[:, 0].mean(), a[:, 1].mean()))
        r = np.array(row); want = np.log(8*m*r[:, 1]**2/(g*M))/m
        print(f'g={g}: outer distance from starts 10/16/24: {np.round(r[:, 0], 2)}  formula {np.round(want, 2)}  clock {np.round(r[:, 1], 2)}')

def energy():
    """H may only fall. Checked at two grids."""
    for dy in (.2, .1):
        h = np.array(node(f"const r=S.run({{valley:'many',g:.005,T:800,B:100,dy:{dy},walls:[{{y:-20,s:1}},{{y:-4,s:1}},{{y:12,s:-1}}]}});console.log(JSON.stringify(r.H))"))
        print(f'grid {dy}: H from {h[0]:.4f} to {h[-1]:.4f}, largest rise between samples {max(0, np.diff(h).max()):.1e}')

def crowd():
    """Six alike walls, eight random crowds: number of groups (inner gap over 14 splits a group)."""
    out = node("""const o=[];for(const g of [0,.005,.01])for(let s=1;s<=8;s++){let z=s*7919;const R=()=>(z=(z*16807)%2147483647)/2147483647;
      const walls=[...Array(6)].map((_,i)=>({y:-60+24*i+(R()-.5)*12,s:1}));const r=S.run({valley:'many',g,T:1400,B:170,dy:.25,walls});
      o.push([g,[50,100,150,200,250,300,349].map(k=>{let c=1;const w=r.walls[k];for(let i=1;i<w.length;i++)if(r.y[w[i].i]-r.y[w[i-1].i]>14)c++;return c;})]);}console.log(JSON.stringify(o))""")
    for g in (0, .005, .01): print(f'g={g}: groups at t=200..1400, one row per crowd', [a for q, a in out if q == g])

def same():
    page = (here/'index.html').read_text(encoding='utf8').split('/*SIM-START*/\n')[1].split('/*SIM-END*/')[0]
    print('index.html carries the same simulation as sim.js:', page == (here/'sim.js').read_text(encoding='utf8'))

if __name__ == '__main__':
    for n in (sys.argv[1:] or ['same', 'solver', 'single', 'bond', 'energy', 'crowd']): globals()[n]()
