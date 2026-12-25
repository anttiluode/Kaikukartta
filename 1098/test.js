const U=require('./sim.js'),D=84,f=(x,n=3)=>x.toFixed(n);let worst=0;const t0=Date.now();
for(const w of[[],[0],[-9,7],[-15,1,14],[-18,-6,6,17]]){let s='';for(const k of[1,1.4,2,2.4]){const r=U.run({D,k,walls:w}),L=D-r.seems,F=w.length*U.seen(k);worst=Math.max(worst,Math.abs(L-F));s+=`  k=${k}: ${f(L)} (${f(F)}) echo ${(100*r.echo).toFixed(3)}%`;}console.log(w.length,'walls, lead (theory)',s);}
console.log('largest difference from theory',f(worst));
console.log('altered wall, echo:',[1,1.4,2,2.4].map(k=>k+': '+(100*U.run({D,k,walls:[0],al:.5}).echo).toFixed(2)+'%').join('  '));
console.log('three walls moved about, distance they infer:',[[-15,1,14],[-20,-8,3],[-2,9,20]].map(w=>f(U.run({D,k:1,walls:w}).seems,4)).join('  '));
console.log('ms per run',(Date.now()-t0)/27|0);
