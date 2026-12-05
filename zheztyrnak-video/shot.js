const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
for(const s of process.argv.slice(2)){await p.goto('file://'+__dirname+'/scenes.html?s='+s);await p.waitForSelector('body[data-ready]');await p.waitForTimeout(300);
await p.screenshot({path:`frames/frame_${s}.png`});}
await b.close()})();
