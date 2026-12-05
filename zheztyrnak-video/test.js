const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
let i=0;for(const a of process.argv.slice(2)){const [s,vb,par]=a.split('|');
 await p.goto(`file://${__dirname}/scenes.html?nosub&s=${s}${vb?'&vb='+vb:''}${par?'&'+par:''}`);
 await p.waitForSelector('body[data-ready]',{timeout:8000}).catch(()=>console.log('noready',a));await p.waitForTimeout(200);
 await p.screenshot({path:`/tmp/claude-0/s/572168442473/scratchpad/t${i++}.jpg`,type:'jpeg',quality:80});}
await b.close()})();
