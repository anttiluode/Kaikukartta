// This module receives message logs ONLY. No access to simulator state.
function listen({receipts,chains}){
 const n=chains.length,ids=chains.map((_,i)=>i);
 // chains[i][j] counts D's heartbeat intervals on D -> i -> j -> D.
 const dist=ids.map(i=>ids.map(j=>chains[i][j]-(chains[i][i]+chains[j][j])/2));
 const left=dist.findIndex(r=>Math.max(...r)===Math.max(...dist.flat()));
 const order=ids.slice().sort((i,j)=>dist[left][i]-dist[left][j]);
 const pos=ids.map(i=>dist[left][i]);
 // Each record is stamped at reception, half a round per radial hop.
 // A centered difference cancels even unknown large clock offsets.
 const results=[];
 for(let k=1+Math.floor(Math.max(...ids.map(i=>chains[i][i]))/2);k<receipts.length-1;k++){
   let stamps=ids.map(i=>{
     const h=chains[i][i]/2;
     const a=Math.ceil(k-h)-1,b=Math.floor(k-h)+1;
     const lo=receipts[a][i],hi=receipts[b][i];
     return {a,b,lo,hi,rate:(hi-lo)/(b-a)}
   });
   const rate=stamps.map(s=>s.rate);
   const length=order.map(()=>0);
   for(let z=1;z<n;z++){
     let i=order[z-1],j=order[z];
     length[j]=length[i]+dist[i][j]*(rate[i]+rate[j])/2
   }
   results.push({k,stamps,rate,length})
 }
 return {dist,order,pos,results}
}
module.exports=listen

