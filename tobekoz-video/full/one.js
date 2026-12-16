const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto(`file://${__dirname}/../scenes.html?nosub&${process.argv[2]}`);await p.waitForSelector('body[data-ready]',{state:'attached'});await p.screenshot({path:process.argv[3]});await b.close()})();
