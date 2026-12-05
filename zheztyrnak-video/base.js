const {chromium}=require('playwright');const shots=require('./shots.json');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1.25});
for(const [i,sh] of shots.entries()){const s=sh.title?3:sh.s,vb=sh.vb||'0,0,1920,1080';
 await p.goto(`file://${__dirname}/scenes.html?nosub&s=${s}&vb=${vb}`);await p.waitForSelector('body[data-ready]');await p.waitForTimeout(250);
 await p.screenshot({path:`base/shot${String(i).padStart(2,'0')}.png`});}
await b.close()})();
