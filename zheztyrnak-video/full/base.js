const {chromium}=require('playwright');const fs=require('fs');const {shots}=require('./timeline.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1.25});
p.on('pageerror',e=>console.log('ERR',e.message));
for(const sh of shots){const out=`${__dirname}/base/shot${String(sh.i).padStart(3,'0')}.png`;if(fs.existsSync(out))continue;
 await p.goto(`file://${__dirname}/../scenes.html?nosub&s=${sh.s}&vb=${sh.vb}${sh.par?'&'+sh.par:''}`);
 await p.waitForSelector('body[data-ready]',{timeout:10000});await p.waitForTimeout(150);await p.screenshot({path:out});}
await b.close()})();
