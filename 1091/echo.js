const {run}=require('./sula.js')
let out=[]
for(const g of [0,.005,.02]){
 const m=run({valley:'many',l:48,h:7,g,T:864,B:120,dy:.2,seed:1})
 const p=Array.from({length:7},(_,i)=>m.N/2+(i-3)*40)
 let rows=[]
 for(let t=12;t<=200;t+=2){
    let sample=(key,i,h=0)=>t+h===0?0:m[key][(t+h-1)*m.N+p[i]]
    const x=p.map((_,i)=>sample('X',i)),v=p.map((_,i)=>sample('V',i))
    const echo=p.map((_,i)=>p.map((_,j)=>{
      const h=2*Math.abs(i-j)
      return (sample('A',i,h)-sample('A',i,-h))/2
    }))
    const field=Array.from({length:201},(_,i)=>m.V[(t-1)*m.N+m.N/2+3*(i-100)])
    rows.push({t:t*4,x,v,echo,field})
 }
 out.push({g,rows})
}
process.stdout.write(JSON.stringify(out))

