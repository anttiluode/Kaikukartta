/* One extra stationary ear compares two candidate geometries. */
const {run}=require('./sula'),assert=require('node:assert/strict'),fs=require('fs')
process.chdir(__dirname)
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
const rms=a=>Math.sqrt(mean(a.map(x=>x*x)))
const amp=t=>.5*Math.cos(2*Math.PI*(t-208)/96)
const shape=(n,k)=>n*k%40===0?0:Math.sin(n*Math.PI*k/40)**2
function build(g){
 const s=run({valley:'many',l:48,h:7,g,T:960,B:120,dy:.2,seed:1})
 // Pulse k is received after a delay |y-y_D|. Integrate the extra rate
 // with linear interpolation on the solver's four-tick output grid.
 const sites=[]
 for(let k=0;k<=240;k++){
  const x=s.N/2+k-120, delay=Math.abs(k-120)*s.dy
  const age=t=>t===0?0:s.A[(t/4-1)*s.N+x]
  const v=t=>t===0?0:s.V[(t/4-1)*s.N+x]
  const stamps=[],pert=[]
  for(let i=0;i<33;i++){
   const t=80+16*i+delay,a=4*Math.floor(t/4),u=(t-a)/4
   stamps.push(age(a)*(1-u)+age(a+4)*u)
   if(i===0)continue
   let sum=0
   for(let j=0;j<4;j++){
    const q=t-16+4*j,l=4*Math.floor(q/4)
    sum+=4*(v(l)*(1-u)+v(l+4)*u)*amp(q+2)
   }
   pert.push(sum)
  }
  const base=pert.map((_,j)=>stamps[j+1]-stamps[j])
  const variants=[1,2,4].map(n=>pert.map((d,j)=>base[j]+shape(n,k)*d))
  const score=variants.map(a=>rms(a.map((x,j)=>x-base[j]))/rms(base))
  assert(base.every(x=>x>0))
  score.forEach((value,i)=>assert.equal(value===0,shape(2**i,k)===0))
  sites.push({base,variants,score})
 }
 const max=sites.slice(120,161).map(s=>s.score)
 console.log(g,'D-E gap relative RMS at 0,1/8,1/4,1/2,1:',[0,5,10,20,40].map(k=>max[k].map(x=>x.toFixed(3))))
 return {g,sites}
}
const data=[0,.005,.02].map(build)
const raw=JSON.stringify(data,(k,v)=>typeof v==='number'?+v.toFixed(7):v)
assert(!raw.includes('null'))
fs.writeFileSync('index.html',fs.readFileSync('viewer.in','utf8').replace('RECORDS_HERE',raw))
