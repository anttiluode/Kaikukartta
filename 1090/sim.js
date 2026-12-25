// The joined model. y = inner ruler, v = clock rate, outer distance dx = v dy.
//   clocks:  v_t = v_yy        (exact solution: a point of energy, inner length l, starts with v = 0)
//   field:   phi_tt = phi_yy - v^2 (phi^3 - phi)     (valley floor at phi = 1)
(function(root){
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+.3275911*x);
  return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x));}
function clock(y,t,l){const s=Math.sqrt(4*t+1e-9);return 1-.5*(erf((y+l/2)/s)-erf((y-l/2)/s));}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// o: l inner room, h starting height above the floor, ripple size, seed, T, bump:{y,size}, dy
function run(o){
  const l=o.l,dy=o.dy||.2,dt=dy/2,B=2*l,N=2*Math.round(B/dy),T=o.T,every=Math.round(4/dt);
  const y=new Float64Array(N),p=new Float64Array(N),q=new Float64Array(N),f=new Float64Array(N),v=new Float64Array(N),sp=new Float64Array(N);
  const R=rng(o.seed||1),g=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.283185307*R());
  for(let i=0;i<N;i++){y[i]=(i+.5)*dy-B;
    p[i]=1+o.h*.5*(Math.tanh(y[i]+l/2-3)-Math.tanh(y[i]-l/2+3))+(o.ripple?o.ripple*g():0);
    if(o.bump)p[i]+=o.bump.size*Math.exp(-((y[i]-o.bump.y)**2)/2);
    sp[i]=.3*Math.max(0,(Math.abs(y[i])-.85*B)/(.15*B))**2;}
  const rows=Math.floor(T/4),E=new Float32Array(rows*N),P=new Float32Array(rows*N),V=new Float32Array(rows*N),X=new Float32Array(rows*N),A=new Float32Array(rows*N);
  const age=new Float64Array(N),walls=[],d2=1/(dy*dy);
  const force=t=>{for(let i=0;i<N;i++){v[i]=clock(y[i],t,l);const a=p[i?i-1:0],b=p[i<N-1?i+1:i];f[i]=(a+b-2*p[i])*d2-v[i]*v[i]*(p[i]*p[i]-1)*p[i];}};
  force(0);
  for(let r=0;r<rows;r++){const at=r*N;
    for(let s=0;s<every;s++){const t=(r*every+s+1)*dt;
      for(let i=0;i<N;i++){q[i]+=dt/2*f[i];p[i]+=dt*q[i];}
      force(t);
      for(let i=0;i<N;i++){q[i]=(q[i]+dt/2*f[i])*(1-dt*sp[i]);age[i]+=v[i]*dt;}
      for(let i=0;i<N;i++){const gr=(p[i<N-1?i+1:i]-p[i])/dy,w=p[i]*p[i]-1;
        E[at+i]+=(q[i]*q[i]/2+gr*gr/2+v[i]*v[i]*w*w/4)/every;P[at+i]+=p[i]/every;}}
    let x=0;for(let i=N/2;i<N;i++){X[at+i]=x+v[i]*dy/2;x+=v[i]*dy;X[at+N-1-i]=-X[at+i];}
    let n=0;for(let i=0;i<N;i++){V[at+i]=v[i];A[at+i]=age[i];if(i&&v[i]>.3&&P[at+i]*P[at+i-1]<0)n++;}
    walls.push(n);}
  return{N,rows,y,E,P,V,X,A,walls,step:4,l};}
const api={run,clock,erf};if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(typeof window!=='undefined'?window:this);
