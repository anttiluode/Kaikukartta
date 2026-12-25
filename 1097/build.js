const run=require('./field'),fs=require('fs'),assert=require('assert')
const kick=[0,-1,1.55],weak=[0,-1,1.38],probe=[1200,-1,.3]
const cases=[['Quiet',[]],['Write',[kick]],['Erase',[kick,[700,1,-1.55]]],['Repeat',[kick,[700,-1,1.55]]],['One weak pulse',[weak]],['Two - gap 60',[weak,[60,-1,1.38]]],['Two - gap 110',[weak,[110,-1,1.38]]],['Read left',[probe]],['Read right',[kick,probe]],['Stronger pulse',[[0,-1,1.7]]]]
let out=[],csv='trial,h,finalPosition,finalCenter,readoutRMS\n'
for(let h of [.1,.05])for(let [name,events] of cases){
const {rows}=run({events,h,T:1400})
assert(rows.every(r=>Math.abs(r[0])<5&&r.every(Number.isFinite)))
const rms=Math.sqrt(rows.slice(3150,3200).reduce((s,r)=>s+(r[2]+1)**2,0)/50)
console.log(name,h,rows.at(-1)[0],rms)
csv+=[name,h,...rows.at(-1).slice(0,2),rms].join(',')+'\n'
if(h===.1)out.push({name,events,rms,track:rows.filter((_,i)=>i%5===0).map(r=>r.slice(0,2)),wave:rows.slice(3000,3250).map(r=>r[2]+1)})
}
fs.writeFileSync('results.csv',csv);fs.writeFileSync('data.json',JSON.stringify(out))
fs.writeFileSync('index.html',fs.readFileSync('viewer.in','utf8').replace(/^SOLVER\r?$/m,()=>run.toString()).replace('trials=RECORDS',()=>'trials='+JSON.stringify(out)))
