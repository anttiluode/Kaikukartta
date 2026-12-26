const M=require('./memory.js'),fs=require('fs'),flat=v=>new Float64Array(M.G**2).fill(v),mean=a=>a.reduce((x,y)=>x+y,0)/a.length,out={};
const f=x=>+x.toFixed(4);
// 1. whole sheet equally cold, as in the paper
const rep=M.repertoire(1,{songs:6});out.uniform=[1,1.05,1.1,1.15,1.2].map(s=>{const p=M.sing(rep,flat(s),1,0);let a=0,b=0;rep.list.forEach((S,i)=>S.forEach((n,j)=>{a+=p[i][j];b+=n.pts.length*M.TICK}));return{slow:s,dilation:f(a/b-1),ideal:f(1/s-1)}});
// 2. uneven cold, 20 different worlds: map from songs; repair songs the reader never used, whose notes occur nowhere else in its data
function world(seed,o={}){const s=o.flat?flat(1.12):M.weather(seed,3,.3),r=M.repertoire(seed,{songs:(o.songs||24)+8,kinds:o.kinds||10}),p=M.sing(r,s,seed,o.jit??.02),n=o.songs||24;
 const tr=M.rows(r,p,i=>i<n);if(o.shuffle){const R=M.rng(seed+5);for(let i=tr.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[tr[i].a,tr[j].a]=[tr[j].a,tr[i].a]}}
 if(o.unique)tr.forEach((q,i)=>q.k=i);
 const fit=M.read(tr,o.unique?tr.length:r.kinds),te=M.rows(r,p,i=>i>=n),truth=Array.from(s,v=>-Math.log(v));
 return{c:o.flat?0:M.corr(Array.from(fit.m),truth),raw:M.rhythm(te),fixed:M.rhythm(te,fit.m),best:M.rhythm(te,truth),spread:Math.sqrt(mean(Array.from(fit.m,v=>v*v)))}}
const many=o=>{const W=[];for(let i=1;i<=20;i++)W.push(world(i,o));return{mapCorr:f(mean(W.map(w=>w.c))),worst:f(Math.min(...W.map(w=>w.c))),rawRhythmErr:f(mean(W.map(w=>w.raw))),repaired:f(mean(W.map(w=>w.fixed))),withTrueMap:f(mean(W.map(w=>w.best))),improved:W.filter(w=>w.fixed<w.raw).length+'/20',mapSize:f(mean(W.map(w=>w.spread)))}};
const JOBS={main:{},songs6:{songs:6},songs12:{songs:12},songs60:{songs:60},wrongPlaces:{shuffle:1},noNoteTwice:{unique:1},evenCold:{flat:1},jitter5:{jit:.05}};
const W=require('worker_threads');
if(!W.isMainThread){W.parentPort.postMessage(many(JOBS[W.workerData]))}else{
// 3. what no reader can know: everything 10% colder and the teacher 10% slower
{const s=M.weather(3),r=M.repertoire(3),a=M.sing(r,s,3,0),b=M.sing(r,s.map(v=>v*1.1),3,0,M.TICK*1.1);let d=0;a.forEach((S,i)=>S.forEach((v,j)=>d=Math.max(d,Math.abs(b[i][j]/v-1))));out.twins=f(d)}
// each condition is independent, so they run side by side
const names=Object.keys(JOBS),queue=names.slice(),got={};let live=0;
const next=()=>{while(live<4&&queue.length){const n=queue.shift();live++;new W.Worker(__filename,{workerData:n}).on('message',v=>got[n]=v).on('error',e=>{throw e}).on('exit',()=>{live--;next()})}
 if(!live&&!queue.length){for(const n of names)out[n]=got[n];console.log(JSON.stringify(out));fs.writeFileSync('results.json',JSON.stringify(out,null,1))}};next()}
