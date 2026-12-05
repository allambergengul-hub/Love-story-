const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));const out=process.env.OUT||'/tmp/claude-0/s/572168442473/scratchpad/t';
let i=0;for(const a of process.argv.slice(2)){const [s,vb,par]=a.split('|');
await p.goto(`file://${__dirname}/scenes.html?nosub&s=${s}${vb?'&vb='+vb:''}${par?'&'+par:''}`);await p.waitForSelector('body[data-ready]',{timeout:8000});await p.waitForTimeout(100);
await p.screenshot({path:`${out}${i++}.jpg`,type:'jpeg',quality:80});}await b.close()})();
