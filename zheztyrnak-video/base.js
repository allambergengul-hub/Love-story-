const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1.25});
for(const s of [1,2,3,4,5]){await p.goto('file://'+__dirname+'/scenes.html?nosub&s='+s);await p.waitForSelector('body[data-ready]');await p.waitForTimeout(300);
await p.screenshot({path:`base/s${s}.png`});}
await b.close()})();
