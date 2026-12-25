function run({start=-1,h=.1,pin=.012,events=[],save=false,T=400}={}){
 const dt=h*.4,N=Math.round(100/h),arr=()=>new Float64Array(N+1),p=arr(),q=arr(),v=arr(),g=arr(),u=arr(),x=i=>(i-N/2)*h,rows=[],frames=[]
 for(let i=0;i<=N;i++){
 let y=x(i)
 v[i]=1-pin*[-1.35,1.35].reduce((s,c)=>s+Math.exp(-((y-c)**2)/.7),0)
 g[i]=.012+.8*(Math.max(0,Math.abs(y)-32)/18)**2
 p[i]=Math.tanh((y-start*1.35)/Math.SQRT2)}
 for(let k=-Math.round(60/dt);k<Math.round(T/dt);k++){
 for(let [t,side,amp] of events)if(k===Math.round(t/dt)){
 for(let i=0;i<=N;i++){
 let y=x(i)-side*16
 q[i]+=amp*Math.exp(-y*y/8)*Math.cos(1*y)
 }}
 if(k>=0&&k%Math.round(.4/dt)===0){
 let i=N/2-Math.round(10/h);while(i<N&&p[i]<0)i++
 rows.push([x(i)-h*p[i]/(p[i]-p[i-1]),p[N/2],p[N/2-Math.round(9/h)],p[N/2+Math.round(9/h)]].map(z=>+z.toFixed(7)))
 if(save){let r=[];for(let j=-100;j<=100;j++)r.push(Math.round(1000*p[N/2+Math.round(j*.2/h)]));frames.push(r)}
 }
 for(let i=1;i<N;i++){let z=p[i];q[i]+=dt*((p[i-1]+p[i+1]-2*z)/(h*h)+v[i]*z*(1-z*z)*(1+.75*(1-z*z)/(1+(1-z*z)**2))-(k<0?.45:g[i])*q[i]);u[i]=z+dt*q[i]}
 p.set(u.subarray(1,N),1)
 }
 return {rows,frames}
}
module.exports=run
