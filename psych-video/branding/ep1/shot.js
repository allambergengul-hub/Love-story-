const {chromium}=require('playwright');const D=__dirname+'/';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
for(const k of ['A','B','C']){await p.goto('file://'+D+`thumb_${k}.html`);await p.waitForSelector('body[data-ready]',{state:'attached'});await p.waitForTimeout(300);
 await p.screenshot({path:D+`thumbnail_ep1_${k}.jpg`,type:'jpeg',quality:93})}
await b.close()})();
