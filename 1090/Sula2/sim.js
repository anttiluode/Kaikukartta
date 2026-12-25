// Sula II. y = inner ruler, v = clock rate, outer distance dx = v dy.
//   field:   phi_tt = phi_yy - v^2 V'(phi)
//   clocks:  v_t    = v_yy   - 2 g v V(phi)          g = 0 is the first Sula
// H = sum of phi_t^2/2 + phi_y^2/2 + v^2 V + v_y^2/(2g) can only fall:  dH/dt = -(1/g) * integral of v_t^2
(function(root){
const K=Math.PI;
const VAL={ // two valleys at +-1, or an endless ladder of valleys two apart. Same stiffness (V''=2) at the floor.
  two:{V:p=>(p*p-1)**2/4,F:p=>(p*p-1)*p,rest:1},
  many:{V:p=>2/(K*K)*(1-Math.cos(K*p)),F:p=>2/K*Math.sin(K*p),rest:0}};
function erf(x){const s=x<0?-1:1;x=Math.abs(x);const t=1/(1+.3275911*x);
  return s*(1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x));}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const step=(y,c)=>4/K*Math.atan(Math.exp(Math.SQRT2*(y-c)))/2; // one wall of the ladder: 0 to 1, times 2 below
// o: valley, g, T, l (inner room, 0 = none), h, ripple, seed, walls:[{y,s}], B, dy, bump
function run(o){
  const U=VAL[o.valley||'two'],l=o.l||0,g=o.g||0,dy=o.dy||.2,dt=dy/2,B=o.B||2*l,N=2*Math.round(B/dy),T=o.T,every=Math.round(4/dt),rows=Math.floor(T/4);
  const A=()=>new Float64Array(N),y=A(),p=A(),q=A(),f=A(),v=A(),sp=A(),c=A(),d=A(),age=A();
  const R=rng(o.seed||1),gs=()=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(6.283185307*R());
  for(let i=0;i<N;i++){y[i]=(i+.5)*dy-B;p[i]=U.rest;v[i]=1;
    if(l){p[i]+=o.h*.5*(Math.tanh(y[i]+l/2-3)-Math.tanh(y[i]-l/2+3));v[i]=1-.5*(erf((y[i]+l/2)/.4)-erf((y[i]-l/2)/.4));}
    if(o.walls)for(const w of o.walls)p[i]+=w.s*2*step(y[i],w.y);
    if(o.ripple)p[i]+=o.ripple*gs();
    if(o.bump)p[i]+=o.bump.size*Math.exp(-((y[i]-o.bump.y)**2)/2);
    sp[i]=.3*Math.max(0,(Math.abs(y[i])-.85*B)/(.15*B))**2;}
  const M=()=>new Float32Array(rows*N),E=M(),P=M(),Vv=M(),X=M(),Ag=M(),walls=[],H=[],d2=1/(dy*dy),a=dt*d2;
  const force=()=>{for(let i=0;i<N;i++)f[i]=((i?p[i-1]:p[0])+(i<N-1?p[i+1]:p[i])-2*p[i])*d2-v[i]*v[i]*U.F(p[i]);};
  const clocks=th=>{ // theta scheme, v = 1 beyond both ends
    for(let i=0;i<N;i++){const s=2*g*U.V(p[i])*dt,L=i?v[i-1]:1,Rr=i<N-1?v[i+1]:1;
      d[i]=v[i]+(1-th)*(a*(L+Rr-2*v[i])-s*v[i])+(i===0||i===N-1?th*a:0);const b=1+th*(2*a+s),m=b+(i?th*a*c[i-1]:0);
      c[i]=-th*a/m;d[i]=(d[i]+(i?th*a*d[i-1]:0))/m;}
    v[N-1]=d[N-1];for(let i=N-2;i>=0;i--)v[i]=d[i]-c[i]*v[i+1];};
  force();
  for(let r=0;r<rows;r++){const at=r*N;
    for(let s=0;s<every;s++){
      for(let i=0;i<N;i++){q[i]+=dt/2*f[i];p[i]+=dt*q[i];}
      clocks(r===0&&s<20?1:.5);force();
      for(let i=0;i<N;i++){q[i]=(q[i]+dt/2*f[i])*(1-dt*sp[i]);age[i]+=v[i]*dt;
        const gr=(p[i<N-1?i+1:i]-p[i])/dy;E[at+i]+=(q[i]*q[i]/2+gr*gr/2+v[i]*v[i]*U.V(p[i]))/every;P[at+i]+=p[i]/every;}}
    let x=0;for(let i=N/2;i<N;i++){X[at+i]=x+v[i]*dy/2;x+=v[i]*dy;}
    x=0;for(let i=N/2-1;i>=0;i--){X[at+i]=x-v[i]*dy/2;x-=v[i]*dy;}
    const w=[];let h=0;for(let i=0;i<N;i++){Vv[at+i]=v[i];Ag[at+i]=age[i];
      const gr=i<N-1?(p[i+1]-p[i])/dy:0,gv=i<N-1?(v[i+1]-v[i])/dy:0;h+=(q[i]*q[i]/2+gr*gr/2+v[i]*v[i]*U.V(p[i])+(g?gv*gv/2/g:0))*dy;
      if(i&&Vv[at+i]>.15){const lo=Math.min(P[at+i-1],P[at+i]),hi=Math.max(P[at+i-1],P[at+i]),up=P[at+i]>P[at+i-1]?1:-1;
        if(o.valley==='many'){for(let z=2*Math.floor((lo+1)/2)-1;z<=hi;z+=2)if(z>lo&&z<=hi)w.push({i,s:up});}else if(lo<0&&hi>=0)w.push({i,s:up});}}
    walls.push(w);H.push(h);}
  return{N,rows,y,E,P,V:Vv,X,A:Ag,walls,H,l,B,dy};}
const api={run,VAL};if(typeof module!=='undefined')module.exports=api;else root.Sim=api;
})(typeof window!=='undefined'?window:this);
