const {chromium}=require('playwright');
const names=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));
for(const n of names){await p.goto(`file://${__dirname}/sprite.html?sp=${n}&sc=2`);await p.waitForSelector('body[data-ready]',{state:'attached'});
 const el=await p.$('#sv');await el.screenshot({path:`${__dirname}/sprites/${n}.png`,omitBackground:true});
 const d=await p.evaluate(()=>[document.body.dataset.w,document.body.dataset.h]);console.log(n,d.join('x'));}
await b.close()})();
