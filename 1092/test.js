const fs=require('fs'),assert=require('assert'),listen=require('./listen')
process.chdir(__dirname)
for(const run of JSON.parse(fs.readFileSync('results.json'))){
 const {packets,rows}=run
 const offsets=packets.receipts.map(row=>row.map((v,i)=>v-511.075*i))
 const shifted=listen({...packets,receipts:offsets}).results
 const altered=packets.receipts.map(row=>row.map((v,i)=>v*(1+.5*Math.sin(Math.PI*i)**2)))
 assert.deepStrictEqual(altered,packets.receipts)
 const original=listen(packets)
 for(const r of rows){
    const s=shifted.find(o=>o.k===r.k)
    for(let i=0;i<7;i++){
      assert(Math.abs(s.length[i]-r.length[i])<1e-10)
      assert(r.rate[i]>0)
      for(let j=0;j<7;j++)assert.equal(original.dist[i][j],Math.abs(i-j)/2)
    }
 }
 const uniform=listen({chains:packets.chains,receipts:packets.receipts.map((row,k)=>row.map((_,i)=>2.5*(k+Math.abs(i-3)/2)+32*i))})
 for(const r of uniform.results)assert.equal(r.length[6],7.5)
 const rev=rows.slice(1).filter((r,k)=>(r.alt[6]-r.alt[3]-rows[k].alt[6]+rows[k].alt[3])*(r.ref[6]-r.ref[3]-rows[k].ref[6]+rows[k].ref[3])<0)
 console.log(run.g,'D-G opposite changes',rev.length,'of 44')
}
