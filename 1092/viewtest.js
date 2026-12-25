const fs=require('fs'),vm=require('vm'),assert=require('assert'),nodes={};
const doc={getElementById:id=>nodes[id]??={value:0,setAttribute(){}},querySelectorAll:()=>[]}
const ctx={document:doc,clearInterval};const html=fs.readFileSync('index.html','utf8')
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx)
for(let g=0;g<3;g++)for(let a=0;a<7;a++)for(let b=0;b<7;b++)if(a!==b){
 nodes.g.value=g;nodes.a.value=a;nodes.a.onchange();nodes.b.value=b;nodes.b.onchange();
 for(let j=0;j<3;j++)for(let t of [0,7,8,44]){
 nodes.time.value=t;ctx.go(j);
 for(let id of ['scene','metrics','finding','explain','packets','readout'])assert(!/NaN|undefined|Infinity/.test(nodes[id].innerHTML))
 }}
console.log('all pairs passed')
