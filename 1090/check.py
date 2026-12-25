"""Independent checks of sim.js (separate code, finer grid, different integrator). Needs numpy, scipy, node.
python -B check.py"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy.special import erf
from scipy.integrate import solve_ivp
here = Path(__file__).resolve().parent

def clock(y, t, l):
    s = np.sqrt(4*t + 1e-9)
    return 1 - .5*(erf((y + l/2)/s) - erf((y - l/2)/s))

def solve(y, p0, vfun, T, times):
    dy = y[1] - y[0]; n = len(y)
    def rhs(t, z):
        p, q = z[:n], z[n:]; f = np.empty(n)
        # fourth-order second derivative inside, plain one next to the ends
        f[2:-2] = (-p[4:] + 16*p[3:-1] - 30*p[2:-2] + 16*p[1:-3] - p[:-4])/(12*dy*dy)
        f[1] = (p[2]+p[0]-2*p[1])/dy**2; f[-2] = (p[-1]+p[-3]-2*p[-2])/dy**2
        f[0] = (p[1]-p[0])/dy**2; f[-1] = (p[-2]-p[-1])/dy**2
        return np.r_[q, f - vfun(t)**2*(p**3 - p)]
    return solve_ivp(rhs, (0, T), np.r_[p0, 0*p0], method='DOP853', t_eval=times, rtol=1e-8, atol=1e-10, max_step=.1).y[:n]

def crossings(y, p):
    i = np.where(p[1:]*p[:-1] < 0)[0]
    return y[i] - p[i]*(y[i+1]-y[i])/(p[i+1]-p[i])

def field():
    """Same start, no ripples: does the browser code agree with a finer solution?"""
    l, h, T = 40., 1.5, 120
    js = "const S=require('./sim.js');const r=S.run({l:40,h:1.5,ripple:0,T:120});const o=[];for(let k=0;k<r.rows;k++)o.push(Array.from(r.P.subarray(k*r.N,(k+1)*r.N)));console.log(JSON.stringify({y:Array.from(r.y),P:o}))"
    d = json.loads(subprocess.run(['node', '-e', js], cwd=here, capture_output=True, text=True, check=True).stdout)
    yj, P = np.array(d['y']), np.array(d['P'])
    y = np.arange(-70, 70.01, .1)                          # waves from this edge cannot return before T
    p0 = 1 + h*.5*(np.tanh(y + l/2 - 3) - np.tanh(y - l/2 + 3))
    tt = np.arange(.1, T + .01, .1)
    q = solve(y, p0, lambda t: clock(y, t, l), T, tt)
    for k in (4, 14, 29):
        mine = q[:, k*40:(k+1)*40].mean(1); theirs = np.interp(y, yj, P[k]); m = abs(y) < 20
        print(f'field at t={4*k+4:3d}: rms difference {np.sqrt(((mine-theirs)[m]**2).mean()):.4f}, field spread {mine[m].std():.3f}')

def fall():
    """A wall at rest beside a frozen region (clocks held fixed). Prediction: weight = M v, so acceleration = -d(ln v)/dy."""
    y = np.arange(-60, 60.01, .1); l = 40.
    for name, v in (('slow time at centre', clock(y, 120., l)), ('same clock everywhere', np.ones_like(y))):
        for y0 in (12., 20., 28.):
            v0 = np.interp(y0, y, v); p0 = np.tanh(v0*(y - y0)/np.sqrt(2)); t = np.arange(0, 8.1, .5)
            q = solve(y, p0, lambda _: v, 8, t)
            z = np.array([crossings(y, q[:, i])[np.argmin(abs(crossings(y, q[:, i]) - y0))] for i in range(len(t))])
            a = 2*np.polyfit(t**2, z, 1)[0]; want = -np.interp(y0, y, np.gradient(np.log(v), y))
            print(f'{name:22s} wall at {y0:.0f}: moved {z[-1]-y0:+.2f} in 8, acceleration {a:+.4f}, predicted {want:+.4f}')

def births():
    """Walls seen after the first one appears, by starting height."""
    js = "const S=require('./sim.js');for(const h of [.4,.6,.8,.9,1,1.1,1.2,1.5,2,3]){const w=[1,2,3].map(s=>{const r=S.run({l:50,h,ripple:1e-3,seed:s,T:800});const i=r.walls.findIndex(x=>x>0);return (i<0?'none':'t='+4*(i+1))+' max '+Math.max(...r.walls)});console.log('height',h,'|',w.join(' | '))}"
    print(subprocess.run(['node', '-e', js], cwd=here, capture_output=True, text=True, check=True).stdout)

def same():
    page = (here/'index.html').read_text(encoding='utf8').split('/*SIM-START*/\n')[1].split('/*SIM-END*/')[0]
    print('index.html carries the same simulation as sim.js:', page == (here/'sim.js').read_text(encoding='utf8'))

if __name__ == '__main__':
    for n in (sys.argv[1:] or ['same', 'field', 'fall', 'births']): globals()[n]()
