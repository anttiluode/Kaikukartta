// Small waves on a field with resting walls: d_tt = d_xx + F'(wall) d, F = p(1-p^2)(1 + 1.5 al (1-p^2)).
const Unseen=(()=>{
const h=.1,dt=.05,SK=.14;
const sym=k=>(2.5-8/3*Math.cos(k*h)+Math.cos(2*k*h)/6)/(h*h);           // fourth-order grid
const om=k=>2/dt*Math.asin(dt/2*Math.sqrt(sym(k)+2)),vg=k=>(om(k+1e-4)-om(k-1e-4))/2e-4;
const lead=k=>2*Math.SQRT2*(1/(1+2*k*k)+2/(4+2*k*k));                    // theory, original wall
function band(k0,f){let a=0,b=0;for(let i=-40;i<=40;i++){const k=k0+i*SK/10,w=Math.exp(-(((k-k0)/SK)**2))/vg(k);a+=w*f(k);b+=w;}return a/b;}
const slow=k0=>band(k0,k=>1/vg(k)),seen=k0=>band(k0,k=>lead(k)/vg(k))/slow(k0); // time per unit of empty distance; lead of one wall
function profile(al){const s=.01,p=[0];const f=y=>(1-y*y)*Math.sqrt((1+al*(1-y*y))/2);
  for(let i=0;i<1500;i++){const y=p[i],a=f(y),b=f(y+s*a/2),c=f(y+s*b/2),d=f(y+s*c);p.push(y+s*(a+2*b+2*c+d)/6);}
  return x=>{const u=Math.min(1498.99,Math.abs(x)/s),i=u|0;return Math.sign(x)*(p[i]+(u-i)*(p[i+1]-p[i]));};}
function run({D,k,walls=[],al=0,rows=0}){
  const M=70,N=Math.round((D+2*M)/h),x=i=>i*h-D/2-M,W=profile(al),V=new Float64Array(N+1),g=new Float64Array(N+1),q=new Float64Array(N+1);let d=new Float64Array(N+1),e=new Float64Array(N+1);
  const iA=Math.round(M/h),iB=Math.round((D+M)/h),T=D/vg(k-4*SK)+30,n=Math.round(T/dt);
  for(let i=0;i<=N;i++){let p=1;walls.forEach((c,j)=>p*=W(x(i)-c)*(j%2?-1:1));const s=1-p*p;
    V[i]=(1-3*p*p)*(1+1.5*al*s)-3*al*p*p*s;const o=Math.max(0,Math.abs(x(i))-D/2-25)/45;g[i]=.6*o*o;
    for(let m=-40;m<=40;m++){const kk=k+m*SK/10,a=Math.exp(-(((kk-k)/SK)**2)/2)/25,ph=kk*(x(i)+D/2);d[i]+=a*Math.cos(ph);e[i]+=a*Math.cos(ph+om(kk)*dt);}}
  // e holds the previous step, so the packet moves right from the start
  const A=new Float64Array(n),B=new Float64Array(n),film=[],every=rows?Math.max(1,Math.floor(n/rows)):0;let a=0,b=0;
  for(let s=0;s<n;s++){A[s]=d[iA];B[s]=d[iB];b+=B[s]*B[s];a+=s*dt*B[s]*B[s];
    if(every&&s%every===0){const r=new Float32Array(300);for(let j=0;j<300;j++){let m=0;const c=Math.round((M-8+(D+16)*j/299)/h);for(let z=-9;z<=9;z++)m=Math.max(m,Math.abs(d[c+z]));r[j]=m;}film.push(r);}
    for(let i=2;i<N-1;i++){const L=(-d[i-2]-d[i+2]+16*(d[i-1]+d[i+1])-30*d[i])/(12*h*h),f=g[i]*dt/2;q[i]=(2*d[i]-(1-f)*e[i]+dt*dt*(L+V[i]*d[i]))/(1+f);}
    e.set(d);d.set(q);}
  const near=walls.length?walls[0]+D/2:D/2,from=Math.round(1.15*near/vg(k)/dt);let sent=0,back=0;
  for(let s=0;s<n;s++){sent=Math.max(sent,Math.abs(A[s]));if(s>from)back=Math.max(back,Math.abs(A[s]));}
  return{t:a/b,seems:a/b/slow(k),echo:back/sent,A,B,film,T,dt};}
return{run,lead,seen,slow,vg};})();
if(typeof module!=='undefined')module.exports=Unseen;
