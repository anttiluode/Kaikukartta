// Muistin sää: songs learned by a sheet with cold patches, then read back as a map of the cold.
(function(root){
const G=12,TICK=2,CONTACTS=40,SIG=.35; // sheet cells per side; ms per hop; axon contacts per hop; learning window in ms
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const gauss=R=>Math.sqrt(-2*Math.log(1-R()))*Math.cos(2*Math.PI*R());
const cell=(x,y)=>Math.min(G-1,Math.max(0,Math.floor(y*G)))*G+Math.min(G-1,Math.max(0,Math.floor(x*G)));
// smooth cold patches; value = how many times slower axons are there (1 = normal warmth)
function weather(seed,patches=3,depth=.3){const R=rng(seed),b=[];for(let i=0;i<patches;i++)b.push([R(),R(),.13+.1*R(),depth*(.6+.4*R())]);
 const s=new Float64Array(G*G);for(let j=0;j<G*G;j++){const x=(j%G+.5)/G,y=(Math.floor(j/G)+.5)/G;let z=0;for(const [a,c,w,d] of b)z=Math.max(z,d*Math.exp(-((x-a)**2+(y-c)**2)/2/w/w));s[j]=1+z}return s}
// One link. Contacts have built-in delays 1..3 ms. While taught, the cold stretches them by s and the song itself fixes
// the interval TICK. Contacts arriving on time win. Returns the surviving [delay, weight] pairs.
function learn(s,R,tick=TICK){const c=[];let sum=0;for(let i=0;i<CONTACTS;i++)c.push([1+2*R(),1/CONTACTS]);
 for(let e=0;e<8;e++){sum=0;for(const k of c){k[1]*=1+Math.exp(-((s*k[0]-tick)**2)/2/SIG/SIG);sum+=k[1]}for(const k of c)k[1]/=sum}return c}
// Warm playback of one link: summed synaptic potentials reach threshold th.
function hop(c,th){const V=t=>{let v=0;for(const [d,w] of c)if(t>d){const u=(t-d)/.5;v+=w*u*Math.exp(1-u)}return v};
 let t=.6;while(t<6&&V(t)<th)t+=.05;if(t>=6)return NaN;let a=t-.05,b=t;for(let i=0;i<12;i++){const m=(a+b)/2;V(m)<th?a=m:b=m}return b}
let TH=0; // set once with no cold anywhere, so an ordinary memory plays at the taught speed. Never adjusted again.
function threshold(){if(TH)return TH;const R=rng(99),L=[];for(let i=0;i<300;i++)L.push(learn(1,R));let a=.02,b=.6;for(let i=0;i<20;i++){const m=(a+b)/2;L.reduce((z,c)=>z+(hop(c,m)||9),0)/300<TICK?a=m:b=m}return TH=(a+b)/2}
// alphabet: note lengths in ticks. songs: list of notes, each with the cells its links lie in.
function repertoire(seed,{songs=24,notes=8,kinds=10}={}){const R=rng(seed+1000),len=[];for(let k=0;k<kinds;k++)len.push(20+Math.floor(50*R()));
 const list=[];for(let i=0;i<songs;i++){let x=R(),y=R(),a=2*Math.PI*R();const S=[];
  for(let n=0;n<notes;n++){const k=Math.floor(kinds*R()),pts=[];for(let j=0;j<len[k];j++){a+=.22*gauss(R);x+=.008*Math.cos(a);y+=.008*Math.sin(a);
    if(x<0||x>1){x=Math.min(1,Math.max(0,x));a=Math.PI-a}if(y<0||y>1){y=Math.min(1,Math.max(0,y));a=-a}pts.push([x,y])}S.push({k,pts})}list.push(S)}
 return{len,list,kinds}}
// teach in the cold, warm up, sing. Returns sung length of every note in ms.
function sing(rep,s,seed,jitter=.02,tick=TICK){const th=threshold(),R=rng(seed+2000);return rep.list.map(S=>S.map(n=>{let t=0;for(const [x,y] of n.pts)t+=hop(learn(s[cell(x,y)],R,tick),th);return t*(1+jitter*gauss(R))}))}
function solve(A,b){const n=b.length;for(let i=0;i<n;i++){for(let j=0;j<=i;j++){let z=A[i][j];for(let k=0;k<j;k++)z-=A[i][k]*A[j][k];A[i][j]=i===j?Math.sqrt(Math.max(z,1e-14)):z/A[j][j]}}
 const x=b.slice();for(let i=0;i<n;i++){for(let k=0;k<i;k++)x[i]-=A[i][k]*x[k];x[i]/=A[i][i]}for(let i=n-1;i>=0;i--){for(let k=i+1;k<n;k++)x[i]-=A[k][i]*x[k];x[i]/=A[i][i]}return x}
function rows(rep,sung,use){const out=[];rep.list.forEach((S,i)=>{if(use&&!use(i))return;S.forEach((n,j)=>{const a=new Float64Array(G*G);for(const [x,y] of n.pts)a[cell(x,y)]+=1/n.pts.length;out.push({k:n.k,a,p:sung[i][j],song:i,n:n.pts.length})})});return out}
// The reader. Knows: sung lengths, which notes are the same note, where each note was kept. Does not know: any original length, the cold.
// log(sung) = L_k + log(mean of speed along the path). Smooth-map penalty. Overall scale is unknowable, so mean log speed is set to 0.
function read(R,kinds,lam=.02){const M=G*G,N=M+kinds;let m=new Float64Array(M),L=new Float64Array(kinds);
 const c=new Float64Array(kinds);for(const r of R){L[r.k]+=Math.log(r.p);c[r.k]++}for(let k=0;k<kinds;k++)L[k]=c[k]?L[k]/c[k]:0;
 for(let it=0;it<5;it++){const A=Array.from({length:N},()=>new Float64Array(N)),b=new Float64Array(N);
  for(const r of R){let z=0;const g=[];for(let j=0;j<M;j++)if(r.a[j]){const e=r.a[j]*Math.exp(m[j]);z+=e;g.push([j,e])}for(const q of g)q[1]/=z;g.push([M+r.k,1]);const d=Math.log(r.p)-L[r.k]-Math.log(z);
   for(const [i,u] of g){b[i]+=u*d;for(const [j,v] of g)A[i][j]+=u*v}}
  const link=(i,j)=>{const d=m[i]-m[j];A[i][i]+=lam;A[j][j]+=lam;A[i][j]-=lam;A[j][i]-=lam;b[i]-=lam*d;b[j]+=lam*d};
  for(let j=0;j<M;j++){if(j%G<G-1)link(j,j+1);if(j<M-G)link(j,j+G)}
  for(let i=0;i<N;i++)A[i][i]+=1e-7;
  const x=solve(A,b);for(let j=0;j<M;j++)m[j]+=x[j];for(let k=0;k<kinds;k++)L[k]+=x[M+k];
  let q=0;for(const v of m)q+=v/M;for(let j=0;j<M;j++)m[j]-=q;for(let k=0;k<kinds;k++)L[k]+=q}
 return{m,L}}
const corr=(a,b)=>{const n=a.length,A=a.reduce((x,y)=>x+y)/n,B=b.reduce((x,y)=>x+y)/n;let p=0,q=0,r=0;for(let i=0;i<n;i++){p+=(a[i]-A)*(b[i]-B);q+=(a[i]-A)**2;r+=(b[i]-B)**2}return p/Math.sqrt(q*r)};
// how wrong is the rhythm: typical error of note lengths inside each song after the best single speed for that song
function rhythm(R,fix){const by={};for(const r of R){let z=0;if(fix)for(let j=0;j<G*G;j++)z+=r.a[j]*Math.exp(fix[j]);else z=1;(by[r.song]=by[r.song]||[]).push(Math.log(r.p/z/r.n))}
 let e=0,n=0;for(const v of Object.values(by)){const a=v.reduce((x,y)=>x+y)/v.length;for(const x of v){e+=(x-a)**2;n++}}return Math.sqrt(e/n)}
const api={G,TICK,rng,cell,weather,learn,hop,threshold,repertoire,sing,rows,read,corr,rhythm};
if(typeof module!=='undefined')module.exports=api;else root.Mem=api;
})(typeof window!=='undefined'?window:this);
