const fs=require('fs');fs.writeFileSync('index.html',fs.readFileSync('page.in','utf8').replace('/*MEM*/',()=>fs.readFileSync('memory.js','utf8')));
