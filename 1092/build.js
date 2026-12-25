const listen=require('./listen'),{run}=require('./sula'),fs=require('fs'),assert=require('assert')
process.chdir(__dirname)
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length
function simulate(g){
 const m=run({valley:'many',l:48,h:7,g,T:960,B:120,dy:.2,seed:1})
 function test(n){
 const mid=(n-1)/2,step=240/(n-1),ids=Array.from({length:n},(_,i)=>i)
 const site=i=>m.N/2+(i-mid)*step,delay=(i,j)=>Math.abs(site(i)-site(j))*m.dy
 const at=(key,t,x)=>m[key][(t/4-1)*m.N+x]
 // Start at an arbitrary epoch. Subsequent broadcasts triggered by first non-self reply.
 let time=[48]
 while(time.at(-1)<880){
    let t=time.at(-1)
    time.push(Math.min(...ids.filter(i=>i!==mid).map(i=>t+delay(mid,i)+delay(i,mid))))
 }
 const receipts=time.map(t=>ids.map(i=>at('A',t+delay(mid,i),site(i))+100*i+37))
 // Coincidences measured at D. Self relay is the direct round trip.
 const chains=ids.map(i=>ids.map(j=>time.indexOf(time[0]+delay(mid,i)+delay(i,j)+delay(j,mid))))
 assert(chains.flat().every(k=>k>=0))
 const packets={receipts,chains}
 const {results,dist,order}=listen(packets)
 const rows=[]
 for(const r of results){
   const t=time[r.k]; if(t<96||t>800||(t-96)%16)continue
   const ref=ids.map(i=>at('X',t,site(i)))
   const speed=ids.map(i=>at('V',t,site(i)))
   // Alternative conformal geometry, bumps zero at original seven stations.
   const alt=[0]
   for(let i=1;i<n;i++){
     let sum=0
     for(let x=site(i-1);x<=site(i);x++){
       let s=(x-site(0))%40
       sum+=(x===site(i-1)||x===site(i)?.5:1)*at('V',t,x)*.5*Math.cos(2*Math.PI*(t-208)/96)*Math.sin(Math.PI*s/40)**2*m.dy
     }
     alt.push(alt[i-1]+ref[i]-ref[i-1]+sum)
   }
   const radar=ids.map(i=>ids.map(j=>{
    const d=delay(i,j);return (at('A',t+d,site(i))-at('A',t-d,site(i)))/2
   }))
   rows.push({...r,t,ref,alt,speed,radar})
 }
 return {rows,order,dist,packets}
 }
 let seven=test(7),dense=test(13)
 let errors=[[],[],[],[]],directions=[],ratio=[]
 seven.rows.forEach((r,k)=>{
  const z=dense.rows[k];assert(r.t===z.t)
  for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){
    const L=r.ref[j]-r.ref[i],p=r.length[j]-r.length[i]
    const methods=[(r.radar[i][j]+r.radar[j][i])/2,seven.dist[i][j]*(r.rate[i]+r.rate[j])/2,p,z.length[2*j]-z.length[2*i]]
    methods.forEach((a,h)=>errors[h].push(Math.abs(a-L)/L))
    ratio.push(Math.abs((r.rate[i]/r.rate[j])/(r.speed[i]/r.speed[j])-1))
    if(k>0){
     let prev=seven.rows[k-1],trueDelta=L-(prev.ref[j]-prev.ref[i])
     if(Math.abs(trueDelta)>.01*L)directions.push(Number(trueDelta*(p-prev.length[j]+prev.length[i])>0))
    }
  }
  r.dense=z.length.filter((_,i)=>i%2===0)
 })
 let summary={errors:errors.map(mean),ratio:mean(ratio),direction:mean(directions),cases:directions.length}
 console.log(g,summary)
 let r=seven.rows.find(r=>r.t===208)
 console.log(r.rate[3]/r.rate[6],r.speed[3]/r.speed[6],r.length[6]-r.length[3],r.ref[6]-r.ref[3],r.alt[6]-r.alt[3])
 return {g,...seven,summary}
}
const data=[0,.005,.02].map(simulate)
let json=JSON.stringify(data)
assert(!json.includes('null'))
fs.writeFileSync('results.json',json)
if(fs.existsSync('viewer.in'))fs.writeFileSync('index.html',fs.readFileSync('viewer.in','utf8').replace('DATA_JSON',json))


